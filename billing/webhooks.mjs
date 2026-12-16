import { createHmac, timingSafeEqual } from 'node:crypto';

// Events invalidate access. Only a server-to-server subscription lookup can grant it.
export function paymentEvents(db, secret, invalidate) {
  db.exec(`CREATE TABLE IF NOT EXISTS charges (payment TEXT PRIMARY KEY, subscription TEXT, cycle INTEGER);
    CREATE INDEX IF NOT EXISTS subscription_cycle ON charges(subscription, cycle);
    CREATE TABLE IF NOT EXISTS reversals (payment TEXT PRIMARY KEY);`);
  const reversed = db.prepare(`SELECT 1 FROM charges JOIN reversals USING (payment)
    WHERE subscription=? AND cycle=?`);
  const charge = db.prepare('INSERT OR IGNORE INTO charges VALUES (?, ?, ?)');
  const reverse = db.prepare('INSERT OR IGNORE INTO reversals VALUES (?)');

  async function receive(req) {
    const signature = req.headers['x-razorpay-signature'];
    if (!secret || !/^[0-9a-f]{64}$/i.test(signature ?? '')) return 403;
    const chunks = [];
    let size = 0;
    for await (const chunk of req) {
      size += chunk.length;
      if (size > 256 * 1024) return 413;
      chunks.push(chunk);
    }
    const raw = Buffer.concat(chunks);
    const digest = createHmac('sha256', secret).update(raw).digest();
    if (!timingSafeEqual(digest, Buffer.from(signature, 'hex'))) return 403;
    const { event, payload } = JSON.parse(raw);
    const sub = payload.subscription?.entity;
    const payment = payload.payment?.entity;
    if (event === 'subscription.charged') {
      if (!payment?.id || !sub?.id || !Number.isInteger(sub.paid_count)) return 400;
      charge.run(payment.id, sub.id, sub.paid_count);
    }
    // A refund may arrive before the matching charge. Store only the provider identifiers.
    if (event === 'refund.processed' && payment?.refund_status === 'full') reverse.run(payment.id);
    if (event === 'payment.dispute.lost') {
      const id = payload.dispute?.entity?.payment_id ?? payment?.id;
      if (!id) return 400;
      reverse.run(id);
    }
    invalidate();
    return 200;
  }
  return { receive, reversed: sub => !!reversed.get(sub.id, sub.paid_count) };
}
