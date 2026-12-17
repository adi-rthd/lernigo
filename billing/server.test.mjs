import { createHmac } from 'node:crypto';
import test from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { billingServer } from './server.mjs';
import { couponDigest, couponEnd } from './coupons.mjs';
import seeds from './coupon-seeds.json' with { type: 'json' };

const env = {
  PRO_TEST_UID: 'owner', VITE_FIREBASE_API_KEY: 'fixture',
  RAZORPAY_KEY_ID: 'rzp_test_fixture', RAZORPAY_KEY_SECRET: 'fixture',
  RAZORPAY_MONTHLY_PLAN: 'plan_monthly', RAZORPAY_YEARLY_PLAN: 'plan_yearly',
};

test('live credentials require explicit live mode', () => {
  assert.throws(() => billingServer({ ...env, RAZORPAY_KEY_ID: 'rzp_live_fixture' }));
});

test('owner-only checkout, plan validation, safe retry, entitlement and cancellation', async t => {
  const db = new DatabaseSync(':memory:');
  let amount = 1;
  let created = 0;
  let sub;
  const server = billingServer(env, db, async (url, options) => {
    const body = options.body && JSON.parse(options.body);
    if (url.includes('accounts:lookup')) return Response.json({ users: [{ localId: body.idToken }] });
    if (url.includes('/plans/')) {
      const id = url.split('/').at(-1);
      return Response.json({ id, interval: 1, period: id.slice(5), item: { currency: 'INR', amount } });
    }
    if (url.endsWith('/subscriptions')) {
      created++;
      sub = { ...body, id: 'sub_test', status: 'created', short_url: 'https://rzp.io/test' };
      if (created === 2) throw new Error('connection lost');
    }
    if (url.endsWith('/cancel')) sub.status = 'cancelled';
    return Response.json(sub);
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(() => { server.close(); db.close(); });
  async function call(action, uid = 'owner') {
    const response = await fetch('http://127.0.0.1:' + server.address().port + '/api/billing/' + action,
      { method: 'POST', headers: { Authorization: 'Bearer ' + uid, 'X-Subscription': 'sub_test:active' } });
    return response.ok ? (await response.json()).state : response.status;
  }
  assert.equal(await call('monthly', 'someone'), 403);
  assert.equal(await call('monthly'), 502);
  assert.equal(created, 0);
  amount = 9900;
  assert.equal(await call('monthly'), 'checkout');
  assert.equal(await call('yearly'), 'checkout');
  assert.equal(created, 1);
  assert.equal(sub.total_count, 12);
  sub.status = 'active';
  sub.current_end = Math.floor(Date.now() / 1000) + 3600;
  assert.equal(await call('status'), 'pending');
  sub.paid_count = 1;
  assert.equal(await call('status'), 'active');
  sub.current_end = 1;
  assert.equal(await call('status'), 'pending');
  assert.equal(await call('cancel'), 'free');
  amount = 79900;
  assert.equal(await call('yearly'), 502);
  assert.equal(sub.total_count, 2);
  assert.equal(await call('yearly'), 'processing');
  assert.equal(created, 2);
});

const live = { ...env, RAZORPAY_WEBHOOK_SECRET: 'only-a-fixture', BILLING_MODE: 'live', RAZORPAY_KEY_ID: 'rzp_live_fixture' };

async function fixture(t, provider, db = new DatabaseSync(':memory:'), overrides = {}, couponSeeds) {
  const server = billingServer({ ...live, ...overrides }, db, async (url, options) => {
    const body = options.body && JSON.parse(options.body);
    if (url.includes('accounts:lookup')) {
      return Response.json({ users: [{ localId: body.idToken, disabled: body.idToken === 'disabled' }] });
    }
    return Response.json(await provider(url, body));
  }, couponSeeds);
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(() => { server.close(); db.close(); });
  const call = async (action, uid = 'learner', token = 'action-1', reference = '', mode = 'live', headers = {}) => {
    const response = await fetch('http://127.0.0.1:' + server.address().port + '/api/billing/' + action, {
      method: 'POST', headers: { Authorization: 'Bearer ' + uid, 'X-Usage-Id': token, 'X-Subscription': reference, 'X-Lernigo-Mode': mode, ...headers },
    });
    return { status: response.status, ...await response.json() };
  };
  call.webhook = async (event, payload, secret = live.RAZORPAY_WEBHOOK_SECRET) => {
    const body = JSON.stringify({ event, payload });
    const signature = createHmac('sha256', secret).update(body).digest('hex');
    const response = await fetch('http://127.0.0.1:' + server.address().port + '/api/billing/webhook', {
      method: 'POST', body, headers: { 'X-Razorpay-Signature': signature },
    });
    return response.status;
  };
  return call;
}

test('Free quotas are per account, atomic, retry-safe and roll over at midnight IST', async t => {
  const call = await fixture(t);
  const midnight = Date.parse('2026-12-16T18:30:00Z');
  t.mock.method(Date, 'now', () => midnight - 1000);
  assert.equal((await call('status', 'disabled')).status, 403);
  for (const resource of ['grammar', 'courses', 'tables', 'exam']) {
    assert.equal((await call(resource)).status, 403);
  }
  const answers = await Promise.all(Array.from({ length: 22 }, (_, i) => call('practice', 'learner', 'answer-' + i)));
  assert.equal(answers.filter(item => item.status === 429).length, 2);
  assert.equal((await call('practice', 'other')).usage.practice, 1);
  for (let i = 0; i < 5; i++) assert.equal((await call('game', 'learner', 'ABC234:' + i)).status, 200);
  assert.equal((await call('game', 'learner', 'ABC234:4')).usage.game, 5);
  const denied = await call('game', 'learner', 'XYZ234:0');
  assert.equal(denied.status, 429);
  assert.deepEqual(denied.usage, { practice: 20, game: 5, resetAt: midnight / 1000 });
  t.mock.method(Date, 'now', () => midnight);
  assert.equal((await call('game', 'learner', 'ABC234:4')).usage.game, 0);
  assert.equal((await call('practice', 'learner', 'new-answer')).usage.practice, 1);
});

test('checkout verification binds the signed payment to the stored subscription without granting access', async t => {
  const call = await fixture(t, url => url.includes('/plans/')
    ? { id: 'plan_monthly', period: 'monthly', interval: 1, item: { amount: 9900, currency: 'INR' } }
    : { id: 'sub_first', status: 'created', plan_id: 'plan_monthly', quantity: 1, short_url: 'https://rzp.io/fixture' });
  const checkout = await call('monthly');
  assert.equal(checkout.keyId, live.RAZORPAY_KEY_ID);
  assert.equal(checkout.subscriptionId, 'sub_first');
  const signature = createHmac('sha256', live.RAZORPAY_KEY_SECRET).update('pay_one|sub_first').digest('hex');
  const verify = (uid, id, payment = 'pay_one', mac = signature) => call('verify', uid, '', id, 'live', {
    'X-Razorpay-Payment-Id': payment, 'X-Razorpay-Signature': mac,
  });
  assert.equal((await verify('other', 'sub_first')).status, 403);
  assert.equal((await verify('learner', 'sub_second')).status, 403);
  assert.equal((await verify('learner', 'sub_first', 'pay_two')).status, 403);
  assert.equal((await verify('learner', 'sub_first', 'pay_one', 'bad')).status, 403);
  assert.deepEqual(await verify('learner', 'sub_first'), { status: 200, subscriptionId: 'sub_first' });
  assert.equal((await call('grammar')).status, 403);
});

test('live access ignores test rows, binds checkout to UID and retains paid time on scheduled cancellation', async t => {
  const db = new DatabaseSync(':memory:');
  db.exec("CREATE TABLE subscriptions (uid TEXT PRIMARY KEY, term TEXT, id TEXT, reserved INTEGER); INSERT INTO subscriptions VALUES ('learner', 'monthly', 'sub_test', 1)");
  let checkout;
  let cancels = 0;
  let creates = 0;
  const call = await fixture(t, (url, body) => {
    if (url.endsWith('/plans/plan_monthly')) {
      return { id: 'plan_monthly', period: 'monthly', interval: 1, item: { amount: 9900, currency: 'INR' } };
    }
    if (url.endsWith('/subscriptions')) {
      creates++;
      checkout = { ...body, id: 'sub_paid', status: 'created', short_url: 'https://rzp.io/abc' };
    }
    if (url.endsWith('/cancel')) {
      assert.equal(body.cancel_at_cycle_end, true);
      cancels++;
    }
    return checkout;
  }, db);
  assert.equal((await call('status')).state, 'free');
  assert.equal((await call('monthly', 'learner', '', '', 'test')).status, 409);
  await Promise.all([call('monthly'), call('monthly')]);
  assert.equal(creates, 1);
  assert.equal((await call('status', 'other')).state, 'free');
  Object.assign(checkout, { status: 'active', current_end: Math.floor(Date.now() / 1000) + 600, paid_count: 1 });
  assert.equal((await call('cancel', 'learner', '', 'sub_paid:created')).status, 409);
  assert.equal((await call('status')).state, 'active');
  assert.ok((await call('grammar')).b1.length);
  assert.equal((await call('practice')).usage.practice, 0);
  for (let i = 0; i < 2; i++) assert.equal((await call('cancel', 'learner', '', 'sub_paid:active')).ending, true);
  assert.equal(cancels, 1);
  const payload = { subscription: { entity: checkout }, payment: { entity: { id: 'pay_one', refund_status: 'full' } } };
  assert.equal(await call.webhook('refund.processed', payload, 'other-secret'), 403);
  assert.equal(await call.webhook('refund.processed', payload), 200);
  assert.equal(await call.webhook('subscription.charged', payload), 200);
  assert.equal(await call.webhook('subscription.charged', payload), 200);
  assert.equal((await call('status')).state, 'reversed');
  assert.equal((await call('grammar')).status, 403);
  checkout.status = 'cancelled';
  assert.equal((await call('status')).state, 'free');
  assert.equal((await call('grammar')).status, 403);
});

const couponFixtures = [
  { digest: couponDigest('TESTFREE'), percent: 100 },
  { digest: couponDigest('TESTSAVE45'), percent: 45 },
  { digest: couponDigest('TESTSECOND'), percent: 45 },
];
const couponHeaders = (code, term = 'monthly') => ({ 'X-Coupon-Code': code, 'X-Coupon-Term': term });

test('launch seed contains exactly 109 distinct digests and calendar expiry clamps month ends', () => {
  assert.equal(seeds.filter(row => row.percent === 100).length, 10);
  assert.equal(seeds.filter(row => row.percent === 45).length, 99);
  assert.equal(new Set(seeds.map(row => row.digest)).size, 109);
  const start = Date.parse('2027-01-31T12:00:00Z') / 1000;
  assert.equal(couponEnd(start, 'monthly'), Date.parse('2027-02-28T12:00:00Z') / 1000);
});

test('complimentary code redeems atomically, unlocks resources, expires and cannot be reused', async t => {
  const db = new DatabaseSync(':memory:');
  const now = Date.parse('2027-01-31T12:00:00Z');
  t.mock.method(Date, 'now', () => now);
  const call = await fixture(t, () => { throw Error('No Razorpay call expected'); }, db, {}, couponFixtures);
  const headers = couponHeaders('testfree');
  assert.equal((await call('coupon', 'learner', '', '', 'test', headers)).status, 409);
  assert.equal((await call('coupon', 'learner', '', '', 'live', headers)).amount, 0);
  assert.equal((await call('coupon', 'learner', '', '', 'live', couponHeaders('TESTSAVE45'))).status, 400);
  const results = await Promise.all(['learner', 'other'].map(uid => call('monthly', uid, '', '', 'live', headers)));
  assert.equal(results.filter(row => row.state === 'active').length, 1);
  assert.equal(results.filter(row => row.status === 400).length, 1);
  const uid = results[0].state === 'active' ? 'learner' : 'other';
  const plan = await call('status', uid);
  assert.equal(plan.until, couponEnd(now/1000, 'monthly'));
  assert.equal(plan.source, 'coupon');
  assert.equal((await call('grammar', uid)).status, 200);
  assert.equal((await call('coupon', 'third', '', '', 'live', headers)).status, 400);
  t.mock.method(Date, 'now', () => plan.until * 1000 + 1000);
  assert.equal((await call('status', uid)).state, 'free');
  assert.equal((await call('grammar', uid)).status, 403);
  assert.equal((await call('monthly', uid, '', '', 'live', headers)).status, 400);
  assert.equal(db.prepare('SELECT COUNT(*) n FROM live_coupons WHERE redeemed IS NOT NULL').get().n, 1);
});

test('45% coupon reserves one checkout, releases unpaid cancellation, and is consumed only on a paid cycle', async t => {
  let created = 0;
  const subs = new Map();
  let omitOffer = false;
  const db = new DatabaseSync(':memory:');
  const call = await fixture(t, (url, body) => {
    if (url.includes('/plans/')) {
      const term = url.split('/').at(-1).slice(5);
      return { id: 'plan_' + term, period: term, interval: 1, item: { amount: term === 'monthly' ? 9900 : 79900, currency: 'INR' } };
    }
    if (url.endsWith('/subscriptions')) {
      assert.equal(body.offer_id, 'offer_launch');
      const id = 'sub_' + ++created;
      const row = { ...body, ...(omitOffer ? { offer_id: null } : {}), id, status: 'created', short_url: 'https://rzp.io/launch', paid_count: 0 };
      subs.set(id, row);
      return row;
    }
    const id = url.match(/subscriptions\/(sub_\d+)/)[1];
    const sub = subs.get(id);
    if (url.endsWith('/cancel')) sub.status = 'cancelled';
    return sub;
  }, db, { RAZORPAY_COUPON_45_OFFER: 'offer_launch' }, couponFixtures);
  const headers = couponHeaders('TESTSAVE45', 'yearly');
  assert.equal((await call('coupon', 'learner', '', '', 'live', headers)).amount, 43945);
  assert.equal((await call('coupon', 'learner', '', '', 'live', couponHeaders('TESTSAVE45'))).amount, 5445);
  const checkout = await call('yearly', 'learner', '', '', 'live', headers);
  assert.equal(checkout.state, 'checkout');
  assert.equal(checkout.firstAmount, 43945);
  assert.equal((await call('yearly', 'other', '', '', 'live', headers)).status, 400);
  assert.equal((await call('grammar', 'learner')).status, 403);
  assert.equal((await call('cancel', 'learner', '', checkout.reference)).state, 'free');
  assert.equal((await call('coupon', 'other', '', '', 'live', headers)).status, 200);
  const second = await call('yearly', 'other', '', '', 'live', headers);
  const sub = subs.get(second.subscriptionId);
  assert.equal(sub.total_count, 2);
  sub.status = 'active';
  sub.paid_count = 1;
  sub.current_end = Math.floor(Date.now()/1000) + 3600;
  assert.equal((await call('status', 'other')).state, 'active');
  assert.equal((await call('status', 'other')).firstAmount, undefined);
  assert.equal((await call('coupon', 'another', '', '', 'live', headers)).status, 400);
  assert.equal(db.prepare('SELECT COUNT(*) n FROM live_coupons WHERE redeemed IS NOT NULL').get().n, 1);
  omitOffer = true;
  const missing = await call('monthly', 'learner', '', '', 'live', couponHeaders('TESTSECOND'));
  assert.equal(missing.state, 'pending');
  assert.equal(missing.url, undefined);
  assert.equal((await call('cancel', 'learner', '', missing.reference)).state, 'free');
});
