import prompts from '../content/writing.json';
import Reader from './Reader.jsx';
import { AskLink } from './Community.jsx';
import { studyDay } from '../challenges.js';
import { german } from '../study.js';
import Berlin from './Berlin.jsx';
import { useContext, useEffect, useRef, useState } from 'react';
import Challenges from './Challenges.jsx';
import { cardsForLevel } from '../data/index.js';
import PracticeBanner from './PracticeBanner.jsx';
import { Membership, Resource, Allowance } from './Pro.jsx';
import { speakGerman } from '../germanSpeech.js';
import { readLocal, writeLocal } from '../useAccount.js';

function buildCourse(units, route, description, additions = {}) {
  const { topics, extras = [], reviews = [] } = additions;
  const activities = units.flatMap((unit, index) => [
    ...unit.lessons.flatMap(lesson => [lesson, ...extras.flatMap(group => group[lesson.id] ?? [])]),
    {
      id: 'review-' + (index + 1),
      title: 'Unit practice',
      practice: [
        ...unit.review,
        ...(unit.includeLessonReview ? unit.lessons.flatMap(lesson => lesson.practice) : []),
        ...(reviews[index] ?? []),
      ],
      task: unit.task,
      reviewMaterials: unit.includeLessonReview
        ? unit.lessons.filter(lesson => lesson.audio || lesson.passage || lesson.useExamplesInReview)
        : [],
      previousQuestionCount: reviews[index] ? unit.review.length : undefined,
    },
  ].map(lesson => ({ ...lesson, unit, number: index + 1 })));
  return { units, activities, route, description, topics };
}

function courseFor(level, data) {
  if (level === 'A2') return buildCourse(data.a2Units, '#learn-a2',
    'Work through 12 units on everyday German, from study and work to travel, housing, and community life.',
    { topics: data.a2Topics });
  return buildCourse(data.a1Units, '#learn-a1',
    'Build German sentences, conjugate verbs, choose the right case, and practise writing everyday messages.',
    { topics: data.courseTopics, extras: [data.extraLessons, data.essentialLessons], reviews: data.reviewQuestions });
}

function progressKey(learner, courseLevel) {
  return 'lernigo:learn-' + courseLevel.toLowerCase() + ':' + learner;
}

function RecentPractice({ cards, records, today, level, onReview, route, saving }) {
  const previous = cards.filter(card => {
    const at = records[card.id]?.at;
    return at && studyDay(new Date(at)) < today;
  });
  if (!previous.length) return null;
  const latest = new Date(Math.max(...previous.map(card => records[card.id].at)));
  const day = studyDay(latest);
  const words = previous.filter(card => studyDay(new Date(records[card.id].at)) === day);
  const when = day === today - 1 ? 'Yesterday' : 'On ' + latest.toLocaleDateString();
  return <aside className="recent-practice">
    <p>{when} you practised <strong lang="de">{german(words[0])}</strong>
      {words.length > 1 && ' and ' + (words.length - 1) + ' more'}.</p>
    <div className="end-actions">
      <button className="outline" disabled={saving} onClick={() => onReview(words, level, when + ' · ' + level)}>Review again</button>
      <a className="text-button" href={route}>Pick a new topic →</a>
    </div>
  </aside>;
}

export function HomeCourse({ selected, learner, onReview, signedIn, ready, onSignIn, records, progress, sound, saving }) {
  const { active, full } = useContext(Membership);
  const cards = cardsForLevel(selected);
  return <section className="journal" aria-label="German course notebook">
    <div className="intro home-intro journal-intro">
      <h1>Today’s plan</h1>
      <Allowance kind="practice" />
    </div>
    {active ? <Resource name="courses">{data =>
      <CoursePreview {...{ data, selected, learner, cards, records }} />}</Resource>
      : <div className="journal-page">
        <Berlin />
        <div className="journal-lesson">
          <p className="journal-unit">{selected} · {full('practice') ? 'Short reads' : 'Vocabulary'}</p>
          <h2>{full('practice') ? 'Read a story in German' : 'Practise your German'}</h2>
          <a className="primary" href={full('practice') ? '#read' : '#practice'}>
            {full('practice') ? 'Find a story' : 'Start practice'} →
          </a>
        </div>
      </div>}
    {signedIn && !full('practice') && <RecentPractice {...{ cards, records, onReview, saving }} level={selected}
      today={progress.today} route={active ? '#learn' : '#read'} />}
    <div className="desk-grid">
      <div>
        <h2 className="desk-title">Daily practice</h2>
        <Challenges key={selected} level={selected} {...{ cards, records, progress, sound }}
          disabled={saving || !ready} onSignIn={signedIn ? null : onSignIn} />
      </div>
      <div>
        <h2 className="desk-title">Explore</h2>
        <nav className="journal-links" aria-label="Study destinations">
          <a href="#read"><span>Short reads</span><span aria-hidden="true">→</span></a>
          <a href="#game"><span>Multiplayer game</span><span aria-hidden="true">→</span></a>
          <a href="#learn"><span>{selected} grammar roadmap</span><span>{active ? '→' : 'Pro'}</span></a>
          <a href={'#learn-' + selected.toLowerCase()}><span>{selected} practical lessons</span><span>{active ? '→' : 'Pro'}</span></a>
          {selected === 'A1' && <a href="#exam"><span>A1 exam prep</span><span>{active ? '→' : 'Pro'}</span></a>}
        </nav>
      </div>
    </div>
  </section>;
}

function CoursePreview({ data, selected, learner, cards, records }) {
  const course = courseFor(selected, data);
  const vocabulary = { studied: cards.filter(card => records[card.id]).length, total: cards.length };
  const results = readResults(progressKey(learner, selected));
  const next = course.activities.find(activity => !Object.hasOwn(results, activity.id));
  const done = course.activities.filter(activity => Object.hasOwn(results, activity.id)).length;
  const total = course.activities.length;
  return <>
    <div className="journal-page">
      <Berlin />
      <div className="journal-lesson">
        <p className="journal-unit">{next ? 'Unit ' + next.number + ' · ' + next.unit.title : 'Course complete'}</p>
        <h2>{next?.title ?? 'Review your German'}</h2>
        <div className="journal-progress">
          <small>{done} of {total} activities</small>
          <progress aria-label={selected + ' course progress'} value={done} max={total} />
        </div>
        <a className="primary" href={next ? course.route + '/' + next.id : course.route}>
          {next ? (done ? 'Continue learning' : 'Start Unit 1') : 'Review course'} <span aria-hidden="true">→</span>
        </a>
      </div>
    </div>
    <SkillPicker course={course} results={results} level={selected} vocabulary={vocabulary} />
  </>;
}

export default function LearnCourse({ lessonId, learner, courseLevel, data }) {
  const { grammarNotes, grammarReminders, writingPractice } = data;
  const course = courseFor(courseLevel, data);
  const { units, activities, route, description, topics } = course;
  const storageKey = progressKey(learner, courseLevel);
  const [results, setResults] = useState(() => readResults(storageKey));
  const [storageError, setStorageError] = useState(false);
  const [topicsOpen, setTopicsOpen] = useState(false);
  const heading = useRef(null);
  const index = activities.findIndex(lesson => lesson.id === lessonId);
  const lesson = activities[index];
  const next = activities[index + 1];
  const writing = lesson && (lesson.writing ?? writingPractice[lesson.id]);
  const activeUnit = lesson?.number ?? null;
  const [unitMenu, setUnitMenu] = useState({ lessonId, expanded: activeUnit });
  const expandedUnit = unitMenu.lessonId === lessonId ? unitMenu.expanded : activeUnit;

  if (unitMenu.lessonId !== lessonId) {
    setUnitMenu({ lessonId, expanded: activeUnit });
  }

  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
  }, [lessonId]);

  if (lessonId === 'reading' || lessonId === 'writing') {
    const reading = lessonId === 'reading';
    const ids = reading ? readingIds(course) : writingIds(course);
    const next = ids.find(id => !Object.hasOwn(results, id)) ?? ids[0];
    const tasks = prompts.filter(item => item.level === courseLevel && item.topic?.trim() && item.paragraph?.trim());
    return <section className="a1-content">
      <div className="intro">
        <a className="course-back" href={route}>← {courseLevel} course</a>
        <h1 ref={heading} tabIndex={-1}>{reading ? 'Reading' : 'Writing'} · {courseLevel}</h1>
        {next && <a className="outline" href={route + '/' + next}>Continue course exercise →</a>}
      </div>
      {reading ? <Reader level={courseLevel} learner={learner} practice />
        : tasks.length ? tasks.map((task, i) => <WritingPractice key={i} title={task.topic}
          exercise={{ prompt: task.paragraph, model: task.model ? [task.model] : [] }} />)
        : <p role="status">No extra writing prompts yet. Try a course exercise above.</p>}
    </section>;
  }

  function selectTopic(id) {
    setTopicsOpen(false);
    if (lesson?.id === id) heading.current?.focus();
  }

  function finish(score) {
    const saved = readResults(storageKey);
    const total = lesson.practice.length;
    const scores = [results[lesson.id], saved[lesson.id]].map(value => {
      const previous = resultScore(lesson, value);
      return previous?.total === total ? previous.correct : 0;
    });
    const best = Math.max(score, ...scores);
    const updated = { ...results, ...saved, [lesson.id]: lesson.previousQuestionCount ? { correct: best, total } : best };
    setResults(updated);
    setStorageError(!writeLocal(storageKey, updated));
  }

  return (
    <section id={route.slice(1)} className="a1-course">
      <aside className="a1-sidebar">
        <h2 className="a1-sidebar-title">Course topics</h2>
        <button type="button" className="a1-topic-toggle" aria-expanded={topicsOpen}
          aria-controls="a1-topic-navigation" onClick={() => setTopicsOpen(open => !open)}>
          Browse topics
        </button>
        <nav id="a1-topic-navigation" aria-label={courseLevel + ' course topics'} data-open={topicsOpen}>
          <a className="a1-overview-link" href={route} aria-current={lesson ? undefined : 'page'}
            onClick={() => selectTopic(undefined)}>Course overview</a>
          {units.map((unit, i) => {
            const number = i + 1;
            const expanded = expandedUnit === number;
            const listId = 'a1-unit-topics-' + number;

            return <div className="a1-topic-group" key={unit.title}>
              <h3>
                <button type="button" className="a1-unit-toggle"
                  aria-expanded={expanded} aria-controls={listId}
                  onClick={() => setUnitMenu({ lessonId, expanded: expanded ? null : number })}>
                  Unit {number} · {unit.title}
                </button>
              </h3>
              <ul className="a1-lesson-list" id={listId} hidden={!expanded}>
                {activities.filter(item => item.unit === unit).map(item => <li key={item.id}>
                  <a href={route + '/' + item.id} aria-current={lesson?.id === item.id ? 'page' : undefined}
                    onClick={() => selectTopic(item.id)}>
                    <span>{item.title}</span>
                    <BestScore score={resultScore(item, results[item.id])} />
                  </a>
                </li>)}
              </ul>
            </div>;
          })}
        </nav>
      </aside>
      <div className="a1-content">
        <div className="intro a1-intro">
          <a className="course-back lesson-back" href={lesson ? route : '#learn'}>
            <span aria-hidden="true">←</span> {lesson ? 'Back to ' + courseLevel + ' course' : 'All courses'}
          </a>
          {lesson && <p className="kicker">Unit {lesson.number} · {lesson.unit.title}</p>}
          <h1 tabIndex={-1} ref={heading}>{lesson?.title ?? 'Learn ' + courseLevel}</h1>
          {!lesson && <p>{description}</p>}
        </div>
        {lesson ? <>
          {lesson.rule && <div key={lesson.id} className="panel a1-card">
            <h2>The rule</h2>
            <p>{lesson.rule}</p>
            {lesson.examples.length > 0 && <Examples items={lesson.examples.slice(0, 1)} />}
            {lesson.examples.length > 1 && <details className="lesson-extra">
              <summary>More examples ({lesson.examples.length - 1})</summary>
              <Examples items={lesson.examples.slice(1)} />
            </details>}
            {grammarNotes[lesson.id] && <details className="lesson-extra">
              <summary>Grammar table</summary>
              <GrammarTable notes={grammarNotes[lesson.id]} />
            </details>}
            {lesson.passage && <p className="a1-model-message" lang="de">{lesson.passage}</p>}
            {lesson.audio && <Listening key={lesson.id} text={lesson.audio} label={lesson.audioLabel} />}
          </div>}
          {grammarReminders[lesson.id] && <details key={lesson.id + '-memory'} className="lesson-extra">
            <summary>What to memorise</summary>
            <GrammarReminder reminder={grammarReminders[lesson.id]} />
          </details>}
          <AskLink topic={courseLevel + ' · ' + lesson.title}>Ask about this lesson →</AskLink>
          {lesson.task && <div className="panel a1-card">
            <h2>Try it yourself</h2><p>{lesson.task}</p>
          </div>}
          {lesson.reviewMaterials?.length > 0 && <details className="panel a1-card">
            <summary>Review texts and audio</summary>
            {lesson.reviewMaterials.map(material => (
              <div key={material.id} className="a1-examples">
                <h3>{material.title}</h3>
                {material.audio && <Listening text={material.audio} />}
                {material.passage && <p lang="de">{material.passage}</p>}
                {material.useExamplesInReview && material.examples.map(([text]) => <p key={text} lang="de">{text}</p>)}
              </div>
            ))}
          </details>}
          {writing && <WritingPractice key={'writing:' + lesson.id} exercise={writing} />}
          <PracticeBanner inline />
          <Practice key={lesson.id} questions={lesson.practice} onFinish={finish} next={next} route={route} />
          {storageError && <p role="status">This browser couldn’t save your progress.</p>}
        </> : <>
          <CourseProgress course={course} results={results} />
          <a className="text-button" href={'#learn/book-' + courseLevel}>Explore {courseLevel} grammar →</a>
          <SkillPicker course={course} results={results} level={courseLevel} />
          <details className="panel a1-card skill-index">
            <summary>Browse lessons by topic</summary>
            <div className="a1-course-topics">
              {topics.map(topic => <div key={topic.title}>
                <h3>{topic.title}</h3>
                <ul>
                  {topic.lessons.map(id => <li key={id}>
                    <a href={route + '/' + id}>{activities.find(item => item.id === id).title}</a>
                  </li>)}
                </ul>
              </div>)}
            </div>
          </details>
          <details className="panel a1-card skill-index">
            <summary>Browse all units</summary>
            <dl className="a1-examples">
              {units.map((unit, i) => <div key={unit.title}>
                <dt><a href={route + '/' + unit.lessons[0].id}>Unit {i + 1} · {unit.title}</a></dt><dd>{unit.goal}</dd>
              </div>)}
            </dl>
          </details>
          <PracticeBanner inline />
        </>}
      </div>
    </section>
  );
}

function readingIds({ activities }) {
  return activities.filter(item => item.passage || ['review-reading', 'rental-ads-a1'].includes(item.id))
    .map(item => item.id);
}

function writingIds({ topics }) {
  return topics.find(topic => topic.title === 'Writing').lessons;
}

function SkillPicker({ course, results, level, vocabulary }) {
  const { topics, activities, route } = course;
  const idsFor = predicate => activities.filter(predicate).map(item => item.id);
  const grammar = topics.filter(topic => /^(Sentence|Verb|Cases|Comparisons)/.test(topic.title));
  const skills = [
    ['Grammar', 'M3 19 9 4l6 15M5 14h8m8-2v7m0-4a3 3 0 1 0 0 2', [...new Set(grammar.flatMap(topic => topic.lessons))]],
    ['Reading', 'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14', readingIds(course)],
    ['Writing', 'M4 16 17 3l4 4L8 20l-5 1zM14 6l4 4M12 21h9', writingIds(course)],
    ['Speaking', 'M9 5a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0zM5 10v1a7 7 0 0 0 14 0v-1M12 18v4m-4 0h8', level === 'A1' ? ['introductions', 'review-speaking'] : ['work-and-study', 'a2-review-writing-speaking']],
    ['Listening', 'M3 16v-4a9 9 0 0 1 18 0v4M3 13h4v7H5a2 2 0 0 1-2-2zm18 0h-4v7h2a2 2 0 0 0 2-2z', idsFor(item => item.audio)],
    ['Vocabulary', 'M3 3h14v4M3 3v14h4M7 7h14v14H7zM11 12h6m-6 4h4', []],
  ];

  return <section className="skill-picker" aria-labelledby="skill-title">
    <div className="skill-heading">
      <h2 id="skill-title">Practise by skill</h2>
      {vocabulary && <a href={level === 'A2' ? '#practice/a2' : '#practice'}>Vocabulary practice →</a>}
    </div>
    <div className="skill-grid">
      {skills.map(([label, icon, ids]) => {
        const next = ids.find(id => !Object.hasOwn(results, id)) ?? ids[0];
        const deck = label === 'Vocabulary' ? vocabulary : null;
        const total = deck?.total ?? ids.length;
        const completed = deck?.studied ?? ids.filter(id => Object.hasOwn(results, id)).length;
        const destination = label === 'Reading' || label === 'Writing' ? label.toLowerCase() : next;
        return <a className="skill-tile" key={label}
          href={destination ? route + '/' + destination : level === 'A2' ? '#practice/a2' : '#practice'}>
          <span className="skill-ring" aria-hidden="true"
            style={{ '--skill-progress': (total ? completed / total * 360 : 0) + 'deg' }}>
            <span><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor"
              strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={icon} /></svg></span>
          </span>
          <strong>{label}</strong>
          <small>{total ? completed + ' of ' + total : 'Open practice'}</small>
        </a>;
      })}
    </div>
  </section>;
}

function Examples({ items }) {
  return <dl className="a1-examples">
    {items.map(([de, en]) => <div key={de}><dt lang="de">{de}</dt><dd>{en}</dd></div>)}
  </dl>;
}

function GrammarReminder({ reminder }) {
  const examples = reminder.rows.filter(([, , example]) => example);

  return (
    <aside className="a1-reminder" aria-labelledby="a1-reminder-title">
      <h2 id="a1-reminder-title">Remember this</h2>
      {reminder.keyRule && <p className="a1-reminder-rule">{reminder.keyRule}</p>}
      <dl className="a1-reminder-rows" data-compact={reminder.compact}>
        {reminder.rows.map(([term, meaning]) => <div key={term}>
          <dt lang="de">{term}</dt>
          <dd>{meaning}</dd>
        </div>)}
      </dl>
      {(examples.length > 0 || reminder.notes?.length > 0) && <details className="a1-reminder-details">
        <summary>{examples.length > 0 ? 'Examples and usage' : 'See how it works'}</summary>
        {examples.length > 0 && <ul lang="de">
          {examples.map(([term, , example]) => <li key={term}>{example}</li>)}
        </ul>}
        {reminder.notes?.map(([label, detail]) => <p key={label}><strong>{label}.</strong> {detail}</p>)}
      </details>}
    </aside>
  );
}

function GrammarTable({ notes }) {
  return (
    <div className="a1-grammar">
      <div className="a1-table-scroll" tabIndex={0} role="region" aria-label="Grammar patterns">
        <table>
          <thead><tr>{notes.headings.map(label => <th key={label} scope="col">{label}</th>)}</tr></thead>
          <tbody>{notes.rows.map(row => <tr key={row.join('|')}>
            <th scope="row">{row[0]}</th>
            {row.slice(1).map((cell, index) => <td key={notes.headings[index + 1]}>{cell}</td>)}
          </tr>)}</tbody>
        </table>
      </div>
      <p>{notes.tip}</p>
    </div>
  );
}

function WritingPractice({ exercise, title = 'Write your own message' }) {
  return (
    <div className="panel a1-card a1-writing">
      <h2>{title}</h2>
      <p>{exercise.prompt}</p>
      <label className="field">Your German message
        <textarea autoComplete="off" lang="de" rows={6} />
      </label>
      {!!exercise.model.length && <details>
        <summary>{exercise.checks ? 'Show model and checklist' : 'Show sample answer'}</summary>
        <p className="a1-model-message" lang="de">{exercise.model.join('\n')}</p>
        {exercise.checks && <ul>{exercise.checks.map(check => <li key={check}>{check}</li>)}</ul>}
      </details>}
    </div>
  );
}

function CourseProgress({ course: { activities, route }, results, children }) {
  const resume = activities.find(item => !Object.hasOwn(results, item.id));
  const completed = activities.filter(item => Object.hasOwn(results, item.id)).length;

  return (
    <div className="panel a1-overview">
      {children}
      <strong>{completed} of {activities.length} activities finished</strong>
      <progress value={completed} max={activities.length} aria-label="Course progress" />
      <a className="primary" href={resume ? route + '/' + resume.id : route}>
        {resume ? (completed ? 'Continue learning' : 'Start Unit 1') : 'Review course'}
      </a>
      <p>Progress is saved in this browser.</p>
    </div>
  );
}

function Listening({ text, label = 'Play announcement' }) {
  const [error, setError] = useState('');

  useEffect(() => () => window.speechSynthesis?.cancel(), []);

  return (
    <div className="a1-listening">
      <button className="outline" type="button" onClick={() => speakGerman(text, setError)}>
        {label}
      </button>
      {error && <p role="status">{error} You can use the transcript below.</p>}
      <details>
        <summary>Show transcript</summary>
        <p lang="de">{text}</p>
      </details>
    </div>
  );
}

function resultScore(lesson, value) {
  if (typeof value === 'number') {
    return { correct: value, total: lesson.previousQuestionCount ?? lesson.practice.length };
  }
  return value;
}

function BestScore({ score }) {
  if (!score) return null;
  const { correct, total } = score;
  return <small aria-label={correct + ' of ' + total + ' correct, best score'}>{correct}/{total}</small>;
}

function readResults(storageKey) {
  const data = readLocal(storageKey, {});
  return data && typeof data === 'object' && !Array.isArray(data) ? data : {};
}

function Practice({ questions, onFinish, next, route }) {
  const [answers, setAnswers] = useState([]);
  const [choice, setChoice] = useState(null);
  const checked = choice !== null;
  const practiceHeading = useRef(null);
  const actionButton = useRef(null);
  const number = answers.length;
  const question = questions[number];
  const score = answers.filter((answer, index) => answer === questions[index][2]).length;

  function continuePractice() {
    const updated = [...answers, choice];
    setAnswers(updated);
    setChoice(null);
    if (updated.length === questions.length) {
      onFinish(score + Number(choice === question[2]));
    }
  }

  useEffect(() => {
    if (number > 0) practiceHeading.current?.focus();
  }, [number]);

  useEffect(() => {
    if (checked) actionButton.current?.focus();
  }, [checked]);

  if (!question) return <div className="panel a1-card">
    <h2 ref={practiceHeading} tabIndex={-1}>Practice complete</h2>
    <p>You answered {score} of {questions.length} correctly.</p>
    <div className="a1-actions">
      <button className="outline" type="button" onClick={() => {
        setAnswers([]);
        requestAnimationFrame(() => practiceHeading.current?.focus());
      }}>Try again</button>
      {next
        ? <a className="primary" href={route + '/' + next.id}>Next activity</a>
        : <a className="primary" href={route}>Back to course</a>}
    </div>
  </div>;

  const [prompt, options, correct, explanation] = question;
  return <div className="panel a1-card">
    <h2 ref={practiceHeading} tabIndex={-1}>Practice question {number + 1} of {questions.length}</h2>
    <fieldset className="a1-choices" disabled={checked}>
      <legend>{prompt}</legend>
      {options.map((option, i) => <button key={option} type="button" className="a1-choice" lang="de"
        data-result={checked ? (i === correct ? 'correct' : i === choice ? 'incorrect' : undefined) : undefined}
        onClick={() => setChoice(i)}>
        {option}
      </button>)}
    </fieldset>
    <div className="a1-feedback" aria-live="polite">
      {checked && <p><strong>{choice === correct ? 'Correct. ' : 'Not quite. '}</strong>{explanation}</p>}
    </div>
    {checked && <div className="a1-actions">
      <button ref={actionButton} type="button" className="primary" onClick={continuePractice}>
        {number + 1 === questions.length ? 'See result' : 'Next question'}
      </button>
    </div>}
  </div>;
}
