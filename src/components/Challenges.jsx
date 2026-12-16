import { Membership, CheckStatus, Limit } from './Pro.jsx';
import SentenceBuilder from './SentenceBuilder.jsx';
import { useContext, useEffect, useRef, useState } from 'react';
import { dailyQuestions, dueCards, mistakeCards, recordReview, rematchQuestions, reviewQuestions, streakInfo } from '../challenges.js';
import { english, german } from '../study.js';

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

  function start(mode) {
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
      const questions = mode === 'review' ? reviewQuestions(cards, due) : rematchQuestions(cards, missed);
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
      const updated = recordReview(state, entry.id, entry.correct, today, records[entry.id]?.last === 'wrong');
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
      {missed.length > 0 && <div className="panel challenge-panel rematch-panel">
        <div className="rematch-heading">
          <h3>Mistake rematch</h3>
          <strong className="rematch-count">
            {missed.length} {missed.length === 1 ? 'word needs' : 'words need'} review
          </strong>
        </div>
        <p>Get a word right on two later days to clear it.</p>
        <button className="outline" type="button" disabled={disabled} data-mode="rematch" onClick={() => start('rematch')}>
          Retry {Math.min(missed.length, 10)} {missed.length === 1 ? 'word' : 'words'}
        </button>
        <details className="rematch-words">
          <summary>See words to review</summary>
          <ul className="challenge-word-list">{missed.map(card => (
            <li key={card.id}><strong lang="de">{german(card)}</strong> · {english(card)}</li>
          ))}</ul>
        </details>
      </div>}
    </section>
  );

  const title = labels[session.mode];
  const wrongIds = new Set(attempt?.answers.filter(result => !result.correct).map(result => result.id));
  const wrong = cards.filter(card => wrongIds.has(card.id));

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
          {!!wrong.length && <button className="outline" type="button" onClick={() => {
            setSession({ mode: 'rematch', questions: rematchQuestions(cards, wrong), answers: [] });
          }}>Retry these words</button>}
        </>}
      {!storageAvailable && <p role="status">Browser storage is unavailable. Challenge progress is saved for this visit.</p>}
    </section>
  );
}

function WordList({ title, cards }) {
  return <div>
    <h4>{title}</h4>
    <ul className="challenge-word-list">{cards.map(card =>
      <li key={card.id}><span lang="de">{german(card)}</span> · {english(card)}</li>)}</ul>
  </div>;
}
