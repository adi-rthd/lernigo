export default function CheatSheet({ level, data: { grammarTables, reference } }) {
  return (
    <section id="cheat-sheet">
      <div className="intro"><p className="kicker">German grammar</p><h1>Cheat sheet</h1><p>Review {level} grammar rules and examples.</p></div>
      {grammarTables[level].map(([title, headers, rows]) => (
        <article key={title} className="panel read-list grammar-table">
          <h2>{title}</h2>
          <div className="table-scroll" tabIndex={0} role="region" aria-label={title}>
            <table aria-label={title}>
              <thead><tr>{headers.map(header => <th key={header} scope="col">{header}</th>)}</tr></thead>
              <tbody>{rows.map(([label, ...values]) => (
                <tr key={label}><th scope="row">{label}</th>{values.map((value, index) => (
                  <td key={headers[index + 1]}>{value}</td>
                ))}</tr>
              ))}</tbody>
            </table>
          </div>
        </article>
      ))}
      <div className="read-lists">
        {reference[level].map(([title, rule, example]) => (
          <article key={title} className="panel read-list">
            <h2>{title}</h2>
            <p>{rule}</p>
            <p className="field-hint" lang="de">{example}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
