import { useLayoutEffect, useRef } from 'react';

export default function CheatSheet({ level, data: { grammarTables, reference } }) {
  const board = useRef(null);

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
  }, [level, grammarTables, reference]);

  return (
    <section id="cheat-sheet">
      <div className="intro"><p className="kicker">German grammar</p><h1>Cheat sheet</h1><p>Review {level} grammar rules and examples.</p></div>
      <div className="grammar-board" ref={board} key={level}>
        {grammarTables[level].map(([title, headers, rows]) => (
          <article key={title} className="panel grammar-table" data-wide={headers.length > 3}>
            <h2>{title}</h2>
            <div className="table-scroll" tabIndex={0} role="region" aria-label={title}>
              <table aria-label={title} lang="de" data-columns={headers.length}>
                <thead><tr>{headers.map(header => <th key={header} scope="col">{header}</th>)}</tr></thead>
                <tbody>{rows.map(([label, ...values], index) => (
                  <tr key={index}><th scope="row">{label}</th>{values.map((value, column) => (
                    <td key={headers[column + 1]} data-label={headers[column + 1]}>{value}</td>
                  ))}</tr>
                ))}</tbody>
              </table>
            </div>
          </article>
        ))}
        {reference[level].map(([title, rule, example]) => (
          <article key={title} className="panel grammar-rule">
            <h2>{title}</h2>
            <p>{rule}</p>
            <p lang="de">{example}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
