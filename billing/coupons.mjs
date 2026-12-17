import { createHash } from 'node:crypto';
import seeds from './coupon-seeds.json' with { type: 'json' };

export const couponDigest = code => createHash('sha256').update(code.trim().toUpperCase()).digest('hex');

// Calendar periods start at redemption. Clamp dates such as January 31 to
// the last day of the destination month, preserving the time of day.
export function couponEnd(now, term) {
  const date = new Date(now * 1000);
  const day = date.getUTCDate();
  date.setUTCDate(1);
  date.setUTCMonth(date.getUTCMonth() + (term === 'monthly' ? 1 : 12));
  const last = new Date(date);
  last.setUTCMonth(last.getUTCMonth() + 1, 0);
  date.setUTCDate(Math.min(day, last.getUTCDate()));
  return Math.floor(date.getTime() / 1000);
}

export function coupons(db, mode, initial = seeds) {
  const table = mode === 'live' ? 'live_coupons' : 'test_coupons';
  db.exec(`CREATE TABLE IF NOT EXISTS ${table} (
    digest TEXT PRIMARY KEY, percent INTEGER NOT NULL CHECK(percent IN (45,100)),
    uid TEXT UNIQUE, term TEXT, offer TEXT, redeemed INTEGER, until INTEGER
  )`);
  const insert = db.prepare(`INSERT OR IGNORE INTO ${table} (digest,percent) VALUES (?,?)`);
  db.exec('BEGIN IMMEDIATE');
  try {
    for (const { digest, percent } of initial) insert.run(digest, percent);
    db.exec('COMMIT');
  } catch (err) {
    db.exec('ROLLBACK');
    throw err;
  }
  const byCode = db.prepare(`SELECT * FROM ${table} WHERE digest=?`);
  const byUser = db.prepare(`SELECT * FROM ${table} WHERE uid=?`);
  const claim = db.prepare(`UPDATE ${table} SET uid=?, term=?, offer=?, redeemed=?, until=?
    WHERE digest=? AND uid IS NULL`);
  const release = db.prepare(`UPDATE ${table} SET uid=NULL, term=NULL, offer=NULL
    WHERE uid=? AND redeemed IS NULL`);
  const consume = db.prepare(`UPDATE ${table} SET redeemed=? WHERE uid=? AND redeemed IS NULL`);

  return {
    available(code, uid) {
      if (typeof code !== 'string' || !/^[A-Z0-9_-]{4,40}$/i.test(code.trim()) || byUser.get(uid)) return null;
      const row = byCode.get(couponDigest(code));
      return row && !row.uid ? row : null;
    },
    forUser: uid => byUser.get(uid),
    claim: (row, uid, term, offer, now) => claim.run(uid, term, offer,
      row.percent === 100 ? now : null, row.percent === 100 ? couponEnd(now, term) : null, row.digest).changes === 1,
    release: uid => release.run(uid),
    consume: (uid, now) => consume.run(now, uid),
  };
}
