import { useState } from 'react';
import { grammarTables } from '../data/grammar-tables.js';

const reference = {
  A1: [
    ['Noun gender and plurals', 'Learn the article and plural together. Nouns ending in -ung, -heit or -keit are typically feminine. Diminutives ending in -chen or -lein are neuter. Plurals have several patterns.', 'die Wohnung → die Wohnungen · das Mädchen → die Mädchen'],
    ['Nominative, accusative and dative', 'The subject uses nominative. A direct object often uses accusative. A recipient usually uses dative. In masculine singular, der changes to den in accusative and dem in dative.', 'Der Mann gibt dem Kind den Ball.'],
    ['Present tense', 'Regular verbs usually take -e, -st, -t, -en, -t, -en. Stems ending in -t or -d often need an extra e. Learn sein and haben separately.', 'du lernst · du arbeitest · du bist · du hast'],
    ['Separable verbs', 'In a main clause, put the separated prefix near the end. After a modal, use the full infinitive.', 'Ich kaufe heute ein. · Ich muss heute einkaufen.'],
    ['Modal verbs', 'Conjugate the modal and put the other verb in its infinitive form at the end. Use können for ability, müssen for necessity, and dürfen for permission.', 'Kannst du morgen kommen?'],
    ['Negation', 'Use kein to negate a noun with an indefinite article or no article. Use nicht for verbs, adjectives or a specific element. Doch can contradict a negative question.', 'Ich habe kein Auto. · Das Auto ist nicht teuer.'],
    ['Personal pronouns and register', 'Use du informally and Sie formally. A pronoun changes form with the case. Learn subject, direct-object and dative forms together.', 'ich → mich → mir · du → dich → dir · Sie → Sie → Ihnen'],
  ],
  A2: [
    ['Articles, possessives and adjective endings', 'Select the case first. After definite articles, adjectives usually take -en, with -e in nominative singular and feminine or neuter accusative singular. After ein, an adjective supplies the gender marking when the article lacks it.', 'der neue Mantel · mit dem neuen Mantel · ein neuer Mantel'],
    ['Dative verbs and object order', 'Learn the case with verbs such as helfen, danken and gefallen. With two noun objects, the dative usually comes first. When both objects are pronouns, the accusative usually comes first.', 'Ich gebe dem Kind den Ball. · Ich gebe ihn ihm.'],
    ['Two-way prepositions', 'Use dative for location and accusative for a destination or change of position with an, auf, hinter, in, neben, über, unter, vor and zwischen.', 'Ich stelle die Lampe auf den Tisch. · Die Lampe steht auf dem Tisch.'],
    ['Perfect tense', 'Use haben with most verbs. Use sein with many intransitive verbs of movement or change of state, and with bleiben. Put the past participle at the end.', 'Ich habe eingekauft. · Wir sind abgefahren. · Sie ist geblieben.'],
    ['Simple past for sein, haben and modals', 'War, hatte and the simple-past forms of modals are common in everyday accounts of past events. The infinitive follows the modal at the end.', 'Ich war krank und musste zu Hause bleiben.'],
    ['Comparatives and superlatives', 'The comparative often adds -er. Use als for an unequal comparison and so … wie for equality. Learn irregular forms separately.', 'größer als · so groß wie · gut → besser → am besten'],
    ['Reflexive verbs and fixed prepositions', 'Learn the reflexive pronoun, the preposition and its case together. With a separate accusative object such as a body part, the reflexive pronoun can be dative.', 'Ich interessiere mich für Musik. · Ich wasche mir die Hände.'],
    ['Irregular participles', 'Learn each verb with its auxiliary and participle. With separable prefixes, ge often goes between the prefix and stem. Inseparable prefixes and verbs ending in -ieren take no additional ge.', 'fahren → ist gefahren · anrufen → hat angerufen · studieren → hat studiert'],
  ],
};

export default function CheatSheet() {
  const [level, setLevel] = useState('A1');

  return (
    <section id="cheat-sheet">
      <div className="intro"><p className="kicker">German grammar</p><h1>Cheat sheet</h1><p>Review grammar rules and examples for A1 and A2.</p></div>
      <div className="end-actions read-type-switch" role="group" aria-label="Grammar level">
        {Object.keys(reference).map(option => (
          <button key={option} type="button" aria-pressed={level === option}
            className={level === option ? 'primary' : 'outline'} onClick={() => setLevel(option)}>{option}</button>
        ))}
      </div>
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
