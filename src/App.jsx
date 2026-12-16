import Leaderboard from './components/Leaderboard.jsx';
import { Community, Discussion } from './components/Community.jsx';
import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { AccountDialog, Avatar, ProfileSettings } from './components/Account.jsx';
import CheatSheet from './components/CheatSheet.jsx';
import ExamPrep from './components/ExamPrep.jsx';
import Game from './components/Game.jsx';
import LearnCourse, { HomeCourse } from './components/LearnA1.jsx';
import Practice from './components/Practice.jsx';
import PracticeBanner, { AdFree } from './components/PracticeBanner.jsx';
import Pro, { CheckStatus, Membership, PlanBadge, PlanSummary, Resource, usePro } from './components/Pro.jsx';
import Progress from './components/Progress.jsx';
import Read from './components/Read.jsx';
import { cardsForLevel } from './data/index.js';
import { availableLevel, availableLevels } from './study.js';
import { useChallenges } from './useChallenges.js';
import { useSound } from './useSound.js';
import {
  addAnswer, guestAttemptsKey, guestLimit, guestProgressKey, readGuestAttempts, readGuestProgress, readLocal, useAccount, writeLocal,
} from './useAccount.js';

const a1Cards = cardsForLevel('A1');
const guestDeck = [
  ...a1Cards.filter(card => card.kind === 'noun').slice(0, 3),
  ...a1Cards.filter(card => card.kind === 'verb').slice(0, 2),
];

const GrammarBook = lazy(() => import('./components/GrammarBook.jsx'));

const navigation = [
  ['home', 'Home'],
  ['practice', 'Practice'],
  ['learn', 'Learn'],
  ['read', 'Read'],
  ['game', 'Game'],
  ['cheat-sheet', 'Cheat sheet'],
  ['progress', 'Progress'],
  ['discussion', 'Discuss'],
  ['leaderboard', 'Ranks'],
  ['settings', 'Settings'],
];

function currentPage() {
  const hash = location.hash.slice(1);
  if (hash === 'pro') return hash;
  if (/^learn\/book-/.test(hash)) return hash;
  if (hash.startsWith('learn/')) return 'learn-a1' + hash.slice('learn'.length);
  if (/^learn-a[12](?:\/|$)/.test(hash) || hash === 'read/words' || hash === 'exam' || hash === 'practice/a2') return hash;
  return navigation.some(([id]) => id === hash) ? hash : 'home';
}

const proPages = { learn: 'Learn', 'cheat-sheet': 'Cheat sheet', progress: 'Progress', exam: 'Exam prep' };

function linkedLevel(route) {
  if (route === 'practice/a2' || route.startsWith('learn-a2')) return 'A2';
  if (route === 'exam' || route.startsWith('learn-a1')) return 'A1';
  const section = route.match(/^learn\/book-(A1|A2|B1|[0-9]+)/)?.[1];
  if (!section || !Number(section)) return section;
  if (Number(section) >= 76) return 'B1';
  return Number(section) >= 41 ? 'A2' : 'A1';
}

export default function App() {
  const account = useAccount();
  const { user, ready, api } = account;
  const [route, setRoute] = useState(currentPage);
  const [page, lessonId] = route.split('/');
  const membership = usePro(user);
  const courseLevel = page === 'learn-a2' ? 'A2' : 'A1';
  const isCourse = page === 'learn-a1' || page === 'learn-a2';
  const activeTab = isCourse ? 'learn' : page;
  const feature = proPages[activeTab];
  const showPlans = page === 'pro' || (feature && !membership.active);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef(null);
  const moreButton = useRef(null);
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme ?? 'light');
  const sound = useSound(page);
  const [guestAttempts, setGuestAttempts] = useState(readGuestAttempts);
  const [guestProgress, setGuestProgress] = useState(readGuestProgress);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [topic, setTopic] = useState('');
  const [review, setReview] = useState(null);
  const [saving, setSaving] = useState(false);
  const learner = user?.uid ?? 'guest';
  const preference = 'lernigo:desk:' + learner;
  const [selection, setSelection] = useState(null);
  const linked = linkedLevel(route);
  const preferred = selection?.learner === learner ? selection.level : readLocal(preference, account.level);
  const level = availableLevel(linked === 'B1' ? preferred : linked ?? preferred);
  const headerLevel = linked ?? level;
  const levelOptions = activeTab === 'learn' ? [...availableLevels, 'B1'] : availableLevels;
  const locked = !user && guestAttempts >= guestLimit;
  useEffect(() => {
    if (!ready || !linked || linked === 'B1') return;
    setSelection({ learner, level: linked });
    writeLocal(preference, linked);
  }, [ready, linked, preference, learner]);

  function selectLevel(next) {
    if (next !== 'B1') {
      setSelection({ learner, level: next });
      writeLocal(preference, next);
      if (user && account.profile) {
        try {
          account.saveProfile({ ...account.profile, level: next });
        } catch {
          // The selection is still available for this visit if browser storage is disabled.
        }
      }
    }
    setReview(null);
    setMenuOpen(false);
    if (activeTab === 'learn' || page === 'exam') {
      const view = lessonId?.match(/-(saved|tools|search|reference)$/)?.[0] ?? '';
      location.hash = 'learn/book-' + next + view;
    } else if (page === 'practice') location.hash = 'practice';
  }

  const records = user ? account.progress : guestProgress;
  const cards = useMemo(() => user ? cardsForLevel(level) : guestDeck, [level, user]);

  useEffect(() => {
    function navigate() {
      const destination = currentPage();
      if (destination !== 'discussion') setTopic('');
      setRoute(destination);
      setMenuOpen(false);
      window.scrollTo(0, 0);
    }
    function syncGuest(event) {
      if (event.key === guestAttemptsKey || event.key === null) setGuestAttempts(readGuestAttempts());
      if (event.key === guestProgressKey || event.key === null) setGuestProgress(readGuestProgress());
    }
    window.addEventListener('hashchange', navigate);
    window.addEventListener('storage', syncGuest);
    return () => {
      window.removeEventListener('hashchange', navigate);
      window.removeEventListener('storage', syncGuest);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    function closeOutside(event) {
      if (!event.target.closest('.site-header')) setMenuOpen(false);
    }
    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('focusin', closeOutside);
    return () => {
      document.removeEventListener('pointerdown', closeOutside);
      document.removeEventListener('focusin', closeOutside);
    };
  }, [menuOpen]);

  function changeTheme(next) {
    setTheme(next);
    document.documentElement.dataset.theme = next;
    const background = getComputedStyle(document.documentElement).getPropertyValue('--ivory').trim();
    document.querySelector('meta[name="theme-color"]').content = background;
    try {
      localStorage.setItem('lernigo:theme', next);
    } catch {
      // Appearance remains applied for this visit.
    }
  }

  async function track(card, result, inQuiz) {
    if (user) return account.grade(card, result, inQuiz);

    const count = Math.max(guestAttempts, readGuestAttempts());
    if (count >= guestLimit) {
      setGuestAttempts(guestLimit);
      setDialogOpen(true);
      return;
    }

    const updated = { ...guestProgress, [card.id]: addAnswer(guestProgress[card.id], result) };
    setGuestProgress(updated);
    const next = count + 1;
    const attemptsSaved = writeLocal(guestAttemptsKey, next);
    const progressSaved = writeLocal(guestProgressKey, updated);
    setGuestAttempts(next);
    if (next === guestLimit) setDialogOpen(true);
    if (!attemptsSaved || !progressSaved) return 'Browser storage is unavailable. This answer is saved for this visit.';
  }

  function saveSettings(settings) {
    account.saveProfile({ ...settings, level });
  }

  function startReview(words, reviewLevel = level, title = 'Reviewing missed cards') {
    setReview(previous => ({
      id: (previous?.id ?? 0) + 1, level: reviewLevel, title, learner, ids: new Set(words.map(card => card.id)),
    }));
    location.hash = reviewLevel === 'A2' ? 'practice/a2' : 'practice';
  }

  const identity = account.profile?.username || user?.displayName || user?.email?.split('@')[0] || 'Account';
  function navItem([id, label]) {
    return <a key={id} href={'#' + id} onClick={() => setMenuOpen(false)} aria-current={activeTab === id ? 'page' : undefined}>
      {label}{proPages[id] && !membership.active && <span className="nav-lock" aria-label="Pro" role="img" />}
    </a>;
  }

  return (
    <Membership.Provider value={membership}>
    <Community.Provider value={{ user, api, signIn: () => setDialogOpen(true), setTopic }}>
      <header className="site-header" onKeyDown={event => {
        if (event.key === 'Escape' && menuOpen) {
          setMenuOpen(false);
          const trigger = moreButton.current?.offsetWidth ? moreButton : menuButton;
          trigger.current?.focus();
        }
      }}>
        <div className="header-inner">
          <div className="header-brand">
            <a className="brand" href="#home" aria-label="Lernigo home" onClick={() => setMenuOpen(false)}>
              <img className="brand-mark" src={import.meta.env.BASE_URL + 'lernigo.svg'} width="32" height="32" alt="" />Lernigo
            </a>
            {user && <PlanBadge />}
          </div>
          <div className="header-actions">
            <select aria-label="German level" value={headerLevel} onChange={event => selectLevel(event.target.value)} disabled={saving}>
              {levelOptions.map(option => <option key={option}>{option}</option>)}
            </select>
            <button type="button" className="account" aria-haspopup="dialog" aria-label={user ? 'Account · ' + identity : 'Sign in'}
              disabled={saving} onClick={() => { setMenuOpen(false); setDialogOpen(true); }}>
              {user ? <><Avatar account={account} /><span className="account-name">{identity}</span><PlanBadge /></> : 'Sign in'}
            </button>
          </div>
          <button ref={menuButton} type="button" className="outline menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen(!menuOpen)}>
            <span className="menu-icon" aria-hidden="true"><span /><span /><span /></span>
          </button>
          <nav id="main-navigation" aria-label="Main navigation" data-open={menuOpen}>
            <div className="menu-level" role="group" aria-label="German level">
              <span>German level</span>
              <div className="segments">
                {levelOptions.map(option => (
                  <button key={option} type="button" disabled={saving} aria-pressed={headerLevel === option}
                    onClick={() => {
                      if (option === headerLevel) setMenuOpen(false);
                      else selectLevel(option);
                      menuButton.current.focus();
                    }}>{option}</button>
                ))}
              </div>
            </div>
            {navigation.slice(0, 5).map(navItem)}
            <button type="button" ref={moreButton} className="more-toggle" aria-expanded={menuOpen} aria-controls="extra-links"
              onClick={() => setMenuOpen(!menuOpen)}>{navigation.slice(5).find(([id]) => id === activeTab)?.[1] ?? 'More'} ⌄</button>
            <div id="extra-links" data-open={menuOpen}>
              {navigation.slice(5).map(navItem)}
              {navItem(['pro', membership.active ? 'Manage Pro' : 'Plans & pricing'])}
            </div>
          </nav>
        </div>
      </header>
      <AdFree.Provider value={membership.active || !!showPlans || !ready || (!!user && !membership.billing)}>
      <main data-page={page}>
        {showPlans && (feature && (!ready || (user && !membership.billing)) ? <CheckStatus />
          : <Pro key={learner + page} feature={feature} signIn={() => setDialogOpen(true)} />)}
        <StudyPages onReview={startReview} key={learner + ':' + level} {...{ page, level, learner, cards, records, locked, track, sound, ready, saving, setSaving }}
          signedIn={!!user} guestRemaining={guestLimit - guestAttempts}
          onSignIn={() => setDialogOpen(true)}
          review={review?.level === level && review.learner === learner ? review : null} onExitReview={() => setReview(null)} />
        {membership.active && <>
          {page === 'learn' && <Resource name="grammar">{data =>
            <Suspense fallback={<p role="status">Opening courses…</p>}>
              <GrammarBook key={learner + ':' + route} section={lessonId?.slice(5) ?? level} data={data} learner={learner} ready={ready} />
            </Suspense>}</Resource>}
          {isCourse && <Resource name="courses">{data =>
            <LearnCourse key={learner + courseLevel} {...{ courseLevel, lessonId, learner, data }} />}</Resource>}
          {page === 'exam' && <Resource name="exam">{data => <ExamPrep data={data} />}</Resource>}
          {page === 'cheat-sheet' && <Resource name="tables">{data => <CheatSheet {...{ level, data }} />}</Resource>}
          {page === 'progress' && <Progress {...{ level, cards, records, saving }} source={account.progressMessage} onReview={startReview} />}
        </>}
        {page === 'read' && <Read key={learner + level} {...{ level, learner }} indexOnly={route === 'read/words'} />}
        <Game active={page === 'game'} user={user} online={ready} name={account.profile?.username} game={api?.game}
          level={level} sound={sound} onSignIn={() => setDialogOpen(true)} />
        {page === 'discussion' && <Discussion key={learner} topic={topic} />}
        {page === 'leaderboard' && <Leaderboard key={learner + level} level={level}
          {...{ user, api, ready, records }} onSignIn={() => setDialogOpen(true)} />}
        {page === 'settings' && <section id="settings">
          <div className="intro"><h1>Settings</h1></div>
          <div className="settings-grid">
            <div className="settings-profile">
              {user ? <ProfileSettings key={learner} {...{ level, account, saving }} save={saveSettings} />
                : <div className="panel signed-out"><h2>Your profile</h2><p>Sign in to sync your preferences across devices.</p>
                  <button className="primary" onClick={() => setDialogOpen(true)}>Sign in or create account</button></div>}
            </div>
            <aside>
              <PlanSummary />
              <div className="panel preferences device-preferences">
                <h2>Appearance and sound</h2>
                <label className="field">Theme
                  <select value={theme} onChange={event => changeTheme(event.target.value)}>
                    <option value="light">Light</option>
                    <option value="dark">Dark</option>
                    <option value="monochrome">Black &amp; White</option>
                  </select>
                </label>
                <label className="check">
                  <input type="checkbox" checked={sound.enabled} onChange={sound.toggle} /> Sound effects
                </label>
              </div>
            </aside>
          </div>
        </section>}
        {(page === 'home' || page === 'learn' || page === 'game' || (page === 'practice' && !locked)) && <PracticeBanner />}
      </main>
      </AdFree.Provider>
      <footer className="site-footer">
        <div><a className="footer-brand" href="#home">Lernigo</a><p>Learn German with A1–B1 grammar, vocabulary practice, and flashcard games.</p></div>
        <nav aria-label="Footer navigation">
          <a href="#learn">Courses</a>
          <a href="#practice">Practice</a>
          <a href="#read/words">Word index</a>
          <a href="#cheat-sheet">Cheat sheet</a>
          <a href="#game">Games</a>
          <a href="#discussion">Discuss</a>
          <a href="#leaderboard">Leaderboard</a>
        </nav>
      </footer>
      {dialogOpen && <AccountDialog account={account} level={level} onClose={() => setDialogOpen(false)} onRegistered={() => {
        setReview(null);
      }} />}
    </Community.Provider>
    </Membership.Provider>
  );
}

function StudyPages({ page, level, learner, cards, records, locked, track, sound, ready, saving, setSaving,
  signedIn, guestRemaining, onSignIn, onReview, review, onExitReview }) {
  const progress = useChallenges(learner);
  return (
    <>
      <section id="home" hidden={page !== 'home'}>
        {page === 'home' && <HomeCourse selected={level} {...{ learner, onReview, signedIn, ready, onSignIn, records, progress, sound, saving }} />}
      </section>
      {level === 'A2' && !signedIn ? <section id="practice" hidden={page !== 'practice'}>
        <div className="intro"><p className="kicker">German vocabulary <span className="intro-level">A2</span></p><h1>Practice</h1></div>
        <div className="panel end-state">
          <h2>{ready ? 'Sign in to practise A2' : 'Checking your session…'}</h2>
          <div className="end-actions">
            {ready && <button type="button" className="primary" onClick={onSignIn}>Sign in</button>}
          </div>
        </div>
      </section> : locked ? <section id="practice" hidden={page !== 'practice'}>
        <div className="intro"><p className="kicker">German vocabulary</p><h1>Practice</h1></div>
        <div className="panel end-state">
          <h2>You’ve finished your five guest cards</h2>
          <p>Sign in or create an account to keep practising.</p>
          <div className="end-actions"><button type="button" className="primary" onClick={onSignIn}>Sign in to continue</button></div>
        </div>
      </section> : <Practice active={page === 'practice'} {...{ level, cards, records, progress, track, sound, ready, saving, setSaving, review, onExitReview }}
        guestRemaining={signedIn ? null : guestRemaining} quizCandidates={signedIn ? null : a1Cards} />}
    </>
  );
}
