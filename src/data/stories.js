export const stories = {
  A1: [
    {
      title: 'Der falsche Zug', subtitle: 'The wrong train', place: 'Berlin',
      lines: [
        ['Es ist acht Uhr. Lina steht am Bahnhof und trinkt einen Kaffee.', 'It’s eight o’clock. Lina is at the station drinking a coffee.'],
        ['Sie möchte nach Hamburg. Auf Gleis vier wartet ein Zug.', 'She wants to go to Hamburg. A train is waiting on platform four.'],
        ['„Fährt dieser Zug nach Hamburg?“, fragt sie einen Mann.', '“Is this train going to Hamburg?” she asks a man.'],
        ['„Nein, nach Leipzig! Ihr Zug fährt heute von Gleis sieben.“', '“No, to Leipzig! Your train leaves from platform seven today.”'],
        ['Lina läuft los. Zum Glück hat ihr Zug fünf Minuten Verspätung.', 'Lina starts running. Luckily, her train is five minutes late.'],
      ],
      question: 'Where does Lina need to go now?', options: ['Gleis vier', 'Gleis sieben', 'Leipzig'], answer: 1,
      note: 'Von Gleis sieben tells us which platform her train leaves from.',
    },
    {
      title: 'Ein Tisch für drei', subtitle: 'A table for three', place: 'Bonn',
      lines: [
        ['Am Samstag geht Sam mit seiner Schwester ins Café.', 'On Saturday Sam goes to the café with his sister.'],
        ['„Einen Tisch für drei, bitte.“ Seine Schwester schaut ihn an.', '“A table for three, please.” His sister looks at him.'],
        ['„Aber wir sind doch nur zwei!“ Sam lächelt und zeigt zur Tür.', '“But there are only two of us!” Sam smiles and points to the door.'],
        ['Da steht ihr Vater mit einem großen Blumenstrauß. „Alles Gute zum Geburtstag!“', 'Their father is standing there with a big bouquet. “Happy birthday!”'],
      ],
      question: 'Who arrives with flowers?', options: ['Der Vater', 'Die Schwester', 'Sam'], answer: 0,
      note: 'Ihr Vater means their father here. Mit einem Blumenstrauß describes what he brings.',
    },
    {
      title: 'Die rote Tasche', subtitle: 'The red bag', place: 'Köln',
      lines: [
        ['Nora kauft auf dem Markt Äpfel und Brot.', 'Nora buys apples and bread at the market.'],
        ['Zu Hause öffnet sie ihre rote Tasche. Darin sind nur Kartoffeln!', 'At home she opens her red bag. There are only potatoes inside!'],
        ['Sie geht zurück. Am Obststand wartet eine Frau mit einer roten Tasche.', 'She goes back. A woman with a red bag is waiting at the fruit stall.'],
        ['Beide lachen und tauschen die Taschen.', 'They both laugh and swap bags.'],
      ],
      question: 'What does Nora find at home?', options: ['Brot', 'Äpfel', 'Kartoffeln'], answer: 2,
      note: 'Darin means inside it. Nora picked up the wrong bag.',
    },
  ],
  A2: [
    {
      title: 'Der erste Arbeitstag', subtitle: 'The first day at work', place: 'München',
      lines: [
        ['Weil heute mein erster Arbeitstag ist, bin ich besonders früh aufgestanden.', 'Because today is my first day at work, I got up especially early.'],
        ['Vor dem Büro habe ich zehn Minuten gewartet, aber niemand hat die Tür geöffnet.', 'I waited outside the office for ten minutes, but nobody opened the door.'],
        ['Dann habe ich die letzte E-Mail meiner Chefin noch einmal gelesen.', 'Then I reread the last email from my boss.'],
        ['„Am Montag arbeiten wir alle von zu Hause. Den Link für unser Treffen finden Sie unten.“', '“On Monday we’re all working from home. You’ll find the link for our meeting below.”'],
        ['Zum Glück wohne ich gleich um die Ecke.', 'Luckily, I live just around the corner.'],
      ],
      question: 'Why is the office empty?', options: ['The team works from home.', 'It is Sunday.', 'The meeting is cancelled.'], answer: 0,
      note: 'Von zu Hause arbeiten means to work from home. Notice how ist closes the weil clause.',
    },
    {
      title: 'Das Fahrrad im Hof', subtitle: 'The bicycle in the courtyard', place: 'Freiburg',
      lines: [
        ['Seit einer Woche steht ein altes Fahrrad in unserem Hof.', 'An old bicycle has been standing in our courtyard for a week.'],
        ['Gestern hat jemand einen Zettel an den Lenker gehängt. „Zu verschenken!“', 'Yesterday someone hung a note on the handlebars. “Free to a good home!”'],
        ['Ich wollte es mitnehmen, aber das Vorderrad war kaputt.', 'I wanted to take it, but the front wheel was broken.'],
        ['Meine Nachbarin hat mir gezeigt, wie man es repariert. Morgen fahre ich damit zur Uni.', 'My neighbour showed me how to fix it. Tomorrow I’ll ride it to university.'],
      ],
      question: 'What did the neighbour do?', options: ['Sold a bicycle', 'Explained the repair', 'Bought a new wheel'], answer: 1,
      note: 'Hat mir gezeigt means showed me. Mir is the person receiving the explanation.',
    },
    {
      title: 'Post aus der Zukunft', subtitle: 'Mail from the future', place: 'Hamburg',
      lines: [
        ['Als ich gestern nach Hause kam, lag eine Postkarte auf dem Küchentisch.', 'When I got home yesterday, there was a postcard on the kitchen table.'],
        ['Auf der Karte stand: „Morgen gehe ich mit dir an den Strand.“', 'The card said, “Tomorrow I’m going to the beach with you.”'],
        ['Die Schrift kannte ich sofort. Mein Bruder hatte aber schon vor zwei Wochen Urlaub.', 'I recognised the handwriting immediately. But my brother was on holiday two weeks ago.'],
        ['Die Karte war länger unterwegs als mein Bruder!', 'The card had been travelling longer than my brother!'],
      ],
      question: 'What makes the message funny?', options: ['It has no address.', 'It arrived early.', 'The holiday is already over.'], answer: 2,
      note: 'Vor zwei Wochen means two weeks ago. The word morgen refers to the day after the card was written.',
    },
  ],
};
