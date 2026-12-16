#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
umask 077
mode=${1:-test}
config="$HOME/.config/lernigo/billing.env"
case "$mode" in
  test) ;;
  live) config="$HOME/.config/lernigo/billing-live.env" ;;
  *) echo "Usage: bash billing/start.sh [test|live]" >&2; exit 1 ;;
esac
name="lernigo-billing-$mode"
if [[ ! -f "$config" ]]; then
  mkdir -p "$(dirname "$config")"
  tester=""
  if [[ "$mode" == test ]]; then
    read -rp "Firebase Authentication UID of your test account: " tester
    [[ -n "$tester" && "$tester" != *@* ]] || { echo "Enter the Firebase UID." >&2; exit 1; }
  fi
  read -rp "Razorpay $mode Key ID: " key
  read -rsp "Razorpay $mode Key Secret (hidden): " secret
  echo
  read -rp "Monthly $mode plan ID (INR 99): " monthly
  read -rp "Yearly $mode plan ID (INR 799): " yearly
  webhook=""
  if [[ "$mode" == live ]]; then
    read -rsp "Live webhook secret (hidden, separate from API secret): " webhook
    echo
    [[ -n "$webhook" && "$webhook" != "$secret" ]] || { echo "Set a dedicated webhook secret." >&2; exit 1; }
  fi
  if [[ "$key" != rzp_${mode}_* || -z "$secret" || "$monthly" != plan_* || "$yearly" != plan_* || "$monthly" == "$yearly" ]]; then
    echo "Check credentials and plans for $mode." >&2
    exit 1
  fi
  cat > "$config" <<SETTINGS
PRO_TEST_UID=$tester
RAZORPAY_KEY_ID=$key
RAZORPAY_KEY_SECRET=$secret
RAZORPAY_WEBHOOK_SECRET=$webhook
RAZORPAY_MONTHLY_PLAN=$monthly
RAZORPAY_YEARLY_PLAN=$yearly
SETTINGS
fi
chmod 600 "$config"
VITE_FIREBASE_API_KEY="$(sed -n 's/^VITE_FIREBASE_API_KEY=//p' .env.production)"
export VITE_FIREBASE_API_KEY
[[ -n "$VITE_FIREBASE_API_KEY" ]] || { echo "Missing Firebase web API key." >&2; exit 1; }

# Stage the service on a temporary loopback port. Validate both plans before switching.
image=node:24-bookworm-slim
options=(--env-file "$config" --env "BILLING_MODE=$mode" --env VITE_FIREBASE_API_KEY
  --mount "type=bind,src=$PWD/billing,dst=/app,readonly"
  --mount "type=bind,src=$PWD/src/data,dst=/src/data,readonly"
  --mount "type=volume,src=$name,dst=/data")
probe() {
  local code
  for attempt in {1..18}; do
    code=$(curl --max-time 2 -s -X POST "http://$1/api/billing/status" -o /dev/null -w '%{http_code}' || true)
    if [[ "$code" == 403 ]]; then return 0; fi
    sleep 1
  done
  return 1
}
candidate=$(docker run -d "${options[@]}" -p 127.0.0.1::8091 "$image" node /app/server.mjs)
trap 'docker rm -f "$candidate" >/dev/null 2>&1 || true' EXIT
if ! probe "$(docker port "$candidate" 8091/tcp)"; then
  docker logs --tail 10 "$candidate"
  echo "Check the credentials and plan IDs in $config" >&2
  exit 1
fi
docker rm -f "$candidate" >/dev/null
trap - EXIT

old=""
if docker container inspect "$name" >/dev/null 2>&1; then
  old="$name"
elif [[ "$mode" == live ]] && docker container inspect lernigo-billing-test >/dev/null 2>&1; then
  old=lernigo-billing-test
fi
backup="$name-previous-$$"
if [[ -n "$old" ]]; then
  docker stop "$old" >/dev/null
  docker rename "$old" "$backup" || { docker start "$old"; exit 1; }
fi
if docker run -d --name "$name" --restart unless-stopped "${options[@]}" \
    -p 127.0.0.1:8091:8091 "$image" node /app/server.mjs && probe 127.0.0.1:8091; then
  if [[ -n "$old" ]]; then docker rm "$backup" >/dev/null; fi
  echo "Lernigo billing ready ($mode)."
else
  docker rm -f "$name" >/dev/null 2>&1 || true
  if [[ -n "$old" ]]; then
    docker rename "$backup" "$old"
    docker start "$old"
  fi
  exit 1
fi
