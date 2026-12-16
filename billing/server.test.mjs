import test from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { billingServer } from './server.mjs';

const env = {
  PRO_TEST_UID: 'owner', VITE_FIREBASE_API_KEY: 'fixture',
  RAZORPAY_KEY_ID: 'rzp_test_fixture', RAZORPAY_KEY_SECRET: 'fixture',
  RAZORPAY_MONTHLY_PLAN: 'plan_monthly', RAZORPAY_YEARLY_PLAN: 'plan_yearly',
};

test('live credentials are rejected', () => {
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
      { method: 'POST', headers: { Authorization: 'Bearer ' + uid } });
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
