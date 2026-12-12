import { AskLink } from './Community.jsx';
import Berlin from './Berlin.jsx';
import { useState } from 'react';
import { stories } from '../data/stories.js';
import { readLocal, writeLocal } from '../useAccount.js';
import { speakGerman } from '../germanSpeech.js';

export default function Reader({ level, learner }) {
  const shelf = stories[level];
  const key = 'lernigo:reader:' + learner + ':' + level;
  const [index, setIndex] = useState(() => {
    const saved = readLocal(key, 0);
    return Number.isInteger(saved) && shelf[saved] ? saved : 0;
  });
  const story = shelf[index];
  const [answer, setAnswer] = useState(null);
  const [error, setError] = useState('');
  function choose(next) {
    window.speechSynthesis?.cancel();
    setIndex(next);
    writeLocal(key, next);
    setAnswer(null);
    setError('');
  }
  return <section className="reader">
    <nav aria-label="Short stories">
      {shelf.map((item, i) => <button key={item.title} lang="de" aria-pressed={index === i} onClick={() => choose(i)}>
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
        <p>{story.subtitle}</p>
      </header>
      {error && <p role="alert">{error}</p>}
      <small>Tap a paragraph for English</small>
      {story.lines.map(([de, en]) => <details key={de}>
        <summary lang="de">{de}</summary><p>{en}</p>
      </details>)}
      <section className="reader-check">
        <h3>{story.question}</h3>
        <div className="end-actions">{story.options.map((option, i) =>
          <button className={answer === i ? 'primary' : 'outline'} key={option} onClick={() => setAnswer(i)}>{option}</button>)}</div>
        {answer !== null && <p role="status">{answer === story.answer ? 'Correct! ' : 'Try again. '}{story.note}</p>}
        <div className="session-line">
          <AskLink topic={level + ' · ' + story.title}>Ask a question</AskLink>
          <button className="text-button" onClick={() => {
            choose((index + 1) % shelf.length);
            window.scrollTo(0, 0);
          }}>Next story →</button>
        </div>
      </section>
    </article>
  </section>;
}
