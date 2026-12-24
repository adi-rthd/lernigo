import { useLayoutEffect, useRef, useState } from 'react';
import { GrammarTable, GrammarNote } from './GrammarReference.jsx';

export default function CheatSheet({ level, data: { grammarTables, reference } }) {
  const board = useRef(null);
  const [query, setQuery] = useState('');
  const matches = item => item.slice(0, 3).flat(Infinity).join(' ').toLowerCase().includes(query.trim().toLowerCase());
  const visibleTables = (grammarTables[level] ?? []).filter(matches);
  const visibleNotes = (reference[level] ?? []).filter(matches);

  // Each card spans only its rendered height plus the gap, even after a font or width change.
  useLayoutEffect(() => {
    if (!window.ResizeObserver) return;
    const grid = board.current;
    const observer = new ResizeObserver(entries => {
      for (const { target } of entries) {
        const height = target.getBoundingClientRect().height;
        target.style.gridRowEnd = 'span ' + (Math.ceil(height) + 16);
      }
      grid.dataset.packed = 'true';
    });
    for (const card of grid.children) observer.observe(card);
    return () => observer.disconnect();
  }, [level, grammarTables, reference, query]);

  return (
    <section id="cheat-sheet">
      <div className="intro"><p className="kicker">German grammar</p><h1>Cheat sheet</h1><p>Review {level} grammar rules and examples.</p></div>
      <label className="field grammar-search">Find a grammar topic
        <input type="search" placeholder="Question words, pronouns, past tense…" value={query} onChange={event => setQuery(event.target.value)} />
      </label>
      <div className="grammar-board" ref={board} key={level + query}>
        {visibleTables.map(table => <GrammarTable key={table[0]} table={table} />)}
        {visibleNotes.map(note => <GrammarNote key={note[0]} note={note} />)}
        {!visibleTables.length && !visibleNotes.length && <p role="status">No matching grammar references.</p>}
      </div>
    </section>
  );
}
