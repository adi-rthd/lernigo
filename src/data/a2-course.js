export default [
  {
    title: 'Work, study, and everyday life',
    goal: 'Introduce your current routine, tell someone what happened last week, and explain your plans.',
    lessons: [
      {
        id: 'work-and-study',
        title: 'Talk about work and study',
        rule: 'Use als to name your role, bei to name an employer, and an to name a university. The words gerade and zurzeit tell someone what you are doing at the moment.',
        examples: [
          ['Ich arbeite als Entwickler bei einer kleinen Firma.', 'I work as a developer at a small company.'],
          ['Zurzeit lerne ich Deutsch und suche eine Stelle.', 'At the moment I’m learning German and looking for a job.'],
          ['Meine Schwester studiert an der Universität Bremen.', 'My sister studies at the University of Bremen.'],
        ],
        practice: [
          ['Complete “I work as a nurse.” Ich arbeite ___ Krankenpfleger.', ['bei', 'als', 'seit'], 1, 'Use als to introduce the job or role.'],
          ['Complete the sentence. Ich arbeite ___ einer Softwarefirma.', ['bei', 'als', 'durch'], 0, 'Bei names the employer here.'],
          ['Which sentence says the activity is happening at the moment?', ['Früher habe ich in Bonn gearbeitet.', 'Nächstes Jahr lerne ich Spanisch.', 'Zurzeit mache ich einen Deutschkurs.'], 2, 'Zurzeit means “at the moment.”'],
          ['Choose “At the moment I’m looking for a job.”', ['Zurzeit ich suche eine Stelle.', 'Zurzeit suche ich eine Stelle.', 'Zurzeit eine Stelle ich suche.'], 1, 'After zurzeit in first position, put the conjugated verb suche before the subject ich.'],
        ],
      },
      {
        id: 'perfekt-review',
        title: 'Tell someone what happened last week',
        rule: 'Use the Perfekt for many past events in conversation. Put the conjugated auxiliary in second position and the participle at the end. Use sein with common verbs such as kommen, gehen, and bleiben. For separable anrufen, the participle is angerufen. Verbs ending in -ieren, such as studieren, form their participle without ge-.',
        examples: [
          ['Letzte Woche habe ich meine Kollegin angerufen.', 'Last week I called my colleague.'],
          ['Am Samstag sind wir nach Köln gefahren.', 'On Saturday we went to Cologne.'],
          ['Mira hat zwei Jahre in Hamburg studiert.', 'Mira studied in Hamburg for two years.'],
        ],
        practice: [
          ['Complete “I called yesterday.” Gestern habe ich ___.', ['geanruft', 'angerufen', 'anrufen'], 1, 'Anrufen is separable. Its participle is angerufen.'],
          ['Complete “We stayed home.” Wir ___ zu Hause geblieben.', ['haben', 'hat', 'sind'], 2, 'Bleiben takes sein in the Perfekt. With wir, use sind.'],
          ['Choose the participle of studieren.', ['studiert', 'gestudiert', 'studieren'], 0, '-ieren verbs form the participle without ge-.'],
          ['Choose “On Monday I went to the office.”', ['Am Montag ich bin ins Büro gegangen.', 'Am Montag habe ich ins Büro gegangen.', 'Am Montag bin ich ins Büro gegangen.'], 2, 'Gehen takes sein. The time phrase is followed by bin, and gegangen goes at the end.'],
        ],
      },
      {
        id: 'weil-reasons',
        title: 'Explain your plans with weil',
        rule: 'Weil introduces a reason. In standard written German, put a comma before a following weil clause and move its conjugated verb to the end. If there is a modal verb, keep the infinitive immediately before the modal. In the Perfekt, the auxiliary follows the participle.',
        examples: [
          ['Ich lerne Deutsch, weil ich in Deutschland arbeiten möchte.', 'I’m learning German because I’d like to work in Germany.'],
          ['Ich komme später, weil ich noch arbeite.', 'I’ll come later because I’m still working.'],
          ['Sie ist müde, weil sie gestern lange gearbeitet hat.', 'She’s tired because she worked late yesterday.'],
        ],
        practice: [
          ['Finish “I’m staying home because I’m ill.” Ich bleibe zu Hause, weil ___.', ['ich krank bin', 'ich bin krank', 'bin ich krank'], 0, 'Put the conjugated verb bin at the end of the weil clause.'],
          ['Which ending works after weil?', ['ich muss morgen arbeiten', 'ich morgen arbeiten muss', 'ich morgen muss arbeiten'], 1, 'The infinitive arbeiten comes before the conjugated modal muss at the end.'],
          ['Complete the reason in the Perfekt. Er ist müde, weil ___.', ['er hat wenig geschlafen', 'er geschlafen wenig hat', 'er wenig geschlafen hat'], 2, 'The participle geschlafen comes before the auxiliary hat at the end.'],
          ['Which version has the correct punctuation?', ['Ich gehe früher weil ich einen Termin habe.', 'Ich gehe früher, weil ich einen Termin habe.', 'Ich gehe, früher weil ich einen Termin habe.'], 1, 'Put the comma between the main clause and the weil clause.'],
        ],
      },
    ],
    task: 'Write four sentences for a new classmate. Say what you do now, what you did last weekend, and why you’re learning German. Read your introduction aloud.',
    review: [
      ['Complete the sentence. Ich arbeite ___ Verkäuferin.', ['als', 'bei', 'mit'], 0, 'Als introduces the role.'],
      ['Complete the sentence. Zurzeit ___ ich einen Deutschkurs.', ['mache', 'gemacht', 'machen'], 0, 'Mache is the conjugated verb after zurzeit.'],
      ['Choose the correct sentence about last weekend.', ['Am Sonntag haben wir ins Schwimmbad gegangen.', 'Am Sonntag sind wir ins Schwimmbad gegangen.', 'Am Sonntag wir sind ins Schwimmbad gegangen.'], 1, 'Use sein with gehen and put sind after the time phrase.'],
      ['Choose the participle of telefonieren.', ['getelefoniert', 'telefonieren', 'telefoniert'], 2, '-ieren verbs form the participle without ge-.'],
      ['Complete the sentence. Ich bleibe zu Hause, weil ___.', ['ich lernen muss', 'ich muss lernen', 'muss ich lernen'], 0, 'The conjugated modal muss goes last.'],
      ['Which sentence gives a reason for missing a meeting?', ['Ich kann morgen kommen, weil ich frei habe.', 'Ich kann morgen nicht kommen, weil ich einen Termin habe.', 'Ich hatte gestern einen Termin.'], 1, 'The appointment explains why the person cannot come tomorrow.'],
      ['Complete the sentence. Letzte Woche ___ meine Freundin angekommen.', ['hat', 'haben', 'ist'], 2, 'Ankommen forms the Perfekt with sein.'],
      ['Choose “I’m tired because I called customers all day.”', ['Ich bin müde, weil ich den ganzen Tag Kunden angerufen habe.', 'Ich bin müde, weil ich habe den ganzen Tag Kunden angerufen.', 'Ich bin müde, weil ich den ganzen Tag Kunden habe angerufen.'], 0, 'In this weil clause, angerufen comes before the final auxiliary habe.'],
      ['Complete the sentence. Mein Bruder studiert ___ der Universität.', ['als', 'an', 'durch'], 1, 'Use an der Universität to describe where someone studies.'],
      ['Which sentence means “I’m looking for a job at the moment”?', ['Zurzeit habe ich Urlaub.', 'Ich habe gestern eine Stelle gefunden.', 'Zurzeit suche ich eine Stelle.'], 2, 'Eine Stelle suchen means looking for a job.'],
      ['Say “My colleague came late.”', ['Meine Kollegin ist spät gekommen.', 'Meine Kollegin hat spät gekommen.', 'Meine Kollegin ist spät kommen.'], 0, 'Kommen forms the Perfekt with sein and the participle gekommen.'],
      ['Complete the sentence. Ich habe am Montag meine Lehrerin ___.', ['anrufen', 'geanrufen', 'angerufen'], 2, 'The participle of anrufen is angerufen.'],
      ['Complete the sentence. Ich nehme den Bus, weil ___.', ['es regnet', 'regnet es', 'es regnen'], 0, 'Place the conjugated verb regnet at the end of the weil clause.'],
      ['Choose “I’m practising because I have an exam tomorrow.”', ['Ich übe, weil habe ich morgen eine Prüfung.', 'Ich übe, weil ich morgen eine Prüfung habe.', 'Ich übe, weil ich habe morgen eine Prüfung.'], 1, 'Put habe at the end of the reason clause.'],
      ['Complete “I’m happy because I passed the exam.” Ich freue mich, weil ___.', ['ich habe die Prüfung bestanden', 'ich bestanden habe die Prüfung', 'ich die Prüfung bestanden habe'], 2, 'In a weil clause in the Perfekt, the auxiliary habe comes last.'],
    ],
  },
];
