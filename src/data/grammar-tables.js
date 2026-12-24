import { lessonTables } from './grammar-lesson-tables.js';

const genders = ['Fall', 'Maskulin', 'Feminin', 'Neutrum', 'Plural'];
const persons = ['Person', 'ich', 'du', 'er / sie / es', 'wir', 'ihr', 'sie / Sie'];

const originalTables = {
  A1: [
    ['Bestimmte Artikel · Definite articles', genders, [
      ['Nominativ', 'der', 'die', 'das', 'die'],
      ['Akkusativ', 'den', 'die', 'das', 'die'],
      ['Dativ', 'dem', 'der', 'dem', 'den'],
    ]],
    ['Unbestimmte Artikel · Indefinite articles', genders, [
      ['Nominativ', 'ein', 'eine', 'ein', '—'],
      ['Akkusativ', 'einen', 'eine', 'ein', '—'],
      ['Dativ', 'einem', 'einer', 'einem', '—'],
    ]],
    ['Kein and possessives (mein)', genders, [
      ['Nominativ', 'kein / mein', 'keine / meine', 'kein / mein', 'keine / meine'],
      ['Akkusativ', 'keinen / meinen', 'keine / meine', 'kein / mein', 'keine / meine'],
      ['Dativ', 'keinem / meinem', 'keiner / meiner', 'keinem / meinem', 'keinen / meinen'],
    ]],
    ['Personal pronouns', ['Nominativ', 'Akkusativ', 'Dativ', 'English subject'], [
      ['ich', 'mich', 'mir', 'I'], ['du', 'dich', 'dir', 'you (informal singular)'], ['er', 'ihn', 'ihm', 'he'],
      ['sie', 'sie', 'ihr', 'she'], ['es', 'es', 'ihm', 'it'], ['wir', 'uns', 'uns', 'we'],
      ['ihr', 'euch', 'euch', 'you (informal plural)'], ['sie', 'sie', 'ihnen', 'they'], ['Sie', 'Sie', 'Ihnen', 'you (formal)'],
    ]],
    ['Präsens · Present tense', persons, [
      ['machen', 'mache', 'machst', 'macht', 'machen', 'macht', 'machen'],
      ['arbeiten', 'arbeite', 'arbeitest', 'arbeitet', 'arbeiten', 'arbeitet', 'arbeiten'],
      ['sein', 'bin', 'bist', 'ist', 'sind', 'seid', 'sind'],
      ['haben', 'habe', 'hast', 'hat', 'haben', 'habt', 'haben'],
    ]],
    ['Modal verbs in the present', persons, [
      ['können', 'kann', 'kannst', 'kann', 'können', 'könnt', 'können'],
      ['müssen', 'muss', 'musst', 'muss', 'müssen', 'müsst', 'müssen'],
      ['dürfen', 'darf', 'darfst', 'darf', 'dürfen', 'dürft', 'dürfen'],
      ['wollen', 'will', 'willst', 'will', 'wollen', 'wollt', 'wollen'],
      ['sollen', 'soll', 'sollst', 'soll', 'sollen', 'sollt', 'sollen'],
      ['mögen', 'mag', 'magst', 'mag', 'mögen', 'mögt', 'mögen'],
    ]],
    ['Common prepositions by case', ['Fall', 'Präpositionen', 'Beispiel'], [
      ['Akkusativ', 'durch, für, gegen, ohne, um', 'für meinen Bruder'],
      ['Dativ', 'aus, außer, bei, mit, nach, seit, von, zu', 'mit meinem Bruder'],
    ]],
  ],
  A2: [
    ['Adjective endings', ['Fall', 'With der', 'With ein', 'Without article'], [
      ['Nom. masc.', 'der gute Wein', 'ein guter Wein', 'guter Wein'],
      ['Akk. masc.', 'den guten Wein', 'einen guten Wein', 'guten Wein'],
      ['Nom. / Akk. fem.', 'die frische Milch', 'eine frische Milch', 'frische Milch'],
      ['Nom. / Akk. neut.', 'das kalte Wasser', 'ein kaltes Wasser', 'kaltes Wasser'],
      ['Dat. masc. / neut.', 'dem guten Wein', 'einem guten Wein', 'gutem Wein'],
      ['Dat. fem.', 'der frischen Milch', 'einer frischen Milch', 'frischer Milch'],
      ['Nom. / Akk. plural', 'die frischen Äpfel', 'keine frischen Äpfel', 'frische Äpfel'],
      ['Dat. plural', 'den frischen Äpfeln', 'keinen frischen Äpfeln', 'frischen Äpfeln'],
    ]],
    ['Wechselpräpositionen · Two-way prepositions', ['Frage', 'Fall', 'Beispiel'], [
      ['Wohin?', 'Akkusativ', 'Ich gehe in den Park.'],
      ['Wo?', 'Dativ', 'Ich laufe im Park.'],
    ]],
    ['Reflexive pronouns', ['Person', 'Akkusativ', 'Dativ'], [
      ['ich', 'mich', 'mir'], ['du', 'dich', 'dir'], ['er / sie / es', 'sich', 'sich'],
      ['wir', 'uns', 'uns'], ['ihr', 'euch', 'euch'], ['sie / Sie', 'sich', 'sich'],
    ]],
    ['Comparison', ['Positiv', 'Komparativ', 'Superlativ'], [
      ['klein', 'kleiner', 'am kleinsten'], ['groß', 'größer', 'am größten'],
      ['gut', 'besser', 'am besten'], ['viel', 'mehr', 'am meisten'], ['gern', 'lieber', 'am liebsten'],
    ]],
    ['Perfekt and Präteritum · Common verbs', ['Infinitiv', 'Präteritum', 'Perfekt'], [
      ['machen', 'machte', 'hat gemacht'], ['einkaufen', 'kaufte ein', 'hat eingekauft'],
      ['anrufen', 'rief an', 'hat angerufen'], ['anfangen', 'fing an', 'hat angefangen'],
      ['besuchen', 'besuchte', 'hat besucht'], ['studieren', 'studierte', 'hat studiert'],
      ['gehen', 'ging', 'ist gegangen'], ['fahren', 'fuhr', 'ist gefahren (journey)'],
      ['kommen', 'kam', 'ist gekommen'], ['bleiben', 'blieb', 'ist geblieben'],
      ['aufstehen', 'stand auf', 'ist aufgestanden'], ['essen', 'aß', 'hat gegessen'],
      ['trinken', 'trank', 'hat getrunken'], ['lesen', 'las', 'hat gelesen'],
      ['schreiben', 'schrieb', 'hat geschrieben'], ['sehen', 'sah', 'hat gesehen'],
      ['nehmen', 'nahm', 'hat genommen'], ['geben', 'gab', 'hat gegeben'],
      ['finden', 'fand', 'hat gefunden'], ['helfen', 'half', 'hat geholfen'],
    ]],
    ['Präteritum · Sein, haben and modals', persons, [
      ['sein', 'war', 'warst', 'war', 'waren', 'wart', 'waren'],
      ['haben', 'hatte', 'hattest', 'hatte', 'hatten', 'hattet', 'hatten'],
      ['können', 'konnte', 'konntest', 'konnte', 'konnten', 'konntet', 'konnten'],
      ['müssen', 'musste', 'musstest', 'musste', 'mussten', 'musstet', 'mussten'],
      ['dürfen', 'durfte', 'durftest', 'durfte', 'durften', 'durftet', 'durften'],
      ['wollen', 'wollte', 'wolltest', 'wollte', 'wollten', 'wolltet', 'wollten'],
      ['sollen', 'sollte', 'solltest', 'sollte', 'sollten', 'solltet', 'sollten'],
      ['mögen', 'mochte', 'mochtest', 'mochte', 'mochten', 'mochtet', 'mochten'],
    ]],
  ],
};

const chapterIds = {
  'Bestimmte Artikel · Definite articles': [13, 17, 18, 19, 50],
  'Unbestimmte Artikel · Indefinite articles': [14, 17, 18, 19],
  'Kein and possessives (mein)': [21, 22, 55],
  'Personal pronouns': [20, 54],
  'Präsens · Present tense': [5, 6, 7],
  'Modal verbs in the present': [24, 25, 26],
  'Common prepositions by case': [31, 32, 50],
  'Adjective endings': [59, 60, 61, 102],
  'Wechselpräpositionen · Two-way prepositions': [33, 65, 66],
  'Reflexive pronouns': [56, 57, 98],
  'Comparison': [62, 63, 64],
  'Perfekt and Präteritum · Common verbs': [37, 38, 76, 77, 78],
  'Präteritum · Sein, haben and modals': [39, 70, 76],
};

const allTables = [
  ...Object.values(originalTables).flat().map(table => [...table, chapterIds[table[0]]]),
  ...Object.values(lessonTables).flat(),
];
const uniqueTables = [...new Map(allTables.map(table => [table[0], table])).values()];
export const grammarTables = Object.fromEntries([
  ['A1', 1, 40], ['A2', 41, 75], ['B1', 76, 110],
].map(([level, first, last]) => [
  level, uniqueTables.filter(([, , , ids]) => ids.some(id => id >= first && id <= last)),
]));
