// IT Unit 14 — Il passato (slot: grammar-3) — A1
// The passato prossimo arrives here (§8): every example from this unit on may be
// in the past. Lesson 1 gives the time words and where they sit (between the
// auxiliary and the participle: ho già mangiato, non sono mai stato). Lessons 2–3
// are the verbs of motion and change that take ESSERE, so their participles agree
// with the subject (Marco è arrivato, Anna è arrivata, siamo arrivati). Lesson 4
// is adjectives of state, which agree the same way. Drills keep the infinitive
// whole after a modal (u3/u13), so the past lives in the examples. Imperfetto and
// futuro stay deferred to A2.
export const IT_UNIT14 = {
  id: "it-u14",
  lang: "it",
  title: "Il passato",
  order: 14,
  stage: "a1",
  lessons: [
    // Lesson 1: placing events in the past.
    {
      id: "it-u14l1",
      unit: 14,
      lesson: 1,
      title: "Ieri e già",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Say when something happened — ieri, due anni fa, l'anno scorso — and whether it has already, not yet or never happened.",
      items: [
        { id: "it-u14l1-ieri", type: "vocab", front: "ieri", reading: "ieri", meaning: "yesterday", example: { jp: "Ieri sono andato al museo con Giulia.", en: "Yesterday I went to the museum with Giulia." }, drill: { jp: "Ieri ho mangiato la pizza.", en: "Yesterday I ate pizza." }, accept: ["the day before", "the previous day", "the day before today"], hint: "\"YEH-ree\" — two syllables. The past is two words: ho mangiato (avere) for most verbs, sono andato (essere) for going and coming." },
        { id: "it-u14l1-fa", type: "vocab", front: "fa", reading: "fa", meaning: "ago", example: { jp: "Sono arrivato in Italia due anni fa.", en: "I arrived in Italy two years ago." }, drill: { jp: "Sono tornato tre giorni fa.", en: "I came back three days ago." }, accept: ["before now", "back (in time)", "earlier"], hint: "\"FAH\" — it comes AFTER the time: due anni fa. It is the same word as fa from fare (it makes): literally \"two years make\"." },
        { id: "it-u14l1-gia", type: "vocab", front: "già", reading: "gia", meaning: "already", example: { jp: "Hai già mangiato? — Sì, ho già mangiato.", en: "Have you eaten yet? — Yes, I've already eaten." }, drill: { jp: "Marco è già partito.", en: "Marco has already left." }, accept: ["yet", "by now", "previously"], hint: "\"JAH\" — the accent is part of the spelling. It sits between the two parts of the past: ho già mangiato. Già! alone = right, exactly." },
        { id: "it-u14l1-ancora", type: "vocab", front: "ancora", reading: "ancora", meaning: "still", example: { jp: "Marco non è ancora arrivato: è ancora in ufficio.", en: "Marco hasn't arrived yet: he's still at the office." }, drill: { jp: "Prendo ancora un caffè.", en: "I'll have another coffee." }, accept: ["again", "some more", "even now"], hint: "\"ahn-KOH-ra\" — stress in the middle (stressed on the first syllable, àncora is an anchor). Still, again, more — and with non, \"not yet\": non ancora." },
        { id: "it-u14l1-mai", type: "vocab", front: "mai", reading: "mai", meaning: "never", example: { jp: "Non sono mai stato a Venezia.", en: "I've never been to Venice." }, drill: { jp: "Non bevo mai caffè.", en: "I never drink coffee." }, accept: ["ever", "not ever", "at no time"], hint: "\"MY\" — like English my. With a verb it needs non: non… mai, and in the past it goes before the participle. Hai mai…? = have you ever…?" },
        { id: "it-u14l1-scorso", type: "vocab", front: "scorso", reading: "scorso", meaning: "last", example: { jp: "L'anno scorso sono andata a Roma.", en: "Last year I went to Rome." }, drill: { jp: "Sabato scorso ho lavorato.", en: "Last Saturday I worked." }, accept: ["previous", "past", "last one"], hint: "\"SKOR-so\" — it follows the noun and agrees: il mese scorso, la settimana scorsa. Ultimo is last in a series, not last week." },
      ],
    },
    // Lesson 2: coming and going — essere in the past, and the agreement it brings.
    {
      id: "it-u14l2",
      unit: 14,
      lesson: 2,
      title: "Sono arrivato",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Say who came, arrived, left, went out, came back or was born, with essere and the right ending — Anna è arrivata, siamo usciti.",
      items: [
        { id: "it-u14l2-venire", type: "vocab", front: "venire", reading: "venire", meaning: "to come", example: { jp: "Ieri sono venuti i nonni.", en: "Yesterday my grandparents came." }, drill: { jp: "Voglio venire con voi.", en: "I want to come with you." }, accept: ["coming", "to come along", "to come over"], hint: "\"veh-NEE-reh\" — irregular: vengo, vieni, viene, veniamo, venite, vengono. Past with essere: sono venuto, sono venuta." },
        { id: "it-u14l2-arrivare", type: "vocab", front: "arrivare", reading: "arrivare", meaning: "to arrive", example: { jp: "Anna e Giulia sono arrivate ieri.", en: "Anna and Giulia arrived yesterday." }, drill: { jp: "Dobbiamo arrivare alle otto.", en: "We have to arrive at eight." }, accept: ["to reach", "to get there", "arriving"], hint: "\"ah-ree-VAH-reh\" — past with essere, so the ending agrees: Marco è arrivato, Anna è arrivata, siamo arrivati. Arrivo! = coming!" },
        { id: "it-u14l2-partire", type: "vocab", front: "partire", reading: "partire", meaning: "to depart", example: { jp: "Marco è partito per Londra ieri.", en: "Marco left for London yesterday." }, drill: { jp: "Devo partire domani.", en: "I have to leave tomorrow." }, accept: ["to leave", "to set off", "departing"], hint: "\"par-TEE-reh\" — to leave on a journey (leaving a THING is lasciare). Past with essere: è partito, è partita." },
        { id: "it-u14l2-uscire", type: "vocab", front: "uscire", reading: "uscire", meaning: "to go out", example: { jp: "Sabato siamo usciti con gli amici.", en: "On Saturday we went out with our friends." }, drill: { jp: "Non voglio uscire oggi.", en: "I don't want to go out today." }, accept: ["to exit", "to get out", "going out"], hint: "\"oo-SHEE-reh\" — irregular: esco, esci, esce, usciamo, uscite, escono (the u turns to e when stressed). L'uscita = the exit." },
        { id: "it-u14l2-tornare", type: "vocab", front: "tornare", reading: "tornare", meaning: "to return", example: { jp: "Luca è tornato a casa alle dieci.", en: "Luca came home at ten." }, drill: { jp: "Voglio tornare a Roma.", en: "I want to go back to Rome." }, accept: ["to come back", "to go back", "returning"], hint: "\"tor-NAH-reh\" — both come back and go back. Past with essere: sono tornato, sono tornata." },
        { id: "it-u14l2-nascere", type: "vocab", front: "nascere", reading: "nascere", meaning: "to be born", example: { jp: "Sono nata a Napoli nel 1990.", en: "I was born in Naples in 1990." }, drill: { jp: "Il bambino deve nascere a maggio.", en: "The baby is due in May." }, accept: ["born", "being born", "to come into the world"], hint: "\"NAH-sheh-reh\" — sc before e is sh; stress on the first syllable. Italian is born in the past tense: sono nato (a man), sono nata (a woman)." },
      ],
    },
    // Lesson 3: more essere verbs — staying, going in, up, down, falling, dying.
    {
      id: "it-u14l3",
      unit: 14,
      lesson: 3,
      title: "Sono restata",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Tell a short story in the past with essere verbs — siamo entrati, sono scesa, è caduta — making each ending agree.",
      items: [
        { id: "it-u14l3-restare", type: "vocab", front: "restare", reading: "restare", meaning: "to remain", example: { jp: "Ieri sono restata a casa con il cane.", en: "Yesterday I stayed at home with the dog." }, drill: { jp: "Posso restare qui.", en: "I can stay here." }, accept: ["to stay", "remaining", "to be left"], hint: "\"res-TAH-reh\" — past with essere: sono restato, sono restata. Rimanere means the same." },
        { id: "it-u14l3-entrare", type: "vocab", front: "entrare", reading: "entrare", meaning: "to enter", example: { jp: "Siamo entrati in chiesa: è molto bella.", en: "We went into the church: it's very beautiful." }, drill: { jp: "Non possiamo entrare oggi.", en: "We can't go in today." }, accept: ["to go in", "to come in", "entering"], hint: "\"en-TRAH-reh\" — with in, never a: entro in casa, nel bar. Past with essere: siamo entrati. Avanti! = come in!" },
        { id: "it-u14l3-salire", type: "vocab", front: "salire", reading: "salire", meaning: "to go up", example: { jp: "Marco è salito sul taxi.", en: "Marco got into the taxi." }, drill: { jp: "Devo salire a piedi.", en: "I have to walk up." }, accept: ["to climb", "to get on", "to come up", "going up"], hint: "\"sah-LEE-reh\" — irregular: salgo, sali, sale, saliamo, salite, salgono. Up the stairs AND onto transport: salire sul treno. Past with essere." },
        { id: "it-u14l3-scendere", type: "vocab", front: "scendere", reading: "scendere", meaning: "to go down", example: { jp: "Sono scesa dal taxi vicino alla stazione.", en: "I got out of the taxi near the station." }, drill: { jp: "Dobbiamo scendere qui.", en: "We have to get off here." }, accept: ["to get off", "to come down", "to descend", "going down"], hint: "\"SHEN-deh-reh\" — sc before e is sh; stress on the first syllable. Irregular past: sono sceso, sono scesa." },
        { id: "it-u14l3-cadere", type: "vocab", front: "cadere", reading: "cadere", meaning: "to fall", example: { jp: "La nonna è caduta per strada.", en: "Grandma fell in the street." }, drill: { jp: "È facile cadere sulla neve.", en: "It's easy to fall on the snow." }, accept: ["to fall down", "to drop", "falling"], hint: "\"kah-DEH-reh\" — stress on -de-. Past with essere: è caduto, è caduta. Dropping a thing is far cadere (make fall)." },
        { id: "it-u14l3-morire", type: "vocab", front: "morire", reading: "morire", meaning: "to die", example: { jp: "Il nonno è morto l'anno scorso.", en: "Grandpa died last year." }, drill: { jp: "Questo gelato mi piace da morire.", en: "I love this ice cream to death." }, accept: ["dying", "to pass away", "to perish"], hint: "\"moh-REE-reh\" — irregular: muoio, muori, muore. Past with essere and an irregular participle: è morto, è morta. Da morire = like crazy: mi piace da morire." },
      ],
    },
    // Lesson 4: adjectives of state, which agree like participles.
    {
      id: "it-u14l4",
      unit: 14,
      lesson: 4,
      title: "Stanco o contento?",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Say how people feel and why — Giulia è stanca perché ha lavorato molto — with the adjective agreeing, and say what has just happened.",
      items: [
        { id: "it-u14l4-stanco", type: "vocab", front: "stanco", reading: "stanco", meaning: "tired", example: { jp: "Giulia è stanca perché ha lavorato molto.", en: "Giulia is tired because she worked a lot." }, drill: { jp: "Il nonno è molto stanco.", en: "Grandpa is very tired." }, accept: ["weary", "worn out", "exhausted"], hint: "\"STAHN-koh\" — agrees: stanco, stanca, and in the plural stanchi, stanche (the h keeps the hard k)." },
        { id: "it-u14l4-contento", type: "vocab", front: "contento", reading: "contento", meaning: "pleased", example: { jp: "Le ragazze sono contente della casa nuova.", en: "The girls are pleased with the new house." }, drill: { jp: "Il cameriere non è contento.", en: "The waiter isn't pleased." }, accept: ["glad", "content", "satisfied"], hint: "\"kon-TEN-toh\" — pleased, glad, satisfied (contento di = pleased with). Agrees: contenta, contenti, contente. Lighter than felice." },
        { id: "it-u14l4-felice", type: "vocab", front: "felice", reading: "felice", meaning: "happy", example: { jp: "Anna e Marco sono felici: è nata la bambina!", en: "Anna and Marco are happy: their baby girl has been born!" }, drill: { jp: "Il bambino è felice.", en: "The child is happy." }, accept: ["joyful", "cheerful", "delighted"], hint: "\"feh-LEE-cheh\" — an -e adjective: one form for both genders, plural felici. Felice anno nuovo! = Happy New Year!" },
        { id: "it-u14l4-triste", type: "vocab", front: "triste", reading: "triste", meaning: "sad", example: { jp: "Luca è triste perché Giulia è partita.", en: "Luca is sad because Giulia has left." }, drill: { jp: "Il cane è triste oggi.", en: "The dog is sad today." }, accept: ["unhappy", "down", "gloomy"], hint: "\"TREES-teh\" — like felice, an -e adjective: un ragazzo triste, una ragazza triste, plural tristi." },
        { id: "it-u14l4-pronto", type: "vocab", front: "pronto", reading: "pronto", meaning: "ready", example: { jp: "Siete pronti? Il taxi è qui.", en: "Are you ready? The taxi's here." }, drill: { jp: "Il pranzo è pronto.", en: "Lunch is ready." }, accept: ["prepared", "all set", "good to go"], hint: "\"PRON-toh\" — agrees: pronta, pronti, pronte. Italians answer the phone with Pronto? — \"ready?\"." },
        { id: "it-u14l4-appena", type: "vocab", front: "appena", reading: "appena", meaning: "just", example: { jp: "Sono appena arrivata a casa.", en: "I've just got home." }, drill: { jp: "Abbiamo appena finito.", en: "We've just finished." }, accept: ["only just", "barely", "as soon as", "hardly"], hint: "\"ahp-PEH-na\" — hold the pp. \"Just now\" sits between the two parts of the past: ho appena mangiato. Also \"as soon as\": appena arrivo." },
      ],
    },
  ],
};
