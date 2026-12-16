import { useEffect, useRef, useState } from 'react';
import { PlanBadge } from './Pro.jsx';

const usernamePattern = '[A-Za-z0-9_]{3,24}';

export function Avatar({ account: { user, profile } }) {
  const [failedPhoto, setFailedPhoto] = useState(null);
  const google = user.providerData.find(provider => provider.providerId === 'google.com');
  const photo = google?.photoURL || (google && user.photoURL);
  const name = profile?.firstName || profile?.username || user.displayName || user.email || 'L';

  if (photo && photo !== failedPhoto && /^https:\/\/[a-z0-9.-]+\.googleusercontent\.com\//i.test(photo)) {
    return <img className="avatar" src={photo} alt="" referrerPolicy="no-referrer" onError={() => setFailedPhoto(photo)} />;
  }
  return <span className="avatar" aria-hidden="true">{name[0].toUpperCase()}</span>;
}

function normalizedIdentity(fields) {
  return {
    firstName: fields.firstName.trim(),
    lastName: fields.lastName.trim(),
    username: fields.username.trim().toLowerCase(),
  };
}

function IdentityFields({ value, onChange, required = false, disabled }) {
  return <>
    {[
      ['firstName', 'First name', 'given-name', 60],
      ['lastName', 'Last name', 'family-name', 60],
      ['username', 'Username', 'username', 24],
    ].map(([name, label, autoComplete, maxLength]) => <label className="field" key={name}>
      {label}
      <input type="text" name={name} autoComplete={autoComplete} maxLength={maxLength} required={required} disabled={disabled}
        pattern={name === 'username' ? usernamePattern : undefined}
        title={name === 'username' ? 'Use 3–24 letters, numbers, or underscores.' : undefined}
        {...(onChange && { value: value[name] ?? '', onChange: event => onChange(name, event.target.value) })} />
    </label>)}
  </>;
}

export function ProfileSettings({ level, account, saving, save }) {
  const { profile, profileMessage, ready } = account;
  const [preferences, setPreferences] = useState(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const settings = preferences ?? { listed: !!profile?.listed, alias: profile?.alias ?? '',
    firstName: profile?.firstName ?? '', lastName: profile?.lastName ?? '', username: profile?.username ?? '',
  };

  function change(name, value) {
    setPreferences({ ...settings, [name]: value });
    setMessage('');
  }

  async function submit(event) {
    event.preventDefault();
    if (busy || saving) return;
    const alias = settings.listed ? settings.alias.trim() : '';
    if (settings.listed && alias.length < 2) {
      setMessage('Enter a leaderboard name with at least two characters.');
      return;
    }
    const identity = normalizedIdentity(settings);
    const hasIdentity = Object.values(identity).some(Boolean);
    if (hasIdentity && Object.values(identity).some(value => !value)) {
      setMessage('Enter a first name, last name, and username.');
      return;
    }
    setBusy(true);
    try {
      await save({ level, listed: settings.listed, alias, ...(hasIdentity ? identity : {}) });
      setMessage('Settings saved.');
      setPreferences(null);
    } catch {
      setMessage('Couldn’t save your settings. Try again.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="panel preferences" onSubmit={submit}>
      <div className="profile-heading">
        <Avatar account={account} />
        <div><h2>Profile <PlanBadge /></h2><p>{account.user.email}</p></div>
      </div>
      <IdentityFields value={settings} onChange={change} disabled={busy} />
      <div id="board-preferences">
        <h2>Leaderboard</h2>
        <label className="check"><input type="checkbox" name="listed" checked={settings.listed} disabled={busy}
          onChange={event => change('listed', event.target.checked)} /> Show my scores on the leaderboards</label>
        {settings.listed && <label className="field">
          Leaderboard name
          <input type="text" name="alias" minLength={2} maxLength={30} autoComplete="off" required
            value={settings.alias} disabled={busy} onChange={event => change('alias', event.target.value)} />
          <span className="field-hint">Use a nickname. Signed-in learners can see it.</span>
        </label>}
      </div>
      <button className="primary" type="submit" disabled={busy || saving || !ready}>Save settings</button>
      <p className="message" aria-live="polite">{profileMessage && message === 'Settings saved.' ? profileMessage : message || profileMessage}</p>
    </form>
  );
}

const authErrors = {
  'auth/invalid-credential': 'Check your email and password and try again.',
  'auth/email-already-in-use': 'This email is already registered. Sign in or reset your password.',
  'auth/weak-password': 'Choose a stronger password with at least six characters.',
  'auth/too-many-requests': 'Too many attempts. Try again later.',
  'auth/network-request-failed': 'Check your internet connection and try again.',
  'auth/operation-not-allowed': 'This sign-in option is currently unavailable.',
  'auth/popup-closed-by-user': 'The Google sign-in window was closed. You can try again.',
  'auth/popup-blocked': 'Allow pop-ups for Lernigo and try Google sign-in again.',
  'auth/unauthorized-domain': 'Google sign-in is unavailable on this domain.',
  'auth/account-exists-with-different-credential': 'An account already uses this email. Sign in with your usual method.',
  'auth/credential-already-in-use': 'This sign-in credential is already linked to another account.',
  'auth/requires-recent-login': 'Sign out and sign back in with Google before setting a password.',
  'auth/password-does-not-meet-requirements': 'Choose a password that meets the configured password requirements.',
};

export function AccountDialog({ account, level, onClose, onRegistered }) {
  const { user, api, ready } = account;
  const dialog = useRef(null);
  const [registering, setRegistering] = useState(false);
  const [passwordSetFor, setPasswordSetFor] = useState(null);
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const googleAccount = user?.providerData.find(provider => provider.providerId === 'google.com');
  const needsPassword = googleAccount && user.emailVerified && user.email && user.uid !== passwordSetFor
    && !user.providerData.some(provider => provider.providerId === 'password');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const element = dialog.current;
    if (!element.open) element.showModal();
    return () => { if (element.open) element.close(); };
  }, []);

  async function perform(action, success = '') {
    if (busy) return;
    setBusy(true);
    setMessage('One moment…');
    try {
      await action();
      setMessage(success);
    } catch (error) {
      setMessage(authErrors[error.code] || 'Something went wrong. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  function submit(event) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const email = fields.get('email').trim();
    const password = fields.get('password');
    const identity = registering ? normalizedIdentity(Object.fromEntries(fields)) : null;
    if (identity && Object.values(identity).some(value => !value)) {
      setMessage('Enter a first name, last name, and username.');
      return;
    }
    void perform(async () => {
      if (registering) {
        await account.register(email, password, level, identity);
        onRegistered();
      } else {
        await api.signIn(email, password);
      }
      onClose();
    });
  }

  function submitPassword(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    const password = fields.get('password');
    if (password !== fields.get('confirmPassword')) {
      setMessage('Passwords do not match.');
      form.elements.confirmPassword.focus();
      return;
    }
    void perform(async () => {
      await api.setGooglePassword(user.uid, password);
      setPasswordSetFor(user.uid);
    }, 'Password set. You can now sign in with Google or with your email and password.');
  }

  return (
    <dialog className="account-dialog" ref={dialog} aria-labelledby="auth-title" aria-describedby="auth-description" onCancel={event => { event.preventDefault(); if (!busy) onClose(); }}>
      <div className="dialog-head">
        <h2 id="auth-title">{user ? 'Your account' : registering ? 'Create an account' : 'Sign in to Lernigo'}</h2>
        <button className="outline small" type="button" aria-label="Close dialog" disabled={busy} onClick={onClose}>×</button>
      </div>
      {user ? <>
        <div id="auth-description" className="profile-heading">
          <Avatar account={account} />
          <div>
            <strong>{account.profile?.username ? '@' + account.profile.username : user.displayName || googleAccount?.displayName || 'Learner'}</strong>
            <PlanBadge />
            <p>{user.email}</p>
          </div>
        </div>
        <div className="account-links">
          <a href="#settings" onClick={onClose}>Edit profile &amp; settings <span aria-hidden="true">→</span></a>
          <a href="#pro" onClick={onClose}>Plan &amp; billing <span aria-hidden="true">→</span></a>
          {needsPassword && <button type="button" aria-expanded={showPasswordForm} disabled={busy}
            onClick={() => { setShowPasswordForm(!showPasswordForm); setMessage(''); }}>
            Set a password <span aria-hidden="true">{showPasswordForm ? '−' : '+'}</span>
          </button>}
        </div>
      </> : <>
        <div className="account-plan"><PlanBadge /><span>20 answers and 5 games daily</span></div>
        <p id="auth-description">{!ready ? 'Connecting to Lernigo…'
          : api ? registering ? 'Start with ' + level + ' German. You can change your level anytime.' : 'Sign in to sync your practice and settings across devices.' : 'Couldn’t load your account. Reload this page to try again.'}</p>
      </>}
      {api && ready && !user && !registering &&
        <button type="button" className="outline google-sign-in" disabled={busy}
          onClick={() => void perform(() => api.signInWithGoogle())}>Continue with Google</button>}
      {needsPassword && showPasswordForm && <form id="auth-form" onSubmit={submitPassword}>
        <p className="field-hint">Set a password if you also want to sign in with your email.</p>
        <label className="field">Set password
          <input type="password" name="password" autoComplete="new-password" minLength={6} required disabled={busy} />
        </label>
        <label className="field">Confirm password
          <input type="password" name="confirmPassword" autoComplete="new-password" minLength={6} required disabled={busy} />
        </label>
        <button className="primary" type="submit" disabled={busy}>Set password</button>
      </form>}
      {api && ready && !user && <form id="auth-form" onSubmit={submit}>
        {registering && <IdentityFields required disabled={busy} />}
        <label className="field">Email<input type="email" name="email" autoComplete="email" required /></label>
        <label className="field">Password<input type="password" name="password"
          autoComplete={registering ? 'new-password' : 'current-password'} minLength={registering ? 6 : undefined} required /></label>
        <button className="primary" type="submit" disabled={busy}>{registering ? 'Create free account' : 'Sign in'}</button>
        <button className="text-button" type="button" disabled={busy} onClick={() => {
          setRegistering(!registering);
          setMessage('');
        }}>{registering ? 'Back to sign in' : 'Create an account'}</button>
        {!registering && <button className="text-button" type="button" disabled={busy} onClick={event => {
          const input = event.currentTarget.form.elements.email;
          if (input.reportValidity()) void perform(() => api.reset(input.value.trim()), 'If that account exists, check your email for a reset link.');
        }}>Reset password</button>}
      </form>}
      {user && <button type="button" className="outline" disabled={busy} onClick={() => void perform(async () => {
        await account.signOut();
        onClose();
      })}>Sign out</button>}
      <p className="message" aria-live="polite">{message}</p>
    </dialog>
  );
}
