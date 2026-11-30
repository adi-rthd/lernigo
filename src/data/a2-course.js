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
  {
    title: "School and training",
    goal: "Describe your education, past obligations, and training plans.",
    lessons: [
      {
        id: "past-modal-verbs",
        title: "What could you do at school?",
        rule: "Use konnte, musste, durfte, wollte, and sollte to describe past ability, obligation, permission, intention, and expectations. With ich and er/sie, these forms have the same ending. Put the other verb in the infinitive at the end.",
        examples: [
          ["In der Schule musste ich eine zweite Fremdsprache lernen.", "At school I had to learn a second foreign language."],
          ["Mit sechzehn durfte ich allein zur Schule fahren.", "At sixteen I was allowed to travel to school alone."],
        ],
        practice: [
          ["Complete “I had to repeat the exam.” Ich ___ die Prüfung wiederholen.", ["musste", "konnte", "durfte"], 0, "Musste expresses a past obligation."],
          ["Choose “We couldn’t choose the subject.”", ["Wir konnten das Fach nicht wählen.", "Wir können das Fach nicht wählen.", "Wir mussten das Fach nicht wählen."], 0, "Konnten is the past form of können with wir."],
          ["Complete “She was supposed to ask the teacher.” Sie ___ den Lehrer fragen.", ["wollte", "sollte", "konnte"], 1, "Sollte expresses what someone was expected to do."],
        ],
      },
      {
        id: "dative-possessives",
        title: "Possessive articles in the dative",
        rule: "After mit, von, or bei, use dative possessive endings. Before masculine or neuter singular nouns, use meinem, deinem, or an equivalent form. Before feminine nouns, use meiner or deiner. In the plural, use meinen or deinen and add -n to the noun when its plural permits it.",
        examples: [
          ["Ich lerne mit meinem Bruder für die Prüfung.", "I’m studying for the exam with my brother."],
          ["Wir sprechen mit unseren Lehrern über die Ausbildung.", "We’re talking to our teachers about vocational training."],
        ],
        practice: [
          ["Complete the phrase. bei ___ Schwester", ["mein", "meinem", "meiner"], 2, "Schwester is feminine, and bei takes the dative."],
          ["Complete the phrase. mit ___ Freunden", ["unseren", "unserem", "unsere"], 0, "Freunden is plural. Unseren has the dative plural ending."],
          ["Complete the phrase. von ___ Vater", ["deinen", "deiner", "deinem"], 2, "Vater is masculine and von takes the dative."],
        ],
      },
      {
        id: "training-notice",
        useExamplesInReview: true,
        title: "Read a course or training notice",
        rule: "Scan for Voraussetzung (requirement), Anmeldeschluss (registration deadline), and Dauer (duration). A date after bis tells you the latest date for an action. A date after ab tells you when something starts.",
        examples: [
          ["Bewerbung bis 12. Juni. Kursbeginn ab 1. September.", "Apply by 12 June. The course starts from 1 September."],
          ["Voraussetzung: Deutschkenntnisse auf Niveau A2. Dauer: sechs Wochen.", "Requirement: German at A2 level. Duration: six weeks."],
        ],
        practice: [
          ["What happens on or by 12 June in the first notice?", ["The course starts.", "You must apply.", "The course ends."], 1, "Bewerbung bis gives the application deadline."],
          ["What do you need before joining the course in the second notice?", ["Six weeks of work.", "A2 German.", "A September start date."], 1, "Voraussetzung states the requirement."],
          ["What does Dauer tell you?", ["Where the course takes place.", "What the course costs.", "How long it lasts."], 2, "Dauer means duration."],
        ],
      },
    ],
    task: "Describe two things you had to do at school, one thing you were allowed to do, and one skill you want to learn now.",
    review: [
      ["Complete “We were allowed to use a dictionary.” Wir ___ ein Wörterbuch benutzen.", ["durften", "wollten", "mussten"], 0, "Durften expresses past permission."],
      ["Choose “She could already swim at seven.”", ["Mit sieben musste sie schon schwimmen.", "Mit sieben kann sie schon schwimmen.", "Mit sieben konnte sie schon schwimmen."], 2, "Konnte expresses past ability."],
      ["Complete the phrase. mit ___ Lehrerin", ["mein", "meiner", "meinem"], 1, "Feminine Lehrerin takes meiner after mit."],
      ["Complete the phrase. bei ___ Onkel", ["seinem", "seinen", "seiner"], 0, "Masculine Onkel takes seinem after bei."],
      ["The notice says Beginn: 4. Mai, Dauer: vier Wochen. When does the class start?", ["After four weeks.", "On 4 May.", "On 4 June."], 1, "Beginn gives the start date."],
      ["What does Anmeldeschluss: Freitag mean?", ["You can register from Friday.", "The course runs on Fridays.", "Friday is the last day to register."], 2, "Anmeldeschluss means registration deadline."],
    ],
    includeLessonReview: true,
  },
  {
    title: "Media and opinions",
    goal: "Compare options, report what you think, and discuss your digital habits.",
    lessons: [
      {
        id: "comparisons",
        title: "Compare things with als and wie",
        rule: "Use the comparative plus als for unequal comparisons. Use so … wie when two things are equal. Common irregular forms include besser from gut, mehr from viel, and lieber from gern.",
        examples: [
          ["Der Podcast ist kürzer als das Video.", "The podcast is shorter than the video."],
          ["Diese App ist genauso praktisch wie die andere.", "This app is just as practical as the other one."],
        ],
        practice: [
          ["Complete the sentence. Das Handy ist billiger ___ das Tablet.", ["wie", "als", "denn"], 1, "Use als after a comparative such as billiger."],
          ["Complete the sentence. Der Film ist so lang ___ die Folge.", ["wie", "als", "dass"], 0, "So … wie expresses equality."],
          ["Which form means “better”?", ["am besten", "guter", "besser"], 2, "Besser is the comparative of gut."],
        ],
      },
      {
        id: "superlatives",
        title: "Say what you like best",
        rule: "Use am …-sten to describe the highest degree after a verb or when the adjective stands on its own. Learn am besten, am liebsten, and am meisten as common forms. Before a noun, the superlative uses an adjective ending, as in der beste Film.",
        examples: [
          ["Diese Serie gefällt mir am besten.", "I like this series best."],
          ["Ich lese die Nachrichten am liebsten morgens.", "I prefer reading the news in the morning."],
        ],
        practice: [
          ["Choose “I like listening to podcasts best.”", ["Ich höre Podcasts am liebsten.", "Ich höre Podcasts lieber als.", "Ich höre Podcasts am lieber."], 0, "Am liebsten says what you like doing best."],
          ["Complete “most often.” am ___", ["öfter", "häufigsten", "häufiger"], 1, "Am häufigsten is a superlative."],
          ["Which is “the best film”?", ["der besser Film", "der am besten Film", "der beste Film"], 2, "Use beste before Film in this expression."],
        ],
      },
      {
        id: "dass-opinions",
        title: "Give an opinion with dass",
        rule: "Use Ich finde, dass … or Ich glaube, dass … to introduce a full statement. Put a comma before dass and the conjugated verb at the end of the clause.",
        examples: [
          ["Ich finde, dass kurze Videos beim Lernen helfen.", "I think short videos help with learning."],
          ["Ich glaube, dass wir zu viel Zeit am Handy verbringen.", "I think we spend too much time on our phones."],
        ],
        practice: [
          ["Complete the opinion. Ich finde, dass ___.", ["die App ist praktisch", "ist die App praktisch", "die App praktisch ist"], 2, "Put the conjugated verb ist at the end."],
          ["Which phrase introduces an opinion?", ["Ich finde, dass …", "Am Bahnhof …", "Bis nächsten Freitag …"], 0, "Ich finde, dass … means “I think that …”"],
          ["Choose the correct sentence.", ["Ich glaube, dass er das Video schon gesehen hat.", "Ich glaube, dass er hat das Video schon gesehen.", "Ich glaube dass er das Video schon gesehen hat."], 0, "Use a comma before dass and put hat last."],
        ],
      },
    ],
    task: "Compare two apps you use. Say which one you like best and explain your opinion with a dass clause.",
    review: [
      ["Complete the comparison. Der Bildschirm ist größer ___ meiner.", ["als", "wie", "weil"], 0, "Größer is a comparative, so use als."],
      ["Choose “This app is just as fast as the other one.”", ["Diese App ist schneller als die andere.", "Diese App ist genauso schnell wie die andere.", "Diese App ist am schnellsten."], 1, "Genauso … wie expresses equality."],
      ["Which phrase means “the most time”?", ["mehr Zeit", "am besten Zeit", "die meiste Zeit"], 2, "Die meiste Zeit uses the superlative of viel before Zeit."],
      ["Complete “Radio is my favourite thing to listen to.” Ich höre am ___ Radio.", ["lieber", "liebsten", "meist"], 1, "Am liebsten expresses the favourite activity."],
      ["Complete the opinion. Ich glaube, dass ___.", ["der Podcast heute beginnt", "beginnt der Podcast heute", "der Podcast beginnt heute"], 0, "The conjugated verb beginnt goes at the end."],
      ["Which opening means “I think that this is important”?", ["Ich frage, wann das wichtig ist.", "Ich finde, dass das wichtig ist.", "Ich weiß nicht, ob das wichtig ist."], 1, "Ich finde, dass introduces the speaker’s opinion."],
    ],
    includeLessonReview: true,
  },
  {
    title: "Food and social plans",
    goal: "Discuss tastes, make invitations, and understand everyday reflexive expressions.",
    lessons: [
      {
        id: "reflexive-daily-life",
        title: "Use reflexive verbs in daily life",
        rule: "Some German verbs usually come with a reflexive pronoun. Learn them together, such as sich treffen, sich beeilen, and sich freuen. For these verbs use mich, dich, sich, uns, euch, or sich, depending on the subject.",
        examples: [
          ["Wir treffen uns um sieben vor dem Restaurant.", "We’re meeting at seven in front of the restaurant."],
          ["Beeilst du dich? Der Tisch ist für acht reserviert.", "Are you hurrying? The table is reserved for eight."],
        ],
        practice: [
          ["Complete the sentence. Ich freue ___ auf das Essen.", ["mir", "mich", "sich"], 1, "Sich freuen takes mich with ich."],
          ["Complete the sentence. Trefft ihr ___ vor dem Kino?", ["uns", "sich", "euch"], 2, "Use euch when the subject is ihr."],
          ["What does Wir treffen uns mean?", ["We’re meeting each other.", "We’re waiting for each other.", "We’re getting food."], 0, "Sich treffen means to meet up."],
        ],
      },
      {
        id: "verb-prepositions",
        title: "Learn useful verbs with their prepositions",
        rule: "Learn verbs together with their prepositions. Sich freuen auf + accusative looks forward to something. Warten auf + accusative means to wait for something. Sich interessieren für + accusative means to be interested in something.",
        examples: [
          ["Ich freue mich auf das Abendessen.", "I’m looking forward to dinner."],
          ["Wir warten auf den Kellner.", "We’re waiting for the waiter."],
        ],
        practice: [
          ["Complete the sentence. Sie interessiert sich ___ vegetarische Gerichte.", ["mit", "für", "bei"], 1, "Sich interessieren takes für."],
          ["Complete the sentence. Wir warten ___ den Bus.", ["auf", "von", "an"], 0, "Learn warten auf as a pair."],
          ["Complete the sentence. Ich freue mich ___ das Essen morgen.", ["über", "mit", "auf"], 2, "Auf looks ahead to an event you are anticipating."],
        ],
      },
      {
        id: "polite-invitations",
        title: "Invite, accept, and suggest another time",
        rule: "Use Hättest du Lust, …? to invite someone politely. Answer with Ja, gern or say Leider kann ich dann nicht. To offer an alternative, ask Passt dir …? When addressing someone formally, use Ihnen instead of dir.",
        examples: [
          ["Hättest du Lust, am Freitag mit uns zu essen?", "Would you like to eat with us on Friday?"],
          ["Freitag geht leider nicht. Passt dir Samstag?", "Friday doesn’t work, unfortunately. Does Saturday suit you?"],
        ],
        practice: [
          ["Which reply suggests a different time?", ["Ja, sehr gern.", "Passt dir Sonntag?", "Ich habe schon gegessen."], 1, "Passt dir Sonntag? offers Sunday as an alternative."],
          ["Which sentence is an invitation?", ["Ich war gestern im Restaurant.", "Das Essen hat gut geschmeckt.", "Hättest du Lust, heute mitzukommen?"], 2, "Hättest du Lust introduces an invitation."],
          ["Choose the formal question.", ["Passt Ihnen Montag?", "Passt dir Montag?", "Passt euch Montag?"], 0, "Use Ihnen when addressing someone as Sie."],
        ],
      },
    ],
    task: "Invite a friend to dinner, explain what food you like, and offer another day if they cannot come.",
    review: [
      ["Complete the sentence. Er beeilt ___.", ["ihn", "sich", "ihm"], 1, "Use sich with er for sich beeilen."],
      ["Complete the question. Treffen wir ___ um acht?", ["uns", "euch", "sich"], 0, "Use uns when the subject is wir."],
      ["Complete “She’s interested in cooking.” Sie interessiert sich ___ Kochen.", ["auf", "mit", "fürs"], 2, "Fürs is short for für das."],
      ["Complete the phrase. Ich warte auf ___ Kollegen.", ["der", "den", "dem"], 1, "Warten auf takes the accusative. Use den with this masculine noun."],
      ["Which reply accepts the invitation?", ["Ja, sehr gern!", "Leider geht es nicht.", "Morgen bin ich unterwegs."], 0, "Ja, sehr gern clearly accepts."],
      ["Choose “Does six o’clock work for you?” in a casual conversation.", ["Passt mir sechs Uhr?", "Passt Ihnen sechs Uhr?", "Passt dir sechs Uhr?"], 2, "Dir addresses one person informally."],
    ],
    includeLessonReview: true,
  },
  {
    title: "Housing and neighbourhoods",
    goal: "Read rental listings, describe where things go, and ask for a viewing.",
    lessons: [
      {
        id: "rental-listing",
        useExamplesInReview: true,
        title: "Read a rental listing",
        rule: "Read listings for the move-in date, rent, and what is included. Kaltmiete is rent before ancillary charges. Warmmiete generally includes operating costs and heating, but check the listing for what you still need to pay separately.",
        examples: [
          ["Zwei Zimmer, 54 m², ab 1. August. Kaltmiete 650 €, Warmmiete 790 €. Strom separat.", "Two rooms, 54 m², available from 1 August. Base rent €650, rent including listed charges €790. Electricity separate."],
          ["Besichtigung am Donnerstag ab 17 Uhr. Bitte vorher anrufen.", "Viewings on Thursday from 5 p.m. Please call first."],
        ],
        practice: [
          ["When is the flat available?", ["1 August", "Thursday at 5 p.m.", "1 June"], 0, "Ab 1. August is the availability date."],
          ["Which cost is separate in the listing?", ["Heating", "Electricity", "All operating costs"], 1, "Strom separat says that electricity is paid separately."],
          ["What are you asked to do before the viewing?", ["Pay the rent.", "Send a contract.", "Call."], 2, "Bitte vorher anrufen means “please call beforehand.”"],
        ],
      },
      {
        id: "location-destination-a2",
        title: "Say where things are and where you put them",
        rule: "With two-way prepositions such as in, an, auf, and neben, use dative for location and accusative for a destination. The verb pairs stehen/stellen and liegen/legen are helpful: stehen and liegen describe position, while stellen and legen describe putting something somewhere.",
        examples: [
          ["Das Regal steht neben dem Fenster.", "The shelf stands next to the window."],
          ["Ich stelle das Regal neben das Fenster.", "I put the shelf next to the window."],
        ],
        practice: [
          ["Complete the location. Das Handy liegt auf ___ Sofa.", ["das", "dem", "den"], 1, "Sofa is neuter. Its dative article is dem."],
          ["Complete the destination. Ich lege die Schlüssel in ___ Schublade.", ["der", "den", "die"], 2, "Schublade is feminine. With a destination, use the accusative die."],
          ["Which verb describes the position here? Der Stuhl ___ am Fenster.", ["steht", "stellt", "lege"], 0, "Stehen describes where something stands."],
        ],
      },
      {
        id: "adjective-endings-definite",
        title: "Describe housing with der, die, and das",
        rule: "With a definite article in the nominative, add -e to the adjective for singular der, die, and das. In the accusative, masculine den takes -en. In the dative and in definite plural expressions, use -en.",
        examples: [
          ["Die helle Küche gefällt mir.", "I like the bright kitchen."],
          ["Wir besichtigen den kleinen Balkon und das große Zimmer.", "We’re viewing the small balcony and the large room."],
          ["In der ruhigen Straße fährt kaum ein Auto.", "Hardly any cars go down the quiet street."],
        ],
        practice: [
          ["Complete the subject. Das ___ Zimmer ist frei.", ["helle", "hellen", "helles"], 0, "After nominative das, use -e."],
          ["Complete the object. Ich sehe den ___ Flur.", ["kleine", "kleiner", "kleinen"], 2, "After accusative den, use -en."],
          ["Complete the location. in der ___ Küche", ["neuen", "neue", "neues"], 0, "After dative der, use -en."],
        ],
      },
    ],
    task: "Write a short message asking whether a flat is still available and requesting a viewing. Describe where you would put two things in the flat.",
    review: [
      ["Which word means viewing?", ["Besichtigung", "Kaltmiete", "Nebenkosten"], 0, "Besichtigung is a viewing or inspection."],
      ["A listing says nur mit Termin. What does that mean?", ["You must arrange an appointment.", "You can visit at any time.", "Only tenants can visit."], 0, "Nur mit Termin means only by appointment."],
      ["Complete the destination. Sie hängt das Bild an ___ Wand.", ["der", "die", "den"], 1, "The destination takes accusative. Wand is feminine."],
      ["Complete the location. Die Schuhe stehen unter ___ Tisch.", ["dem", "den", "der"], 0, "Tisch is masculine and takes dem for location here."],
      ["Complete the subject. Die ___ Fenster sind neu.", ["große", "großen", "großes"], 1, "Definite plural die takes -en on the adjective."],
      ["Choose “I like the quiet street.”", ["Die ruhigen Straße gefällt mir.", "Die ruhiger Straße gefällt mir.", "Die ruhige Straße gefällt mir."], 2, "Before a feminine nominative noun with die, use -e."],
    ],
    includeLessonReview: true,
  },
  {
    title: "Travel and transport",
    goal: "Organize a trip, understand announcements, and ask for information politely.",
    lessons: [
      {
        id: "time-prepositions-a2",
        title: "Plan around dates and times",
        rule: "Use seit for something that began in the past and is still true. Use vor for how long ago something happened and in for how far away a future event is. Von … bis … describes a time range. Timetables use the 24-hour clock. When discussing the same time in conversation, you can use expressions such as halb sechs nachmittags for 17:30.",
        examples: [
          ["Der Zug fährt um siebzehn Uhr dreißig. Das ist halb sechs nachmittags.", "The train leaves at 17:30. That’s 5:30 p.m."],
          ["Ich warte seit zwanzig Minuten.", "I’ve been waiting for twenty minutes."],
          ["Der Bus ist vor fünf Minuten abgefahren. Der nächste kommt in zehn Minuten.", "The bus left five minutes ago. The next one comes in ten minutes."],
        ],
        practice: [
          ["Choose “I’ve been here for a week.”", ["Ich bin seit einer Woche hier.", "Ich war vor einer Woche hier.", "Ich bin in einer Woche hier."], 0, "Seit combines a past starting point or duration with an ongoing situation."],
          ["Complete “The train left one hour ago.” Der Zug ist ___ einer Stunde abgefahren.", ["in", "vor", "seit"], 1, "Vor tells you how long ago it happened."],
          ["Complete “The bus leaves in five minutes.” Der Bus fährt ___ fünf Minuten ab.", ["vor", "seit", "in"], 2, "In gives the time until a future event."],
        ],
      },
      {
        id: "indirect-questions",
        title: "Ask indirect questions with ob and question words",
        rule: "Use ob for an indirect yes/no question. If the original question starts with wann, wo, wann genau, or another question word, keep that word. The conjugated verb goes to the end.",
        examples: [
          ["Können Sie mir sagen, ob der Zug hier hält?", "Can you tell me whether the train stops here?"],
          ["Wissen Sie, wann der letzte Bus fährt?", "Do you know when the last bus leaves?"],
        ],
        practice: [
          ["Complete the sentence. Wissen Sie, ___ der Bus am Bahnhof hält?", ["dass", "ob", "weil"], 1, "Use ob when the underlying question can be answered yes or no."],
          ["Complete “Do you know where the bus stops?” Wissen Sie, ___ der Bus hält?", ["wo", "ob", "woher"], 0, "Keep wo when asking for the location."],
          ["Which version has the correct word order?", ["Wissen Sie, wann fährt der Zug?", "Wissen Sie, wann der Zug fährt?", "Wissen Sie, fährt wann der Zug?"], 1, "The conjugated verb fährt comes last in the indirect question."],
        ],
      },
      {
        id: "travel-announcement",
        title: "Listen to a platform announcement",
        rule: "Listen for the destination, the new departure time, and the platform. Statt introduces what is being replaced. Check whether a stated delay affects the departure or arrival.",
        audio: "Achtung am Bahnhof. Der Regionalzug nach Münster fährt heute um sechzehn Uhr vierzig statt um sechzehn Uhr zwanzig. Der Zug fährt von Gleis vier ab.",
        examples: [
        ],
        practice: [
          ["Where is the train going?", ["Munich", "Münster", "Mainz"], 1, "Nach Münster names the destination."],
          ["What is the new departure time?", ["16:20", "16:04", "16:40"], 2, "Sechzehn Uhr vierzig is the new time. The time after statt is the old one."],
          ["Which platform should you use?", ["Platform four", "Platform fourteen", "Platform six"], 0, "Gleis vier means platform four."],
        ],
      },
    ],
    task: "Plan a day trip. Ask a station employee when the train leaves and whether you need to change trains. Tell your partner what has changed after hearing the announcement.",
    review: [
      ["Complete the sentence. Wir warten ___ einer halben Stunde.", ["vor", "seit", "bis"], 1, "Seit describes waiting that is still in progress."],
      ["Which phrase means “tomorrow, from nine to twelve”?", ["seit neun Uhr morgen", "vor zwölf Uhr morgen", "morgen von neun bis zwölf Uhr"], 2, "Von … bis … gives the start and end of a period."],
      ["Choose the correct question about changing trains.", ["Wissen Sie, ob ich in Köln umsteigen muss?", "Wissen Sie, ich muss in Köln umsteigen?", "Wissen Sie, ob muss ich in Köln umsteigen?"], 0, "The indirect yes/no question uses ob and ends with muss."],
      ["Complete the question. Können Sie mir sagen, ___ das Ticket kostet?", ["ob", "wie viel", "dass"], 1, "Wie viel asks for the amount."],
      ["A sign says Heute fährt kein Bus. What does this mean?", ["The bus is running late today.", "There is no bus service today.", "The bus leaves earlier today."], 1, "Kein Bus negates the existence of a bus service here."],
      ["What does Umstieg in Köln mean on an itinerary?", ["Departure from Cologne.", "The final stop is Cologne.", "Change trains in Cologne."], 2, "Umstieg refers to changing services."],
    ],
    includeLessonReview: true,
  },
  {
    title: "Shopping and services",
    goal: "Describe the item you want, deal with a return, and understand basic service notices.",
    lessons: [
      {
        id: "adjective-endings-indefinite",
        title: "Describe a product with ein or eine",
        rule: "The adjective supplies information missing from ein. In the nominative, say ein warmer Mantel, eine warme Jacke, and ein warmes Hemd. Masculine accusative einen already shows the case, so the adjective takes -en.",
        examples: [
          ["Ich suche einen günstigen Rucksack.", "I’m looking for an inexpensive backpack."],
          ["Das ist ein praktisches Geschenk.", "That’s a practical gift."],
        ],
        practice: [
          ["Complete the phrase. Das ist ein ___ Koffer.", ["leichter", "leichten", "leichte"], 0, "Masculine nominative ein needs -er on the adjective."],
          ["Complete the phrase. Ich suche einen ___ Mantel.", ["warmen", "warmer", "warmes"], 0, "Use -en after masculine accusative einen."],
          ["Complete the phrase. Sie kauft ein ___ Kleid.", ["schönen", "schöne", "schönes"], 2, "Neuter accusative ein takes -es on the adjective."],
        ],
      },
      {
        id: "object-pronouns",
        title: "Use ich gebe es dir and similar phrases",
        rule: "A direct object pronoun normally uses the accusative, such as ihn, sie, or es. An indirect object pronoun uses the dative, such as mir, dir, ihm, or ihr. With two unstressed object pronouns in a neutral sentence, put the accusative before the dative.",
        examples: [
          ["Der Verkäufer zeigt mir den Rucksack. Er zeigt ihn mir.", "The salesperson shows me the backpack. He shows it to me."],
          ["Kannst du ihr das Paket geben? Gib es ihr bitte morgen.", "Can you give her the parcel? Please give it to her tomorrow."],
        ],
        practice: [
          ["Replace den Schlüssel and meinem Vater. Ich gebe ___.", ["ihm ihn", "ihn ihm", "er ihm"], 1, "With both objects as unstressed pronouns, use accusative ihn before dative ihm."],
          ["Complete “Can you show me the camera?” Kannst du ___ die Kamera zeigen?", ["mich", "ich", "mir"], 2, "The person receiving the information goes in the dative."],
          ["Which pronoun can replace das Paket as a direct object?", ["es", "ihm", "ihn"], 0, "Das Paket is neuter, so use es."],
        ],
      },
      {
        id: "returns-and-complaints",
        title: "Ask for an exchange or refund",
        rule: "Use Ich möchte … umtauschen for an exchange and zurückgeben for returning an item. With Seit gestern funktioniert … nicht mehr, describe when a problem began. Kassenbon means receipt and Erstattung means refund.",
        examples: [
          ["Ich möchte diese Kopfhörer umtauschen. Die linke Seite funktioniert nicht.", "I’d like to exchange these headphones. The left side doesn’t work."],
          ["Kann ich das Geld zurückbekommen? Hier ist der Kassenbon.", "Can I get my money back? Here is the receipt."],
        ],
        practice: [
          ["What is a Kassenbon?", ["A receipt", "A payment card", "An exchange"], 0, "Kassenbon is the receipt from the till."],
          ["Which sentence asks for an exchange?", ["Ich möchte diese Schuhe umtauschen.", "Ich möchte mit Karte zahlen.", "Ich möchte diese Schuhe anprobieren."], 0, "Umtauschen means to exchange an item."],
          ["Complete “The phone no longer works.” Das Handy funktioniert ___.", ["noch nicht", "nicht mehr", "immer noch"], 1, "Nicht mehr means “no longer.”"],
        ],
      },
    ],
    task: "Write a message to a store. Say which item you bought, describe what went wrong, and ask for a refund or replacement.",
    review: [
      ["Complete “She buys a red bag.” Sie kauft eine ___ Tasche.", ["rote", "roten", "rotes"], 0, "Feminine accusative eine takes -e on the adjective."],
      ["Complete the phrase. Wir brauchen einen ___ Drucker.", ["neuer", "neuen", "neues"], 1, "Masculine accusative einen takes -en."],
      ["Choose “I’m sending it to you.”", ["Ich schicke dir es.", "Ich schicke es dich.", "Ich schicke es dir."], 2, "Es is accusative and goes before dative dir."],
      ["Complete “He gives her the receipt.” Er gibt ___ den Kassenbon.", ["sie", "ihr", "ihren"], 1, "Ihr is the dative pronoun for “her.”"],
      ["What does Umtausch nur mit Kassenbon mean?", ["Only exchange with a receipt.", "Pay only in cash.", "Ask for a new receipt."], 0, "Nur mit Kassenbon says you must show the receipt to exchange an item."],
      ["Choose “I’d like to return the jacket.”", ["Ich möchte die Jacke zur Post bringen.", "Ich möchte die Jacke zurückgeben.", "Ich möchte die Jacke bestellen."], 1, "Zurückgeben means to return an item."],
    ],
    includeLessonReview: true,
  },
  {
    title: "Health and appointments",
    goal: "Understand advice, report instructions, and adjust plans when you feel unwell.",
    lessons: [
      {
        id: "polite-advice",
        title: "Give advice with sollten",
        rule: "Sollte can express a past expectation or give advice, depending on context. A sentence such as Du solltest morgen anrufen gives advice about the future. Formal advice uses Sie sollten. Place the infinitive at the end.",
        examples: [
          ["Du solltest morgen in der Praxis anrufen.", "You should call the practice tomorrow."],
          ["Wenn es dir besser geht, solltest du den Termin absagen.", "If you feel better, you should cancel the appointment."],
        ],
        practice: [
          ["Choose “You should come a bit earlier” in a formal conversation.", ["Sie sollten etwas früher kommen.", "Sie sollten etwas früher kommen Sie.", "Sie durften etwas früher kommen."], 0, "Sie sollten … kommen is a formal suggestion."],
          ["Complete the advice. Du solltest heute zu Hause ___.", ["bleibst", "bleiben", "geblieben"], 1, "After solltest, use the infinitive bleiben."],
          ["Which phrase gives advice rather than stating a past requirement?", ["Du warst gestern beim Arzt.", "Du musstest gestern zum Arzt gehen.", "Du solltest morgen in der Praxis anrufen."], 2, "Morgen and solltest together express advice about the future."],
        ],
      },
      {
        id: "wenn-conditions",
        title: "Talk about conditions with wenn",
        rule: "Put the conjugated verb last in a wenn clause. If the wenn clause comes first, put the conjugated verb of the main clause right after the comma.",
        examples: [
          ["Ich rufe an, wenn ich früher Feierabend habe.", "I’ll call if I finish work earlier."],
          ["Wenn ich morgen Fieber habe, bleibe ich zu Hause.", "If I have a fever tomorrow, I’ll stay home."],
        ],
        practice: [
          ["Complete the sentence. Ich sage Bescheid, wenn ___.", ["ich bin wieder da", "ich wieder da bin", "bin ich wieder da"], 1, "Put bin last in the wenn clause."],
          ["What follows the comma? Wenn es regnet, ___ wir zu Hause.", ["wir bleiben", "zu Hause", "bleiben"], 2, "The whole wenn clause occupies the first position, so the main verb comes next."],
          ["Which sentence has the correct order?", ["Wenn du Zeit hast, ruf mich an.", "Wenn hast du Zeit, ruf mich an.", "Wenn du hast Zeit, ruf mich an."], 0, "Hast ends the wenn clause."],
        ],
      },
      {
        id: "appointment-voicemail",
        title: "Understand a message from a practice",
        rule: "In a voicemail, look for the caller, the change, and what you need to do next. Verschieben means reschedule. Bestätigen means confirm.",
        audio: "Guten Tag, hier ist die Praxis am Park. Ihr Termin am Dienstag fällt aus. Wir können Ihnen Donnerstag um neun Uhr anbieten. Bitte rufen Sie bis Mittwoch zurück und bestätigen Sie den Termin.",
        examples: [
        ],
        practice: [
          ["Which appointment is cancelled?", ["Thursday", "Tuesday", "Wednesday"], 1, "Am Dienstag fällt aus means the Tuesday appointment is cancelled."],
          ["What time is offered for the new appointment?", ["Thursday at nine", "Wednesday at nine", "Tuesday at nine"], 0, "The new time is Donnerstag um neun Uhr."],
          ["What should the listener do by Wednesday?", ["Visit without an appointment.", "Send a bill.", "Call back and confirm."], 2, "Zurückrufen and bestätigen tell the listener what to do."],
        ],
      },
    ],
    task: "Leave a short voicemail asking to reschedule. Say when your appointment is now and suggest two new times.",
    review: [
      ["Choose “You should rest today” informally.", ["Du sollst dich gestern ausruhen.", "Du solltest dich heute ausruhen.", "Du solltest dich heute ruhst aus."], 1, "Solltest plus the infinitive ausruhen makes a suggestion."],
      ["Complete “You should wait here” formally. Sie ___ hier warten.", ["solltest", "solltet", "sollten"], 2, "Sie takes sollten."],
      ["Choose the correct order.", ["Wenn du einen Termin hast, komm bitte pünktlich.", "Wenn du hast einen Termin, komm bitte pünktlich.", "Wenn du einen Termin hast, du komm bitte pünktlich."], 0, "Put hast at the end of the wenn clause, then start the instruction with komm."],
      ["Complete “Call me when you are on your way.” Ruf mich an, wenn du unterwegs ___.", ["sein", "bist", "war"], 1, "With du in the present tense, use bist at the end."],
      ["Which word means to call back?", ["ausfallen", "bestätigen", "zurückrufen"], 2, "Zurückrufen means to return a call."],
      ["What does Der Termin findet wie geplant statt mean?", ["The appointment will go ahead as planned.", "The appointment was moved.", "The appointment is cancelled."], 0, "Stattfinden means to take place."],
    ],
    includeLessonReview: true,
  },
  {
    title: "Work and applications",
    goal: "Describe work experience and write a short formal enquiry.",
    lessons: [
      {
        id: "infinitive-with-zu",
        title: "Talk about plans with zu + infinitive",
        rule: "After phrases such as Ich habe vor and Ich versuche, use an infinitive with zu. In a separable verb such as anfangen, put zu between the prefix and the verb. After a modal verb, use the infinitive without zu.",
        examples: [
          ["Ich habe vor, mich bei einer IT-Firma zu bewerben.", "I plan to apply to an IT company."],
          ["Sie versucht, früher anzufangen.", "She is trying to start earlier."],
        ],
        practice: [
          ["Complete “I’m trying to call him.” Ich versuche, ihn ___.", ["zu anrufen", "anzurufen", "angerufen"], 1, "With separable anrufen, zu goes between an- and rufen."],
          ["Complete “I can start tomorrow.” Ich kann morgen ___.", ["anzufangen", "angefangen", "anfangen"], 2, "A modal verb is followed by an infinitive without zu."],
          ["Complete the sentence. Wir haben vor, morgen früher ___.", ["zu kommen", "gekommen", "kommen zu"], 0, "After vorhaben, use zu plus a simple infinitive such as kommen."],
        ],
      },
      {
        id: "purpose-with-um-zu",
        title: "Explain your purpose with um … zu",
        rule: "Use um … zu to explain why you do something when the person doing both actions is the same. Separate the purpose phrase with a comma. Use damit when you need a separate subject.",
        examples: [
          ["Ich mache einen Kurs, um bessere Bewerbungen zu schreiben.", "I’m taking a course to write better applications."],
          ["Ich schicke dir die Anzeige, damit du dich bewerben kannst.", "I’m sending you the advert so you can apply."],
        ],
        practice: [
          ["Which phrase introduces your own purpose?", ["um Erfahrungen zu sammeln", "weil habe ich Erfahrungen", "dass ich sammle Erfahrungen"], 0, "Um … zu expresses the goal of the speaker’s action."],
          ["Choose the connector. Ich zeige dir das Formular, ___ du es ausfüllen kannst.", ["um", "damit", "denn"], 1, "Damit introduces the purpose when ich acts and du benefits."],
          ["Complete the phrase. um den Lebenslauf ___.", ["zu aktualisieren", "aktualisieren zu", "aktualisiert"], 0, "Put zu before the simple infinitive aktualisieren."],
        ],
      },
      {
        id: "formal-email-jobs",
        title: "Write a short enquiry about a job",
        rule: "State why you are writing, ask one or two specific questions, and use a formal closing. Use Guten Tag when you do not know the recipient’s name. A comma follows the salutation in German, so the next word normally starts lowercase when it continues the sentence.",
        examples: [
          ["Guten Tag, ich interessiere mich für Ihre Stelle im Kundendienst.", "Hello, I’m interested in your customer service vacancy."],
          ["Könnten Sie mir sagen, wann die Stelle beginnt? Vielen Dank im Voraus. Mit freundlichen Grüßen, Mira Patel", "Could you tell me when the job starts? Thank you in advance. Kind regards, Mira Patel."],
        ],
        practice: [
          ["Which opening fits an email to a company?", ["Guten Tag, ich interessiere mich für Ihre Anzeige.", "Hallo Leute, was geht?", "Bis später, eure Mira."], 0, "Guten Tag and Ihre are suitable in a formal enquiry."],
          ["Which question asks about working hours?", ["Wo liegt das Büro?", "Wie sind die Arbeitszeiten?", "Welche Unterlagen brauche ich?"], 1, "Arbeitszeiten means working hours."],
          ["Which closing is formal?", ["Bis dann", "Liebe Grüße an alle", "Mit freundlichen Grüßen"], 2, "Mit freundlichen Grüßen is a standard formal closing."],
        ],
      },
    ],
    task: "Write a short email about a job or internship. Explain your interest, mention one relevant skill, and ask about the start date or working hours.",
    review: [
      ["Complete the phrase. Ich plane, ein Praktikum ___.", ["zu machen", "machen zu", "macht"], 0, "Planen can take an infinitive phrase with zu."],
      ["Complete the phrase. Sie versucht, das Formular ___.", ["zu ausfüllen", "auszufüllen", "ausfüllt"], 1, "Ausfüllen is separable, so zu goes inside the infinitive."],
      ["Which sentence states the speaker’s purpose?", ["Ich lerne Deutsch, weil ich in Köln wohne.", "Ich glaube, dass Deutsch hilfreich ist.", "Ich lerne Deutsch, um in Köln zu arbeiten."], 2, "Um … zu introduces the reason as a goal."],
      ["Complete the phrase. Ich schreibe es auf, ___ du es später nachlesen kannst.", ["damit", "um", "ob"], 0, "Damit introduces a purpose clause with the subject du."],
      ["Which question asks when applications close?", ["Wo ist die Stelle?", "Bis wann kann ich mich bewerben?", "Wie groß ist das Team?"], 1, "Bis wann asks for the deadline."],
      ["What does Lebenslauf mean?", ["Cover letter", "Job interview", "CV"], 2, "Lebenslauf is a CV or résumé."],
    ],
    includeLessonReview: true,
  },
  {
    title: "Events and experiences",
    goal: "Describe memorable events and connect two parts of a story.",
    lessons: [
      {
        id: "als-and-wenn",
        title: "Distinguish als and wenn in stories",
        rule: "Use als for a single event or period in the past. Use wenn for repeated situations in the past and for conditions or repeated situations in the present. Both put the conjugated verb at the end of their clause.",
        examples: [
          ["Als ich in Berlin war, habe ich ein Konzert besucht.", "When I was in Berlin, I went to a concert."],
          ["Immer wenn wir Ferien hatten, haben wir unsere Großeltern besucht.", "Whenever we were on holiday, we visited our grandparents."],
        ],
        practice: [
          ["Complete a single event. ___ ich gestern ankam, begann das Konzert.", ["Wenn", "Als", "Ob"], 1, "Use als for one occasion in the past."],
          ["Complete a repeated past habit. Immer ___ wir Besuch hatten, kochten wir zusammen.", ["weil", "als", "wenn"], 2, "Immer wenn introduces a repeated situation."],
          ["Complete a future plan. ___ du morgen Zeit hast, gehen wir ins Museum.", ["Wenn", "Als", "Dass"], 0, "Wenn is used for future conditions."],
        ],
      },
      {
        id: "connectors-consequence",
        title: "Connect ideas with deshalb, trotzdem, and denn",
        rule: "Deshalb introduces a consequence. Trotzdem shows that something happened despite a difficulty. If either comes first in its clause, the conjugated verb comes immediately after it. Denn introduces a reason and allows normal main-clause word order.",
        examples: [
          ["Der Eintritt war frei. Deshalb sind viele Leute gekommen.", "Admission was free. That’s why many people came."],
          ["Es hat geregnet. Trotzdem sind wir zum Festival gegangen.", "It rained. We still went to the festival."],
          ["Wir sind früher gegangen, denn der letzte Bus fuhr um zehn.", "We left earlier because the last bus left at ten."],
        ],
        practice: [
          ["Complete the consequence. Die Karten waren ausverkauft. ___ sind wir zu Hause geblieben.", ["Trotzdem", "Deshalb", "Denn"], 1, "Deshalb explains the result of the tickets being sold out."],
          ["Choose the correct order.", ["Trotzdem wir sind hingegangen.", "Trotzdem hingegangen wir sind.", "Trotzdem sind wir hingegangen."], 2, "After initial trotzdem, put the conjugated verb sind next."],
          ["Which clause correctly follows denn?", ["der Film schon begonnen hatte", "der Film hatte schon begonnen", "hatte der Film schon begonnen"], 1, "Denn connects a reason in main-clause word order."],
        ],
      },
      {
        id: "story-sequence",
        title: "Retell a day in order",
        rule: "Use zuerst, dann, danach, and zum Schluss to guide the listener through a story. If the time expression starts the sentence, the conjugated verb comes immediately afterwards.",
        examples: [
          ["Zuerst haben wir die Ausstellung besucht. Danach haben wir im Park gegessen.", "First we visited the exhibition. Afterwards we ate in the park."],
          ["Zum Schluss haben wir den Nachtbus genommen.", "Finally, we took the night bus."],
        ],
        practice: [
          ["Which word often opens a sequence?", ["zuerst", "trotzdem", "seit"], 0, "Zuerst means first."],
          ["Which phrase can introduce the last event?", ["vorhin", "zum Schluss", "seit Montag"], 1, "Zum Schluss means at the end."],
          ["Choose the correct sentence.", ["Danach wir haben gegessen.", "Danach gegessen haben wir.", "Danach haben wir gegessen."], 2, "If danach starts the sentence, haben comes next."],
        ],
      },
    ],
    task: "Tell the story of a day out. Include one single past event with als, a consequence with deshalb, and three events in order.",
    review: [
      ["Complete “When I first saw the sea, I was ten.” ___ ich zum ersten Mal das Meer sah, war ich zehn.", ["Als", "Wenn", "Ob"], 0, "Zum ersten Mal points to a single past occasion."],
      ["Complete “Whenever it was warm, we ate outside.” Immer ___ es warm war, haben wir draußen gegessen.", ["als", "da", "wenn"], 2, "Use immer wenn for repeated past events."],
      ["Complete the contrast. Es war kalt. ___ sind wir schwimmen gegangen.", ["Deshalb", "Trotzdem", "Denn"], 1, "Trotzdem connects a surprising outcome to the earlier fact."],
      ["Complete the reason. Wir bleiben hier, denn ___.", ["es regnet", "regnet es", "es regnen"], 0, "Denn allows the subject es followed by the verb regnet."],
      ["Which phrase means “after that”?", ["zuerst", "damals", "danach"], 2, "Danach refers to the event after the one just mentioned."],
      ["Choose “Finally, we went home.”", ["Zum Schluss wir sind nach Hause gegangen.", "Zum Schluss sind wir nach Hause gegangen.", "Zum Schluss sind wir zu Hause geblieben."], 1, "Put sind after the time phrase and gegangen at the end."],
    ],
    includeLessonReview: true,
  },
  {
    title: "Community and the environment",
    goal: "Understand local rules, talk about shared responsibilities, and suggest changes.",
    lessons: [
      {
        id: "instructions-with-man",
        title: "Describe local rules with man",
        rule: "Use man when talking generally about people. It takes a third-person singular verb. Man muss states an obligation, man darf states permission, and man darf nicht states a prohibition.",
        examples: [
          ["Hier muss man Glas und Papier getrennt sammeln.", "Here you have to collect glass and paper separately."],
          ["Im Hof darf man keine Fahrräder abstellen.", "You’re not allowed to leave bikes in the courtyard."],
        ],
        practice: [
          ["Complete the rule. Hier ___ man die Tür schließen.", ["müsst", "müssen", "muss"], 2, "Man takes the same verb form as er or sie."],
          ["Which sentence expresses a prohibition?", ["Man darf hier nicht rauchen.", "Man kann hier rauchen.", "Man muss hier warten."], 0, "Darf nicht means is not allowed to."],
          ["Complete the instruction. Man ___ die Flaschen getrennt sammeln.", ["sollt", "soll", "sollen"], 1, "With man, use soll."],
        ],
      },
      {
        id: "reading-community-notices",
        useExamplesInReview: true,
        title: "Read notices about shared spaces",
        rule: "Find the action, time, and any exception. Aushang means a posted notice. Außer means except. Werktags can include Saturday, so read any stated days carefully.",
        examples: [
          ["Der Gemeinschaftsraum bleibt am Mittwoch wegen einer Reinigung geschlossen. Ab Donnerstag ist er wieder offen.", "The common room will be closed on Wednesday for cleaning and reopen on Thursday."],
          ["Bitte stellen Sie die Mülltonnen bis 7 Uhr raus, außer an Feiertagen.", "Please put the bins out by 7 a.m., except on public holidays."],
        ],
        practice: [
          ["When is the common room closed?", ["On Thursday.", "On Wednesday.", "Every weekday."], 1, "The first notice says am Mittwoch geschlossen."],
          ["When does the room reopen?", ["On Thursday.", "On Wednesday.", "At seven on Friday."], 0, "Ab Donnerstag tells you when it is open again."],
          ["When does the bin instruction not apply?", ["On Saturdays.", "After seven.", "On public holidays."], 2, "Außer an Feiertagen makes public holidays the exception."],
        ],
      },
      {
        id: "suggestions-and-agreement",
        title: "Make a suggestion and react to it",
        rule: "Use Wir könnten … to make a suggestion and Wie wäre es, wenn …? to ask what someone thinks. Use Das klingt gut to agree or Das passt für mich leider nicht to reject a suggestion politely.",
        examples: [
          ["Wir könnten im Hof mehr Pflanzen aufstellen.", "We could put more plants in the courtyard."],
          ["Wie wäre es, wenn wir am Samstag zusammen aufräumen?", "How about tidying up together on Saturday?"],
        ],
        practice: [
          ["Which sentence suggests an action?", ["Wir könnten gemeinsam aufräumen.", "Wir haben gestern aufgeräumt.", "Hier darf man nicht aufräumen."], 0, "Könnten presents the action as a suggestion."],
          ["Which reply agrees?", ["Das passt leider nicht.", "Das klingt gut.", "Ich bin dagegen."], 1, "Das klingt gut expresses agreement."],
          ["Complete the proposal. Wie wäre es, wenn wir morgen später ___?", ["fangen an", "angefangen", "anfangen"], 2, "Anfangen stays together at the end of the wenn clause."],
        ],
      },
    ],
    task: "Suggest one change to improve your building or neighbourhood. Explain why it would help and ask for your neighbour’s opinion.",
    review: [
      ["Complete “You can borrow tools here.” Hier ___ man Werkzeug ausleihen.", ["können", "kann", "kannst"], 1, "Man takes the singular form kann."],
      ["Translate Man darf hier kein Glas abstellen.", ["You must leave glass here.", "You can leave glass here.", "You are not allowed to leave glass here."], 2, "Darf in combination with kein prohibits leaving glass."],
      ["What does Der Aufzug ist außer Betrieb mean?", ["The lift is out of service.", "The lift is free to use.", "The lift can go upstairs only."], 0, "Außer Betrieb means out of service."],
      ["What does Bis 18 Uhr geöffnet mean?", ["Open from 6 p.m.", "Open until 6 p.m.", "Closed at 8 p.m."], 1, "Bis gives the end time."],
      ["Which sentence gives a polite suggestion?", ["Wir haben schon einen Plan.", "Das ist leider unmöglich.", "Wir könnten einen Plan machen."], 2, "Wir könnten suggests something to do."],
      ["Which response means “Unfortunately, that doesn’t work for me”?", ["Das passt für mich leider nicht.", "Ich bin gern dabei.", "Das finde ich gut."], 0, "Das passt für mich leider nicht is a polite refusal."],
    ],
    includeLessonReview: true,
  },
  {
    title: "A2 review and everyday communication",
    goal: "Practise reading and listening, write a practical message, and speak about an experience.",
    lessons: [
      {
        id: "a2-review-reading",
        title: "Read a short message for action and deadlines",
        rule: "Identify what changed, who needs to reply, and the deadline before reading for detail. A phrase with stattdessen tells you what happens instead.",
        passage: "Hallo Lin, der Kochkurs findet am Freitag nicht in der Schule statt. Wir treffen uns stattdessen um 18 Uhr im Nachbarschaftshaus. Bring bitte eine Schüssel mit und gib mir bis Donnerstag Bescheid, ob du kommen kannst. Viele Grüße, Nora",
        examples: [
        ],
        practice: [
          ["Where is the cooking class taking place?", ["At the school.", "At the community centre.", "At Nora’s home."], 1, "Stattdessen introduces the new venue."],
          ["What should Lin bring?", ["A bowl.", "A book.", "A pair of shoes."], 0, "Eine Schüssel is a bowl."],
          ["When should Lin reply by?", ["Friday.", "Before 6 p.m. on Friday.", "Thursday."], 2, "Bis Donnerstag is the deadline for a reply."],
        ],
      },
      {
        id: "a2-review-listening",
        title: "Listen to a change of plans",
        rule: "On the first listen, identify the purpose of the message. On the second, note the new meeting time, the meeting place, and what you should bring.",
        audio: "Hallo Mira, hier ist Daniel. Unser Treffen am Samstag beginnt schon um halb drei. Wir treffen uns nicht vor dem Museum, sondern am Haupteingang des Parks. Bring bitte eine Flasche Wasser mit. Bis Samstag!",
        examples: [
        ],
        practice: [
          ["What time does the meeting begin?", ["2:30 p.m.", "3:30 p.m.", "3:00 p.m."], 0, "Halb drei is half an hour before three."],
          ["Where is the new meeting place?", ["In front of the museum.", "At the park’s main entrance.", "At the museum café."], 1, "Daniel says am Haupteingang des Parks."],
          ["What should Mira bring?", ["A museum ticket.", "A sandwich.", "A bottle of water."], 2, "Eine Flasche Wasser means a bottle of water."],
        ],
      },
      {
        id: "a2-review-writing-speaking",
        title: "Write a reply and tell a short story",
        rule: "In a reply, cover each point with a short sentence and use the appropriate greeting and closing. When speaking, give context, connect past events with time words, and add a reason or opinion.",
        writing: {"prompt": "Reply to Daniel. Say why 2:30 is too early, propose a new time, and confirm that you’ll bring water.", "model": ["Hallo Daniel,", "um halb drei bin ich noch im Kurs. Können wir uns um vier treffen? Ich bringe Wasser mit.", "Viele Grüße", "Mira"], "checks": ["Did you explain why 2:30 doesn’t work?", "Did you offer a specific time?", "Did you say what you’ll bring?"]},
        examples: [
          ["Hallo Daniel, um halb drei kann ich leider noch nicht kommen, weil ich bis drei arbeite. Können wir uns um vier treffen? Ich bringe Wasser mit. Viele Grüße, Mira", "Mira explains why she can’t come at 2:30, suggests meeting at four, and confirms she’ll bring water."],
          ["Letzten Monat bin ich zum ersten Mal allein nach Köln gefahren. Zuerst habe ich den Dom besucht. Danach habe ich in einem Café gegessen. Ich fand den Tag schön, weil ich viel Neues gesehen habe.", "Last month I went to Cologne alone for the first time. First I visited the cathedral, then I ate in a café. I enjoyed the day because I saw lots of new things."],
        ],
        practice: [
          ["Which sentence offers a new meeting time?", ["Danke für deine Nachricht.", "Können wir uns um vier treffen?", "Bis Samstag!"], 1, "This sentence suggests meeting at four."],
          ["Which phrase introduces the first event in a story?", ["zum Schluss", "danach", "zuerst"], 2, "Zuerst tells the listener what happened first."],
          ["Which sentence explains a past event with a correct weil clause?", ["Ich fand den Tag schön, weil ich viel Neues gesehen habe.", "Ich fand den Tag schön, weil ich habe viel Neues gesehen.", "Ich fand den Tag schön weil ich viel Neues gesehen habe."], 0, "Use a comma and put habe at the end of the weil clause."],
        ],
      },
    ],
    task: "Speak for about a minute about a recent trip or event. Say where you went, what happened, and what you thought of it.",
    review: [
      ["Choose the correct formal enquiry.", ["Können Sie mir sagen, ob die Stelle noch frei ist?", "Können Sie mir sagen, ob ist die Stelle noch frei?", "Können Sie sagen mir die Stelle frei ist?"], 0, "Use ob and put ist at the end."],
      ["Complete the phrase. Ich suche einen ___ Arbeitsplatz.", ["ruhiger", "ruhige", "ruhigen"], 2, "The adjective takes -en after masculine accusative einen."],
      ["Complete the sentence. Der Zug hatte Verspätung. ___ haben wir den Anschluss verpasst.", ["Deshalb", "Trotzdem", "Ob"], 0, "Deshalb introduces the consequence of the delay."],
      ["Complete the message. Ich schreibe dir, ___ ich den Termin ändern muss.", ["dass", "weil", "ob"], 1, "Weil introduces the reason for writing."],
      ["Complete the phrase. Sie ist ___ zwei Tagen in Hamburg und bleibt bis morgen.", ["vor", "bis", "seit"], 2, "Seit describes a stay that started two days ago and is ongoing."],
      ["Complete the sentence. Ich lerne neue Wörter, um im Kurs besser ___ sprechen.", ["zu", "ob", "dass"], 0, "Use um … zu plus the infinitive to express your own purpose."],
    ],
    includeLessonReview: true,
  },
];
