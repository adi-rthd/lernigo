import { useEffect, useState } from 'react';
import { cardsForLevel } from '../data/index.js';

const showLearnerRankings = false;
const pageSize = 25;
const names = [
  'Mila', 'Leo', 'Anika', 'Jonas', 'Nora', 'Felix', 'Sana', 'Mika', 'Lara', 'Emil',
  'Yuki', 'Luca', 'Zara', 'Sam', 'Nina', 'Kai', 'Maya', 'Max', 'Elif', 'Ilya',
  'Alina', 'Theo', 'Sara', 'Noah', 'Asha', 'Liam', 'Mira', 'Ravi', 'Clara', 'Finn',
  'Lena', 'Omar', 'Ella', 'Ben', 'Mei', 'Jan', 'Ines', 'Arun', 'Rosa', 'Timo',
  'Emma', 'Eli', 'Amira', 'Alex', 'Sofia', 'Anton', 'Lea', 'Hugo', 'Mia', 'Luis',
];
const words = [
  'Fuchs', 'Reise', 'Mond', 'Wolke', 'Zug', 'Wort', 'Blume', 'Berg', 'Licht', 'Buch',
  'Sonne', 'Baum', 'Adler', 'Wald', 'Meer', 'Wind', 'Stern', 'Klee', 'Hase', 'Fisch',
  'Katze', 'Herz', 'Wiese', 'Kaffee', 'Regen', 'Biene', 'Fluss', 'Himmel', 'Maus', 'Schnee',
  'Nacht', 'Lied', 'Tinte', 'Rose', 'Feder', 'Traum', 'Garten', 'Apfel', 'Welle', 'Blitz',
  'Eule', 'Segel', 'Vogel', 'Wolf', 'Insel', 'Sommer', 'Stein', 'Tiger', 'Perle', 'Keks',
];
const rivals = names.length * words.length;

// Permute the name pairs independently of score so each rival keeps a unique handle.
function rivalName(index) {
  const pair = (index * 137 + 17) % rivals;
  return names[pair % names.length] + words[Math.floor(pair / names.length)];
}

function PracticeLeague({ level, records }) {
  const cards = cardsForLevel(level);
  const score = cards.filter(card => records[card.id]?.right > 0).length;
  const entries = Array.from({ length: rivals }, (_, index) => ({
    uid: 'rival-' + index,
    alias: rivalName(index),
    points: Math.floor(cards.length * ((index * 937 % rivals) / rivals) ** 2),
  }));
  entries.unshift({ uid: 'me', alias: 'You', points: score });
  entries.sort((a, b) => b.points - a.points);
  const place = entries.findIndex(entry => entry.uid === 'me') + 1;
  const mine = Math.floor((place - 1) / pageSize);
  const [page, setPage] = useState(null);
  const current = page ?? mine;
  return <>
    <div className="league-summary">
      <strong>#{place.toLocaleString('en-US')}</strong>
      <div><h2>{score} {score === 1 ? 'word' : 'words'} correct</h2>
        <p>Your rank among {rivals.toLocaleString('en-US')} simulated rivals.</p>
      </div>
    </div>
    <div className="session-line">
      <button className="text-button" onClick={() => setPage(0)}>Top 25</button>
      <button className="text-button" onClick={() => setPage(null)}>Find my rank</button>
    </div>
    <Ranks entries={entries} uid="me" page={current} />
    <div className="session-line">
      <button className="outline" disabled={!current} onClick={() => setPage(current - 1)}>Previous</button>
      <span>{current + 1} / {Math.ceil(entries.length / pageSize)}</span>
      <button className="outline" disabled={(current + 1) * pageSize >= entries.length} onClick={() => setPage(current + 1)}>Next</button>
    </div>
  </>;
}

function Ranks({ entries, uid, page = 0 }) {
  const first = page * pageSize;
  return <table>
    <thead><tr><th>Rank</th><th>Player</th><th>Points</th></tr></thead>
    <tbody>{entries.slice(first, first + pageSize).map(entry =>
      <tr key={entry.uid} className={entry.uid === uid ? 'my-rank' : ''}>
        <td>{1 + entries.findIndex(row => row.points === entry.points)}</td>
        <td>{entry.alias}{entry.uid === uid && uid !== 'me' && ' (you)'}</td>
        <td>{entry.points}</td>
      </tr>)}</tbody>
  </table>;
}

export default function Leaderboard({ initialLevel, user, api, ready, records, onSignIn }) {
  const [level, setLevel] = useState(initialLevel);
  const [simulate, setSimulate] = useState(!showLearnerRankings);
  const [results, setResults] = useState(null);
  const uid = user?.uid;
  useEffect(() => {
    if (!uid || !api || simulate) return;
    setResults(null);
    const unavailable = () => setResults({ level, error: true });
    const timer = setTimeout(unavailable, 8000);
    const stop = api.watchLeaderboard(level, entries => {
      clearTimeout(timer);
      setResults({ level, entries });
    }, unavailable);
    return () => { clearTimeout(timer); stop(); };
  }, [api, level, uid, simulate]);

  const board = results?.level === level ? results : null;
  return <section id="leaderboard">
    <div className="intro home-intro">
      <h1>Leaderboard</h1>
      <div className="journal-levels" role="group" aria-label="Leaderboard level">
        {['A1', 'A2'].map(item => <button key={item} aria-pressed={level === item} onClick={() => setLevel(item)}>{item}</button>)}
      </div>
    </div>
    <div className="panel results">
      {showLearnerRankings && <div className="history-filters">
        <button aria-pressed={!simulate} onClick={() => setSimulate(false)}>Learners</button>
        <button aria-pressed={simulate} onClick={() => setSimulate(true)}>Practice league</button>
      </div>}
      {simulate ? <PracticeLeague key={level} {...{ level, records }} /> : <>
        <div className="results-bar">
          <h2>{level} · Top 25 learners</h2>
          {uid && <a className="text-button" href="#settings">Ranking settings →</a>}
        </div>
        <p>Earn a point for each new word you answer correctly in multiple choice. Turn on score sharing in Settings to appear here.</p>
        {!uid ? <button className="primary" disabled={!ready} onClick={onSignIn}>Sign in for rankings</button>
          : board?.entries?.length ? <Ranks entries={board.entries} uid={uid} />
          : <p role="status">{board?.error ? 'Rankings are unavailable. Try again later.'
            : board ? 'No shared scores yet.' : 'Loading rankings…'}</p>}
      </>}
    </div>
  </section>;
}
