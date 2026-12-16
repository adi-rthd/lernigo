# Lernigo Pro test setup

This is a single-account Razorpay sandbox. It rejects live keys. The only included benefit is ad-free study. Test subscriptions have a fixed maximum of 12 monthly or two annual payments and can be ended immediately from the preview.

1. Switch Razorpay to Test Mode. Create two subscription plans with interval 1, one monthly at ₹99 (9900 paise), one yearly at ₹799 (79900 paise). Copy both plan IDs and generate test API credentials. Get your learner UID from Firebase Authentication in the Lernigo project.
2. On the VPS, from the updated repository, run `bash billing/start.sh`. Enter the details at the prompts. The script reads the existing Firebase web key from .env.production. Keep the Razorpay credentials in the private file ~/.config/lernigo/billing.env outside the build context. The API binds to localhost on port 8091. An unauthenticated status check should return 403.
3. In the existing HTTPS Nginx server block for lernigo.onlylabs.in, alongside the frontend location, add

```nginx
location ^~ /api/billing/ {
    proxy_pass http://127.0.0.1:8091;
    proxy_set_header Authorization $http_authorization;
    proxy_cache off;
}
```

4. Run `nginx -t && systemctl reload nginx`, then run the existing frontend deployment with `bash build.sh`. Open https://lernigo.onlylabs.in/#pro while signed in with the chosen test account.
5. Choose a plan and open the hosted checkout. Use Razorpay test details. Return and refresh the status. Verify the payment in the test dashboard, check Learn for ad-free access, then cancel from #pro and verify ads return. Repeat with the second plan.

The service checks Firebase identity and reads subscription status from Razorpay. It requires an active subscription with a paid cycle and a future period end. It refreshes on focus and every five minutes during the preview. A new browser must visit #pro once to enable checks. The Docker volume persists subscription IDs across container replacements. Keep it attached to the same test account and plan configuration.

For a server code or credential update, edit the private file as needed, remove only the test container with `docker rm -f lernigo-billing-test`, then rerun `bash billing/start.sh`. If creation fails after submission, inspect Razorpay Test Mode for an existing subscription before retrying. Check credentials, plan amounts and Firebase key restrictions if verification fails.

Public billing requires a separate release with multi-account entitlements, payment lifecycle reconciliation including refunds and disputes, published terms and approved renewal and cancellation behavior.
