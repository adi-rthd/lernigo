import { AskLink } from './Community.jsx';
import Berlin from './Berlin.jsx';
import { useEffect, useState } from 'react';
import passages from '../content/reading.json';
import { stories } from '../data/stories.js';
import { readLocal, writeLocal } from '../useAccount.js';
import { speakGerman } from '../germanSpeech.js';

const extraStories = passages.filter(item => item.topic?.trim() && item.paragraph?.trim()).map(item => ({
  level: item.level,
  title: item.topic,
  place: 'Lesen',
  lines: [[item.paragraph, item.translation]],
}));

export default function Reader({ level, learner, practice = false }) {
  const extra = extraStories.filter(item => item.level === level);
  const shelf = practice && extra.length ? extra : [...stories[level], ...extra];
  const key = (practice ? 'lernigo:reading-practice:' : 'lernigo:reader:') + learner + ':' + level;
  const [index, setIndex] = useState(() => {
    const saved = readLocal(key, 0);
    return Number.isInteger(saved) && shelf[saved] ? saved : 0;
  });
  const story = shelf[index];
  const [answer, setAnswer] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => () => window.speechSynthesis?.cancel(), []);
  function choose(next) {
    window.speechSynthesis?.cancel();
    setIndex(next);
    writeLocal(key, next);
    setAnswer(null);
    setError('');
  }
  return <section className="reader">
    <nav aria-label="Short stories">
      {shelf.map((item, i) => <button key={i} lang="de" aria-pressed={index === i} onClick={() => choose(i)}>
        <small>{item.place}</small>{item.title}
      </button>)}
    </nav>
    <article className="reader-page" key={index}>
      <header>
        {story.place === 'Berlin' && <Berlin />}
        <div className="session-line">
          <span>{story.place} · {level}</span>
          <button className="outline small" onClick={() => speakGerman(story.lines.map(line => line[0]).join(' '), setError)}>Listen</button>
        </div>
        <h2 lang="de">{story.title}</h2>
        {story.subtitle && <p>{story.subtitle}</p>}
      </header>
      {error && <p role="alert">{error}</p>}
      {story.lines.some(([, en]) => en) && <small>Tap a paragraph for English</small>}
      {story.lines.map(([de, en]) => en ? <details key={de}>
        <summary lang="de">{de}</summary><p>{en}</p>
      </details> : <p key={de} lang="de" style={{ whiteSpace: 'pre-line' }}>{de}</p>)}
      <section className="reader-check">
        {story.question && <>
        <h3>{story.question}</h3>
        <div className="end-actions">{story.options.map((option, i) =>
          <button className={answer === i ? 'primary' : 'outline'} key={option} onClick={() => setAnswer(i)}>{option}</button>)}</div>
        {answer !== null && <p role="status">{answer === story.answer ? 'Correct! ' : 'Try again. '}{story.note}</p>}
        </>}
        <div className="session-line">
          <AskLink topic={level + ' · ' + story.title}>Ask a question</AskLink>
          {shelf.length > 1 && <button className="text-button" onClick={() => {
            choose((index + 1) % shelf.length);
            window.scrollTo(0, 0);
          }}>Next story →</button>}
        </div>
      </section>
    </article>
  </section>;
}
