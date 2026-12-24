import a1 from '../src/data/grammar-a1.json' with { type: 'json' };
import a2 from '../src/data/grammar-a2.json' with { type: 'json' };
import b1 from '../src/data/grammar-b1.json' with { type: 'json' };
import verbs from '../src/data/grammar-verbs.json' with { type: 'json' };
import revision from '../src/data/grammar-revision.json' with { type: 'json' };
import reference from '../src/data/grammar-reference.json' with { type: 'json' };
import a1Units from '../src/data/a1-course.json' with { type: 'json' };
import { essentialLessons } from '../src/data/a1-essentials.js';
import a2Units from '../src/data/a2-course.js';
import a2Topics from '../src/data/a2-topics.js';
import reviewQuestions from '../src/data/a1-unit-review.js';
import { courseTopics, extraLessons, grammarNotes, grammarReminders, writingPractice } from '../src/data/a1-grammar.js';
import { drills, exams } from '../src/data/a1-exam.js';
import { grammarTables } from '../src/data/grammar-tables.js';

const shortcutNotes = {
  A1: [
    ['Noun gender and plurals', 'Learn the article and plural together. Nouns ending in -ung, -heit or -keit are typically feminine. Diminutives ending in -chen or -lein are neuter. Plurals have several patterns.', 'die Wohnung → die Wohnungen · das Mädchen → die Mädchen', [12, 16]],
    ['Nominative, accusative and dative', 'The subject uses nominative. A direct object often uses accusative. A recipient usually uses dative. In masculine singular, der changes to den in accusative and dem in dative.', 'Der Mann gibt dem Kind den Ball.', [17, 18, 19, 50]],
    ['Present tense', 'Regular verbs usually take -e, -st, -t, -en, -t, -en. Stems ending in -t or -d often need an extra e. Learn sein and haben separately.', 'du lernst · du arbeitest · du bist · du hast', [5, 6, 7, 8]],
    ['Separable verbs', 'In a main clause, put the separated prefix near the end. After a modal, use the full infinitive.', 'Ich kaufe heute ein. · Ich muss heute einkaufen.', [27, 29]],
    ['Modal verbs', 'Conjugate the modal and put the other verb in its infinitive form at the end. Use können for ability, müssen for necessity, and dürfen for permission.', 'Kannst du morgen kommen?', [24, 26]],
    ['Negation', 'Use kein to negate a noun with an indefinite article or no article. Use nicht for verbs, adjectives or a specific element. Doch can contradict a negative question.', 'Ich habe kein Auto. · Das Auto ist nicht teuer.', [22]],
    ['Personal pronouns and register', 'Use du informally and Sie formally. A pronoun changes form with the case. Learn subject, direct-object and dative forms together.', 'ich → mich → mir · du → dich → dir · Sie → Sie → Ihnen', [4, 20]],
  ],
  A2: [
    ['Articles, possessives and adjective endings', 'Select the case first. After definite articles, adjectives usually take -en, with -e in nominative singular and feminine or neuter accusative singular. After ein, an adjective supplies the gender marking when the article lacks it.', 'der neue Mantel · mit dem neuen Mantel · ein neuer Mantel', [55, 59, 60, 61, 102]],
    ['Dative verbs and object order', 'Learn the case with verbs such as helfen, danken and gefallen. With two noun objects, the dative usually comes first. When both objects are pronouns, the accusative usually comes first.', 'Ich gebe dem Kind den Ball. · Ich gebe ihn ihm.', [52, 53, 54]],
    ['Two-way prepositions', 'Use dative for location and accusative for a destination or change of position with an, auf, hinter, in, neben, über, unter, vor and zwischen.', 'Ich stelle die Lampe auf den Tisch. · Die Lampe steht auf dem Tisch.', [33, 65, 66]],
    ['Perfect tense', 'Use haben with most verbs. Use sein with many intransitive verbs of movement or change of state, and with bleiben. Put the past participle at the end.', 'Ich habe eingekauft. · Wir sind abgefahren. · Sie ist geblieben.', [37, 77, 78]],
    ['Simple past for sein, haben and modals', 'War, hatte and the simple-past forms of modals are common in everyday accounts of past events. The infinitive follows the modal at the end.', 'Ich war krank und musste zu Hause bleiben.', [39, 70, 76]],
    ['Comparatives and superlatives', 'The comparative often adds -er. Use als for an unequal comparison and so … wie for equality. Learn irregular forms separately.', 'größer als · so groß wie · gut → besser → am besten', [62, 63, 64]],
    ['Reflexive verbs and fixed prepositions', 'Learn the reflexive pronoun, the preposition and its case together. With a separate accusative object such as a body part, the reflexive pronoun can be dative.', 'Ich interessiere mich für Musik. · Ich wasche mir die Hände.', [56, 57, 69, 98]],
    ['Irregular participles', 'Learn each verb with its auxiliary and participle. With separable prefixes, ge often goes between the prefix and stem. Inseparable prefixes and verbs ending in -ieren take no additional ge.', 'fahren → ist gefahren · anrufen → hat angerufen · studieren → hat studiert', [38, 76, 77]],
  ],
};

const shortcuts = Object.fromEntries([
  ['A1', 1, 40], ['A2', 41, 75], ['B1', 76, 110],
].map(([level, first, last]) => [
  level, Object.values(shortcutNotes).flat().filter(([, , , ids]) => ids.some(id => id >= first && id <= last)),
]));

export const resources = {
  grammar: { a1, a2, b1, verbs, revision, reference, grammarTables, notes: shortcuts },
  courses: { a1Units, essentialLessons, a2Units, a2Topics, reviewQuestions, courseTopics, extraLessons,
    grammarNotes, grammarReminders, writingPractice },
  exam: { drills, exams },
  tables: { grammarTables, reference: shortcuts },
};
