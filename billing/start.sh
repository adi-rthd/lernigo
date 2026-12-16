#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
umask 077
config="$HOME/.config/lernigo/billing.env"
if [[ ! -f "$config" ]]; then
  mkdir -p "$(dirname "$config")"
  read -rp "Firebase Authentication UID of your test account: " tester
  read -rp "Razorpay Test Key ID: " key
  read -rsp "Razorpay Test Key Secret (hidden): " secret
  echo
  read -rp "Monthly test plan ID (INR 99): " monthly
  read -rp "Yearly test plan ID (INR 799): " yearly
  if [[ -z "$tester" || "$key" != rzp_test_* || -z "$secret" || "$monthly" != plan_* || "$yearly" != plan_* || "$monthly" == "$yearly" ]]; then
    echo "Invalid test configuration." >&2
    exit 1
  fi
  cat > "$config" <<SETTINGS
PRO_TEST_UID=$tester
RAZORPAY_KEY_ID=$key
RAZORPAY_KEY_SECRET=$secret
RAZORPAY_MONTHLY_PLAN=$monthly
RAZORPAY_YEARLY_PLAN=$yearly
SETTINGS
fi

VITE_FIREBASE_API_KEY="$(sed -n 's/^VITE_FIREBASE_API_KEY=//p' .env.production)"
export VITE_FIREBASE_API_KEY
[[ -n "$VITE_FIREBASE_API_KEY" ]] || { echo "Missing Firebase web API key." >&2; exit 1; }

docker run -d --name lernigo-billing-test --restart unless-stopped \
  --env-file "$config" --env VITE_FIREBASE_API_KEY \
  --mount "type=bind,src=$PWD/billing,dst=/app,readonly" \
  --mount type=volume,src=lernigo-billing-test,dst=/data \
  -p 127.0.0.1:8091:8091 node:24-bookworm-slim node /app/server.mjs

curl --retry 6 --retry-all-errors --retry-delay 1 --max-time 3 -sS \
  -X POST http://127.0.0.1:8091/api/billing/status -o /dev/null -w 'Billing access check (expect 403): %{http_code}\n'
