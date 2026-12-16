import { useCallback, useEffect, useRef, useState } from 'react';
import { readLocal, writeLocal } from '../useAccount.js';

export function usePro(user, open) {
  const [result, setResult] = useState(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  const running = useRef(null);
  const billing = user && result?.uid === user.uid ? result : null;
  const previewKey = 'lernigo:billing-preview:' + user?.uid;
  const enrolled = user && readLocal(previewKey, false) === true;

  const check = useCallback(async (action = 'status') => {
    if (!user || running.current) return;
    const controller = new AbortController();
    running.current = controller;
    setPending(true);
    setError('');
    try {
      const token = await user.getIdToken();
      const response = await fetch('/api/billing/' + action, {
        method: 'POST', headers: { Authorization: 'Bearer ' + token },
        signal: controller.signal, redirect: 'error',
      });
      if (response.status === 403) throw new Error('This preview is for the designated test account.');
      if (!response.ok || !response.headers.get('content-type')?.includes('application/json')) {
        throw new Error('Billing is unavailable. Check the server settings and refresh your status.');
      }
      const data = await response.json();
      if (!controller.signal.aborted) {
        writeLocal(previewKey, true);
        setResult({ ...data, uid: user.uid });
      }
    } catch (err) {
      if (!controller.signal.aborted) setError(err.message);
    } finally {
      if (running.current === controller) {
        running.current = null;
        setPending(false);
      }
    }
  }, [user, previewKey]);

  useEffect(() => () => {
    running.current?.abort();
    running.current = null;
    setPending(false);
    setResult(null);
    setError('');
  }, [user]);

  const enabled = open || enrolled || !!billing;
  useEffect(() => {
    if (!enabled) return;
    check();
    const refresh = () => check();
    window.addEventListener('focus', refresh);
    const timer = window.setInterval(refresh, 300000);
    return () => {
      window.removeEventListener('focus', refresh);
      window.clearInterval(timer);
    };
  }, [check, open, enabled]);

  const active = billing?.state === 'active' && billing.until * 1000 > Date.now();
  return { billing, active, check, pending, error };
}

export default function Pro({ user, signIn, membership }) {
  const { billing, active, check, pending, error } = membership;
  const [confirm, setConfirm] = useState(false);
  return <section className="panel preferences" style={{ maxWidth: 620, margin: '24px auto', display: 'grid', gap: 14 }}>
    <div className="intro">
      <p className="kicker">Razorpay · Test mode only</p>
      <h1>Lernigo Pro</h1>
      <p>Try ad-free learning with a simulated subscription. No real money is charged.</p>
    </div>
    {!user ? <button className="primary" onClick={signIn}>Sign in to test</button> : <>
      {billing?.state === 'free' && <>
        <h2>Choose a test plan</h2>
        <button className="outline" disabled={pending} onClick={() => check('monthly')}>₹99 monthly · 12 payments</button>
        <button className="outline" disabled={pending} onClick={() => check('yearly')}>₹799 yearly · 2 payments</button>
      </>}
      {billing?.term && <h2>{billing.term === 'monthly' ? '₹99 monthly' : '₹799 yearly'}</h2>}
      {billing?.state === 'checkout' && <>
        <a className="primary" target="_blank" rel="noopener noreferrer" href={billing.url}>Open Razorpay test checkout ↗</a>
        <p>Return here after checkout to verify your subscription.</p>
      </>}
      {active && <p role="status">Ad-free through {new Date(billing.until * 1000).toLocaleDateString('en-IN')}. <a className="text-button" href="#learn">Go to Learn →</a></p>}
      {billing?.state === 'processing' && <p>Checkout creation is unconfirmed. Check the Razorpay test dashboard before retrying in 32 minutes.</p>}
      {billing?.state === 'pending' && <p>Waiting for Razorpay to confirm a paid subscription.</p>}
      {error && <p role="alert">{error}</p>}
      <button className="outline" disabled={pending} onClick={() => check()}>{pending ? 'Checking…' : 'Refresh status'}</button>
      {billing?.term && (confirm ? <div className="end-actions">
        <button className="primary" disabled={pending} onClick={() => { setConfirm(false); check('cancel'); }}>End test immediately</button>
        <button className="outline" disabled={pending} onClick={() => setConfirm(false)}>Keep subscription</button>
      </div> : <button className="text-button" disabled={pending} onClick={() => setConfirm(true)}>Cancel test subscription</button>)}
    </>}
  </section>;
}
