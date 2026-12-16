import Leaderboard from './components/Leaderboard.jsx';
import { Community, Discussion } from './components/Community.jsx';
import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { AccountDialog, ProfileSettings } from './components/Account.jsx';
import CheatSheet from './components/CheatSheet.jsx';
import ExamPrep from './components/ExamPrep.jsx';
import Game from './components/Game.jsx';
import LearnCourse, { HomeCourse } from './components/LearnA1.jsx';
import Practice from './components/Practice.jsx';
import PracticeBanner, { AdFree } from './components/PracticeBanner.jsx';
import Pro, { usePro } from './components/Pro.jsx';
import Progress from './components/Progress.jsx';
import Read from './components/Read.jsx';
import { cardsForLevel } from './data/index.js';
import { availableLevel, availableLevels } from './study.js';
import { useChallenges } from './useChallenges.js';
import { useSound } from './useSound.js';
import {
  addAnswer, guestAttemptsKey, guestLimit, guestProgressKey, readGuestAttempts, readGuestProgress, useAccount, writeLocal,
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
  ['cheat-sheet', 'Cheat sheet'],
  ['game', 'Game'],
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

export default function App() {
  const account = useAccount();
  const { user, ready, api } = account;
  const [route, setRoute] = useState(currentPage);
  const [page, lessonId] = route.split('/');
  const membership = usePro(user, page === 'pro');
  const courseLevel = page === 'learn-a2' ? 'A2' : 'A1';
  const isCourse = page === 'learn-a1' || page === 'learn-a2';
  const activeTab = isCourse ? 'learn' : page;
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef(null);
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme ?? 'light');
  const sound = useSound(page);
  const [guestAttempts, setGuestAttempts] = useState(readGuestAttempts);
  const [guestProgress, setGuestProgress] = useState(readGuestProgress);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [topic, setTopic] = useState('');
  const [review, setReview] = useState(null);
  const [saving, setSaving] = useState(false);
  const a2Practice = route === 'practice/a2';
  const level = a2Practice ? 'A2' : availableLevel(user ? account.level : 'A1');
  const locked = !user && guestAttempts >= guestLimit;
  const learner = user?.uid ?? 'guest';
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
    const savedLevel = availableLevels.length === 1 ? account.level : settings.level;
    account.saveProfile({ ...settings, level: savedLevel });
    if (settings.level !== level) setReview(null);
  }

  function startReview(words, reviewLevel = level, title = 'Reviewing missed cards') {
    setReview(previous => ({
      id: (previous?.id ?? 0) + 1, level: reviewLevel, title, learner, ids: new Set(words.map(card => card.id)),
    }));
    location.hash = reviewLevel === 'A2' ? 'practice/a2' : 'practice';
  }

  return (
    <Community.Provider value={{ user, api, signIn: () => setDialogOpen(true), setTopic }}>
      <header className="site-header" onKeyDown={event => {
        if (event.key === 'Escape' && menuOpen) {
          setMenuOpen(false);
          menuButton.current?.focus();
        }
      }}>
        <div className="header-inner">
          <a className="brand" href="#home" aria-label="Lernigo home" onClick={() => setMenuOpen(false)}><img className="brand-mark" src={import.meta.env.BASE_URL + 'lernigo.svg'} width="32" height="32" alt="" />Lernigo</a>
          <button type="button" className="outline account" disabled={saving} onClick={() => { setMenuOpen(false); setDialogOpen(true); }}>{user ? 'Account' : 'Sign in'}</button>
          <button ref={menuButton} type="button" className="outline menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen(!menuOpen)}>
            <span className="menu-icon" aria-hidden="true"><span /><span /><span /></span>
          </button>
          <nav id="main-navigation" aria-label="Main navigation" data-open={menuOpen}>
            {navigation.map(([id, label]) => <a key={id} href={'#' + id} onClick={() => setMenuOpen(false)} aria-current={activeTab === id ? 'page' : undefined}>{label}</a>)}
          </nav>
        </div>
      </header>
      <AdFree.Provider value={membership.active}>
      <main data-page={page}>
        {page === 'pro' && <Pro key={learner} user={user} membership={membership} signIn={() => setDialogOpen(true)} />}
        <StudyPages onReview={startReview} key={learner + ':' + level} {...{ page, level, learner, cards, records, locked, track, sound, ready, saving, setSaving }}
          signedIn={!!user} guestRemaining={guestLimit - guestAttempts}
          onSignIn={() => setDialogOpen(true)}
          review={review?.level === level && review.learner === learner ? review : null} onExitReview={() => setReview(null)} />
        {page === 'learn' && <Suspense fallback={<p role="status">Opening courses…</p>}>
          <GrammarBook key={learner + ':' + route} section={lessonId?.slice(5)} learner={learner} ready={ready} />
        </Suspense>}
        {isCourse && (ready && user
          ? <LearnCourse key={'course:' + learner + ':' + courseLevel} lessonId={lessonId} learner={learner} courseLevel={courseLevel} />
          : <section id={page}>
            <div className="intro"><a className="course-back" href="#learn">← All courses</a><h1>Learn {courseLevel}</h1></div>
            <div className="panel end-state">
              {ready ? <>
                <p>Sign in to access the {courseLevel} course.</p>
                <div className="end-actions"><button type="button" className="primary" onClick={() => setDialogOpen(true)}>Sign in</button></div>
              </> : <p role="status">Checking your session…</p>}
            </div>
          </section>)}
        {page === 'exam' && (ready && user
          ? <ExamPrep key={learner} />
          : <section id="exam" className="exam-prep">
            <div className="intro"><h1>A1 Exam prep</h1></div>
            <div className="panel end-state">
              {ready ? <>
                <p>Sign in to practise for Goethe and telc A1.</p>
                <div className="end-actions"><button type="button" className="primary" onClick={() => setDialogOpen(true)}>Sign in</button></div>
              </> : <p role="status">Checking your session…</p>}
            </div>
          </section>)}
        {page === 'read' && <Read key={learner} learner={learner} indexOnly={route === 'read/words'} />}
        {page === 'cheat-sheet' && <CheatSheet />}
        {page === 'progress' && <Progress level={level} cards={cards} records={records}
          source={user ? account.progressMessage : 'Guest progress on this browser'}
          onReview={startReview} saving={saving || locked} />}
        <Game active={page === 'game'} user={user} online={ready} name={account.profile?.username} game={api?.game}
          cards={a1Cards} sound={sound} onSignIn={() => setDialogOpen(true)} />
        {page === 'discussion' && <Discussion key={learner} topic={topic} />}
        {page === 'leaderboard' && <Leaderboard key={learner} initialLevel={level}
          {...{ user, api, ready, records }} onSignIn={() => setDialogOpen(true)} />}
        {page === 'settings' && <section id="settings">
          <div className="intro"><p className="kicker">Lernigo</p><h1>Settings</h1></div>
          {membership.billing && <a className="outline" href="#pro">Manage Pro test</a>}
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
          {user ? <ProfileSettings key={learner} level={level} account={account} saving={saving} save={saveSettings} />
            : <button type="button" className="outline" onClick={() => setDialogOpen(true)}>Sign in to manage your profile</button>}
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
      {dialogOpen && <AccountDialog account={account} onClose={() => setDialogOpen(false)} onRegistered={() => {
        setReview(null);
        if (page === 'settings' || page === 'progress' || page === 'cheat-sheet') location.hash = 'practice';
      }} />}
    </Community.Provider>
  );
}

function StudyPages({ page, level, learner, cards, records, locked, track, sound, ready, saving, setSaving,
  signedIn, guestRemaining, onSignIn, onReview, review, onExitReview }) {
  const progress = useChallenges(learner);
  return (
    <>
      <section id="home" hidden={page !== 'home'}>
        {page === 'home' && <HomeCourse {...{ learner, onReview, signedIn, ready, onSignIn, records, progress, sound, saving }} />}
      </section>
      {level === 'A2' && !signedIn ? <section id="practice" hidden={page !== 'practice'}>
        <div className="intro"><p className="kicker">German vocabulary <span className="intro-level">A2</span></p><h1>Practice</h1></div>
        <div className="panel end-state">
          <h2>{ready ? 'Sign in to practise A2' : 'Checking your session…'}</h2>
          <div className="end-actions">
            {ready && <button type="button" className="primary" onClick={onSignIn}>Sign in</button>}
            <a className="outline" href="#practice">Practise A1</a>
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
