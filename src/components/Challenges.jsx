import { Membership, CheckStatus, Limit } from './Pro.jsx';
import SentenceBuilder from './SentenceBuilder.jsx';
import { useContext, useEffect, useRef, useState } from 'react';
import { dailyQuestions, dueCards, mistakeCards, recordReview, rematchQuestions, rematchWords, reviewQuestions, streakInfo } from '../challenges.js';
import { english, german, searchText } from '../study.js';

const labels = { review: 'Scheduled review', daily: 'Daily 5', rematch: 'Mistake Rematch' };
const instructions = {
  article: 'Choose the article.',
  sentence: 'Choose the English meaning of the highlighted word.',
  meaning: 'Choose the English meaning.',
};

export default function Challenges({ level, cards, records, progress, sound, disabled, onSignIn }) {
  const { consume, billing, full } = useContext(Membership);
  const [waiting, setWaiting] = useState(false);
  const token = useRef(null);
  const { data, today, update, storageAvailable } = progress;
  const [session, setSession] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const titleRef = useRef(null);
  const nextRef = useRef(null);
  const returnRef = useRef(null);
  const hubRef = useRef(null);
  const returning = useRef(false);
  const missed = onSignIn ? [] : mistakeCards(cards, records, data.mistakes);
  const rematch = rematchWords(missed);
  const due = onSignIn ? [] : dueCards(cards, data, today);
  const dailyKey = level === 'A2' ? 'dailyA2' : 'daily';
  const history = data[dailyKey] ?? {};
  const daily = history[today];
  const streak = streakInfo(history, today);
  const activeDaily = session?.mode === 'daily';
  const expired = activeDaily && session.day !== today;
  const attempt = activeDaily ? history[session.day] : session;
  const score = attempt?.answers.filter(answer => answer.correct).length ?? 0;
  const current = feedback?.question ?? attempt?.questions[attempt.answers.length];

  useEffect(() => {
    if (feedback) nextRef.current?.focus();
    else if (session) titleRef.current?.focus();
    else if (returning.current) {
      const trigger = hubRef.current?.querySelector('[data-mode="' + returning.current + '"]');
      returning.current = false;
      (trigger ?? returnRef.current)?.focus();
    }
  }, [session?.mode, feedback]);

  function start(mode, selection) {
    if (onSignIn) {
      onSignIn();
      return;
    }
    if (mode === 'daily') {
      update(state => state[dailyKey]?.[today] ? state : {
        ...state, [dailyKey]: { ...state[dailyKey], [today]: { questions: dailyQuestions(cards, missed), answers: [] } },
      });
      setSession({ mode, day: today });
    } else {
      const questions = mode === 'review' ? reviewQuestions(cards, due) : rematchQuestions(cards, selection);
      if (!questions.length) return;
      setSession({ mode, questions, answers: [] });
    }
    setFeedback(null);
  }

  function back() {
    token.current = null;
    returning.current = session.mode;
    setSession(null);
    setFeedback(null);
  }

  async function answer(choice, index) {
    if (waiting || feedback || !current || expired) return;
    token.current ??= crypto.randomUUID();
    setWaiting(true);
    const acceptedByPlan = await consume('practice', token.current);
    setWaiting(false);
    if (!acceptedByPlan) return;
    token.current = null;
    const entry = { id: current.id, correct: choice.correct };
    const answers = [...attempt.answers, entry];
    const finished = answers.length === attempt.questions.length;
    let accepted = false;
    update(state => {
      if (activeDaily && state[dailyKey]?.[session.day]?.answers.length !== attempt.answers.length) return state;
      accepted = true;
      const word = session.mode === 'rematch' && rematch.find(item => item.ids.includes(entry.id));
      const ids = word?.ids ?? [entry.id];
      const updated = ids.reduce((result, id) =>
        recordReview(result, id, entry.correct, today, records[id]?.last === 'wrong'), state);
      if (!activeDaily) return updated;
      return { ...updated, [dailyKey]: {
        ...state[dailyKey], [session.day]: { ...attempt, answers, finished },
      } };
    });
    if (!accepted) return;
    if (!activeDaily) setSession({ ...session, answers, finished });
    setFeedback({ index, question: current, number: answers.length });
    void Promise.resolve(sound.unlock?.()).then(() => sound.play(choice.correct ? 'correct' : 'incorrect', 'home'));
  }

  if (!session) return (
    <section ref={hubRef} className="challenge-hub" aria-label="Practice challenges">
      {due.length > 0 && <div className="panel daily-challenge scheduled-review">
        <div>
          <h3>{due.length} {due.length === 1 ? 'word' : 'words'} due for review</h3>
          <p>Up to 10 words per round.</p>
        </div>
        <button className="primary" type="button" disabled={disabled} data-mode="review" onClick={() => start('review')}>
          Review {Math.min(10, due.length)}
        </button>
      </div>}
      <div className="panel daily-challenge">
        <div>
          <h3>Daily 5 · {level}</h3>
          {daily && <p>{daily.finished ? daily.answers.filter(answer => answer.correct).length + ' / 5 correct'
            : daily.answers.length + ' / 5 answered'}</p>}
          <p>{streak.current} day{streak.current === 1 ? '' : 's'} in a row · Best {streak.best}</p>
          <details className="streak-help"><summary>Streak rules</summary><p className="field-hint">{streak.skipUsed ? 'This week’s skip has been used.' : 'One missed day is covered each week.'}</p></details>
        </div>
        <button ref={returnRef} className="primary" type="button" disabled={disabled} onClick={() => start('daily')}>
          {onSignIn ? 'Sign in to play' : daily?.finished ? 'View today’s result' : daily ? 'Resume Daily 5' : 'Start Daily 5'}
        </button>
      </div>
      <SentenceBuilder level={level} onSignIn={onSignIn} disabled={disabled} />
      {rematch.length > 0 && <MistakeRematch cards={rematch.map(word => word.card)}
        disabled={disabled} onRetry={selection => start('rematch', selection)} />}
    </section>
  );

  const title = labels[session.mode];
  const wrongIds = new Set(attempt?.answers.filter(result => !result.correct).map(result => result.id));
  const wrong = rematchWords(cards.filter(card => wrongIds.has(card.id))).map(word => word.card);

  return (
    <section className="panel challenge-panel challenge-session" aria-label={title}>
      <div className="session-line"><h2 ref={titleRef} tabIndex={-1}>{title}</h2><button className="text-button" type="button" disabled={waiting} onClick={back}>Back to challenges</button></div>
      {expired || !attempt ? <p>A new daily challenge is ready.</p>
        : current && !feedback && !billing ? <CheckStatus />
        : current && !feedback && full('practice') ? <Limit kind="practice" />
        : current ? <>
          <p className="field-hint">Question {feedback?.number ?? attempt.answers.length + 1} of {attempt.questions.length}</p>
          <p>{instructions[current.format]}</p>
          <p className="challenge-prompt" lang="de">{current.word
            ? current.prompt.split(/([^\p{L}]+)/u).map((part, index) => part.toLowerCase() === current.word.toLowerCase()
              ? <strong key={index}>{part}</strong> : part)
            : current.prompt}</p>
          <div className="quiz-options">{current.choices.map((choice, index) =>
            <button key={choice.text} type="button" disabled={waiting || !!feedback} onClick={() => answer(choice, index)}
              data-result={feedback ? choice.correct ? 'right' : feedback.index === index ? 'wrong' : undefined : undefined}>
              {choice.text}
            </button>)}</div>
          {feedback && <div className="challenge-feedback">
            <p role="status">{current.choices[feedback.index].correct ? 'Correct!' : `Answer: ${current.choices.find(option => option.correct).text}`}</p>
            <button ref={nextRef} className="primary" type="button" onClick={() => setFeedback(null)}>{attempt.finished ? 'See results' : 'Next question'}</button>
          </div>}
        </> : <>
          <h3>{score} / {attempt.questions.length} correct</h3>
          {session.mode === 'review' && <p>{due.length ? due.length + ' still due.' : 'All caught up for today.'}</p>}
          {activeDaily && <p>Daily challenge complete. Come back tomorrow for five more.</p>}
          {!!wrong.length && <WordList title="Practise again" cards={wrong} />}
          {!!wrong.length && <button className="outline" type="button" onClick={() => start('rematch', wrong)}>Retry these words</button>}
        </>}
      {!storageAvailable && <p role="status">Browser storage is unavailable. Challenge progress is saved for this visit.</p>}
    </section>
  );
}

function retryLabel(count) {
  return count === 1 ? 'Retry 1 word' : 'Retry ' + Math.min(count, 10) + ' words';
}

function MistakeRematch({ cards, disabled, onRetry }) {
  const dialog = useRef(null);
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const query = searchText(search.trim());
  const matches = query ? cards.filter(card =>
    searchText(german(card)).includes(query) || searchText(english(card)).includes(query)) : cards;

  return <div className="panel challenge-panel rematch-panel">
    <div className="rematch-heading">
      <h3>Mistake rematch</h3>
      <strong className="rematch-count">{cards.length} to review</strong>
    </div>
    <p>Get a word right on two later days to clear it.</p>
    <div className="rematch-actions">
      <button className="primary" type="button" disabled={disabled} data-mode="rematch" onClick={() => onRetry(cards)}>
        {retryLabel(cards.length)}
      </button>
      <button className="outline" type="button" aria-haspopup="dialog" onClick={() => {
        setOpen(true);
        dialog.current.showModal();
      }}>
        {cards.length === 1 ? 'View word' : 'View all ' + cards.length}
      </button>
    </div>
    <dialog className="rematch-dialog" ref={dialog} aria-labelledby="rematch-title" data-long={cards.length > 5}
      onClose={() => { setOpen(false); setSearch(''); }}>
      <header>
        <div className="dialog-head">
          <h2 id="rematch-title">Words to review</h2>
          <button type="button" className="outline" aria-label="Close word list" onClick={() => dialog.current.close()}>×</button>
        </div>
        <input type="search" placeholder="Search German or English" aria-label="Search German or English"
          value={search} onChange={event => setSearch(event.target.value)} />
      </header>
      {open && <div className="rematch-list" key={query} tabIndex={0} role="region" aria-label="Review words">
        {matches.length ? <ul>{matches.map(card =>
          <li key={card.id}><strong lang="de">{german(card)}</strong><span lang="en">{english(card)}</span></li>
        )}</ul> : <p>No words match your search.</p>}
      </div>}
      <div className="rematch-footer">
        <span role="status">{query ? matches.length + ' of ' : ''}{cards.length} {cards.length === 1 ? 'word' : 'words'}</span>
        {matches.length > 0 && <button className="primary" type="button" disabled={disabled} onClick={() => {
          dialog.current.close();
          onRetry(matches);
        }}>{retryLabel(matches.length)}</button>}
      </div>
    </dialog>
  </div>;
}

function WordList({ title, cards }) {
  return <div>
    <h4>{title}</h4>
    <ul className="challenge-word-list">{cards.map(card =>
      <li key={card.id}><span lang="de">{german(card)}</span> · {english(card)}</li>)}</ul>
  </div>;
}
