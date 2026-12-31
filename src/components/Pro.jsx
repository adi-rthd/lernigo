import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import Berlin from './Berlin.jsx';

export const Membership = createContext(null);
const prices = { monthly: '₹99', yearly: '₹799' };
const formatAmount = paise => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 0, maximumFractionDigits: 2 }).format(paise / 100);
const dates = new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium', timeZone: 'Asia/Kolkata' });

async function request(user, action, headers, signal) {
  const token = await user.getIdToken();
  return fetch('/api/billing/' + action, {
    method: 'POST', headers: { ...headers, Authorization: 'Bearer ' + token },
    signal: AbortSignal.any([signal, AbortSignal.timeout(32000)]), redirect: 'error',
  });
}

export function usePro(user) {
  const [result, setResult] = useState(null);
  const [receipt, setReceipt] = useState(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  const [couponError, setCouponError] = useState('');
  const running = useRef(false);
  const session = useRef(null);
  const billing = user && result?.uid === user.uid ? result : null;

  // The checkout may have started on a gated lesson that disappears on activation.
  function finishCheckout(response, mode) {
    if (session.current?.signal.aborted || !user) return;
    setReceipt({ uid: user.uid, mode, response });
    location.hash = 'pro';
    window.scrollTo(0, 0);
  }

  // Keep the submitted checkout receipt when navigating within this session.
  // Only a confirmed payment or a change of account clears it.

  const check = useCallback(async (action = 'status', headers = {}, onResult) => {
    const controller = session.current;
    const metered = action === 'practice' || action === 'game';
    if (!user || !controller || (!metered && running.current)) return false;
    if (!metered) {
      running.current = true;
      setPending(true);
      setCouponError('');
    }
    try {
      const response = await request(user, action, headers, controller.signal);
      if (response.status === 409) throw new Error('Your subscription changed. Refresh your status before continuing.');
      const data = await response.json();
      if (!controller.signal.aborted && response.status === 400 && data.couponError) {
        setCouponError(data.couponError);
        return false;
      }
      if (!response.ok && response.status !== 429) throw new Error();
      if (controller.signal.aborted || !data.usage) return false;
      setError('');
      setResult({ ...data, uid: user.uid });
      if (data.source === 'coupon' && ['monthly', 'yearly'].includes(action)) {
        location.hash = 'pro';
        window.scrollTo(0, 0);
      }
      onResult?.(data);
      return response.ok;
    } catch (err) {
      if (!controller.signal.aborted) {
        setError(err.message.startsWith('Your subscription') ? err.message : 'We couldn’t verify your plan. Please try again.');
      }
      return false;
    } finally {
      if (!metered && !controller.signal.aborted) {
        running.current = false;
        setPending(false);
      }
    }
  }, [user]);

  useEffect(() => {
    const controller = new AbortController();
    session.current = controller;
    running.current = false;
    setPending(false);
    setResult(null);
    setReceipt(null);
    setError('');
    setCouponError('');
    if (!user) return;
    const refresh = () => { if (!document.hidden) void check(); };
    void check();
    window.addEventListener('focus', refresh);
    document.addEventListener('visibilitychange', refresh);
    const timer = window.setInterval(refresh, 300000);
    return () => {
      controller.abort();
      window.removeEventListener('focus', refresh);
      document.removeEventListener('visibilitychange', refresh);
      window.clearInterval(timer);
    };
  }, [check, user]);

  useEffect(() => {
    if (!billing) return;
    const next = Math.min(billing.usage.resetAt, billing.until ?? Infinity) * 1000;
    const timer = setTimeout(() => {
      setResult(current => current === billing ? null : current);
      void check();
    }, Math.max(1000, next - Date.now() + 500));
    return () => clearTimeout(timer);
  }, [billing, check]);

  const consume = useCallback((kind, id) => check(kind, { 'X-Usage-Id': id }), [check]);
  const active = billing?.state === 'active' && (billing.lifetime === true || billing.until * 1000 > Date.now());
  const full = kind => Boolean(billing && !active && billing.usage[kind] >= billing.limits[kind]);
  const label = active ? 'Pro' : user && !billing ? (error ? 'Offline' : '…') : 'Free';
  return { user, billing, active, check, pending, error, couponError, consume, full, label, finishCheckout,
    receipt: receipt?.uid === user?.uid ? receipt : null, clearReceipt: () => setReceipt(null) };
}

export function PlanBadge() {
  const { label, active } = useContext(Membership);
  return <span className="plan-badge" data-pro={active}>{label}</span>;
}

export function CheckStatus() {
  const { check, error, pending } = useContext(Membership);
  return <div className="plan-status" role="status">
    {error || 'Checking your plan…'}
    {error && <button className="outline small" disabled={pending} onClick={() => check()}>Try again</button>}
  </div>;
}

export function Allowance({ kind }) {
  const { billing, active, user, error } = useContext(Membership);
  if (!user) return null;
  if (error || !billing) return <CheckStatus />;
  if (active) return null;
  return <div className="allowance">
    <span><strong>{billing.usage[kind]} / {billing.limits[kind]}</strong> {kind === 'game' ? 'games' : 'answers'} today</span>
    <a href="#pro">Upgrade</a>
  </div>;
}

export function Limit({ kind }) {
  const { billing } = useContext(Membership);
  return <div className="panel limit" role="status">
    <h2>You’ve used all {billing.limits[kind]} {kind === 'game' ? 'games' : 'answers'} for today</h2>
    <p>Your Free allowance resets at midnight IST.</p>
    <div className="end-actions"><a className="primary" href="#pro">Get unlimited practice</a>
      <a className="outline" href="#read">Read a story</a></div>
  </div>;
}

export function PlanSummary() {
  const { billing, active, user, error } = useContext(Membership);
  return <section className="plan-summary panel">
    <div className="session-line"><h2>Membership</h2><PlanBadge /></div>
    {user && (!billing || error) ? <CheckStatus /> : active ? <>
      {billing.lifetime ? <><p>Lifetime Pro · ₹0</p><p>No expiry or renewal.</p></> : <>
        <p>{billing.source === 'coupon' ? 'Complimentary Pro' : prices[billing.term]} · {billing.term}</p>
        <p>{billing.ending ? 'Access ends' : 'Current period ends'} {dates.format(billing.until * 1000)}</p>
      </>}
    </> : <>
      {billing && ['practice', 'game'].map(kind => <div key={kind} className="usage-row">
        <div className="session-line"><span>{kind === 'game' ? 'Games' : 'Practice answers'}</span>
          <strong>{billing.usage[kind]} / {billing.limits[kind]}</strong></div>
        <progress aria-label={kind + ' used today'} value={billing.usage[kind]} max={billing.limits[kind]} />
      </div>)}
      <p>{billing ? 'Daily limits reset at midnight IST.' : 'Read for free. Sign in for 20 answers and five games a day.'}</p>
    </>}
    <a className={active ? 'outline' : 'primary'} href="#pro">{active || billing?.term ? 'Manage subscription' : 'Compare plans'}</a>
  </section>;
}

// Paid lesson data is fetched only after the server confirms access for this session.
export function Resource({ name, children }) {
  const { user, check } = useContext(Membership);
  const [data, setData] = useState(null);
  const [failed, setFailed] = useState(false);
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    setFailed(false);
    request(user, name, {}, controller.signal).then(async response => {
      if (response.status === 403) void check();
      if (!response.ok) throw new Error();
      const value = await response.json();
      if (!controller.signal.aborted) setData({ name, user, value });
    }).catch(() => { if (!controller.signal.aborted) setFailed(true); });
    return () => controller.abort();
  }, [name, user, check, retry]);
  if (data?.user === user && data.name === name) return children(data.value);
  if (failed) return <div className="plan-status" role="alert">Couldn’t load this section.
    <button className="outline" onClick={() => setRetry(n => n + 1)}>Try again</button></div>;
  return <p className="plan-status" role="status">Opening your study materials…</p>;
}

let checkoutScript;
function loadCheckout() {
  if (window.Razorpay) return Promise.resolve(window.Razorpay);
  if (!checkoutScript) {
    checkoutScript = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      const fail = () => {
        clearTimeout(timeout);
        script.remove();
        checkoutScript = null;
        reject(new Error('Razorpay unavailable'));
      };
      const timeout = setTimeout(fail, 15000);
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => {
        clearTimeout(timeout);
        if (window.Razorpay) resolve(window.Razorpay);
        else fail();
      };
      script.onerror = fail;
      document.head.append(script);
    });
  }
  return checkoutScript;
}

function CheckoutButton({ billing, prepare, disabled = false }) {
  const { finishCheckout, pending } = useContext(Membership);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const button = useRef(null);

  async function openCheckout() {
    setLoading(true);
    try {
      const checkoutPlan = prepare ? await prepare() : billing;
      if (checkoutPlan?.state !== 'checkout') {
        setLoading(false);
        return;
      }
      const Razorpay = await loadCheckout();
      if (!button.current) return;
      const checkout = new Razorpay({
        key: checkoutPlan.keyId,
        subscription_id: checkoutPlan.subscriptionId,
        name: 'Lernigo',
        description: 'Lernigo Pro · ' + checkoutPlan.term,
        theme: { color: '#244B40' },
        handler: response => finishCheckout(response, checkoutPlan.mode),
        modal: { ondismiss: () => setLoading(false) },
      });
      checkout.open();
    } catch {
      setFailed(true);
      setLoading(false);
    }
  }

  if (!prepare && (failed || !billing.keyId || !billing.subscriptionId)) return <>
    <a className="primary" href={billing.url} target="_blank" rel="noopener noreferrer">Continue to Razorpay ↗</a>
    <p>Return to this tab after checkout to check your payment.</p>
  </>;
  return <button className="primary" ref={button} disabled={disabled || pending || loading} onClick={openCheckout}>
    {loading ? 'Opening Razorpay…' : 'Continue to Razorpay'}
  </button>;
}

function PaymentReturn({ receipt }) {
  const { user, billing, active, check, clearReceipt } = useContext(Membership);
  const [verified, setVerified] = useState(false);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const { razorpay_payment_id: payment, razorpay_subscription_id: id, razorpay_signature: signature } = receipt.response;
  const paid = verified && active && billing.mode === receipt.mode && billing.reference?.split(':')[0] === id;

  useEffect(() => {
    if (verified) return;
    const controller = new AbortController();
    async function verify() {
      try {
        const response = await request(user, 'verify', {
          'X-Razorpay-Payment-Id': payment, 'X-Subscription': id, 'X-Razorpay-Signature': signature,
          'X-Lernigo-Mode': receipt.mode,
        }, controller.signal);
        if (!response.ok || (await response.json()).subscriptionId !== id) throw new Error();
        if (!controller.signal.aborted) setVerified(true);
      } catch {
        if (!controller.signal.aborted) setFailed(true);
      }
    }
    void verify();
    return () => controller.abort();
  }, [user, payment, id, signature, receipt.mode, attempt, verified]);

  useEffect(() => {
    if (!verified || paid) return;
    let stopped = false;
    let timer;
    const delays = [1000, 2000, 4000, 8000, 15000];
    async function refresh() {
      await check();
      if (stopped) return;
      if (delays.length) timer = setTimeout(refresh, delays.shift());
      else setFailed(true);
    }
    void refresh();
    return () => { stopped = true; clearTimeout(timer); };
  }, [verified, paid, check, attempt]);

  const heading = paid ? 'Payment confirmed' : failed
    ? verified ? 'Awaiting subscription activation' : 'Payment verification unavailable'
    : verified ? 'Activating your subscription…' : 'Verifying your payment…';
  return <div className="plan-grid">
    <div className="journal-page"><Berlin /><div className="journal-lesson">
      <p className="journal-unit">Lernigo Pro</p>
      <h2>Make every lesson count.</h2>
      <p>Unlimited practice, games, grammar lessons and progress tracking.</p>
    </div></div>
    <section className="plan-card manage-plan" aria-label="Payment status">
      <div className="session-line">
        <h2>Lernigo Pro</h2>
        <span className="plan-badge" data-pro={paid}>{paid ? 'Active' : 'Pending'}</span>
      </div>
      <div className="cancel-box" role="status" aria-live="polite">
        <h2>{heading}</h2>
        {paid ? <p>Your Pro subscription is active.</p> : <p>{failed
          ? verified
            ? 'Your checkout was verified, but your Pro subscription is not active yet.'
            : 'We couldn’t verify your payment right now. This does not mean the payment failed.'
          : 'We’re checking your payment with Razorpay. Pro unlocks only after confirmation.'}</p>}
      </div>
      {paid ? <>
        <Welcome />
        <a className="primary" href="#learn" onClick={clearReceipt}>Start learning →</a>
        <button type="button" className="outline" onClick={clearReceipt}>Manage subscription</button>
      </> : <>
        <div className="session-line"><span>Current access</span><PlanBadge /></div>
        <p>Do not make another payment while this checkout is being verified.</p>
        <button type="button" className="primary" disabled={!failed}
          onClick={() => { setFailed(false); setAttempt(value => value + 1); }}>
          {failed ? 'Check payment again' : 'Checking payment…'}
        </button>
        <a className="outline" href="#home">Back to home</a>
      </>}
    </section>
  </div>;
}

function Welcome() {
  const [celebrating, setCelebrating] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => setCelebrating(false), 3500);
    return () => clearTimeout(timer);
  }, []);
  return <div className="payment-return" role="status">
    <strong>Willkommen! You’re now a Lernigo Pro member.</strong>
    {celebrating && <div className="pro-confetti" aria-hidden="true">
      {Array.from({ length: 84 }, (_, i) => <i key={i} style={{
        left: (i * 37 % 101) + '%',
        animationDelay: (i * 83 % 750) + 'ms',
        animationDuration: (1750 + i * 53 % 900) + 'ms',
        '--drift': (i * 43 % 180 - 90) + 'px',
      }} />)}
    </div>}
  </div>;
}

function ManagePlan({ billing, review, onReview, onBack }) {
  const { user, check, pending, active, error, couponError } = useContext(Membership);
  const [confirm, setConfirm] = useState('');
  const [coupon, setCoupon] = useState(null);
  const [couponBusy, setCouponBusy] = useState(false);
  const { state, term, ending, reference } = billing;
  const checkout = state === 'checkout';
  const period = term === 'monthly' ? 'month' : 'year';
  const lifetime = billing.lifetime || (review && coupon?.percent === 100);
  const firstAmount = review ? coupon?.amount : billing.firstAmount;
  const action = active || state === 'reversed' ? 'Cancel renewal' : checkout ? 'Discard checkout' : 'Cancel subscription';

  async function prepare() {
    let plan;
    await check(term, {
      'X-Lernigo-Mode': billing.mode,
      ...(coupon ? { 'X-Coupon-Code': coupon.code } : {}),
    }, data => {
      plan = data;
      if (data.state !== 'free') onBack();
    });
    return plan;
  }

  return <div className="plan-card manage-plan">
    <div className="session-line"><h2>Lernigo Pro</h2><PlanBadge /></div>
    <p className="plan-price">{review && coupon && <del className="coupon-original">{prices[term]}</del>} {billing.source === 'coupon' ? '₹0' : firstAmount != null ? formatAmount(firstAmount) : prices[term]} <small>{lifetime ? 'lifetime' : '/ ' + period}</small></p>
    {billing.source === 'coupon' && <p>100% coupon redeemed. {billing.lifetime ? 'Your lifetime Pro access is active. No payment or renewal required.' : 'Your free access ends automatically.'}</p>}
    {review && <>
      <CouponEntry {...{ user, billing, term, pending }} onBusy={setCouponBusy} onApplied={setCoupon} />
      {coupon && couponError && <p role="alert">{couponError}</p>}
      <p>{lifetime ? 'Lifetime Pro access. No payment details or renewal required.' :
        (coupon ? formatAmount(coupon.amount) + ' for the first payment, then ' : '') +
        prices[term] + ' per ' + period + (term === 'monthly' ? ' (up to 12 payments total).' : ' (up to 2 payments total).') +
        ' Cancel renewal anytime in Settings.'}</p>
    </>}
    {!review && billing.firstAmount != null && <p>45% off your first payment. Subsequent renewals are {prices[term]} per {period}.</p>}
    {active && <>
      {!billing.lifetime && <p role="status">{ending ? 'Your plan ends on ' : 'Current period ends on '}{dates.format(billing.until * 1000)}.</p>}
      <a className="primary" href="#learn">Go to Learn →</a>
    </>}
    {(review || checkout) && (review && lifetime ?
      <button className="primary" disabled={pending || couponBusy || !!error} onClick={prepare}>Redeem lifetime Pro</button> :
      <CheckoutButton billing={billing} prepare={review ? prepare : undefined} disabled={review && (couponBusy || !!error)} />)}
    {review ? <button className="outline" disabled={pending || couponBusy} onClick={onBack}>Change plan</button> : <>
      {state === 'reversed' && <p role="status">The payment for this period was reversed. Pro access is paused.</p>}
      {state === 'pending' && <p role="status">Razorpay status is {billing.reason}. Pro unlocks once payment is confirmed.</p>}
      <button className="outline" disabled={pending} onClick={() => check()}>{pending ? 'Checking…' : 'Refresh status'}</button>
      {!ending && (confirm ? <div className="cancel-box">
        <p>{confirm === 'coupon' ? 'Replace this unpaid checkout to apply a coupon?' : active ? 'Stop renewal and keep access through the current period?' :
          checkout ? 'Close this payment link?' : 'Stop future payments for this subscription?'}</p>
        <button className="outline" disabled={pending} onClick={() => setConfirm('')}>Go back</button>
        <button className="text-button" disabled={pending} onClick={() => {
          const addCoupon = confirm === 'coupon';
          setConfirm('');
          void check('cancel', { 'X-Subscription': reference, 'X-Lernigo-Mode': billing.mode }, data => {
            if (addCoupon && data.state === 'free') onReview(term);
          });
        }}>{confirm === 'coupon' ? 'Continue to coupon' : 'Confirm cancellation'}</button>
      </div> : <>
        {checkout && billing.firstAmount == null && <button className="outline" disabled={pending} onClick={() => setConfirm('coupon')}>Add coupon code</button>}
        <button className="text-button" disabled={pending} onClick={() => setConfirm('cancel')}>{action}</button>
      </>)}
    </>}
  </div>;
}

function CouponEntry({ user, billing, term, pending, onApplied, onBusy }) {
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [quote, setQuote] = useState(null);
  const controller = useRef(null);

  useEffect(() => () => controller.current?.abort(), []);

  async function apply(event) {
    event.preventDefault();
    const normalized = code.trim().toUpperCase();
    if (!normalized || loading) return;
    const abort = new AbortController();
    controller.current = abort;
    setLoading(true);
    onBusy(true);
    setMessage('');
    try {
      const response = await request(user, 'coupon', {
        'X-Lernigo-Mode': billing.mode, 'X-Coupon-Term': term, 'X-Coupon-Code': normalized,
      }, abort.signal);
      const data = await response.json();
      if (!response.ok) throw new Error(data.couponError || 'Could not apply this coupon. Please try again.');
      if (data.term !== term || ![45, 100].includes(data.percent) || !Number.isInteger(data.amount)) throw new Error('Invalid coupon response.');
      if (abort.signal.aborted) return;
      setQuote(data);
      onApplied({ ...data, code: normalized });
    } catch (err) {
      if (!abort.signal.aborted) setMessage(err.message || 'Could not apply this coupon.');
    } finally {
      if (!abort.signal.aborted) { setLoading(false); onBusy(false); }
    }
  }

  return <div className="coupon-entry">
    <form onSubmit={apply}>
      <label htmlFor="pro-coupon">Coupon code</label>
      <div className="coupon-input">
        <input id="pro-coupon" autoComplete="off" autoCapitalize="characters" spellCheck={false}
          placeholder="Enter your code" value={code} maxLength={40} disabled={pending || loading || !!quote}
          onChange={event => { setCode(event.target.value); setMessage(''); }} />
        {quote ? <button type="button" className="outline" disabled={pending} onClick={() => {
          setQuote(null); setCode(''); setMessage(''); onApplied(null);
        }}>Remove</button> : <button type="submit" className="outline" disabled={pending || loading || !code.trim()}>{loading ? 'Checking…' : 'Apply'}</button>}
      </div>
    </form>
    {message && <p role="alert">{message}</p>}
    {quote && <p className="coupon-applied" role="status">{quote.percent}% off applied · {quote.percent === 100 ? 'Lifetime Pro for free.' : formatAmount(quote.amount) + ' for the first ' + (term === 'monthly' ? 'month' : 'year') + '.'}</p>}
  </div>;
}

export default function Pro({ signIn, feature }) {
  const { user, billing, pending, check, error, active, receipt } = useContext(Membership);
  const [term, setTerm] = useState('monthly');
  const [selection, setSelection] = useState(null);
  function choosePlan(value) {
    setTerm(value);
    setSelection({ uid: user.uid, term: value });
    window.scrollTo(0, 0);
  }
  const yearly = term === 'yearly';
  const review = billing?.state === 'free' && billing.canSubscribe && selection?.uid === user?.uid && Boolean(selection);
  const displayed = review ? { ...billing, term: selection.term } : billing;
  const manage = displayed?.term;
  const test = billing?.mode === 'test' && billing.canSubscribe;
  if (receipt) return <section id="plans">
    <header className="plan-heading">
      <h1>Your subscription</h1>
      {receipt.mode === 'test' && <p role="status">Razorpay test mode · Simulated payments only</p>}
    </header>
    <PaymentReturn key={receipt.response.razorpay_subscription_id} receipt={receipt} />
    <p className="billing-note">Razorpay handles your payment details securely.</p>
  </section>;
  return <section id="plans">
    <header className="plan-heading">
      <h1>{manage ? 'Your subscription' : feature ? feature + ' is part of Pro' : 'Choose your plan'}</h1>
      {test && <p role="status">Razorpay test mode · Simulated payments only</p>}
      {billing && !billing.canSubscribe && <p>Subscriptions are currently unavailable.</p>}
    </header>
    {user && (!billing || error) && <CheckStatus />}
    {billing?.state === 'processing' ? <div className="plan-status">
      Checking an earlier checkout request. Please wait before trying again.
      <button className="outline" disabled={pending} onClick={() => check()}>Refresh status</button>
    </div> : manage ? <div className="plan-grid">
      <div className="journal-page"><Berlin /><div className="journal-lesson">
        <p className="journal-unit">Lernigo Pro</p>
        <h2>{active ? 'Ready for your next lesson?' : 'Your learning plan'}</h2>
        <p>Unlimited practice, games, grammar lessons and progress tracking.</p>
      </div></div>
      <ManagePlan key={user.uid + ':' + displayed.term} billing={displayed} review={review}
        onReview={choosePlan} onBack={() => setSelection(null)} />
    </div> : <>
      <div className="term-switch" role="group" aria-label="Billing frequency">
        <button aria-pressed={!yearly} disabled={pending} onClick={() => setTerm('monthly')}>Monthly</button>
        <button aria-pressed={yearly} disabled={pending} onClick={() => setTerm('yearly')}>Yearly <span>Save ₹389</span></button>
      </div>
      <div className="plan-grid">
        <div className="plan-card">
          <div className="session-line"><h2>Free</h2>{billing && <span className="plan-badge">Current plan</span>}</div>
          <p className="plan-price">₹0 <small>/ month</small></p>
          <ul><li>All stories and the word index</li><li>20 vocabulary answers a day</li><li>5 multiplayer games a day</li><li>Discussions and rankings</li></ul>
          <p>Daily limits reset at midnight IST across all levels.</p>
          {user ? <a className="outline" href="#read">Browse stories</a> : <button className="outline" onClick={signIn}>Sign in or join free</button>}
        </div>
        <div className="plan-card featured">
          <h2>Lernigo Pro</h2>
          <p className="plan-price">{prices[term]} <small>/ {yearly ? 'year' : 'month'}</small></p>
          <ul><li>Everything in Free, ad-free</li><li>Unlimited practice and games</li><li>A1–B1 grammar, lessons and exam prep</li><li>Cheat sheets and detailed progress</li></ul>
          <p>{yearly ? '₹799 billed yearly for up to 2 payments.' : '₹99 billed monthly for up to 12 payments.'} Cancel renewal anytime in Settings.</p>
          <button className="primary" disabled={pending || !!user && (!billing?.canSubscribe || !!error)}
            onClick={() => user ? choosePlan(term) : signIn()}>
            {pending ? 'Checking…' : !user ? 'Sign in to upgrade' : 'Choose ' + term + ' · ' + prices[term]}</button>
        </div>
      </div>
      <p className="billing-note">Razorpay handles payment details. You’ll confirm the recurring payment at checkout.</p>
    </>}
    {feature && <a className="text-button" href="#home">← Back to home</a>}
  </section>;
}
