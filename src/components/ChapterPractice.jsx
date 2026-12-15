import { useState } from 'react';
import { shuffle } from '../study.js';

// Prefer the grammatical feature taught in the lesson over a random missing noun.
function targetWord(id, words) {
  if (id === 1) return 1;
  if (id === 2) return words[0] === 'Am' || words[0] === 'Das' ? 2 : 1;
  if (id === 3) return 0;
  if (id >= 12 && id <= 14) return 0;
  const focus = id === 22 ? /^(nicht|kein\w*)$/i
    : [33, 65, 66].includes(id) ? /^(dem|den|der|die|das|in|im|ins|am|ans)$/i
    : id >= 17 && id <= 21 || id >= 50 && id <= 55 ? /^(d[ae][rsnm]|die|ein\w*|mein\w*|mir|dir|ih[mn]|uns|euch)$/i
    : id >= 37 && id <= 39 || id >= 76 && id <= 80 ? /^(war\w*|hat\w*|ist|bin|sind|habe\w*|wird|werde\w*)$/i
    : /^(weil|dass|wenn|als|obwohl|ob|damit|während|nachdem|bevor|falls|bis|seitdem|trotzdem|deshalb|indem|sobald|solange|ohne|anstatt|da)$/i;
  const index = words.findLastIndex(word => focus.test(word));
  return index >= 0 ? index : Math.min(1, words.length - 1);
}

function Gap({ id, de, onAnswer }) {
  const [value, setValue] = useState('');
  const tokens = [...de.matchAll(/[\p{L}0-9]+/gu)];
  const token = tokens[targetWord(id, tokens.map(match => match[0]))];
  return <form onSubmit={event => {
    event.preventDefault();
    onAnswer(value.trim().normalize().toLowerCase() === token[0].toLowerCase());
  }}>
    <p lang="de">{de.slice(0, token.index)}____{de.slice(token.index + token[0].length)}</p>
    <input lang="de" autoComplete="off" spellCheck={false} aria-label="Missing word" placeholder="Missing word"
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

function Question({ chapter, index, onAnswer }) {
  const { examples, id } = chapter;
  const [de, en] = examples[index % examples.length];
  const [options] = useState(() => shuffle([en, ...shuffle(examples.map(pair => pair[1]).filter(text => text !== en)).slice(0, 2)]));
  const mode = Math.floor(index / examples.length);
  return <>
    <h2>{['Choose the meaning', 'Recall the missing word', 'Rebuild the exact example'][mode]}</h2>
    <p lang={mode ? 'en' : 'de'}>{mode ? en : de}</p>
    {mode === 0 && options.map(option =>
      <button key={option} className="outline" onClick={() => onAnswer(option === en)}>{option}</button>)}
    {mode === 1 && <Gap {...{ id, de, onAnswer }} />}
    {mode === 2 && <Rebuild {...{ de, onAnswer }} />}
  </>;
}

export default function ChapterPractice({ chapter, entry, save, next }) {
  const answers = entry.answers ?? [];
  const total = chapter.examples.length * 3;
  const score = answers.filter(Boolean).length;
  const [feedback, setFeedback] = useState(null);
  const index = feedback === null ? answers.length : answers.length - 1;
  const example = chapter.examples[index % chapter.examples.length];

  function answer(correct) {
    const updated = [...answers, correct];
    const result = { answers: updated };
    if (updated.length === total) result.best = Math.max(entry.best ?? 0, score + Number(correct));
    save(result);
    setFeedback(correct);
  }

  if (index === total) return <div className="book-quiz">
    <h2>{score} of {total} correct</h2>
    <p>Best score · {entry.best}/{total}</p>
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
    {feedback === null ? <Question key={index} {...{ chapter, index }} onAnswer={answer} /> : <>
      <h2 role="status">{feedback ? 'Correct' : 'Compare with the original'}</h2>
      <p><strong lang="de">{example[0]}</strong><br />{example[1]}</p>
      {!feedback && <p>{chapter.pattern}</p>}
      <button autoFocus className="primary" onClick={() => setFeedback(null)}>{answers.length === total ? 'See score' : 'Next question'} →</button>
    </>}
  </div>;
}
