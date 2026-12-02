import { useState } from 'react';
import { speakGerman } from '../germanSpeech.js';
import { english, german } from '../study.js';

import { cardsForLevel } from '../data/index.js';

const collator = new Intl.Collator('de');

function searchText(text) {
  return text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replaceAll('ß', 'ss');
}

export default function Read() {
  const [level, setLevel] = useState('A1');
  const [kind, setKind] = useState('noun');
  const cards = cardsForLevel(level);
  const [chapter, setChapter] = useState(1);
  const [search, setSearch] = useState('');
  const query = searchText(search.trim());
  const chapters = [...new Set(cards.flatMap(card => card.chapters))].sort((a, b) => a - b);
  const chapterWords = cards.filter(card => card.chapters.includes(chapter));
  const groups = [
    { kind: 'noun', label: 'Nouns', words: chapterWords.filter(card => card.kind === 'noun') },
    { kind: 'verb', label: 'Verbs', words: chapterWords.filter(card => card.kind === 'verb') },
  ];
  const selected = groups.find(group => group.kind === kind);
  const alphabetical = (a, b) => collator.compare(a.word, b.word);
  const terms = card => [card.word, german(card), ...card.en.split(' | ')].map(searchText);
  const matches = query ? cards.filter(card => terms(card).some(term => term.includes(query))) : [];
  const exact = matches.filter(card => terms(card).includes(query));
  const results = (exact.length ? exact : matches).sort((a, b) =>
    Number(a.kind === 'verb') - Number(b.kind === 'verb') || alphabetical(a, b));

  return (
    <section id="read">
      <div className="intro">
        <p className="kicker">German vocabulary · {level}</p>
        <h1>Word index</h1>
        <p>Look up a word in German or English, or browse a chapter.</p>
      </div>
      <div className="read-controls">
        <label className="field">
          Search vocabulary
          <input type="search" value={search} placeholder="German word or English meaning"
            onChange={event => setSearch(event.target.value)} />
        </label>
        <label className="field">
          Level
          <select value={level} onChange={event => {
            const nextLevel = event.target.value;
            setLevel(nextLevel);
            setChapter(Math.min(...cardsForLevel(nextLevel).flatMap(card => card.chapters)));
          }}>
            <option value="A1">A1</option>
            <option value="A2">A2</option>
          </select>
        </label>
        <label className="field">
          Chapter
          <select value={chapter} disabled={!!query} onChange={event => setChapter(Number(event.target.value))}>
            {chapters.map(number => <option key={number} value={number}>Chapter {number}</option>)}
          </select>
        </label>
      </div>
      {query ? <>
        <p className="message read-search-status" role="status">
          {results.length ? `${results.length} ${results.length === 1 ? 'match' : 'matches'} in ${level}` : `No matching words in ${level}.`}
        </p>
        {!!results.length && <WordList title="Search results" words={results} searching />}
      </> : <>
        <div className="end-actions read-type-switch" role="group" aria-label="Word type">
          {groups.map(group => <button type="button" key={group.kind} aria-pressed={kind === group.kind}
            className={kind === group.kind ? 'primary' : 'outline'} onClick={() => setKind(group.kind)}>
            {group.label} ({group.words.length})
          </button>)}
        </div>
        <WordList title={selected.label} words={selected.words.sort(alphabetical)} />
      </>}
    </section>
  );
}

function WordList({ title, words, searching }) {
  const [audioError, setAudioError] = useState('');
  return (
    <section className="panel read-list" aria-label={title}>
      <h2>{title} <span>({words.length})</span></h2>
      {words.length ? (
        <dl>
          {words.map(card => (
            <div key={card.id}>
              <dt><span lang="de">{german(card)}</span>{searching && <small> ({card.kind})</small>}</dt>
              <dd>
                {english(card)}
                {searching && <div>
                  <button type="button" className="outline small" aria-label={`Listen to ${german(card)}`}
                    onClick={() => speakGerman(german(card), setAudioError)}>Listen</button>
                </div>}
              </dd>
            </div>
          ))}
        </dl>
      ) : <p className="empty-text">No {title.toLowerCase()} {searching ? 'match this search.' : 'in this chapter.'}</p>}
      {searching && audioError && <p className="message" role="status">{audioError}</p>}
    </section>
  );
}
