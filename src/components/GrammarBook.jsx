import { useContext, useEffect, useState } from 'react';
import { readLocal, writeLocal } from '../useAccount.js';
import { speakGerman } from '../germanSpeech.js';
import { AskLink, ChapterExamples, Community } from './Community.jsx';
import Berlin from './Berlin.jsx';
import ChapterPractice from './ChapterPractice.jsx';
import { GrammarTable, GrammarNote } from './GrammarReference.jsx';
import { practiceQuestionCount } from '../chapterPractice.js';
import '../grammar.css';

const outlines = {
  A1: { title: 'German foundations', groups: [
    [1, 'First sentences'], [5, 'Verbs and questions'], [12, 'Nouns and articles'],
    [17, 'Cases and negation'], [24, 'Modal verbs and word order'],
    [31, 'Prepositions and time'], [37, 'The past and connectors'],
  ] },
  A2: { title: 'Everyday German', groups: [
    [41, 'Linking ideas'], [50, 'Cases and objects'], [55, 'Pronouns'],
    [59, 'Adjectives and comparisons'], [65, 'Place, time and direction'], [70, 'Tenses and clauses'],
  ] },
  B1: { title: 'Independent German', groups: [
    [76, 'Telling stories'], [81, 'Time and contrast'], [87, 'Reasons and purpose'],
    [92, 'Infinitives and pronouns'], [99, 'Cases and endings'], [103, 'Complex sentences'],
  ] },
};
const levels = Object.keys(outlines);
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

export default function GrammarBook({ section, learner, ready, data }) {
  const { a1, a2, b1, reference } = data;
  const chapters = { A1: a1, A2: a2, B1: b1 };
  const all = [...a1, ...a2, ...b1];
  const { user, signIn } = useContext(Community);
  const key = 'lernigo:grammar:v1:' + learner;
  const [progress, setProgress] = useState(() => readLocal(key, {}) || {});
  const [failed, setFailed] = useState(false);
  const chapter = all.find(item => String(item.id) === section);
  const [requestedLevel, view] = (section ?? '').split('-');
  const level = levels.find(name => chapters[name].includes(chapter) || name === requestedLevel)
    ?? levels.find(name => name === progress.level) ?? 'A1';
  const book = { ...outlines[level], chapters: chapters[level] };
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
    <a className="course-back" href={link(level)}>← {level} lessons</a>
    <h1>{chapter.title}</h1>
    <button className="primary" onClick={signIn}>Sign in to learn {level}</button>
  </section>;

  return <section className="book">
    {failed && <p role="alert">Your browser couldn’t save this change. Copy any notes before leaving.</p>}
    {section === 'reference' || view === 'reference' ? <Reference level={level} reference={reference} />
      : chapter ? <Lesson {...{ chapter, entry, level, save, all }} tables={data.grammarTables?.[level]} notes={data.notes?.[level]} />
      : <Roadmap {...{ level, book, progress, view, data }} />}
  </section>;
}

function Roadmap({ level, book, progress, view, data }) {
  const [query, setQuery] = useState('');
  const { chapters, groups } = book;
  const done = item => progress[item.id]?.best != null;
  const completed = chapters.filter(done).length;
  const recent = chapters.find(item => item.id === progress[level]);
  const resume = recent && !done(recent) ? recent :
    chapters.find(item => item.id > (recent?.id ?? 0) && !done(item)) ?? chapters.find(item => !done(item)) ?? chapters[0];
  const currentUnit = groups.findLastIndex(([start]) => start <= resume.id);
  const unit = groups.findIndex(([start]) => view === 'unit' + start);
  const selected = unit < 0 ? currentUnit : unit;
  const saved = view === 'saved';
  const tools = view === 'tools';
  const search = view === 'search';
  const unitLink = index => link(level + '-unit' + groups[index][0]);
  const matches = chapters.filter(item => {
    if (saved) return progress[item.id]?.saved || progress[item.id]?.note?.trim();
    if (search) return (item.id + ' ' + item.title).toLowerCase().includes(query.trim().toLowerCase());
    return item.id >= groups[selected][0] && item.id < (groups[selected + 1]?.[0] ?? Infinity);
  });

  return <div className="course-desk">
    <div className="book-row">
      <h1>Learn German</h1>
    </div>
    {!tools && !saved && !search && <div className="journal-page">
      <Berlin />
      <div className="journal-lesson">
        <p className="journal-unit">Chapter {resume.id} · {completed}/{chapters.length} complete</p>
        <h2>{resume.title.split(' — ').at(-1)}</h2>
        <a className="primary" href={link(resume.id)}>{completed === chapters.length ? 'Review' : recent ? 'Continue' : 'Start lesson'} →</a>
      </div>
    </div>}
    <nav className="course-sections" aria-label="Course sections">
      <a href={link(level)} aria-current={!saved && !tools && !search ? 'page' : undefined}>Lessons</a>
      <a href={link(level + '-saved')} aria-current={saved ? 'page' : undefined}>Saved</a>
      <a href={link(level + '-tools')} aria-current={tools ? 'page' : undefined}>Tools</a>
      <a href={link(level + '-search')} aria-current={search ? 'page' : undefined} aria-label="Find a chapter">
        <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <circle cx="10" cy="10" r="7" /><path d="m15 15 6 6" />
        </svg>
      </a>
    </nav>
    {tools ? <StudyTools level={level} data={data} /> : <>
      {search ? <input autoFocus type="search" aria-label="Search chapters" placeholder={'Search all ' + level + ' chapters'}
        value={query} onChange={event => setQuery(event.target.value)} />
        : saved ? <h2>Saved lessons &amp; notes</h2>
        : <div className="unit-heading">
          <div><small>Unit {selected + 1} of {groups.length}</small><h2>{groups[selected][1]}</h2></div>
          <label className="outline">All units <span aria-hidden="true">⌄</span>
            <select aria-label="All units" value={selected} onChange={event => { location.hash = unitLink(Number(event.target.value)); }}>
              {groups.map(([start, name], index) => <option key={start} value={index}>{index + 1}. {name}</option>)}
            </select>
          </label>
        </div>}
      {!matches.length && <p role="status">{saved ? 'Save a chapter or write a note in its notebook to find it here.' : 'No matching chapters.'}</p>}
      <div className="chapter-list">
        {matches.map(item => {
          const record = progress[item.id];
          const questionCount = practiceQuestionCount(item);
          const [term, meaning] = item.title.split(' — ');
          const active = resume === item && !done(item);
          return <a className="chapter-link" key={item.id} href={link(item.id)} aria-current={active ? 'step' : undefined}>
            <span className="chapter-number">{done(item) ? '✓' : item.id}</span>
            <span>{meaning || term}{meaning && <small lang="de">{term}</small>}
              {saved && record.note?.trim() && <small className="chapter-note">{record.note}</small>}
            </span>
            <small>{done(item) ? Math.min(record.best, questionCount) + '/' + questionCount : record?.answers?.length ? 'Resume' : '→'}</small>
          </a>;
        })}
      </div>
      {!search && !saved && <nav className="unit-links" aria-label="Browse units">
        {selected > 0 && <a href={unitLink(selected - 1)}>← Previous unit</a>}
        {selected + 1 < groups.length && <a rel="next" href={unitLink(selected + 1)}>Next unit →</a>}
      </nav>}
      {saved && <p className="field-hint">Private notes and scores are saved in this browser.</p>}
    </>}
  </div>;
}

function StudyTools({ level, data: { verbs, revision } }) {
  return <nav className="book-tools" aria-label="Study tools">
    {level !== 'B1' && <a href={'#learn-' + level.toLowerCase()}>{level} practical lessons →</a>}
    <a href={link(level + '-reference')}>Grammar tables &amp; templates →</a>
    <details><summary>200 German verbs</summary><VerbList verbs={verbs} /></details>
    <details><summary>{level} revision test</summary>
      <p>Translate into German, then compare with a sample answer.</p>
      {revision[levels.indexOf(level)].map(([prompt, answer]) => <details key={prompt}>
        <summary>{prompt}</summary><p lang="de">{answer}</p>
      </details>)}
    </details>
  </nav>;
}

function Reference({ level, reference }) {
  return <>
    <a className="course-back" href={link(level + '-tools')}>← Study tools</a>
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

function VerbList({ verbs }) {
  const [query, setQuery] = useState('');
  const matches = verbs.filter(row => row.join(' ').toLowerCase().includes(query.trim().toLowerCase()));
  return <div className="book-verbs">
    <input type="search" aria-label="Search verbs" placeholder="Search verbs" value={query} onChange={e => setQuery(e.target.value)} />
    {!matches.length && <p>No matching verbs.</p>}
    {matches.map(([word, meaning, perfect], i) => <p key={i}><strong lang="de">{word}</strong> · {meaning}<br /><span lang="de">{perfect}</span></p>)}
  </div>;
}

function Lesson({ chapter, level, entry, save, all, tables = [], notes = [] }) {
  const { id, title, rule, pattern, note, usage, examples, worked = [], model } = chapter;
  const chapterTables = tables.filter(([, , , ids]) => ids.includes(id));
  const chapterNotes = notes.filter(([, , , ids]) => ids.includes(id));
  const questionCount = practiceQuestionCount(chapter);
  const [tab, setTab] = useState(entry.answers?.length && entry.answers.length < questionCount ? 'Practice' : 'Lesson');
  const [error, setError] = useState('');
  useEffect(() => {
    save({});
    return () => window.speechSynthesis?.cancel();
  }, [id]);

  return <article className="book-lesson">
    <div className="book-row">
      <a className="course-back" href={link(level)}>← {level} lessons</a>
      <button className="outline" aria-pressed={!!entry.saved} onClick={() => save({ saved: !entry.saved })}>
        {entry.saved ? 'Saved ✓' : 'Save chapter'}
      </button>
    </div>
    <p className="kicker">{level} · Chapter {id}</p>
    <h1>{title}</h1>
    <div className="book-tabs" role="group" aria-label="Chapter sections">
      {tabs.map(name => <button key={name} aria-pressed={tab === name} onClick={() => setTab(name)}>{name}</button>)}
    </div>
    {tab === 'Lesson' && <div className="lesson-content">
      <section className="lesson-explanation" aria-labelledby="lesson-explanation-heading">
        <h2 id="lesson-explanation-heading">Understanding the grammar</h2>
        <p>{rule.replaceAll('->', '→')}</p>
        {chapterTables.length > 0 && <div className="lesson-references" aria-label="Grammar tables to remember">
          {chapterTables.map(table => <GrammarTable key={table[0]} table={table} />)}
        </div>}
        <div className="book-pattern">
          <h2>{id === 3 ? 'Sound guide' : 'The pattern'}</h2>
          <p>{pattern.replaceAll('->', '→')}</p>
          {breakdowns[id] && <dl className="book-parts">
            {breakdowns[id].map(([label, value]) => <div key={label}>
              <dt>{label}</dt><dd lang="de">{value}</dd>
            </div>)}
          </dl>}
        </div>
      </section>
      <section className="lesson-examples" aria-labelledby="lesson-examples-heading">
        <h2 id="lesson-examples-heading">{worked.length ? 'Grammar in real life' : 'Five examples'}</h2>
        {error && <p role="alert">{error}</p>}
        {worked.map(([de, en, why]) => <div className="book-example lesson-worked-example" key={de}>
          <div>
            <strong lang="de">{de}</strong>
            <p>{en}</p>
            <p className="lesson-example-reason">{why}</p>
          </div>
          <button className="outline" aria-label={'Listen to ' + de} onClick={() => speakGerman(de, setError)}>Listen</button>
        </div>)}
        {worked.length > 0 && <h2 className="lesson-drill-heading">Five practice examples</h2>}
        {examples.map(([de, en]) => <div className="book-example" key={de}>
          <div><strong lang="de">{de}</strong><p>{en}</p></div>
          <button className="outline" aria-label={'Listen to ' + de} onClick={() => speakGerman(de, setError)}>Listen</button>
        </div>)}
      </section>
      <section className="lesson-guidance" aria-label="Using this grammar">
        {chapterNotes.map(note => <GrammarNote key={note[0]} note={note} />)}
        <div><h2>Watch out</h2><p>{note.replaceAll('->', '→')}</p></div>
        <div><h2>Try it yourself</h2><p>{usage}</p>{model && <p className="lesson-model"><strong>Model answer</strong><br />{model}</p>}</div>
      </section>
      <div className="lesson-actions">
        <button className="primary" onClick={() => { setTab('Practice'); window.scrollTo(0, 0); }}>
          {entry.answers?.length ? 'Continue practice' : 'Practise · ' + questionCount + ' questions'} →
        </button>
        <AskLink topic={level + ' · ' + title}>Ask about this chapter →</AskLink>
      </div>
    </div>}
    {tab === 'Practice' && <ChapterPractice {...{ chapter, entry, save }} next={link(all[id]?.id ?? level)} />}
    {tab === 'Notebook' && <div className="lesson-notebook">
      <section className="lesson-notes" aria-label="Private notes">
        <label className="field">Private notes
          <textarea rows={5} value={entry.note ?? ''} onChange={e => save({ note: e.target.value })}
            placeholder="Write your own sentence or a reminder…" />
        </label>
        <p className="field-hint">Saved in this browser. Find your notes under Saved on the roadmap.</p>
      </section>
      <section className="lesson-community" aria-labelledby="lesson-community-heading">
        <h2 id="lesson-community-heading">Community examples</h2>
        <ChapterExamples chapter={id} />
      </section>
    </div>}
    {tab !== 'Lesson' && <AskLink topic={level + ' · ' + title}>Ask about this chapter →</AskLink>}
  </article>;
}
