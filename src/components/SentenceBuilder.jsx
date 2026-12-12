import { useRef, useState } from 'react';
import { shuffle } from '../study.js';

// Fix the opening phrase so learners can practise a specific word order.
const exercises = {
  A1: [
    ['Today I am buying bread.', 'Heute|kaufe|ich|Brot', 'Heute takes the first position. The verb kaufe stays second, before ich.'],
    ['We have to work.', 'Wir|müssen|arbeiten', 'Conjugate müssen for wir. The other verb stays in the infinitive at the end.'],
    ['I call my mother.', 'Ich|rufe|meine Mutter|an', 'Anrufen splits. Rufe comes second and an goes to the end.'],
    ['Where do you live?', 'Wo|wohnst|du', 'In a question with wo, the verb goes between the question word and the subject.'],
    ['On Monday we are going to Berlin.', 'Am Montag|fahren|wir|nach Berlin', 'Am Montag counts as one phrase. Fahren comes next, then wir.'],
    ['She has bought a ticket.', 'Sie|hat|eine Fahrkarte|gekauft', 'In the Perfekt, hat comes second and the participle gekauft goes last.'],
    ['Can you help me?', 'Kannst|du|mir|helfen', 'Start a yes-or-no question with the conjugated verb. Helfen takes the dative pronoun mir.'],
    ['I get up at seven.', 'Ich|stehe|um sieben Uhr|auf', 'Aufstehen splits around the time phrase. The prefix auf comes last.'],
  ],
  A2: [
    ['I am staying home because I am sick.', 'Ich bleibe zu Hause,|weil|ich|krank|bin', 'Weil introduces a subordinate clause. Its conjugated verb bin goes last.'],
    ['Yesterday we went to Hamburg.', 'Gestern|sind|wir|nach Hamburg|gefahren', 'Fahren uses sein for a journey. Sind comes second and gefahren comes last.'],
    ['She says that the train is late.', 'Sie sagt,|dass|der Zug|Verspätung|hat', 'Dass sends hat to the end. Verspätung haben means to be late.'],
    ['When it rains, I take the bus.', 'Wenn es regnet,|nehme|ich|den Bus', 'The whole wenn clause fills position one, so nehme comes before ich.'],
    ['I had to cancel the appointment.', 'Ich|musste|den Termin|absagen', 'Musste expresses past obligation. The infinitive absagen stays together at the end.'],
    ['He is tired. Nevertheless, he is working.', 'Er ist müde. Trotzdem|arbeitet|er', 'Trotzdem starts a main clause. The verb arbeitet follows it immediately.'],
    ['I know that you called.', 'Ich weiß,|dass|du|angerufen|hast', 'In a dass clause in the Perfekt, the auxiliary hast follows the participle angerufen.'],
    ['After the course I met up with Paul.', 'Nach dem Kurs|habe|ich mich|mit Paul|getroffen', 'The time phrase comes first. Habe takes second position, and getroffen closes the sentence.'],
  ],
};

function Round({ exercise, onNext, last }) {
  const [prompt, pattern, hint] = exercise;
  const [opening, ...parts] = pattern.split('|');
  const [bank] = useState(() => {
    const mixed = shuffle(parts);
    if (mixed.every((part, i) => part === parts[i])) mixed.reverse();
    return mixed;
  });
  const [chosen, setChosen] = useState([]);
  const complete = chosen.length === parts.length;
  const correct = complete && chosen.every((part, i) => part === parts[i]);
  const punctuation = prompt.endsWith('?') ? '?' : '.';

  return <>
    <h3 className="challenge-prompt">{prompt}</h3>
    <p className="field-hint">Tap the phrases in order. Tap a chosen phrase to remove it.</p>
    <div className="sentence-line" lang="de" aria-live="polite">
      <strong>{opening}</strong>
      {chosen.map(part => <button type="button" className="outline" key={part} disabled={correct}
        onClick={() => setChosen(chosen.filter(word => word !== part))}>{part}</button>)}
      {complete && punctuation}
    </div>
    <div className="sentence-bank" lang="de">
      {bank.map(part => <button type="button" className="outline" key={part} disabled={chosen.includes(part)}
        onClick={() => setChosen([...chosen, part])}>{part}</button>)}
    </div>
    <div role="status">{complete && <>
      <strong>{correct ? 'Correct!' : 'Try again'}</strong>
      <p>{hint}</p>
    </>}</div>
    {complete && (correct
      ? <button type="button" className="primary" onClick={onNext}>{last ? 'Finish practice' : 'Next sentence →'}</button>
      : <button type="button" className="outline" onClick={() => setChosen([])}>Try again</button>)}
  </>;
}

export default function SentenceBuilder({ level, onSignIn, disabled }) {
  const dialog = useRef(null);
  const heading = useRef(null);
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const tasks = exercises[level];
  const last = index === tasks.length - 1;

  function advance() {
    if (last) dialog.current.close();
    else {
      setIndex(index + 1);
      heading.current.focus();
    }
  }

  return <>
    <div className="panel daily-challenge sentence-start">
      <div><h3>Sentence builder</h3><p>{tasks.length} word order exercises · {level}</p></div>
      <button type="button" className="outline" disabled={disabled} onClick={onSignIn ?? (() => {
        setOpen(true);
        dialog.current.showModal();
      })}>{onSignIn ? 'Sign in to start' : 'Build sentences'}</button>
    </div>
    <dialog className="sentence-dialog" ref={dialog} aria-label="Sentence builder" onClose={() => { setOpen(false); setIndex(0); }}>
      <div className="session-line">
        <h2 ref={heading} tabIndex={-1}>Sentence {index + 1} of {tasks.length}</h2>
        <button type="button" className="text-button" onClick={() => dialog.current.close()}>Close</button>
      </div>
      {open && <Round key={index} exercise={tasks[index]} last={last} onNext={advance} />}
    </dialog>
  </>;
}
