import readingWriting from './a1-exam-reading-writing.json' with { type: 'json' };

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
  reading: readingWriting.reading.map(({ paragraph, ...task }) => ({ ...task, stimulus: paragraph })),
  listening: [
    { stimulus: 'Guten Tag. Hier ist die Praxis Berger. Ihr Termin ist am Mittwoch um neun Uhr. Bitte bringen Sie Ihre Karte mit.', question: 'Wann ist der Termin?', options: ['Am Dienstag um neun Uhr', 'Am Mittwoch um neun Uhr', 'Am Mittwoch um zehn Uhr'], correct: 1, explanation: 'The message says am Mittwoch um neun Uhr.' },
    { stimulus: 'Achtung, der Zug nach Bonn fährt heute nicht von Gleis zwei. Er fährt von Gleis fünf.', question: 'Von welchem Gleis fährt der Zug nach Bonn?', options: ['Gleis zwei', 'Gleis drei', 'Gleis fünf'], correct: 2, explanation: 'The announcement moves the train from platform two to platform five.' },
    { stimulus: 'Hallo Mara, hier ist Paul. Ich bin noch im Büro. Treffen wir uns um sieben vor dem Kino?', question: 'Wo möchte Paul Mara treffen?', options: ['Vor dem Kino', 'Im Büro', 'Am Bahnhof'], correct: 0, explanation: 'Vor dem Kino means in front of the cinema.' },
    { stimulus: 'Das Brot kostet zwei Euro und der Käse drei Euro. Zusammen sind das fünf Euro.', question: 'Wie viel kostet alles zusammen?', options: ['Zwei Euro', 'Fünf Euro', 'Drei Euro'], correct: 1, explanation: 'Zusammen means together. The total is five euros.' },
  ],
  writing: readingWriting.writing,
  speaking: [
    { question: 'Introduce yourself. Say your name, where you come from, where you live, and one hobby. Then spell your first name.', model: ['Ich heiße Nina. Ich komme aus Österreich und wohne in Berlin. Ich lese gern. Mein Vorname: N–I–N–A.'], checks: ['Speak in short, complete sentences.', 'Say each letter clearly.'] },
    { question: 'Topic: Freizeit. Your word is Kino. Ask your partner a question. Then answer: Wie oft gehst du ins Kino?', model: ['Frage: Gehst du gern ins Kino?', 'Antwort: Ich gehe einmal im Monat ins Kino.'], checks: ['Ask a question that uses Kino.', 'Answer with a frequency.'] },
    { question: 'You need a pen. Ask your partner politely for one, then respond as your partner.', model: ['Kannst du mir bitte einen Stift geben?', 'Ja, natürlich. Hier, bitte.'], checks: ['Use a polite request with bitte.', 'Give a short, appropriate reply.'] },
  ],
};
