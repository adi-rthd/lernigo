import { useEffect, useRef, useState } from 'react';
import { speakGerman } from '../germanSpeech.js';

const skills = {
  listening: 'Listening · Hören',
  reading: 'Reading · Lesen',
  writing: 'Writing · Schreiben',
  speaking: 'Speaking · Sprechen',
};

export default function ExamPrep({ data: { drills, exams } }) {
  const [provider, setProvider] = useState('goethe');
  const [skill, setSkill] = useState('listening');
  const exam = exams[provider];

  return (
    <section id="exam" className="exam-prep">
      <div className="intro">
        <p className="kicker">German A1</p>
        <h1>Exam prep</h1>
        <p>Original practice for Goethe and telc. Choose an exam format and practise one skill at a time.</p>
      </div>
      <div className="panel a1-card exam-settings">
        <label className="field">Exam
          <select value={provider} onChange={event => setProvider(event.target.value)}>
            <option value="goethe">Goethe-Zertifikat A1</option>
            <option value="telc">telc Deutsch A1</option>
          </select>
        </label>
        <p>{exam.format}</p>
        <a className="exam-source" href={exam.source} target="_blank" rel="noopener noreferrer">Official {exam.name} format</a>
        <details className="exam-mock">
          <summary>Official mock exam and materials</summary>
          <ul>
            <li><a className="exam-source" href={exam.mock} target="_blank" rel="noopener noreferrer">{exam.mockLabel}</a></li>
            {exam.materials && <li><a className="exam-source" href={exam.materials} target="_blank" rel="noopener noreferrer">{exam.materialsLabel}</a></li>}
          </ul>
          {exam.listeningAudio && <div className="exam-mock-audio">
            <p id="exam-mock-listening">Model exam listening audio · 17:08</p>
            <audio controls preload="none" src={exam.listeningAudio} aria-labelledby="exam-mock-listening" />
          </div>}
        </details>
        <label className="field">Practice skill
          <select value={skill} onChange={event => setSkill(event.target.value)}>
            {Object.entries(skills).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
          </select>
        </label>
      </div>
      <Drill key={provider + ':' + skill} skill={skill} tasks={drills[skill]} />
    </section>
  );
}

function Drill({ skill, tasks }) {
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState(null);
  const [modelVisible, setModelVisible] = useState(false);
  const [score, setScore] = useState(0);
  const [audioError, setAudioError] = useState('');
  const heading = useRef(null);
  const advance = useRef(null);
  const task = tasks[index];
  const objective = skill === 'reading' || skill === 'listening';

  useEffect(() => () => window.speechSynthesis?.cancel(), [index]);
  useEffect(() => {
    if (index > 0) heading.current?.focus();
  }, [index]);
  useEffect(() => {
    if (choice !== null || modelVisible) advance.current?.focus();
  }, [choice, modelVisible]);

  function goTo(next) {
    setChoice(null);
    setModelVisible(false);
    setAudioError('');
    setIndex(next);
  }

  if (!task) return (
    <div className="panel a1-card">
      <h2 ref={heading} tabIndex={-1}>Practice complete</h2>
      <p>{objective ? `${score} of ${tasks.length} correct` : `${tasks.length} tasks completed. Compare your responses with the models to self-check.`}</p>
      <div className="a1-actions"><button className="primary" type="button" onClick={() => {
        setScore(0);
        goTo(0);
        requestAnimationFrame(() => heading.current?.focus());
      }}>Try again</button></div>
    </div>
  );

  return (
    <div className="panel a1-card exam-task">
      <h2 ref={heading} tabIndex={-1}>{skills[skill]} · {index + 1} of {tasks.length}</h2>
      {task.topic && <h3>{task.topic}</h3>}
      {skill === 'reading' && <p className="exam-passage" lang="de">{task.stimulus}</p>}
      {skill === 'writing' && task.paragraph && <p className="exam-passage" lang="de">{task.paragraph}</p>}
      {skill === 'listening' && <>
        <button className="outline" type="button" onClick={() => speakGerman(task.stimulus, setAudioError)}>Play audio</button>
        {audioError && <p role="status">{audioError}</p>}
        {(choice !== null || audioError) && <details>
          <summary>Transcript</summary><p lang="de">{task.stimulus}</p>
        </details>}
      </>}
      {objective ? <>
        <fieldset className="a1-choices" disabled={choice !== null}>
          <legend lang="de">{task.question}</legend>
          {task.options.map((option, i) => (
            <button className="a1-choice" key={option} type="button" lang="de"
              data-result={choice === null ? undefined : i === task.correct ? 'correct' : i === choice ? 'incorrect' : undefined}
              onClick={() => {
                setChoice(i);
                if (i === task.correct) setScore(previous => previous + 1);
              }}>{option}</button>
          ))}
        </fieldset>
        <div aria-live="polite">{choice !== null && <p><strong>{choice === task.correct ? 'Correct. ' : 'Not quite. '}</strong>{task.explanation}</p>}</div>
      </> : <>
        <p>{task.question}</p>
        {skill === 'writing' && (task.fields
          ? <div className="exam-fields" key={index}>{task.fields.map(field => (
            <label className="field" key={field}>{field}<input autoComplete="off" /></label>
          ))}</div>
          : <label className="field" key={index}>Your German message<textarea rows={5} lang="de" /></label>)}
        {skill === 'speaking' && <p>Say your answer aloud before revealing the model.</p>}
        {modelVisible ? <div className="exam-passage">
          <h3>Model answer</h3>
          {task.model.map(line => <p key={line} lang="de">{line}</p>)}
          <ul>{task.checks.map(check => <li key={check}>{check}</li>)}</ul>
        </div> : <button className="outline" type="button" onClick={() => setModelVisible(true)}>Show model answer</button>}
      </>}
      {(choice !== null || modelVisible) && <div className="a1-actions">
        <button ref={advance} className="primary" type="button" onClick={() => goTo(index + 1)}>
          {index + 1 === tasks.length ? 'See results' : 'Next task'}
        </button>
      </div>}
    </div>
  );
}
