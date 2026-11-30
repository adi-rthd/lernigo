// Teaching notes keyed by course lesson ID so existing progress and links stay valid.
export const grammarNotes = {
  'clock-times': {
    headings: ['Time', 'Official · 24-hour', 'Everyday · 12-hour'],
    rows: [
      ['17:00', 'siebzehn Uhr', 'fünf Uhr nachmittags'],
      ['17:05', 'siebzehn Uhr fünf', 'fünf nach fünf nachmittags'],
      ['17:15', 'siebzehn Uhr fünfzehn', 'Viertel nach fünf nachmittags'],
      ['17:30', 'siebzehn Uhr dreißig', 'halb sechs nachmittags'],
      ['17:45', 'siebzehn Uhr fünfundvierzig', 'Viertel vor sechs nachmittags'],
      ['17:55', 'siebzehn Uhr fünfundfünfzig', 'fünf vor sechs nachmittags'],
    ],
    tip: 'Nach counts minutes past the named hour. Vor counts minutes before it. Halb names the upcoming hour: halb sechs is 5:30, or 17:30 in the afternoon.',
  },
  'du-sie': {
    headings: ['Subject', 'sein (to be)', 'haben (to have)'],
    rows: [
      ['ich', 'bin', 'habe'], ['du', 'bist', 'hast'], ['er / sie / es', 'ist', 'hat'],
      ['wir', 'sind', 'haben'], ['ihr', 'seid', 'habt'], ['sie / Sie', 'sind', 'haben'],
    ],
    tip: 'Both verbs have forms you need to learn separately. Capital Sie means formal “you” and takes the same verb form as plural sie (“they”).',
  },
  'present-tense': {
    headings: ['Subject', 'Ending', 'lernen (to learn)', 'arbeiten (to work)'],
    rows: [
      ['ich', '-e', 'lerne', 'arbeite'], ['du', '-st', 'lernst', 'arbeitest'],
      ['er / sie / es', '-t', 'lernt', 'arbeitet'], ['wir', '-en', 'lernen', 'arbeiten'],
      ['ihr', '-t', 'lernt', 'arbeitet'], ['sie / Sie', '-en', 'lernen', 'arbeiten'],
    ],
    tip: 'Start with lern- or arbeit-. The extra e in du arbeitest, sie arbeitet and ihr arbeitet makes the ending easier to pronounce.',
  },
  'w-questions': {
    headings: ['Question word or phrase', 'Conjugated verb', 'Subject', 'Rest'],
    rows: [['Wo', 'wohnst', 'du', 'jetzt?'], ['Welche Sprache', 'lernt', 'Mia', 'gerade?'], ['Wer', 'lernt', '—', 'Deutsch?']],
    tip: 'In Wer lernt Deutsch?, wer is already the subject. There is no extra subject after lernt.',
  },
  'noun-articles': {
    headings: ['Nominative', 'The', 'A / an', 'Example subject'],
    rows: [
      ['Masculine', 'der', 'ein', 'Der Stift'], ['Feminine', 'die', 'eine', 'Die Tasche'],
      ['Neuter', 'das', 'ein', 'Das Buch'], ['Plural', 'die', '—', 'Die Bücher'],
    ],
    tip: 'The nominative marks the subject. In Das Buch ist hier, das Buch is the subject, so the noun keeps its nominative article.',
  },
  accusative: {
    headings: ['Gender or number', 'Nominative', 'Accusative'],
    rows: [
      ['Masculine', 'der / ein / kein', 'den / einen / keinen'],
      ['Feminine', 'die / eine / keine', 'die / eine / keine'],
      ['Neuter', 'das / ein / kein', 'das / ein / kein'],
      ['Plural', 'die / — / keine', 'die / — / keine'],
    ],
    tip: 'Find the verb first. In Der Kellner bringt einen Kaffee, der Kellner does the action and einen Kaffee is what he brings. Bringen takes that thing in the accusative.',
  },
  'separable-verbs': {
    headings: ['First position', 'Conjugated verb', 'Middle', 'End'],
    rows: [
      ['Ich', 'stehe', 'um sieben Uhr', 'auf.'],
      ['Um sieben Uhr', 'stehe', 'ich', 'auf.'],
      ['Wann', 'stehst', 'du', 'auf?'],
      ['Ich', 'muss', 'um sieben Uhr', 'aufstehen.'],
    ],
    tip: 'With a modal, the whole infinitive aufstehen stays together at the end. Try the same patterns with anrufen (call) or einkaufen (shop).',
  },
  'modal-verbs': {
    headings: ['Meaning', 'ich', 'du', 'er / sie / es'],
    rows: [
      ['Ability / possibility', 'kann', 'kannst', 'kann'], ['Necessity', 'muss', 'musst', 'muss'],
      ['Intention', 'will', 'willst', 'will'], ['Permission', 'darf', 'darfst', 'darf'],
      ['Instruction / advice', 'soll', 'sollst', 'soll'], ['Polite wish', 'möchte', 'möchtest', 'möchte'],
    ],
    tip: 'Build the sentence in two steps. First conjugate the modal for the subject. Then place the unchanged main verb at the end. In Heute muss ich arbeiten, heute fills the first position, muss fills the second, and arbeiten closes the sentence. Ich mag Tee uses mögen (to like) with a noun.',
  },
  'dative-articles': {
    headings: ['Gender or number', 'Nominative', 'Dative'],
    rows: [
      ['Masculine', 'der / ein', 'dem / einem'], ['Feminine', 'die / eine', 'der / einer'],
      ['Neuter', 'das / ein', 'dem / einem'], ['Plural', 'die / keine', 'den / keinen'],
    ],
    tip: 'Some prepositions select dative, as in mit dem Bus. A verb can also select it, as in Ich helfe dem Kind. Add -n to many dative plurals (Kinder → Kindern). Plurals already ending in -n or -s keep that ending (Frauen, Autos).',
  },
  'describing-a-room': {
    headings: ['Question', 'Case with auf / in', 'Example'],
    rows: [
      ['Wo? (Where?)', 'Dative', 'Das Buch liegt auf dem Tisch.'],
      ['Wohin? (To where?)', 'Accusative', 'Ich lege das Buch auf den Tisch.'],
      ['Wo? (Where?)', 'Dative', 'Wir gehen im Park spazieren.'],
      ['Wohin? (To where?)', 'Accusative', 'Wir gehen in den Park.'],
    ],
    tip: 'Ask whether the phrase gives a location or a destination. In the third example people are moving, but the walk takes place inside the park. Im is in dem. Ins is in das. Common two-way prepositions include an, auf, hinter, in, neben, über, unter, vor and zwischen.',
  },
  'perfekt-with-haben': {
    headings: ['First position', 'Conjugated helper', 'Middle', 'Participle'],
    rows: [['Ich', 'habe', 'gestern Deutsch', 'gelernt.'], ['Gestern', 'hat', 'sie eine Pizza', 'gegessen.'], ['Wir', 'haben', 'am Samstag', 'eingekauft.']],
    tip: 'For many regular verbs, use ge- + stem + -t (lernen → gelernt). With a separable verb, ge- goes after the prefix (einkaufen → eingekauft). Learn irregular participles like gegessen and gelesen with their verb. Verbs ending in -ieren skip ge- (telefonieren → telefoniert).',
  },
};

export const writingPractice = {
  'review-writing': {
    prompt: 'Write to your friend Lena. You can’t meet on Tuesday. Give a reason, suggest Wednesday at 6 p.m., and ask whether that works.',
    model: [
      'Liebe Lena,',
      'ich kann am Dienstag leider nicht kommen. Ich muss arbeiten.',
      'Können wir uns am Mittwoch um 18 Uhr treffen? Passt dir das?',
      'Viele Grüße',
      'Mia',
    ],
    checks: ['I said I can’t meet on Tuesday and gave a reason.', 'I suggested Wednesday at 6 p.m. and asked if it works.', 'I used a friendly greeting and signed my name.'],
  },
  'formal-email': {
    prompt: 'Write to a language school. Say you’d like to take an A1 course, ask when the next course starts, and ask how much it costs.',
    model: [
      'Sehr geehrte Damen und Herren,',
      'ich möchte einen A1-Kurs besuchen.',
      'Wann beginnt der nächste A1-Kurs? Wie viel kostet der Kurs?',
      'Mit freundlichen Grüßen',
      'Mia Weber',
    ],
    checks: ['I said what course I want.', 'I asked about the start date and price.', 'I used a formal greeting and closing and signed my full name.'],
  },
};

export const extraLessons = {
  'du-sie': [{
    id: 'sentence-order',
    title: 'Sentence structure and verb position',
    rule: 'In a main-clause statement, the conjugated verb is in position two. Position one can be the subject or a phrase such as Am Montag. If a phrase goes first, put the subject after the verb. In yes/no questions put the verb first. In most W-questions, put the question phrase first and the verb next.',
    examples: [
      ['Ich lerne heute Deutsch.', 'I’m learning German today.'],
      ['Am Montag lerne ich Deutsch.', 'On Monday I’m learning German. Am Montag is one phrase in the first position.'],
      ['Lernst du am Montag Deutsch?', 'Are you learning German on Monday?'],
      ['Wann lernst du Deutsch?', 'When do you study German?'],
    ],
    practice: [
      ['Start “I’m working in Berlin today” with Heute.', ['Heute ich arbeite in Berlin.', 'Heute arbeite ich in Berlin.', 'Heute in Berlin ich arbeite.'], 1, 'Heute fills the first position. Arbeite comes next, then ich.'],
      ['Choose the standard yes/no question with the verb first.', ['Wohnst du hier?', 'Du wohnst hier?', 'Hier du wohnst?'], 0, 'The standard neutral yes/no question starts with the conjugated verb wohnst.'],
      ['Ask where the person works.', ['Wo du arbeitest?', 'Arbeitest wo du?', 'Wo arbeitest du?'], 2, 'Wo introduces the question, then comes the verb arbeitest and the subject du.'],
    ],
  }],
  'present-tense': [{
    id: 'irregular-present',
    title: 'Irregular verbs and stem changes',
    rule: 'Some common verbs change the stem vowel for du and er/sie/es in the present tense. Fahren changes a to ä, essen changes e to i, and lesen changes e to ie. Learn these changes with the verb. Ich, wir, ihr and sie/Sie use the unchanged stem for these examples.',
    examples: [
      ['ich fahre · du fährst · sie fährt · wir fahren', 'drive / travel'],
      ['ich esse · du isst · er isst · ihr esst', 'eat'],
      ['ich lese · du liest · er liest · sie lesen', 'read'],
    ],
    practice: [
      ['Complete the sentence. Du ___ morgens mit der Bahn.', ['fährst', 'fahrst', 'fahrt'], 0, 'Fahren changes a to ä in the du form: du fährst.'],
      ['Complete the sentence. Wir ___ um zwölf Uhr.', ['isst', 'esst', 'essen'], 2, 'Wir takes essen. The vowel change is limited to du and er/sie/es for this verb.'],
      ['Complete the sentence. Er ___ die Zeitung.', ['lest', 'liest', 'lesen'], 1, 'With er, lesen changes e to ie: er liest.'],
    ],
  }],
  accusative: [{
    id: 'accusative-prepositions',
    title: 'Prepositions with the accusative',
    rule: 'Für, ohne, durch, gegen and um take the accusative. Choose the case from the preposition, then choose the article from the noun’s gender and number. Für den Mann is accusative because of für, even though it is part of a prepositional phrase.',
    examples: [
      ['Das Geschenk ist für meinen Bruder.', 'The gift is for my brother.'],
      ['Wir gehen durch den Park.', 'We walk through the park.'],
      ['Ohne einen Plan ist es schwer.', 'It’s hard without a plan.'],
      ['Der Hund läuft um das Haus.', 'The dog runs around the house.'],
    ],
    practice: [
      ['Complete the sentence. Der Kaffee ist für ___ Vater.', ['meinem', 'meinen', 'meiner'], 1, 'Für takes accusative. Vater is masculine, so mein becomes meinen.'],
      ['Complete the sentence. Wir fahren durch ___ Tunnel.', ['den', 'dem', 'der'], 0, 'Durch takes accusative. Der Tunnel becomes den Tunnel.'],
      ['Complete the sentence. Ich gehe ohne ___ Regenschirm.', ['einem', 'ein', 'einen'], 2, 'Ohne takes accusative and Regenschirm is masculine.'],
    ],
  }],
  'weekend-invitations': [{
    id: 'main-clause-connectors',
    title: 'Connect sentences with und, aber, oder, denn and dann',
    rule: 'Und (and), aber (but), oder (or) and denn (because) can join two main clauses. After one of these connectors, build the second clause with its usual verb order. Dann (then) works differently: when it starts a main clause, it fills the first position and the verb follows immediately.',
    examples: [
      ['Ich lerne Deutsch, denn ich möchte in Berlin arbeiten.', 'I’m learning German because I want to work in Berlin.'],
      ['Zuerst koche ich. Dann esse ich.', 'First I cook. Then I eat.'],
      ['Ich komme gern, aber ich habe nur eine Stunde Zeit.', 'I’d like to come, but I only have an hour.'],
    ],
    practice: [
      ['Say “Then I’m going home.”', ['Dann ich gehe nach Hause.', 'Dann gehe ich nach Hause.', 'Dann nach Hause ich gehe.'], 1, 'Dann fills position one, so gehe comes before ich.'],
      ['Which sentence gives a reason?', ['Ich bleibe zu Hause, denn ich bin krank.', 'Ich bleibe zu Hause, oder ich bin krank.', 'Ich bleibe zu Hause, aber ich bin krank.'], 0, 'Denn introduces the reason and ich bin keeps main-clause order.'],
      ['Which sentence offers a choice?', ['Möchtest du Tee und Kaffee?', 'Möchtest du Tee, denn Kaffee?', 'Möchtest du Tee oder Kaffee?'], 2, 'Oder means “or” and offers a choice.'],
    ],
  }],
  'dative-articles': [{
    id: 'dative-prepositions',
    title: 'Prepositions with the dative',
    rule: 'Aus, bei, mit, nach, seit, von and zu take the dative. Use mit for means of transport or company, aus for origin, bei for being at someone’s place, von for “from,” zu for going to a person or place, and seit for time continuing until now. Nach often goes with city names without an article.',
    examples: [
      ['Ich wohne bei meiner Schwester.', 'I live with my sister.'],
      ['Wir fahren mit dem Zug nach Bonn.', 'We’re taking the train to Bonn.'],
      ['Sie geht zur Ärztin.', 'She’s going to the doctor. Zur combines zu + der.'],
      ['Ich lerne seit einem Monat Deutsch.', 'I’ve been learning German for a month. It’s still ongoing.'],
    ],
    practice: [
      ['Complete the sentence. Ich fahre mit ___ Bus.', ['den', 'der', 'dem'], 2, 'Mit always takes dative. Der Bus becomes dem Bus.'],
      ['Say “I’m going to the pharmacy.”', ['Ich gehe zur Apotheke.', 'Ich gehe zum Apotheke.', 'Ich gehe zu die Apotheke.'], 0, 'Zu takes dative. Die Apotheke becomes der Apotheke, and zu der contracts to zur.'],
      ['Complete the sentence. Das ist ein Brief von ___ Freundin.', ['eine', 'einer', 'einen'], 1, 'Von takes dative. Feminine eine becomes einer.'],
    ],
  }],
  'giving-and-sending': [{
    id: 'object-pronouns',
    title: 'Object pronouns in the accusative and dative',
    rule: 'A pronoun can stand in for an object. With sehen, use an accusative object (Ich sehe ihn). With helfen, use a dative object (Ich helfe ihm). Geben can take both. In Ich gebe dir das Buch, dir is the receiver and das Buch is the thing given.',
    examples: [
      ['Siehst du mich? · Hilfst du mir?', 'Do you see me? · Will you help me?'],
      ['Ich sehe ihn. · Ich helfe ihm.', 'I see him. · I help him.'],
      ['Ich sehe sie. · Ich helfe ihr.', 'I see her. · I help her.'],
    ],
    practice: [
      ['Replace den Mann. Ich sehe ___.', ['ihm', 'er', 'ihn'], 2, 'Sehen takes the accusative. Den Mann becomes ihn.'],
      ['Ask a friend to help you. Kannst du ___ helfen?', ['mir', 'mich', 'ich'], 0, 'Helfen takes a dative object, so use mir.'],
      ['Replace meiner Schwester. Ich gebe ___ das Buch.', ['sie', 'ihr', 'ihm'], 1, 'The receiver is dative. Meiner Schwester becomes ihr.'],
    ],
  }],
  'review-writing': [{
    id: 'formal-email',
    title: 'Write a formal email or letter',
    rule: 'Identify the recipient and each point you need to cover. For an organization with no named contact, start with Sehr geehrte Damen und Herren, followed by a new line. Write short sentences for the reason you’re writing and for your requests. Use formal Sie and close with Mit freundlichen Grüßen on its own line, then your name.',
    examples: [
      ['Sehr geehrte Frau Weber,', 'Dear Ms Weber,'],
      ['Können Sie mir bitte helfen?', 'Could you help me, please?'],
      ['Mit freundlichen Grüßen', 'Kind regards (formal closing, without a comma).'],
    ],
    practice: [
      ['Choose a formal greeting when you don’t know the recipient’s name.', ['Liebe Mia,', 'Sehr geehrte Damen und Herren,', 'Hallo du,'], 1, 'Sehr geehrte Damen und Herren is standard for a formal message to an unnamed recipient.'],
      ['Ask a school politely when the course starts.', ['Wann beginnt der Kurs?', 'Wann der Kurs beginnt?', 'Der Kurs wann beginnen?'], 0, 'Begin with Wann, then use the conjugated verb beginnt.'],
      ['Choose a closing for a formal email.', ['Bis bald!', 'Tschüss!', 'Mit freundlichen Grüßen'], 2, 'Use Mit freundlichen Grüßen and sign your full name on the next line.'],
    ],
  }],
};

export const courseTopics = [
  { title: 'Sentence building', lessons: ['sentence-order', 'w-questions', 'negation', 'main-clause-connectors', 'wer-wen-wem', 'general-man-a1'] },
  { title: 'Verb forms and tenses', lessons: ['du-sie', 'present-tense', 'irregular-present', 'separable-verbs', 'modal-verbs', 'perfekt-with-haben', 'perfekt-with-sein', 'war-and-hatte', 'imperative-a1', 'participle-no-ge'] },
  { title: 'Cases and prepositions', lessons: ['noun-articles', 'accusative', 'dative-articles', 'accusative-prepositions', 'dative-prepositions', 'describing-a-room', 'object-pronouns', 'dative-verbs-a1', 'possessives-accusative-a1', 'demonstratives-a1'] },
  { title: 'Numbers, time, and dates', lessons: ['numbers-prices-a1', 'clock-times', 'days-and-dates', 'ordinals-time-ranges'] },
  { title: 'Pronunciation and everyday German', lessons: ['pronunciation-a1', 'rental-ads-a1', 'job-phone-a1', 'hotel-and-weather-a1', 'everyday-words-a1'] },
  { title: 'Writing', lessons: ['review-writing', 'formal-email', 'postcard-a1'] },
];

export const grammarReminders = {
  'accusative-prepositions': {
    compact: true,
    rows: [
      ['durch', 'through', 'durch den Tunnel'],
      ['für', 'for', 'für meinen Vater'],
      ['gegen', 'against', 'gegen den Wind'],
      ['ohne', 'without', 'ohne einen Schlüssel'],
      ['um', 'around / at a time', 'um den See · um acht Uhr'],
    ],
    notes: [
      ['Also useful at A1', 'bis nächsten Montag (until next Monday). In bis zum Bahnhof, zu determines the case, so zum is zu + dem.'],
      ['Other forms worth recognizing', 'den Fluss entlang (along the river) uses accusative when entlang follows the noun. Wider means “against” and is formal, as in wider seinen Willen (against his will).'],
    ],
  },
  'dative-prepositions': {
    compact: true,
    rows: [
      ['aus', 'from / out of', 'aus dem Haus'],
      ['bei', 'at / with', 'bei meiner Tante'],
      ['mit', 'with / by', 'mit dem Bus'],
      ['nach', 'to / after', 'nach Bonn · nach dem Kurs'],
      ['seit', 'since / for', 'seit einem Jahr'],
      ['von', 'from', 'von meiner Schwester'],
      ['zu', 'to', 'zur Schule'],
    ],
    notes: [
      ['Also worth recognizing', 'ab helps give a starting point (ab dem ersten Mai), außer means “except” (außer mir), and gegenüber means “opposite” (gegenüber dem Hotel).'],
      ['Common contractions', 'zum = zu + dem, zur = zu + der, vom = von + dem.'],
    ],
  },
  'describing-a-room': {
    keyRule: 'Location (wo?) takes dative. Destination (wohin?) takes accusative.',
    rows: [
      ['an · auf · hinter', 'at / on · on top of · behind'],
      ['in · neben · über', 'in · next to · above'],
      ['unter · vor · zwischen', 'under · in front of · between'],
    ],
    notes: [
      ['Wo? (Where?) → dative', 'Das Handy liegt auf dem Tisch. The phone is already on the table.'],
      ['Wohin? (To where?) → accusative', 'Ich lege das Handy auf den Tisch. The table is where I put it.'],
    ],
  },
  accusative: {
    rows: [['der → den · ein → einen · kein → keinen', 'Masculine articles change in the accusative.', 'Ich kaufe einen Apfel.']],
  },
  negation: {
    compact: true,
    rows: [
      ['nein', 'no, as an answer', 'Kommst du? — Nein.'],
      ['kein / keine', 'no / not a / not any before a noun', 'Ich habe keinen Stift.'],
      ['nicht', 'not', 'Das ist nicht teuer.'],
    ],
  },
  'sentence-order': {
    rows: [
      ['Heute lerne ich Deutsch.', 'In a statement the conjugated verb is second.'],
      ['Lernst du heute Deutsch?', 'In a yes/no question the conjugated verb comes first.'],
      ['Wann lernst du Deutsch?', 'In a W-question the question word normally comes first, then the verb.'],
    ],
  },
  'separable-verbs': {
    rows: [
      ['Ich stehe früh auf.', 'The prefix goes to the end in a main-clause statement.'],
      ['Ich muss früh aufstehen.', 'With a modal, the whole infinitive goes to the end.'],
    ],
  },
  'modal-verbs': {
    rows: [
      ['Heute muss ich arbeiten.', 'Conjugate the modal. Leave the main verb in the infinitive at the end.'],
      ['Kannst du morgen kommen?', 'In a yes/no question the conjugated modal comes first.'],
    ],
  },
};
