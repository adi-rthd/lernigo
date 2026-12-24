export function GrammarTable({ table: [title, headers, rows] }) {
  return <article className="panel grammar-table" data-wide={headers.length > 3}>
    <h2>{title}</h2>
    <div className="table-scroll" tabIndex={0} role="region" aria-label={title}>
      <table aria-label={title} data-columns={headers.length}>
        <thead><tr>{headers.map(header => <th key={header} scope="col">{header}</th>)}</tr></thead>
        <tbody>{rows.map(([label, ...values], index) =>
          <tr key={index}><th scope="row">{label}</th>{values.map((value, column) =>
            <td key={headers[column + 1]} data-label={headers[column + 1]}>{value}</td>
          )}</tr>
        )}</tbody>
      </table>
    </div>
  </article>;
}

export function GrammarNote({ note: [title, rule, example] }) {
  return <article className="panel grammar-rule">
    <h2>{title}</h2>
    <p>{rule.replaceAll('->', '→')}</p>
    <p lang="de">{example.replaceAll('->', '→')}</p>
  </article>;
}
