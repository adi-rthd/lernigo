const focusPatterns = {
  1: /^(?:lerne|kaufst|trinkt|besuchen|liest)$/i,
  2: /^(?:wohne|lerne|arbeitet|lese|haben)$/i,
  3: [/ei/i, /ie/i, /(?:eu|äu)/i, /sch/i, /(?:ch|ß)/i],
  4: /^(?:ich|du|er|wir|sie)$/i,
  5: /^(?:lerne|lernst|lernt|lernen)$/i,
  6: /^(?:bin|bist|ist|sind|seid)$/i,
  7: /^(?:habe|hast|hat|haben|habt)$/i,
  8: /^(?:fahre|fährst|liest|gibt|essen)$/i,
  9: /^(?:wo|wann|warum|woher|wohin)$/i,
  10: /^(?:wohnst|hast|ist|kannst|kommst)$/i,
  11: /^(?:arbeite|besuche|beginnt|wohnt|gehe)$/i,
  12: /^(?:der|die|das)$/i,
  13: /^(?:der|die|das|den)$/i,
  14: /^(?:ein|eine|einen|einer)$/i,
  15: /^(?:Wasser|Äpfel|Englisch|Lehrer|Katzen)$/i,
  16: /^(?:Tische|Kinder|Frauen|Autos|Äpfel)$/i,
  17: /^(?:der|eine|das|die|er)$/i,
  18: /^(?:den|eine|ein|seine)$/i,
  19: /^(?:dem|ihrer|den)$/i,
  20: /^(?:dich|mir|ihr|uns|Ihnen)$/i,
  21: /^(?:mein|meinen|ihrer|unsere|euer)$/i,
  22: /^(?:keinen|nicht)$/i,
  23: /^(?:Dieser|Welche|dieses|welchem|Diese)$/i,
  24: /^(?:kann|musst|Darf|soll|wollen)$/i,
  25: /^(?:möchte|Möchtest|möchten)$/i,
  26: /^(?:Wann|Was|Wo|Wie|Wen)$/i,
  27: /^(?:auf|ein|an|eingekauft|anrufen)$/i,
  28: /^(?:besuche|erklärt|versteht|verpasst|bezahlst)$/i,
  29: /^(?:an|arbeiten|gekocht|reisen|zumachen)$/i,
  30: /^(?:Komm|Lies|Öffnet|Warten|Ruf)$/i,
  31: /^(?:für|durch|ohne|um|gegen)$/i,
  32: /^(?:aus|mit|bei|zu|seit)$/i,
  33: /^(?:in|auf|neben)$/i,
  34: /^(?:zum|zur|im|ins|beim)$/i,
  35: /^(?:vierzehn|halb|Viertel|dritten|einundzwanzig)$/i,
  36: /^(?:am|um|Im|jeden|oft)$/i,
  37: /^(?:habe|hat|sind|ist|Hast)$/i,
  38: /^(?:gemacht|gelesen|aufgestanden|besucht|studiert)$/i,
  39: /^(?:war|hattest|war|hatten|Wart)$/i,
  40: /^(?:und|aber|oder|denn|sondern)$/i,
  41: /^(?:weil|dass|Wenn|dass|Weil)$/i,
  42: /^weil$/i,
  43: /^dass$/i,
  44: /^wenn$/i,
  45: /^(?:Deshalb|Darum|Deswegen)$/i,
  46: /^Trotzdem$/i,
  47: /^(?:und|aber|weil|Deshalb|wenn)$/i,
  48: /^(?:Zuerst|Dann|Danach|Schließlich|Ende)$/i,
  49: /^(?:morgen|heute|abends)$/i,
  50: /^(?:ihn|ihm|einen|meiner|dem)$/i,
  51: /^(?:den|einen|seine|diesen|mich)$/i,
  52: /^(?:meiner|Ihnen|meinem|mir|dem)$/i,
  53: /^(?:dem|ihrer|mir)$/i,
  54: /^(?:dem|ihm|es|mir)$/i,
  55: /^(?:mein|meiner|deine|ihre|meinen|deinen)$/i,
  56: /^(?:mich|sich|uns)$/i,
  57: /^(?:mich|mir|dich|dir|uns)$/i,
  58: /^(?:man|Jemand|Niemand|etwas|Alles)$/i,
  59: /^(?:kleine|kleinen|neue|alten|roten)$/i,
  60: /^(?:kleiner|neuen|rotes|kleinen|guten)$/i,
  61: /^(?:Frischer|kaltes|frische|großer|alten)$/i,
  62: /^(?:schneller|größer|billiger|besser|wärmeren)$/i,
  63: /^(?:billigsten|schnellsten|größte|besten|kürzesten)$/i,
  64: /^(?:als|wie)$/i,
  65: /^(?:dem|den|die|der|im)$/i,
  66: /^(?:steht|stelle|liegt|legt|setze)$/i,
  67: /^(?:seit|Vor|Ab|für|bis)$/i,
  68: /^(?:nach|zur|in|aus|bei)$/i,
  69: /^(?:auf|an|mit|über)$/i,
  70: /^(?:konnte|musstest|durfte|sollten|wollte)$/i,
  71: /^(?:werde|wird|werden|wirst)$/i,
  72: /^(?:hätte|Könnten|Wären|würde|solltest)$/i,
  73: /^(?:wo|wann|wie|ob|warum)$/i,
  74: /^(?:der|die|das|den)$/i,
  75: [/^wird$/i, /^wird$/i, /^um$/i, /^damit$/i, /^wird$/i],
  76: /^(?:arbeitete|ging|las|brachten|dachte)$/i,
  77: /^(?:habe|arbeitete|war|mussten|kam)$/i,
  78: /^(?:hatte|war|geschrieben|aufgestanden|hatten)$/i,
  79: /^(?:werde|werden|wird|sein|wirst)$/i,
  80: /^(?:lerne|gelernt|lernte|gelernt|lernen)$/i,
  81: /^(?:Als|Wenn|Immer)$/i,
  82: /^obwohl$/i,
  83: /^Während$/i,
  84: /^bevor$/i,
  85: /^Nachdem$/i,
  86: /^(?:Seitdem|bis|Sobald|Solange)$/i,
  87: /^Falls$/i,
  88: /^Da$/i,
  89: /^(?:um|damit)$/i,
  90: /^indem$/i,
  91: /^(?:ohne|statt|anstatt)$/i,
  92: /^(?:zu|einzukaufen|anzufangen)$/i,
  93: /^(?:arbeiten|schwimmen|singen|reparieren|müssen)$/i,
  94: /^(?:lasse|Lass|lassen|lässt|lassen)$/i,
  95: /^(?:brauchst|braucht|anzurufen|brauchen|aufzustehen)$/i,
  96: /^(?:darauf|daran|darüber|dafür)$/i,
  97: /^(?:Worauf|Woran|Womit|Wofür|wem)$/i,
  98: /^(?:mich|mir|dir|sich|uns)$/i,
  99: /^(?:meines|des|der|Adityas)$/i,
  100: /^(?:Wegen|Trotz|Während|Statt|innerhalb)$/i,
  101: /^(?:Student|Studenten|Kunden|Kollegen|Patienten)$/i,
  102: /^(?:neue|neuen|kaltem|neuen|starken)$/i,
  103: /^(?:der|den|der|dem|dessen)$/i,
  104: /^(?:wird|wurde|worden|werden|geöffnet)$/i,
  105: /^(?:hätte|wäre|könntest|losgefahren|Hätte)$/i,
  106: /^(?:oder|weder|sowohl|zwar|sondern)$/i,
  107: /^(?:Je|desto|umso)$/i,
  108: /^(?:spielende|schlafenden|geschlossene|gekochte|angekommene)$/i,
  109: /^(?:Sprachkurs|Lernen|Gute|Neues|Freundlichkeit)$/i,
  110: /^(?:Weil|dass|Wenn|ob|Nachdem)$/i,
};

export function targetWord(id, words, exampleIndex = 0) {
  const patterns = focusPatterns[id];
  const focus = Array.isArray(patterns) ? patterns[exampleIndex] : patterns;
  if (!focus) return -1;
  if (id === 3) return focus.test(words.join(' ')) ? 0 : -1;
  return words.findLastIndex(word => focus.test(word));
}

export function getGapTarget(id, sentence, exampleIndex = 0) {
  if (id === 3) {
    const pattern = focusPatterns[id][exampleIndex];
    const match = pattern.exec(sentence);
    return match ? { start: match.index, end: match.index + match[0].length, answer: match[0] } : null;
  }

  const tokens = [...sentence.matchAll(/[\p{L}0-9]+/gu)];
  const words = tokens.map(match => match[0]);
  const index = targetWord(id, words, exampleIndex);
  if (index < 0) return null;

  if (id === 15) return { start: tokens[index].index, end: tokens[index].index, answer: 'Ø', beforeWord: true };
  return { start: tokens[index].index, end: tokens[index].index + tokens[index][0].length, answer: tokens[index][0] };
}

export function hasFocusedTargets(chapter) {
  return chapter.examples.every(([de], exampleIndex) => getGapTarget(chapter.id, de, exampleIndex) !== null);
}

export function practiceQuestionCount(chapter) {
  return chapter.examples.length * (hasFocusedTargets(chapter) ? 3 : 2);
}
