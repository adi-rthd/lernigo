import { useContext, useEffect, useState } from 'react';
import { readLocal, writeLocal } from '../useAccount.js';
import { speakGerman } from '../germanSpeech.js';
import { AskLink, ChapterExamples, Community } from './Community.jsx';
import Berlin from './Berlin.jsx';
import ChapterPractice from './ChapterPractice.jsx';
import a1 from '../data/grammar-a1.json';
import a2 from '../data/grammar-a2.json';
import b1 from '../data/grammar-b1.json';
import verbs from '../data/grammar-verbs.json';
import revision from '../data/grammar-revision.json';
import reference from '../data/grammar-reference.json';
import '../grammar.css';

const books = {
  A1: { chapters: a1, title: 'German foundations', groups: [
    [1, 'First sentences'], [5, 'Verbs and questions'], [12, 'Nouns and articles'],
    [17, 'Cases and negation'], [24, 'Modal verbs and word order'],
    [31, 'Prepositions and time'], [37, 'The past and connectors'],
  ] },
  A2: { chapters: a2, title: 'Everyday German', groups: [
    [41, 'Linking ideas'], [50, 'Cases and objects'], [55, 'Pronouns'],
    [59, 'Adjectives and comparisons'], [65, 'Place, time and direction'], [70, 'Tenses and clauses'],
  ] },
  B1: { chapters: b1, title: 'Independent German', groups: [
    [76, 'Telling stories'], [81, 'Time and contrast'], [87, 'Reasons and purpose'],
    [92, 'Infinitives and pronouns'], [99, 'Cases and endings'], [103, 'Complex sentences'],
  ] },
};
const levels = Object.keys(books);
const all = [...a1, ...a2, ...b1];
const link = section => '#learn/book-' + section;
const tabs = ['Lesson', 'Practice', 'Notebook'];
const breakdowns = {
  1: [['Subject', 'Ich'], ['Verb', 'lerne'], ['Object', 'Deutsch.']],
  2: [['Time', 'Am Montag'], ['Verb', 'arbeitet'], ['Subject', 'er'], ['Place', 'zu Hause.']],
  3: [['eye', 'mein'], ['ee', 'Brief'], ['oy', 'heute'], ['sh', 'Schule']],
  22: [['No', 'Nein.'], ['No car', 'Kein Auto.'], ['Not today', 'Nicht heute.']],
  33: [['Wo? · Where?', 'im Park'], ['Wohin? · Where to?', 'in den Park']],
  65: [['Wo? · Location', 'unter dem Tisch'], ['Wohin? · Destination', 'unter den Tisch']],
  82: [['Although', 'Obwohl'], ['Subject', 'es'], ['Verb last', 'regnet,'], ['Main clause', 'gehe ich raus.']],
};

export default function GrammarBook({ section, learner, ready }) {
  const { user, signIn } = useContext(Community);
  const key = 'lernigo:grammar:v1:' + learner;
  const [progress, setProgress] = useState(() => readLocal(key, {}) || {});
  const [failed, setFailed] = useState(false);
  const chapter = all.find(item => String(item.id) === section);
  const level = levels.find(name => books[name].chapters.includes(chapter) || name === section)
    ?? levels.find(name => name === progress.level) ?? 'A1';
  const book = books[level];
  const entry = progress[chapter?.id] ?? {};

  function save(changes) {
    const current = readLocal(key, progress) || {};
    const updated = { ...current, level, [level]: chapter.id,
      [chapter.id]: { ...current[chapter.id], ...changes } };
    setProgress(updated);
    setFailed(!writeLocal(key, updated));
  }

  if (!ready) return <p role="status">Checking your session…</p>;
  if (chapter && !user) return <section className="book">
    <a className="course-back" href={link(level)}>← {level} roadmap</a>
    <h1>{chapter.title}</h1>
    <button className="primary" onClick={signIn}>Sign in to learn {level}</button>
  </section>;

  return <section className="book">
    {failed && <p role="alert">Your browser couldn’t save this change. Copy any notes before leaving.</p>}
    {section === 'reference' ? <Reference level={level} />
      : chapter ? <Lesson {...{ chapter, entry, level, save }} />
      : <Roadmap {...{ level, book, progress }} />}
  </section>;
}

function Roadmap({ level, book, progress }) {
  const [query, setQuery] = useState('');
  const [saved, setSaved] = useState(false);
  const { chapters, groups, title } = book;
  const done = item => progress[item.id]?.best != null;
  const completed = chapters.filter(done).length;
  const recent = chapters.find(item => item.id === progress[level]);
  const resume = recent && !done(recent) ? recent :
    chapters.find(item => item.id > (recent?.id ?? 0) && !done(item)) ?? chapters.find(item => !done(item)) ?? chapters[0];
  const visible = chapters.filter(item => (!saved || progress[item.id]?.saved || progress[item.id]?.note?.trim())
    && (item.id + ' ' + item.title).toLowerCase().includes(query.trim().toLowerCase()));

  return <>
    <div className="book-row">
      <h1>Learn German</h1>
      <nav className="book-levels" aria-label="Grammar level">
        {levels.map(name => <a key={name} href={link(name)} aria-current={name === level ? 'page' : undefined}>{name}</a>)}
      </nav>
    </div>
    <div className="journal-page">
      <Berlin />
      <div className="journal-lesson">
        <p className="journal-unit">{level} · {title} · Chapter {resume.id}</p>
        <h2>{resume.title}</h2>
        <div className="journal-progress">
          <small>{completed} of {chapters.length} chapters complete</small>
          <progress aria-label={level + ' grammar'} value={completed} max={chapters.length} />
        </div>
        <a className="primary" href={link(resume.id)}>{completed === chapters.length ? 'Review' : recent ? 'Continue' : 'Start learning'} →</a>
      </div>
    </div>
    <div className="book-grid">
      <div>
        <h2>Grammar roadmap</h2>
        <div className="book-row">
          <input type="search" aria-label="Find a chapter" placeholder="Find a chapter" value={query} onChange={e => setQuery(e.target.value)} />
          <button className="outline" aria-pressed={saved} onClick={() => setSaved(!saved)}>Saved</button>
        </div>
        {!visible.length && <p role="status">{query ? 'No matching chapters.' : 'Save a chapter or write a note to find it here.'}</p>}
        {groups.map(([start, label], i) => {
          const end = groups[i + 1]?.[0] ?? Infinity;
          const items = visible.filter(item => item.id >= start && item.id < end);
          if (!items.length) return null;
          return <details className="book-group" key={start} open={!!query || saved || (resume.id >= start && resume.id < end)}>
            <summary>{label} <small>{items.filter(done).length}/{items.length}</small></summary>
            {items.map(item => <a className="book-item" key={item.id} href={link(item.id)}>
              <small>{String(item.id).padStart(2, '0')}</small>
              <span>{item.title}</span>
              <small>{done(item) ? progress[item.id].best + '/15' : progress[item.id]?.answers?.length ? 'Resume' : '→'}</small>
            </a>)}
          </details>;
        })}
      </div>
      <aside>
        <h2>Study tools</h2>
        <nav className="book-tools" aria-label="Study tools">
          {level !== 'B1' && <a href={'#learn-' + level.toLowerCase()}>{level} practical lessons →</a>}
          <a href={link('reference')}>Grammar tables &amp; templates →</a>
          <details><summary>200 German verbs</summary><VerbList /></details>
          <details><summary>{level} revision test</summary>
            <p>Translate into German, then compare with a sample answer.</p>
            {revision[levels.indexOf(level)].map(([prompt, answer]) => <details key={prompt}>
              <summary>{prompt}</summary><p lang="de">{answer}</p>
            </details>)}
          </details>
        </nav>
        <p className="field-hint">Scores and private notes are saved in this browser.</p>
      </aside>
    </div>
  </>;
}

function Reference({ level }) {
  return <>
    <a className="course-back" href={link(level)}>← Grammar roadmap</a>
    <h1>Grammar tables &amp; templates</h1>
    {reference.map(({ title, content }) => <details key={title} className="book-group book-reference">
      <summary>{title}</summary>
      {content.map((part, index) => {
        if (typeof part === 'string') return part.length < 55
          ? <h2 key={index}>{part}</h2> : <p key={index}>{part}</p>;
        const [columns, ...rows] = part;
        return <div key={index} className="book-table" tabIndex={0} role="region" aria-label={title}>
          <table>
            <thead><tr>{columns.map(label => <th key={label} scope="col">{label}</th>)}</tr></thead>
            <tbody>{rows.map(([label, ...cells], row) => <tr key={row}>
              <th scope="row">{label}</th>
              {cells.map((cell, i) => <td key={i}>{cell}</td>)}
            </tr>)}</tbody>
          </table>
        </div>;
      })}
    </details>)}
  </>;
}

function VerbList() {
  const [query, setQuery] = useState('');
  const matches = verbs.filter(row => row.join(' ').toLowerCase().includes(query.trim().toLowerCase()));
  return <div className="book-verbs">
    <input type="search" aria-label="Search verbs" placeholder="Search verbs" value={query} onChange={e => setQuery(e.target.value)} />
    {!matches.length && <p>No matching verbs.</p>}
    {matches.map(([word, meaning, perfect], i) => <p key={i}><strong lang="de">{word}</strong> · {meaning}<br /><span lang="de">{perfect}</span></p>)}
  </div>;
}

function Lesson({ chapter, level, entry, save }) {
  const { id, title, rule, pattern, note, usage, examples } = chapter;
  const [tab, setTab] = useState(entry.answers?.length && entry.answers.length < 15 ? 'Practice' : 'Lesson');
  const [error, setError] = useState('');
  useEffect(() => {
    save({});
    return () => window.speechSynthesis?.cancel();
  }, [id]);

  return <article className="book-lesson">
    <div className="book-row">
      <a className="course-back" href={link(level)}>← {level} roadmap</a>
      <button className="outline" aria-pressed={!!entry.saved} onClick={() => save({ saved: !entry.saved })}>
        {entry.saved ? 'Saved ✓' : 'Save chapter'}
      </button>
    </div>
    <p className="kicker">{level} · Chapter {id}</p>
    <h1>{title}</h1>
    <div className="book-tabs" role="group" aria-label="Chapter sections">
      {tabs.map(name => <button key={name} aria-pressed={tab === name} onClick={() => setTab(name)}>{name}</button>)}
    </div>
    {tab === 'Lesson' && <>
      <p>{rule}</p>
      <div className="book-pattern">
        <h2>{id === 3 ? 'Sound guide' : 'The pattern'}</h2>
        <p>{pattern}</p>
        {breakdowns[id] && <dl className="book-parts">
          {breakdowns[id].map(([label, value]) => <div key={label}>
            <dt>{label}</dt><dd lang="de">{value}</dd>
          </div>)}
        </dl>}
      </div>
      <h2>Five examples</h2>
      {error && <p role="alert">{error}</p>}
      {examples.map(([de, en]) => <div className="book-example" key={de}>
        <div><strong lang="de">{de}</strong><p>{en}</p></div>
        <button className="outline" aria-label={'Listen to ' + de} onClick={() => speakGerman(de, setError)}>Listen</button>
      </div>)}
      <h2>Watch out</h2><p>{note}</p>
      <h2>Try it in daily life</h2><p>{usage}</p>
      <button className="primary" onClick={() => { setTab('Practice'); window.scrollTo(0, 0); }}>
        {entry.answers?.length ? 'Continue practice' : 'Practise · 15 questions'} →
      </button>
    </>}
    {tab === 'Practice' && <ChapterPractice {...{ chapter, entry, save }} next={link(all[id]?.id ?? level)} />}
    {tab === 'Notebook' && <>
      <label className="field">Private notes
        <textarea rows={5} value={entry.note ?? ''} onChange={e => save({ note: e.target.value })}
          placeholder="Write your own sentence or a reminder…" />
      </label>
      <p className="field-hint">Saved in this browser. Find your notes under Saved on the roadmap.</p>
      <h2>Community examples</h2>
      <ChapterExamples chapter={id} />
    </>}
    <AskLink topic={level + ' · ' + title}>Ask about this chapter →</AskLink>
  </article>;
}
