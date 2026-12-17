import { useState } from 'react';
import { shuffle } from '../study.js';
import { getGapTarget, hasFocusedTargets, practiceQuestionCount } from '../chapterPractice.js';

function Gap({ id, de, exampleIndex, onAnswer }) {
  const [value, setValue] = useState('');
  const target = getGapTarget(id, de, exampleIndex);
  if (!target) return <p role="status">This example needs a different practice question.</p>;
  const sentence = target.beforeWord
    ? de.slice(0, target.start) + '____ ' + de.slice(target.start)
    : de.slice(0, target.start) + '____' + de.slice(target.end);
  return <form onSubmit={event => {
    event.preventDefault();
    onAnswer(value.trim().normalize().toLowerCase() === target.answer.toLowerCase());
  }}>
    <p lang="de">{sentence}</p>
    <input lang="de" autoComplete="off" spellCheck={false} aria-label={id === 3 ? 'Missing sound or spelling' : id === 15 ? 'Article or Ø' : 'Missing word'} placeholder={id === 3 ? 'Sound or letters' : id === 15 ? 'Ø if no article' : 'Missing word'}
      value={value} onChange={event => setValue(event.target.value)} />
    <button className="primary" disabled={!value.trim()}>Check answer</button>
  </form>;
}

function Rebuild({ de, onAnswer }) {
  const [words] = useState(() => {
    const tokens = shuffle(de.split(' '));
    if (tokens.join(' ') === de) tokens.push(tokens.shift());
    return tokens;
  });
  const [order, setOrder] = useState([]);
  const sentence = order.map(i => words[i]).join(' ');
  return <>
    <p className="book-answer" lang="de" aria-live="polite">{sentence || '…'}</p>
    <div className="book-tiles" lang="de">{words.map((word, i) =>
      <button key={i} disabled={order.includes(i)} className="outline" onClick={() => setOrder([...order, i])}>{word}</button>)}</div>
    <div className="book-row">
      <button className="outline" disabled={!order.length} onClick={() => setOrder(order.slice(0, -1))}>Undo</button>
      <button className="primary" disabled={order.length !== words.length} onClick={() => onAnswer(sentence === de)}>Check answer</button>
    </div>
  </>;
}

function Question({ chapter, index, onAnswer, gapPractice }) {
  const { examples, id } = chapter;
  const exampleIndex = index % examples.length;
  const [de, en] = examples[exampleIndex];
  const [options] = useState(() => shuffle([en, ...shuffle(examples.map(pair => pair[1]).filter(text => text !== en)).slice(0, 2)]));
  const mode = Math.floor(index / examples.length);
  const hasFocus = getGapTarget(id, de, exampleIndex) !== null;
  const showGap = gapPractice && mode === 1 && hasFocus;
  const showRebuild = mode === 2 || mode === 1 && !showGap;
  return <div className="book-quiz-content">
    <div className="book-quiz-prompt">
      <h2>{mode === 0 ? 'Choose the meaning' : showGap && hasFocus ? 'Recall the missing word' : 'Rebuild the exact example'}</h2>
      <p lang={mode ? 'en' : 'de'}>{mode ? en : de}</p>
    </div>
    <div className="book-quiz-response">
      {mode === 0 && options.map(option =>
        <button key={option} className="outline" onClick={() => onAnswer(option === en)}>{option}</button>)}
      {showGap && <Gap {...{ id, de, exampleIndex, onAnswer }} />}
      {showRebuild && <Rebuild {...{ de, onAnswer }} />}
    </div>
  </div>;
}

export default function ChapterPractice({ chapter, entry, save, next }) {
  const gapPractice = hasFocusedTargets(chapter);
  const total = practiceQuestionCount(chapter);
  const answers = (entry.answers ?? []).slice(0, total);
  const score = answers.filter(Boolean).length;
  const bestScore = Math.min(entry.best ?? 0, total);
  const [feedback, setFeedback] = useState(null);
  const index = feedback === null ? answers.length : answers.length - 1;
  const example = chapter.examples[index % chapter.examples.length];

  function answer(correct) {
    const updated = [...answers, correct];
    const result = { answers: updated };
    if (updated.length === total) result.best = Math.max(bestScore, score + Number(correct));
    save(result);
    setFeedback(correct);
  }

  if (index >= total) return <div className="book-quiz">
    <h2>{score} of {total} correct</h2>
    <p>Best score · {bestScore}/{total}</p>
    {score < total && <details><summary>Review missed examples</summary>
      {chapter.examples.map(([de, en], i) => answers.some((right, j) => !right && j % chapter.examples.length === i)
        && <p key={de}><strong lang="de">{de}</strong><br />{en}</p>)}
    </details>}
    <a className="primary" href={next}>{next.endsWith('B1') ? 'Return to roadmap' : 'Next chapter'} →</a>
    <button className="outline" onClick={() => save({ answers: [] })}>Practise again</button>
  </div>;

  return <div className="book-quiz">
    <small>Question {index + 1} of {total} · {score} correct</small>
    <progress value={answers.length} max={total} aria-label="Questions answered" />
    {feedback === null ? <Question key={index} {...{ chapter, index, gapPractice }} onAnswer={answer} /> : <div className="book-quiz-content">
      <div className="book-quiz-prompt">
        <h2 role="status">{feedback ? 'Correct' : 'Compare with the original'}</h2>
        <p><strong lang="de">{example[0]}</strong><br />{example[1]}</p>
      </div>
      <div className="book-quiz-response">
        <p>{chapter.rule}</p>
        {!feedback && <><p>{chapter.pattern}</p><p>{chapter.note}</p></>}
        <button autoFocus className="primary" onClick={() => setFeedback(null)}>{answers.length === total ? 'See score' : 'Next question'} →</button>
      </div>
    </div>}
  </div>;
}
