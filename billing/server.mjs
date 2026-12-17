import { createServer } from 'node:http';
import { createHmac, timingSafeEqual } from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';
import { paymentEvents } from './webhooks.mjs';
import { resources } from './content.mjs';
import { coupons } from './coupons.mjs';

const plans = {
  monthly: { amount: 9900, cycles: 12 },
  yearly: { amount: 79900, cycles: 2 },
};
const limits = { practice: 20, game: 5 };
const nowSeconds = () => Math.floor(Date.now() / 1000);
const indiaOffset = 19800;
const daySeconds = 86400;

function dailyUsage(db) {
  db.exec(`CREATE TABLE IF NOT EXISTS usage (
    uid TEXT, day INTEGER, kind TEXT, token TEXT, PRIMARY KEY(uid, day, kind, token)
  );
  CREATE INDEX IF NOT EXISTS usage_day ON usage(day);`);
  const count = db.prepare('SELECT COUNT(*) AS n FROM usage WHERE uid=? AND day=? AND kind=?');
  const seen = db.prepare('SELECT 1 FROM usage WHERE uid=? AND day>=? AND kind=? AND token=?');
  const record = db.prepare('INSERT INTO usage VALUES (?, ?, ?, ?)');
  let cleanedDay;
  return (uid, kind, token) => {
    const day = Math.floor((nowSeconds() + indiaOffset) / daySeconds);
    // Retain yesterday so reconnecting across midnight keeps the same seat.
    if (cleanedDay !== day) {
      db.prepare('DELETE FROM usage WHERE day < ?').run(day - 1);
      cleanedDay = day;
    }
    const usage = { resetAt: (day + 1) * daySeconds - indiaOffset };
    for (const key of Object.keys(limits)) usage[key] = count.get(uid, day, key).n;
    if (kind && !seen.get(uid, day - 1, kind, token)) {
      if (usage[kind] >= limits[kind]) return { allowed: false, usage };
      record.run(uid, day, kind, token);
      usage[kind]++;
    }
    return { allowed: true, usage };
  };
}

export function billingServer(env, database, request = fetch, couponSeeds) {
  const { RAZORPAY_KEY_ID: key, RAZORPAY_KEY_SECRET: secret, PRO_TEST_UID: tester,
    VITE_FIREBASE_API_KEY: firebaseKey, BILLING_MODE: mode = 'test' } = env;
  if (!['test', 'live'].includes(mode) || !key?.startsWith('rzp_' + mode + '_') ||
      !secret || !firebaseKey || (mode === 'test' && !tester)) {
    throw new Error('Check billing mode, matching Razorpay credentials, Firebase configuration and test UID.');
  }
  if (mode === 'live' && (!env.RAZORPAY_WEBHOOK_SECRET || env.RAZORPAY_WEBHOOK_SECRET === secret)) {
    throw new Error('Provide a dedicated live webhook secret.');
  }
  const ids = { monthly: env.RAZORPAY_MONTHLY_PLAN, yearly: env.RAZORPAY_YEARLY_PLAN };
  if (!Object.values(ids).every(id => /^plan_[a-z0-9]+$/i.test(id)) || ids.monthly === ids.yearly) {
    throw new Error('Set two distinct Razorpay plan IDs.');
  }
  // Never promote sandbox rows, even if the same volume was mounted by mistake.
  const table = mode === 'live' ? 'live_subscriptions' : 'subscriptions';
  database.exec(`CREATE TABLE IF NOT EXISTS ${table} (uid TEXT PRIMARY KEY, term TEXT, id TEXT, reserved INTEGER);
    CREATE TABLE IF NOT EXISTS cancellations (id TEXT PRIMARY KEY);`);
  const find = database.prepare('SELECT * FROM ' + table + ' WHERE uid = ?');
  const reserve = database.prepare('INSERT OR IGNORE INTO ' + table + ' VALUES (?, ?, NULL, ?)');
  const attach = database.prepare('UPDATE ' + table + ' SET id = ? WHERE uid = ? AND reserved = ?');
  const remove = database.prepare('DELETE FROM ' + table + ' WHERE uid = ? AND reserved = ?');
  const scheduled = database.prepare('SELECT 1 FROM cancellations WHERE id=?');
  const meter = dailyUsage(database);
  const discounts = coupons(database, mode, couponSeeds);
  const offerId = env.RAZORPAY_COUPON_45_OFFER;
  if (offerId && !/^offer_[a-z0-9]+$/i.test(offerId)) throw new Error('Check the Razorpay 45% offer ID.');
  const couponPrice = (term, percent) => Math.round(plans[term].amount * (100 - percent) / 100);
  function quote(uid, term, code) {
    if (!Object.hasOwn(plans, term) || find.get(uid)) return { couponError: 'Start with a free account to use a coupon.' };
    const coupon = discounts.available(code, uid);
    if (!coupon) return { couponError: 'This coupon is invalid, reserved or already used.' };
    if (coupon.percent === 45 && !offerId) return { couponError: '45% coupons are temporarily unavailable.' };
    return { coupon, percent: coupon.percent, amount: couponPrice(term, coupon.percent), term };
  }
  function transaction(work) {
    database.exec('BEGIN IMMEDIATE');
    try {
      const result = work();
      database.exec('COMMIT');
      return result;
    } catch (err) {
      database.exec('ROLLBACK');
      throw err;
    }
  }
  const verified = new Map();
  const events = paymentEvents(database, env.RAZORPAY_WEBHOOK_SECRET, () => verified.clear());
  const auth = 'Basic ' + Buffer.from(key + ':' + secret).toString('base64');

  async function razorpay(path, body) {
    const response = await request('https://api.razorpay.com/v1/' + path, {
      method: body ? 'POST' : 'GET',
      headers: { Authorization: auth, 'Content-Type': 'application/json' },
      body: body && JSON.stringify(body),
      redirect: 'error', signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) throw Object.assign(new Error('Razorpay request failed'), { status: response.status });
    return response.json();
  }

  async function validatePlan(term) {
    const plan = await razorpay('plans/' + ids[term]);
    if (plan.id !== ids[term] || plan.period !== term || plan.interval !== 1 ||
        plan.item?.currency !== 'INR' || plan.item.amount !== plans[term].amount) {
      throw new Error('Check plan price and interval for ' + term);
    }
  }

  async function identity(token) {
    if (!token) return;
    const response = await request('https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=' + encodeURIComponent(firebaseKey), {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ idToken: token }), redirect: 'error', signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) return;
    const account = (await response.json()).users?.[0];
    if (!account?.disabled) return account?.localId;
  }

  async function subscription(uid, action, expected, code) {
    const now = nowSeconds();
    const existingCoupon = discounts.forUser(uid);
    const row = find.get(uid);
    if (existingCoupon?.percent === 100 && existingCoupon.until > now) {
      return { state: 'active', term: existingCoupon.term, until: existingCoupon.until,
        ending: true, source: 'coupon', discount: 100 };
    }
    if (row && !row.id) {
      // The provider may have accepted a timed-out request. Wait beyond the checkout expiry.
      if (now <= row.reserved + 1900) return { state: 'processing' };
      transaction(() => { remove.run(uid, row.reserved); discounts.release(uid); });
      return { state: 'free' };
    }
    if (!row && !Object.hasOwn(plans, action)) return { state: 'free' };
    if (code && row) return { couponError: 'Discard your existing checkout before applying a coupon.' };
    const term = row?.term ?? action;
    const initialQuote = code ? quote(uid, term, code) : null;
    if (initialQuote?.couponError) return initialQuote;
    if (initialQuote?.percent === 100) {
      return transaction(() => {
        const current = quote(uid, term, code);
        if (current.couponError || !discounts.claim(current.coupon, uid, term, null, now)) {
          return { couponError: 'This coupon is no longer available.' };
        }
        return { state: 'active', term, until: discounts.forUser(uid).until,
          ending: true, source: 'coupon', discount: 100 };
      });
    }
    let sub;
    if (row) {
      sub = await razorpay('subscriptions/' + row.id);
    } else {
      await validatePlan(term);
      const reservation = transaction(() => {
        if (find.get(uid) || discounts.forUser(uid)?.until > now) return { state: 'processing' };
        if (code) {
          const current = quote(uid, term, code);
          if (current.couponError) return current;
          if (!discounts.claim(current.coupon, uid, term, offerId, now)) {
            return { couponError: 'This coupon is no longer available.' };
          }
        }
        if (!reserve.run(uid, term, now).changes) throw new Error('Reservation conflict');
        return null;
      });
      if (reservation) return reservation;
      try {
        sub = await razorpay('subscriptions', {
          plan_id: ids[term], total_count: plans[term].cycles, quantity: 1,
          customer_notify: false, expire_by: now + 1800,
          ...(code ? { offer_id: offerId } : {}),
        });
      } catch (err) {
        // A definite invalid-offer response created no checkout. Ambiguous
        // network failures retain the reservation until the checkout expires.
        if (!code || err.status !== 400) throw err;
        transaction(() => { remove.run(uid, now); discounts.release(uid); });
        return { couponError: 'Razorpay could not apply this offer. Please try again later.' };
      }
      if (!/^sub_[a-z0-9]+$/i.test(sub.id)) throw new Error('Missing subscription');
      attach.run(sub.id, uid, now);
    }
    if (sub.plan_id !== ids[term] || (row && sub.id !== row.id) || sub.quantity !== 1) {
      throw new Error('Unexpected subscription');
    }
    const discount = discounts.forUser(uid);
    // A reserved coupon belongs to this subscription only until its first payment.
    const discounted = discount?.percent === 45 && !discount.redeemed;
    if (discounted && sub.paid_count > 0) discounts.consume(uid, now);
    let ending = Boolean(scheduled.get(sub.id));
    if (action === 'cancel' && !ending && ['created', 'authenticated', 'active', 'pending', 'halted', 'paused'].includes(sub.status)) {
      // A stale checkout tab must never cancel a different or recently activated subscription.
      if (expected !== sub.id + ':' + sub.status) return { conflict: true };
      const atEnd = sub.status === 'active';
      sub = await razorpay('subscriptions/' + row.id + '/cancel', { cancel_at_cycle_end: atEnd });
      if (sub.id !== row.id || (!atEnd && sub.status !== 'cancelled')) throw new Error('Cancellation pending');
      if (atEnd && sub.status === 'active') {
        database.prepare('INSERT OR IGNORE INTO cancellations VALUES (?)').run(sub.id);
        ending = true;
      }
    }
    const details = { term, reference: sub.id + ':' + sub.status,
      ...(discounted && !sub.paid_count ? { discount: 45, firstAmount: couponPrice(term, 45) } : {}) };
    const until = sub.current_end ?? (sub.status === 'completed' ? sub.end_at : null);
    if (['active', 'completed'].includes(sub.status) && sub.paid_count > 0 && until > nowSeconds()) {
      if (events.reversed(sub)) {
        return { ...details, state: 'reversed', ending: ending || sub.status === 'completed' };
      }
      return { ...details, state: 'active', until,
        ending: ending || sub.status === 'completed' || sub.remaining_count === 0 };
    }
    if (['cancelled', 'expired', 'completed'].includes(sub.status)) {
      transaction(() => {
        remove.run(uid, row?.reserved ?? now);
        // Reuse only when the provider definitively confirms an unpaid terminal checkout.
        if (!sub.paid_count && discounted && ['cancelled', 'expired'].includes(sub.status)) discounts.release(uid);
        database.prepare('DELETE FROM cancellations WHERE id=?').run(sub.id);
      });
      return { state: 'free' };
    }
    if (sub.status === 'created') {
      if (discounted && sub.offer_id !== discount.offer) {
        return { ...details, state: 'pending', reason: 'discount unavailable', ending: false };
      }
      const url = new URL(sub.short_url);
      if (url.protocol !== 'https:' || !/^(rzp\.io|rzp\.to|([a-z0-9-]+\.)*razorpay\.com)$/i.test(url.hostname)) {
        throw new Error('Unexpected checkout host');
      }
      return { ...details, state: 'checkout', url: url.href, keyId: key, subscriptionId: sub.id };
    }
    return { ...details, state: 'pending', reason: sub.status, ending };
  }

  const queues = new Map();
  async function handle(uid, action, headers, reply) {
    const canSubscribe = mode === 'live' || uid === tester;
    const metered = Object.hasOwn(limits, action);
    const content = Object.hasOwn(resources, action);
    if (!canSubscribe && !metered && action !== 'status') return reply(403, {});
    if (mode === 'live' && (action === 'cancel' || action === 'verify' || action === 'coupon' || Object.hasOwn(plans, action)) && headers['x-lernigo-mode'] !== 'live') {
      return reply(409, {});
    }
    if (action === 'coupon') {
      const result = quote(uid, headers['x-coupon-term'], headers['x-coupon-code']);
      if (result.couponError) return reply(400, { couponError: result.couponError });
      return reply(200, { term: result.term, percent: result.percent, amount: result.amount });
    }
    if (action === 'verify') {
      const id = find.get(uid)?.id;
      const payment = headers['x-razorpay-payment-id'];
      const signature = headers['x-razorpay-signature'];
      if (!id || id !== headers['x-subscription'] || !/^pay_[a-z0-9]+$/i.test(payment ?? '') ||
          !/^[a-f0-9]{64}$/i.test(signature ?? '')) return reply(403, {});
      const expected = createHmac('sha256', secret).update(payment + '|' + id).digest();
      if (!timingSafeEqual(expected, Buffer.from(signature, 'hex'))) return reply(403, {});
      // The signed checkout response authenticates the payment. Only subscription() grants access.
      return reply(200, { subscriptionId: id });
    }
    const token = headers['x-usage-id'];
    if (metered && !/^[a-zA-Z0-9:_-]{6,100}$/.test(token ?? '')) return reply(400, {});
    // User-initiated status checks always go to Razorpay. Reuse a recent paid check for rapid answers.
    const cached = verified.get(uid);
    let plan;
    if ((metered || content) && cached?.expires > nowSeconds()) {
      plan = cached.plan;
    } else {
      verified.delete(uid);
      plan = await subscription(uid, action, headers['x-subscription'],
        Object.hasOwn(plans, action) ? headers['x-coupon-code'] : undefined);
      if (plan.couponError) return reply(400, { couponError: plan.couponError });
      if (plan.conflict) return reply(409, {});
      if (plan.state === 'active') {
        if (verified.size >= 1000) verified.delete(verified.keys().next().value);
        verified.set(uid, { plan, expires: Math.min(plan.until, nowSeconds() + 60) });
      }
    }
    const paid = plan.state === 'active';
    if (content) return paid ? reply(200, resources[action]) : reply(403, {});
    const { allowed, usage } = meter(uid, metered && !paid ? action : null, token);
    reply(allowed ? 200 : 429, { ...plan, mode, canSubscribe, usage, limits });
  }

  const server = createServer(async (req, res) => {
    const reply = (status, data) => {
      res.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'private, no-store' });
      res.end(JSON.stringify(data));
    };
    if (req.method === 'POST' && req.url === '/api/billing/webhook') {
      try {
        return reply(await events.receive(req), {});
      } catch {
        return reply(500, {});
      }
    }
    const action = req.url.match(/^\/api\/billing\/(monthly|yearly|coupon|status|verify|cancel|practice|game|grammar|courses|tables|exam)$/)?.[1];
    if (req.method !== 'POST' || !action) return reply(404, {});
    try {
      const uid = await identity(req.headers.authorization?.match(/^Bearer (\S+)$/)?.[1]);
      if (!uid) return reply(403, {});
      const task = (queues.get(uid) ?? Promise.resolve()).catch(() => {}).then(() => handle(uid, action, req.headers, reply));
      queues.set(uid, task);
      try {
        await task;
      } finally {
        if (queues.get(uid) === task) queues.delete(uid);
      }
    } catch {
      reply(502, {});
    }
  });
  server.validatePlans = () => Promise.all(Object.keys(ids).map(validatePlan));
  return server;
}

if (import.meta.main) {
  const server = billingServer(process.env, new DatabaseSync('/data/billing.sqlite'));
  await server.validatePlans();
  server.listen(8091, '0.0.0.0');
}
