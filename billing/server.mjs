import { createServer } from 'node:http';
import { DatabaseSync } from 'node:sqlite';

const plans = {
  monthly: { amount: 9900, cycles: 12 },
  yearly: { amount: 79900, cycles: 2 },
};

export function billingServer(env, database, request = fetch) {
  const { RAZORPAY_KEY_ID: key, RAZORPAY_KEY_SECRET: secret, PRO_TEST_UID: tester,
    VITE_FIREBASE_API_KEY: firebaseKey } = env;
  if (!key?.startsWith('rzp_test_') || !secret || !tester || !firebaseKey) {
    throw new Error('Provide test credentials, a tester UID and the Firebase web API key.');
  }
  const ids = { monthly: env.RAZORPAY_MONTHLY_PLAN, yearly: env.RAZORPAY_YEARLY_PLAN };
  if (!Object.values(ids).every(id => /^plan_[a-z0-9]+$/i.test(id)) || ids.monthly === ids.yearly) {
    throw new Error('Set two distinct Razorpay test plan IDs.');
  }

  database.exec('CREATE TABLE IF NOT EXISTS subscriptions (uid TEXT PRIMARY KEY, term TEXT, id TEXT, reserved INTEGER)');
  const find = database.prepare('SELECT * FROM subscriptions WHERE uid = ?');
  const reserve = database.prepare('INSERT OR IGNORE INTO subscriptions VALUES (?, ?, NULL, ?)');
  const attach = database.prepare('UPDATE subscriptions SET id = ? WHERE uid = ? AND reserved = ?');
  const remove = database.prepare('DELETE FROM subscriptions WHERE uid = ?');
  const auth = 'Basic ' + Buffer.from(key + ':' + secret).toString('base64');

  async function razorpay(path, body) {
    const response = await request('https://api.razorpay.com/v1/' + path, {
      method: body ? 'POST' : 'GET',
      headers: { Authorization: auth, 'Content-Type': 'application/json' },
      body: body && JSON.stringify(body),
      redirect: 'error',
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) throw new Error('Razorpay request failed');
    return response.json();
  }

  async function authorized(token) {
    if (!token) return false;
    const response = await request('https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=' + encodeURIComponent(firebaseKey), {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ idToken: token }), signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) return false;
    const account = (await response.json()).users?.[0];
    return account?.localId === tester && !account.disabled;
  }

  async function subscription(action) {
    const now = Math.floor(Date.now() / 1000);
    const row = find.get(tester);
    if (row && !row.id) {
      // A timeout can occur after Razorpay accepted a create. Never blindly create twice.
      if (now <= row.reserved + 1900) return { state: 'processing' };
      remove.run(tester);
      return { state: 'free' };
    }
    const term = row?.term ?? action;
    if (!row && !Object.hasOwn(plans, action)) return { state: 'free' };
    const plan = await razorpay('plans/' + ids[term]);
    if (plan.id !== ids[term] || plan.period !== term || plan.interval !== 1 ||
        plan.item?.currency !== 'INR' || plan.item.amount !== plans[term].amount) {
      throw new Error('Check the test plan price and interval.');
    }

    let sub;
    if (!row) {
      if (!reserve.run(tester, term, now).changes) return { state: 'processing' };
      sub = await razorpay('subscriptions', {
        plan_id: plan.id, total_count: plans[term].cycles, quantity: 1,
        customer_notify: false, expire_by: now + 1800,
      });
      if (!/^sub_[a-z0-9]+$/i.test(sub.id)) throw new Error('Missing subscription');
      attach.run(sub.id, tester, now);
    } else {
      sub = await razorpay('subscriptions/' + row.id);
    }
    if (sub.plan_id !== plan.id || (row && sub.id !== row.id) || sub.quantity !== 1) {
      throw new Error('Unexpected subscription');
    }
    if (action === 'cancel' && ['created', 'authenticated', 'active', 'pending', 'halted', 'paused'].includes(sub.status)) {
      sub = await razorpay('subscriptions/' + row.id + '/cancel', { cancel_at_cycle_end: false });
      if (sub.id !== row.id || sub.status !== 'cancelled') throw new Error('Cancellation pending');
    }
    if (['cancelled', 'expired', 'completed'].includes(sub.status)) {
      database.prepare('DELETE FROM subscriptions WHERE uid = ? AND id = ?').run(tester, sub.id);
      return { state: 'free' };
    }
    if (sub.status === 'created') {
      const url = new URL(sub.short_url);
      if (url.protocol !== 'https:' || !/^(rzp\.io|rzp\.to|([a-z0-9-]+\.)*razorpay\.com)$/i.test(url.hostname)) {
        throw new Error('Unexpected checkout host');
      }
      return { state: 'checkout', term, url: url.href };
    }
    if (sub.status === 'active' && sub.paid_count > 0 && sub.current_end > now) {
      return { state: 'active', term, until: sub.current_end };
    }
    return { state: 'pending', term };
  }

  let busy = false;
  return createServer(async (req, res) => {
    const reply = (status, data) => {
      res.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
      res.end(JSON.stringify(data));
    };
    const action = req.url.match(/^\/api\/billing\/(monthly|yearly|status|cancel)$/)?.[1];
    if (req.method !== 'POST' || !action) return reply(404, {});
    try {
      const token = req.headers.authorization?.match(/^Bearer (\S+)$/)?.[1];
      if (!await authorized(token)) return reply(403, {});
      if (busy) return reply(409, {});
      busy = true;
      try {
        return reply(200, await subscription(action));
      } finally {
        busy = false;
      }
    } catch {
      return reply(502, {});
    }
  });
}

if (import.meta.main) {
  billingServer(process.env, new DatabaseSync('/data/billing.sqlite')).listen(8091, '0.0.0.0');
}
