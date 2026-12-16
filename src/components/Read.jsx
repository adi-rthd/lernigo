import Reader from './Reader.jsx';
import AnswerDetails from './AnswerDetails.jsx';
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { readLocal, writeLocal } from '../useAccount.js';
import { english, german, searchText } from '../study.js';
import { cardsForLevel } from '../data/index.js';

const collator = new Intl.Collator('de');

export default function Read({ level, learner, indexOnly }) {
  useEffect(() => () => window.speechSynthesis?.cancel(), [level, indexOnly]);
  return (
    <section id="read">
      <div className="intro home-intro">
        <h1>{indexOnly ? 'Word index' : 'Short reads'}</h1>
      </div>
      <nav className="reading-tabs" aria-label="Reading mode">
        <a href="#read" aria-current={!indexOnly ? 'page' : undefined}>Stories</a>
        <a href="#read/words" aria-current={indexOnly ? 'page' : undefined}>Word index</a>
      </nav>
      {indexOnly ? <WordIndex level={level} learner={learner} /> : <Reader level={level} learner={learner} />}
    </section>
  );
}

const pageSize = 20;
const types = [['all', 'All'], ['noun', 'Nouns'], ['verb', 'Verbs']];

function WordIndex({ level, learner }) {
  const key = 'lernigo:word-index:' + learner + ':' + level;
  const [place, setPlace] = useState(() => readLocal(key, null));
  const [saved, setSaved] = useState(true);
  const [chapter, setChapter] = useState('all');
  const [kind, setKind] = useState('all');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(0);
  const [position, setPosition] = useState(null);
  const list = useRef(null);
  const dialog = useRef(null);

  const cards = useMemo(() => cardsForLevel(level).sort((a, b) => collator.compare(a.word, b.word)), [level]);
  const chapters = [...new Set(cards.flatMap(card => card.chapters))].sort((a, b) => a - b);
  const pinned = cards.find(card => card.id === place?.pin);
  const last = cards.find(card => card.id === place?.last);
  const query = searchText(search.trim());
  const matches = useMemo(() => {
    const scope = chapter === 'all' ? cards : cards.filter(card => card.chapters.includes(Number(chapter)));
    if (!query) return scope;
    const exact = [];
    const partial = [];
    for (const card of scope) {
      const terms = [card.word, german(card), ...card.en.split(' | ')].map(searchText);
      if (terms.includes(query)) exact.push(card);
      else if (terms.some(term => term.includes(query))) partial.push(card);
    }
    return [...exact, ...partial];
  }, [cards, chapter, query]);
  const words = kind === 'all' ? matches : matches.filter(card => card.kind === kind);
  const pageCount = Math.ceil(words.length / pageSize);
  const start = page * pageSize;
  const visible = words.slice(start, start + pageSize);
  const current = position === null ? null : words[position];

  useLayoutEffect(() => {
    if (current && !dialog.current.open) dialog.current.showModal();
  }, [current]);

  function filter(setter, value) {
    setter(value);
    setPage(0);
    if (list.current.getBoundingClientRect().top < 0) list.current.scrollIntoView();
  }

  function remember(change) {
    const next = { ...place, ...change };
    setPlace(next);
    setSaved(writeLocal(key, next));
  }

  function togglePin(card) {
    remember({ pin: pinned === card ? null : card.id });
  }

  function resetFilters() {
    setKind('all');
    setChapter('all');
    setSearch('');
    setPage(0);
  }

  function turnPage(next) {
    setPage(next);
    list.current.scrollIntoView({ block: 'start' });
    list.current.focus({ preventScroll: true });
  }

  function openWord(card) {
    let index = words.indexOf(card);
    if (index < 0) {
      resetFilters();
      index = cards.indexOf(card);
    }
    setPage(Math.floor(index / pageSize));
    setPosition(index);
    remember({ last: card.id });
  }

  function closeWord() {
    setPosition(null);
    const row = list.current.querySelector('[aria-current="true"]');
    row?.focus({ preventScroll: true });
    row?.scrollIntoView({ block: 'nearest' });
  }

  return <div className="word-index">
    <aside className="index-tools" aria-label="Vocabulary filters">
      <input type="search" aria-label="Search German or English" placeholder="Search German or English"
        value={search} onChange={event => filter(setSearch, event.target.value)} />
      <select aria-label="Chapter" value={chapter} onChange={event => filter(setChapter, event.target.value)}>
        <option value="all">All chapters</option>
        {chapters.map(number => <option key={number} value={number}>Chapter {number}</option>)}
      </select>
      <div className="index-types" role="group" aria-label="Word type">
        {types.map(([value, label]) => (
          <button type="button" key={value} aria-pressed={kind === value}
            onClick={() => filter(setKind, value)}>
            {label} <span>{value === 'all' ? matches.length : matches.filter(card => card.kind === value).length}</span>
          </button>
        ))}
      </div>
      {(pinned || last) && <div className="index-shortcuts">
        {pinned && <button type="button" onClick={() => openWord(pinned)}>
          <small>Pinned</small><strong lang="de">{german(pinned)}</strong>
        </button>}
        {last && last !== pinned && <button type="button" onClick={() => openWord(last)}>
          <small>Last opened</small><strong lang="de">{german(last)}</strong>
        </button>}
      </div>}
      {!saved && <p className="field-hint" role="status">Reading position saved for this visit only.</p>}
    </aside>
    <section className="panel index-results" ref={list} tabIndex={-1} aria-label="Vocabulary">
      {words.length ? <>
        <div className="index-toolbar">
          <span role="status">{start + 1}–{start + visible.length} of {words.length}</span>
          {words.length > pageSize && <select aria-label="Jump to page" value={page} onChange={event => turnPage(Number(event.target.value))}>
            {Array.from({ length: pageCount }, (_, i) =>
              <option key={i} value={i}>Page {i + 1}{i === page ? ' of ' + pageCount : ' · ' + words[i * pageSize].word}</option>)}
          </select>}
        </div>
        <ul>
          {visible.map(card => (
            <li key={card.id}>
              <button type="button" className="index-word" aria-current={last === card ? 'true' : undefined}
                aria-haspopup="dialog" onClick={() => openWord(card)}>
                <strong lang="de">{german(card)}</strong>
                <span lang="en">{english(card)}</span>
                <small>{card.kind}</small>
              </button>
              <button type="button" className="index-pin" onClick={() => togglePin(card)}
                aria-pressed={pinned === card} aria-label={'Pin ' + german(card)} title={pinned === card ? 'Unpin word' : 'Pin word'}>
                <svg aria-hidden="true" width="19" height="22" viewBox="0 0 20 24" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round">
                  <path d="M3 21V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v17l-7-5z" fill={pinned === card ? 'currentColor' : 'none'} />
                </svg>
              </button>
            </li>
          ))}
        </ul>
        {words.length > pageSize && <div className="index-pages">
          <button className="outline" type="button" disabled={!page} onClick={() => turnPage(page - 1)}>← Previous</button>
          <span>{page + 1} / {pageCount}</span>
          <button className="outline" type="button" disabled={start + pageSize >= words.length} onClick={() => turnPage(page + 1)}>Next →</button>
        </div>}
      </> : <div className="index-empty">
        <p role="status">No matching words in this selection.</p>
        <button type="button" className="outline" onClick={resetFilters}>Show all {cards.length} words</button>
      </div>}
    </section>
    <dialog ref={dialog} className="quiz-details-dialog index-dialog" aria-label="Word details" onClose={closeWord}>
      {current && <>
        <AnswerDetails card={current} key={current.id} active>
          <button type="button" className="quiz-details-close" aria-label="Close word details" onClick={() => dialog.current.close()}>×</button>
        </AnswerDetails>
        <div className="index-meta">
          <span>{current.kind} · {current.chapters.length === 1 ? 'Chapter' : 'Chapters'} {current.chapters.join(', ')}</span>
          <button className="text-button" type="button" onClick={() => togglePin(current)}>{pinned === current ? 'Unpin' : 'Pin word'}</button>
        </div>
        <div className="index-pages">
          <button className="outline" type="button" disabled={position === 0} onClick={() => openWord(words[position - 1])}>← Previous</button>
          <span role="status">{position + 1} / {words.length}</span>
          <button className="outline" type="button" disabled={position + 1 === words.length} onClick={() => openWord(words[position + 1])}>Next →</button>
        </div>
      </>}
    </dialog>
  </div>;
}
