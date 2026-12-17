# Lernigo Pro on the VPS

The Node 24 service verifies each Firebase ID token, checks Razorpay subscriptions and serves the paid study data. Nginx proxies the API on the same origin as the web app. Run one billing service per environment with its persistent SQLite volume.

## Live rollout

1. In Razorpay Live Mode confirm the website and Subscriptions access. Prepare two plans with interval 1, monthly at ₹99 (9900 paise) and yearly at ₹799 (79900 paise). Generate live API credentials. Keep credentials on the VPS outside Git and Vite.
2. Pick a separate random webhook secret. Configure the live endpoint `https://lernigo.onlylabs.in/api/billing/webhook` with this secret and select `subscription.charged`, `subscription.cancelled`, `subscription.completed`, `subscription.halted`, `subscription.paused`, `refund.processed` and `payment.dispute.lost`. The service checks the signature against the raw request body.
3. Keep the existing HTTPS proxy for the entire billing path. If adding it, put this block in the TLS server for lernigo.onlylabs.in, then run `nginx -t` before reloading Nginx.

```nginx
location ^~ /api/billing/ {
    proxy_pass http://127.0.0.1:8091;
    proxy_set_header Authorization $http_authorization;
    proxy_cache off;
}
```

4. After merging, run the following from the VPS. The rules update permits A2 multiplayer rooms. The existing frontend build reads the Firebase web key from `.env.production`. The billing script prompts for the live key ID, API secret, monthly and yearly live plan IDs and webhook secret on first run.

```bash
cd ~/lernigo
git pull --ff-only origin main &&
  firebase deploy --only firestore:rules --project lernigo-1 &&
  bash billing/start.sh live &&
  bash build.sh
```

5. Check that the unauthenticated request below returns HTTP 403. Sign in at [Lernigo](https://lernigo.onlylabs.in/#pro) and confirm the price and cadence on both options. Confirming a live mandate authorizes real payments.

```bash
curl -sS -o /dev/null -w '%{http_code}\n' -X POST https://lernigo.onlylabs.in/api/billing/status
```

The launcher checks both prices and periods on a temporary loopback port before replacing the sandbox. It restores the previous container on startup failure. Re-run `bash billing/start.sh live` after billing code or credential changes. Configuration lives at `~/.config/lernigo/billing-live.env` with mode 600. Back up the Docker volume `lernigo-billing-live` with a consistent SQLite snapshot. It links learner UIDs to subscriptions and stores usage and reversal records. Keep the plan IDs stable for existing subscribers.

## Access and payment lifecycle

- Free accounts have 20 vocabulary answers and 5 games per day across levels. Limits reset at midnight in India. A started match counts once per account, including re-entry. A guest gets five introductory cards. Reading stays open.
- Pro includes unlimited practice and games, ad-free study, Learn, exam prep, Cheat sheet and Progress. Billing serves the lesson, exam and grammar material only to verified subscribers. The app controls the Progress view and calls the meter before recording answers and playing matches. Firestore still allows signed-in users to access their own records and participate directly in game rooms. The meter applies to the Lernigo client. The repository itself contains course source data.
- Monthly plans allow up to 12 payments and annual plans up to 2. Razorpay hosts checkout. Each account has one durable checkout reservation. If creation times out the server waits for the link expiry plus a safety margin. Check the dashboard for a pending subscription before retrying.
- The app refreshes on sign-in, return to the tab, every five minutes and at expiry. A status check fetches the subscription from Razorpay. Paid access requires a paid cycle and a future end date. Rapid resource and usage requests can reuse that verification for up to 60 seconds.
- Cancellation of active subscriptions stops renewal at cycle end. Unpaid checkouts can be discarded. Verified full refunds and lost disputes block access for the matching charge cycle. Duplicate and reordered webhook deliveries are safe. Monitor webhook delivery in Razorpay and replay missed events, including the matching charge. Partial refunds leave access in place.

## Sandbox

Run `bash billing/start.sh test` on a staging host. It uses `~/.config/lernigo/billing.env` and the separate `lernigo-billing-test` volume. Only the configured Firebase UID can subscribe in this mode. Set `RAZORPAY_WEBHOOK_SECRET` in that file to test webhook deliveries. Use `node --test billing/*.test.mjs src/*.test.js` with Node 24 for local tests using provider fixtures.

## Single-use launch coupons

The launch batch includes 10 codes for lifetime Pro (100% off) and 99 codes for 45% off. Only SHA-256 digests are stored in Git. The private CSV contains the codes to distribute individually. The persistent billing volume records coupon reservations and redemptions, so restarting does not reset usage. Each Firebase account can redeem one launch coupon. A code can be used for either plan and has no expiration before redemption.

- 100%: lifetime complimentary Pro, without any payment, recurring mandate or expiry. Redeeming one of these codes directly grants permanent access to that account.
- 45%: ₹54.45 monthly or ₹439.45 yearly for the first payment, followed by the regular ₹99/month or ₹799/year renewal. The existing subscription cycle limits apply. The coupon is reserved on checkout creation and permanently consumed on a confirmed paid cycle. An unpaid checkout can be discarded to release the coupon.

### Configure the 45% offer (one time)

In Razorpay Live Mode, go to Subscriptions → Create New Offer → Offers on Subscriptions. Create a regular subscription offer with:
- Redemption type: Single Use (first cycle), percentage discount 45%, no maximum discount cap below ₹359.55.
- Applicable payment methods: all supported methods (card and UPI).
- Do not enable generic or personalised coupon codes in Razorpay. Lernigo validates the private codes and attaches the offer itself.
- Availability: set the campaign dates to cover the desired distribution period. On payment failure choose **Do not allow the payment to go through** so a coupon checkout cannot silently charge full price.
- If the dashboard supports maximum uses, set 99. Keep the offer unavailable for unrelated checkouts.

Copy its `offer_...` ID into `~/.config/lernigo/billing-live.env` as `RAZORPAY_COUPON_45_OFFER=offer_...`. If an offer is not configured, 45% codes are unavailable. The 100% codes work independently. Use a separate test-mode offer ID in the test configuration to test without charging real money.

After merging:

```bash
cd ~/lernigo
git pull --ff-only origin main &&
  bash billing/start.sh live &&
  bash build.sh
```

Check the selected first-payment amount on Razorpay Checkout before confirming the mandate. Coupons do not change existing subscriptions. Keep the coupon CSV private and preserve the persistent billing volume.
