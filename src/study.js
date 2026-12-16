export const levels = ['A1', 'A2', 'B1', 'B2', 'C1'];
export const availableLevels = ['A1', 'A2'];

export function availableLevel(preferred) {
  return availableLevels.includes(preferred) ? preferred : availableLevels[0];
}

export function german(card) {
  return card.article ? card.article + ' ' + card.word : card.word;
}

export function english(card) {
  return card.en.replaceAll(' | ', ' · ');
}

export function searchText(text) {
  return text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replaceAll('ß', 'ss');
}

export function shuffle(items) {
  const shuffled = [...items];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const other = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[other]] = [shuffled[other], shuffled[i]];
  }
  return shuffled;
}

function equivalentTerms(word) {
  return word.toLowerCase().normalize('NFKC')
    .replace(/\([^)]*\)/g, '')
    .split(/\s*[;,·/|]\s*/)
    .map(part => part.replace(/^to\s+/, '').trim())
    .filter(Boolean);
}

// Prefer plausible alternatives, then fall back to the wider deck for small groups.
const topics = [
  'Zug Bahn Straßenbahn S-Bahn U-Bahn Bus Taxi Auto Fahrrad Motorrad Flugzeug Schiff Regionalzug ICE Fernbus',
  'Bahnhof Haltestelle Flughafen Gleis Bahnsteig Hauptbahnhof Ausgang Eingang Hafen',
  'Fahrkarte Ticket Rückfahrkarte Monatskarte Eintrittskarte Fahrplan Abfahrt Ankunft Verspätung',
  'fahren fliegen laufen gehen reisen umsteigen abfahren ankommen einsteigen aussteigen',
  'Montag Dienstag Mittwoch Donnerstag Freitag Samstag Sonntag Wochenende Werktag',
  'Januar Februar März April Mai Juni Juli August September Oktober November Dezember',
  'Mutter Vater Bruder Schwester Onkel Tante Sohn Tochter Oma Opa Eltern Großeltern Cousin Cousine',
  'Arzt Lehrer Verkäufer Fahrer Kellner Koch Ingenieur Architekt Bäcker Techniker Student',
  'Ärztin Lehrerin Verkäuferin Fahrerin Kellnerin Köchin Ingenieurin Architektin Bäckerin Technikerin Studentin',
  'Tee Kaffee Wasser Saft Apfelsaft Milch Wein Bier Limonade Orangensaft',
  'Frühstück Mittagessen Abendessen Mahlzeit Essen Brunch',
  'Brot Brötchen Kuchen Pizza Nudeln Reis Kartoffel Schnitzel Sandwich Suppe Salat',
  'Apfel Birne Banane Orange Zitrone Erdbeere Tomate Gurke Karotte',
  'Arm Bein Fuß Kopf Hand Knie Finger Schulter Rücken Bauch Mund Auge Ohr Nase',
  'Hemd Hose Rock Kleid Jacke Mantel Pullover T-Shirt Schuh Bluse',
  'Haus Wohnung Zimmer Küche Schlafzimmer Bad Wohnzimmer Flur Balkon Garten',
  'Tisch Stuhl Sofa Bett Schrank Regal Sessel Lampe Schreibtisch',
  'kaufen verkaufen bezahlen zahlen kosten bestellen mieten vermieten buchen',
  'sagen erzählen fragen antworten sprechen reden erklären berichten',
  'lernen üben lesen schreiben studieren verstehen wiederholen unterrichten',
  'anfangen aufhören aufstehen anrufen einkaufen aufräumen aufmachen zumachen',
  'können müssen dürfen sollen mögen wollen',
];
const topicByWord = new Map(topics.flatMap((words, i) => words.split(' ').map(word => [word, i])));

function similarCards(card, candidates) {
  const topic = topicByWord.get(card.word);
  const buckets = Array.from({ length: 5 }, () => []);
  for (const other of candidates) {
    if (other.kind !== card.kind || other.id === card.id) continue;
    const sameTopic = topic !== undefined && topicByWord.get(other.word) === topic;
    const sameChapter = card.chapters?.some(chapter => other.chapters?.includes(chapter));
    const sameForm = card.article ? card.article === other.article : card.word.slice(0, 2) === other.word.slice(0, 2);
    const priority = sameTopic ? 0 : 1 + (sameChapter ? 0 : 2) + (sameForm ? 0 : 1);
    buckets[priority].push(other);
  }
  return buckets.flatMap(shuffle);
}

export function choicesFor(card, candidates, germanAnswer) {
  const answer = germanAnswer ? german : english;
  const prompt = germanAnswer ? english : german;
  const promptTerms = new Set(equivalentTerms(prompt(card)));
  const terms = new Set(equivalentTerms(answer(card)));
  const alternatives = [];
  for (const candidate of similarCards(card, candidates)) {
    if (equivalentTerms(prompt(candidate)).some(meaning => promptTerms.has(meaning))) continue;
    const label = answer(candidate);
    const meanings = equivalentTerms(label);
    if (!meanings.length || meanings.some(meaning => terms.has(meaning))) continue;
    alternatives.push({ text: label, correct: false });
    for (const meaning of meanings) terms.add(meaning);
    if (alternatives.length === 3) break;
  }
  return shuffle([{ text: answer(card), correct: true }, ...alternatives]);
}
