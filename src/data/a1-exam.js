export const exams = {
  goethe: {
    name: 'Goethe-Zertifikat A1',
    format: 'Listening about 20 min · Reading 25 min · Writing 20 min · Speaking 15 min',
    source: 'https://www.goethe.de/ins/de/en/m/prf/gzsd1/inf.html',
    mock: 'https://www.goethe.de/pro/relaunch/prf/materialien/A1_sd1/sd_1_modellsatz.pdf',
    mockLabel: 'Open model exam PDF',
    listeningAudio: 'https://goethemp4s.akamaized.net/resources/files/mp477/pruefungstraining_1_hoeren_a1_erwachsene-v2.mp4',
    materials: 'https://www.goethe.de/ins/de/en/prf/gzsd1/ueb.html',
    materialsLabel: 'Listening audio and speaking video',
  },
  telc: {
    name: 'telc Deutsch A1',
    format: 'Listening about 20 min · Reading and writing 45 min together · Speaking about 15 min',
    source: 'https://www.telc.net/en/language-examinations/certificate-exams/german/start-german1-telc-german-a1/',
    mock: 'https://www.telc.net/fileadmin/user_upload/mock_exams/Deutsch/telc_deutsch_a1.zip',
    mockLabel: 'Download mock exam PDF and audio (ZIP)',
  },
};

export const drills = {
  reading: [
    { stimulus: 'Bäckerei Sommer · Montag bis Freitag: 7–18 Uhr · Samstag: 8–13 Uhr · Sonntag geschlossen', question: 'Kann man am Samstag um 14 Uhr Brot kaufen?', options: ['Ja', 'Nein'], correct: 1, explanation: 'On Saturday the bakery closes at 13:00.' },
    { stimulus: 'Hallo Lina! Unser Deutschkurs ist heute in Raum 12. Er beginnt um 16 Uhr. Bis später! Tom', question: 'Wo ist der Deutschkurs heute?', options: ['In Raum 12', 'In Raum 16', 'Bei Tom'], correct: 0, explanation: 'Raum 12 is the room number. 16 Uhr is the starting time.' },
    { stimulus: 'Bibliothek · Bitte keine Getränke mitbringen. Wasser können Sie im Café kaufen.', question: 'Darf man Getränke in die Bibliothek mitbringen?', options: ['Ja', 'Nein'], correct: 1, explanation: 'Keine Getränke mitbringen means you may not bring drinks in.' },
    { stimulus: 'Zu verkaufen: Fahrrad, blau, 60 Euro. Abholung am Freitagabend. Kontakt: Nina.', question: 'Wann können Sie das Fahrrad abholen?', options: ['Am Freitagmorgen', 'Am Samstagabend', 'Am Freitagabend'], correct: 2, explanation: 'Abholung am Freitagabend means collection on Friday evening.' },
  ],
  listening: [
    { stimulus: 'Guten Tag. Hier ist die Praxis Berger. Ihr Termin ist am Mittwoch um neun Uhr. Bitte bringen Sie Ihre Karte mit.', question: 'Wann ist der Termin?', options: ['Am Dienstag um neun Uhr', 'Am Mittwoch um neun Uhr', 'Am Mittwoch um zehn Uhr'], correct: 1, explanation: 'The message says am Mittwoch um neun Uhr.' },
    { stimulus: 'Achtung, der Zug nach Bonn fährt heute nicht von Gleis zwei. Er fährt von Gleis fünf.', question: 'Von welchem Gleis fährt der Zug nach Bonn?', options: ['Gleis zwei', 'Gleis drei', 'Gleis fünf'], correct: 2, explanation: 'The announcement moves the train from platform two to platform five.' },
    { stimulus: 'Hallo Mara, hier ist Paul. Ich bin noch im Büro. Treffen wir uns um sieben vor dem Kino?', question: 'Wo möchte Paul Mara treffen?', options: ['Vor dem Kino', 'Im Büro', 'Am Bahnhof'], correct: 0, explanation: 'Vor dem Kino means in front of the cinema.' },
    { stimulus: 'Das Brot kostet zwei Euro und der Käse drei Euro. Zusammen sind das fünf Euro.', question: 'Wie viel kostet alles zusammen?', options: ['Zwei Euro', 'Fünf Euro', 'Drei Euro'], correct: 1, explanation: 'Zusammen means together. The total is five euros.' },
  ],
  writing: [
    { question: 'Fill in the booking form for Sara Wolf. She lives in Köln and wants a single room from 12 to 14 May.', fields: ['Vorname', 'Nachname', 'Wohnort', 'Zimmer', 'Anreise', 'Abreise'], model: ['Vorname: Sara', 'Nachname: Wolf', 'Wohnort: Köln', 'Zimmer: Einzelzimmer', 'Anreise: 12. Mai', 'Abreise: 14. Mai'], checks: ['Copy the name and city directly from the prompt.', 'Check the room type and both dates.'] },
    { question: 'Write to your friend Mia. Invite her to your birthday party, say when and where it is, and ask her to reply.', model: ['Hallo Mia,', 'ich habe am Samstag Geburtstag. Die Party beginnt um 18 Uhr bei mir zu Hause. Kommst du? Bitte schreib mir.', 'Liebe Grüße', 'Leo'], checks: ['Include the invitation, time, place, and request for a reply.', 'Use a greeting and a closing.'] },
    { question: 'Write to your German teacher. Say you can’t come to class tomorrow, explain why, and ask for the homework.', model: ['Guten Tag, Frau Roth,', 'ich kann morgen nicht zum Deutschkurs kommen. Ich bin krank. Können Sie mir bitte die Hausaufgaben schicken?', 'Viele Grüße', 'Mina'], checks: ['Say when you will be absent, give a reason, and ask about homework.', 'Use Sie when writing to the teacher.'] },
  ],
  speaking: [
    { question: 'Introduce yourself. Say your name, where you come from, where you live, and one hobby. Then spell your first name.', model: ['Ich heiße Nina. Ich komme aus Österreich und wohne in Berlin. Ich lese gern. Mein Vorname: N–I–N–A.'], checks: ['Speak in short, complete sentences.', 'Say each letter clearly.'] },
    { question: 'Topic: Freizeit. Your word is Kino. Ask your partner a question. Then answer: Wie oft gehst du ins Kino?', model: ['Frage: Gehst du gern ins Kino?', 'Antwort: Ich gehe einmal im Monat ins Kino.'], checks: ['Ask a question that uses Kino.', 'Answer with a frequency.'] },
    { question: 'You need a pen. Ask your partner politely for one, then respond as your partner.', model: ['Kannst du mir bitte einen Stift geben?', 'Ja, natürlich. Hier, bitte.'], checks: ['Use a polite request with bitte.', 'Give a short, appropriate reply.'] },
  ],
};
