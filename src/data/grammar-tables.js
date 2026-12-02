const genders = ['Fall', 'Maskulin', 'Feminin', 'Neutrum', 'Plural'];
const persons = ['Person', 'ich', 'du', 'er / sie / es', 'wir', 'ihr', 'sie / Sie'];

export const grammarTables = {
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
    ['Personal pronouns', ['Nominativ', 'Akkusativ', 'Dativ'], [
      ['ich', 'mich', 'mir'], ['du', 'dich', 'dir'], ['er', 'ihn', 'ihm'],
      ['sie', 'sie', 'ihr'], ['es', 'es', 'ihm'], ['wir', 'uns', 'uns'],
      ['ihr', 'euch', 'euch'], ['sie', 'sie', 'ihnen'], ['Sie', 'Sie', 'Ihnen'],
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
