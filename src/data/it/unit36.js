// IT Unit 36 — Frasi collegate (slot: grammar-4) — A2
// Grammar 4: two clauses in one sentence, joined by the word being taught.
// L1 relatives — che is an A1 front (u12) and is used freely; cui after a
// preposition, ciò che, ecco + a relative, and the -unque words kept to their
// indicative uses (chiunque/ovunque + subjunctive waits for B1). L2 clauses of time,
// cause and concession. L3 the markers that choose the IMPERFETTO (scene, habit) or
// the PASSATO PROSSIMO (the event that breaks in) — the imperfetto is first USED
// here; u38 drills it. L4 verb + di/a + infinitive. prima di + inf stays in examples.
export const IT_UNIT36 = {
  id: "it-u36",
  lang: "it",
  title: "Frasi collegate",
  order: 36,
  stage: "a2",
  lessons: [
    // Lesson 1: relative clauses — che, cui, ciò che, and the -unque words.
    {
      id: "it-u36l1",
      unit: 36,
      lesson: 1,
      title: "Che e cui",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Join two sentences with a relative — il libro che cercavo, la città in cui abito, ciò che dici — and point things out with ecco.",
      items: [
        { id: "it-u36l1-ecco", type: "vocab", front: "ecco", reading: "ecco", meaning: "here is", example: { jp: "Ecco il libro che cercavo!", en: "Here's the book I was looking for!" }, drill: { jp: "Ecco la ragazza che lavora qui.", en: "Here's the girl who works here." }, accept: ["here are", "here you are", "there you go", "look"], hint: "\"EK-koh\" — hold the kk. It points at something in front of you, and a che clause often follows: ecco la casa che ho comprato. Pronouns glue on: eccolo! = here it is!" },
        { id: "it-u36l1-cui", type: "vocab", front: "cui", reading: "cui", meaning: "whom", example: { jp: "La ragazza con cui parlavo è la sorella di Marco.", en: "The girl I was talking to is Marco's sister." }, drill: { jp: "La città in cui abito è piccola.", en: "The city I live in is small." }, accept: ["which", "who", "that (after a preposition)"], hint: "\"KOO-ee\" — stress on the u. Che cannot follow a preposition, so after con, in, per, di Italian switches to cui: la casa in cui abito. It never changes for gender or number." },
        { id: "it-u36l1-cioche", type: "vocab", front: "ciò che", reading: "cioche", meaning: "the thing that", example: { jp: "Non ho capito ciò che diceva Marco.", en: "I didn't understand what Marco was saying." }, drill: { jp: "Ciò che dici è importante.", en: "What you're saying is important." }, accept: ["what", "that which", "the thing which"], hint: "\"CHOH keh\" — ciò carries the accent. Tutto ciò che = everything that. In speech people often say quello che instead." },
        { id: "it-u36l1-chiunque", type: "vocab", front: "chiunque", reading: "chiunque", meaning: "whoever", example: { jp: "Lo può fare chiunque, perché è molto facile.", en: "Anyone can do it, because it's very easy." }, drill: { jp: "Chiunque può imparare l'italiano.", en: "Anyone can learn Italian." }, accept: ["anyone", "anybody", "whoever it is"], hint: "\"kee-OON-kweh\" — stress on the u. As a subject it means anyone: chiunque può farlo. Opening a clause (whoever calls…) it takes the subjunctive — that comes at B1." },
        { id: "it-u36l1-ovunque", type: "vocab", front: "ovunque", reading: "ovunque", meaning: "wherever", example: { jp: "Ho cercato le chiavi ovunque, ma non le trovo.", en: "I've looked for the keys everywhere, but I can't find them." }, drill: { jp: "In estate c'è gente ovunque.", en: "In summer there are people everywhere." }, accept: ["everywhere", "anywhere", "all over"], hint: "\"oh-VOON-kweh\" — stress on the u. Alone it means everywhere: ci sono turisti ovunque. Opening a clause (wherever you go) it takes the subjunctive, which comes at B1." },
        { id: "it-u36l1-qualunque", type: "vocab", front: "qualunque", reading: "qualunque", meaning: "whatever", example: { jp: "Mi va bene qualunque giorno, ma non il lunedì.", en: "Any day is fine with me, but not Monday." }, drill: { jp: "Posso mangiare qualunque cosa.", en: "I can eat anything." }, accept: ["any", "whichever", "any at all"], hint: "\"kwa-LOON-kweh\" — stress on the u. Always before a SINGULAR noun, and it never changes: qualunque giorno, qualunque cosa. Same as qualsiasi." },
      ],
    },
    // Lesson 2: clauses of time, cause and concession.
    {
      id: "it-u36l2",
      unit: 36,
      lesson: 2,
      title: "Mentre e siccome",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Say what was going on while something else happened, and give a reason or a concession — siccome ero stanco…, anche se fa freddo…",
      items: [
        { id: "it-u36l2-mentre", type: "vocab", front: "mentre", reading: "mentre", meaning: "while", example: { jp: "Mentre cucinavo, Marco leggeva il giornale.", en: "While I was cooking, Marco was reading the paper." }, drill: { jp: "Ascolto la musica mentre lavoro.", en: "I listen to music while I work." }, accept: ["whilst", "as", "whereas"], hint: "\"MEN-treh\" — mentre + two imperfetti = two things in progress at once. Mentre + imperfetto, then a passato prossimo = something broke in: mentre dormivo, è arrivato Luca." },
        { id: "it-u36l2-finche", type: "vocab", front: "finché", reading: "finche", meaning: "as long as", example: { jp: "Finché c'è il sole, restiamo in spiaggia.", en: "As long as the sun's out, we'll stay on the beach." }, drill: { jp: "Aspetto finché non arrivi.", en: "I'll wait until you arrive." }, accept: ["until", "till", "so long as"], hint: "\"feen-KEH\" — closed é, like perché. Finché = as long as; finché non = until: aspetto finché non arrivi. That non is not a negative." },
        { id: "it-u36l2-nonappena", type: "vocab", front: "non appena", reading: "nonappena", meaning: "as soon as", example: { jp: "Non appena è arrivato a casa, è andato a letto.", en: "As soon as he got home, he went to bed." }, drill: { jp: "Chiamo Luca non appena arrivo.", en: "I'll call Luca as soon as I arrive." }, accept: ["once", "the moment", "right after"], hint: "\"non ap-PEH-na\" — appena (u14) is \"just\"; non appena is \"as soon as\". The non is not a negative — appena alone means the same: appena arrivo, ti chiamo." },
        { id: "it-u36l2-siccome", type: "vocab", front: "siccome", reading: "siccome", meaning: "since", example: { jp: "Siccome ero stanco, sono restato a casa.", en: "Since I was tired, I stayed at home." }, drill: { jp: "Siccome è tardi prendo un taxi.", en: "Since it's late I'll take a taxi." }, accept: ["as", "because", "seeing that"], hint: "\"seek-KOH-meh\" — hold the cc. It opens the sentence, BEFORE the main clause: siccome piove, resto a casa. Perché gives a reason too, but after the main clause." },
        { id: "it-u36l2-anchese", type: "vocab", front: "anche se", reading: "anchese", meaning: "even if", example: { jp: "Anche se era stanca, Giulia è uscita con gli amici.", en: "Even though she was tired, Giulia went out with her friends." }, drill: { jp: "Esco anche se fa freddo.", en: "I'm going out even if it's cold." }, accept: ["even though", "although", "though"], hint: "\"AHN-keh seh\" — anche (also) + se (if). It takes the ordinary indicative: anche se piove, esco." },
        { id: "it-u36l2-datoche", type: "vocab", front: "dato che", reading: "datoche", meaning: "given that", example: { jp: "Dato che il treno era in ritardo, abbiamo preso un taxi.", en: "Given that the train was late, we took a taxi." }, drill: { jp: "Dato che sei qui mangiamo insieme.", en: "Since you're here, let's eat together." }, accept: ["since", "seeing as", "considering that"], hint: "\"DAH-toh keh\" — literally \"given that\", from dare. A touch more formal than siccome and, like it, usually first: dato che sei qui, aiutami." },
      ],
    },
    // Lesson 3: telling a story — the scene in the imperfetto, the event in the
    // passato prossimo, and the little words that choose between them.
    {
      id: "it-u36l3",
      unit: 36,
      lesson: 3,
      title: "C'era una volta",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Tell a short story about the past — set the scene in the imperfetto (da bambino, intanto) and drop in the event with the passato prossimo (all'improvviso, a un certo punto).",
      items: [
        { id: "it-u36l3-lavolta", type: "vocab", front: "la volta", reading: "lavolta", meaning: "occasion", example: { jp: "C'era una volta una bambina che abitava vicino al bosco.", en: "Once upon a time there was a little girl who lived near the woods." }, drill: { jp: "La volta scorsa ho vinto io.", en: "Last time I won." }, accept: ["time (one occasion)", "turn", "instance"], hint: "\"VOL-ta\" — a time as in once, twice: una volta, due volte, la prima volta. Not clock time (l'ora) or time passing (il tempo). C'era una volta = once upon a time." },
        { id: "it-u36l3-dabambino", type: "vocab", front: "da bambino", reading: "dabambino", meaning: "as a child", example: { jp: "Da bambino abitavo in campagna e andavo a scuola in bicicletta.", en: "As a child I lived in the country and went to school by bike." }, drill: { jp: "Da bambino giocavo a calcio.", en: "As a child I played football." }, accept: ["when I was a child", "as a kid", "when I was little"], hint: "\"da bam-BEE-no\" — it agrees: da bambina for a girl, da bambini for a group. It sets a past habit, so the verb is imperfetto: da bambino giocavo." },
        { id: "it-u36l3-allimprovviso", type: "vocab", front: "all'improvviso", reading: "allimprovviso", meaning: "suddenly", example: { jp: "Camminavamo nel parco quando all'improvviso è arrivato un temporale.", en: "We were walking in the park when suddenly a storm came." }, drill: { jp: "All'improvviso Marco è caduto.", en: "Suddenly Marco fell." }, accept: ["all of a sudden", "unexpectedly", "out of nowhere"], hint: "\"al-lim-prov-VEE-zo\" — single s between vowels is a z. It brings in the event that breaks the scene, so its verb is passato prossimo: dormivo quando all'improvviso è suonato il telefono." },
        { id: "it-u36l3-auncertopunto", type: "vocab", front: "a un certo punto", reading: "auncertopunto", meaning: "at one point", example: { jp: "Guardavamo il film e a un certo punto Luca si è addormentato.", en: "We were watching the film and at one point Luca fell asleep." }, drill: { jp: "A un certo punto sono uscito.", en: "At one point I went out." }, accept: ["at some point", "at a certain point", "at a given moment"], hint: "\"a oon CHER-toh POON-toh\" — certo = certain, punto = point. Like all'improvviso, it brings in an event: passato prossimo." },
        { id: "it-u36l3-intanto", type: "vocab", front: "intanto", reading: "intanto", meaning: "meanwhile", example: { jp: "Io cucinavo e intanto i bambini giocavano in giardino.", en: "I was cooking and meanwhile the children were playing in the garden." }, drill: { jp: "Intanto Marco leggeva il giornale.", en: "Meanwhile Marco was reading the paper." }, accept: ["in the meantime", "meantime", "for now"], hint: "\"een-TAHN-toh\" — two scenes running at once, so both verbs are imperfetto. Also \"for now\": intanto mangiamo = let's eat for now." },
        { id: "it-u36l3-ilricordo", type: "vocab", front: "il ricordo", reading: "ilricordo", meaning: "memory", example: { jp: "Ho un bel ricordo di quell'estate: eravamo sempre al mare.", en: "I have a lovely memory of that summer: we were always at the seaside." }, drill: { jp: "Questo è il ricordo più bello.", en: "This is the loveliest memory." }, accept: ["recollection", "souvenir", "keepsake"], hint: "\"ree-KOR-doh\" — from ricordare. A memory of something, and also a souvenir you bring home. Memory as a faculty is la memoria." },
      ],
    },
    // Lesson 4: verbs that hook a second verb with di or a.
    {
      id: "it-u36l4",
      unit: 36,
      lesson: 4,
      title: "Decidere di",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Chain two verbs with the right little word — ho deciso di restare, non riesco a dormire, ho smesso di lavorare, continuo a studiare.",
      items: [
        { id: "it-u36l4-decidere", type: "vocab", front: "decidere", reading: "decidere", meaning: "to decide", example: { jp: "Siccome il tempo era brutto, abbiamo deciso di restare a casa.", en: "Since the weather was bad, we decided to stay at home." }, drill: { jp: "Devo decidere entro domani.", en: "I have to decide by tomorrow." }, accept: ["to make up one's mind", "to choose", "to settle"], hint: "\"deh-CHEE-deh-reh\" — stress on CHEE. decidere DI + infinitive: ho deciso di partire. Past participle deciso." },
        { id: "it-u36l4-riuscire", type: "vocab", front: "riuscire", reading: "riuscire", meaning: "to manage", example: { jp: "Ieri sera non sono riuscito a dormire perché ero preoccupato.", en: "Last night I couldn't get to sleep because I was worried." }, drill: { jp: "Voglio riuscire a capire tutto.", en: "I want to manage to understand everything." }, accept: ["to succeed", "to be able", "to pull off"], hint: "\"ree-oo-SHEE-reh\" — conjugates like uscire: riesco, riesci, riesce. riuscire A + infinitive, and essere in the past: sono riuscito a finire." },
        { id: "it-u36l4-smettere", type: "vocab", front: "smettere", reading: "smettere", meaning: "to stop doing", example: { jp: "Mio padre ha smesso di lavorare quando era ancora giovane.", en: "My father stopped working when he was still young." }, drill: { jp: "Devi smettere di guardare il telefono.", en: "You have to stop looking at your phone." }, accept: ["to quit", "to give up", "to cease"], hint: "\"ZMET-teh-reh\" — s before m sounds like z. smettere DI + infinitive; past participle smesso. Smettila! = cut it out!" },
        { id: "it-u36l4-continuare", type: "vocab", front: "continuare", reading: "continuare", meaning: "to carry on", example: { jp: "Anche se era stanco, Luca ha continuato a lavorare fino a tardi.", en: "Even though he was tired, Luca carried on working until late." }, drill: { jp: "Voglio continuare a studiare.", en: "I want to carry on studying." }, accept: ["to continue", "to keep on", "to go on"], hint: "\"kon-tee-NWAH-reh\" — continuare A + infinitive: continuo a leggere. In the present the stress jumps back: con-TEE-nuo." },
        { id: "it-u36l4-sperare", type: "vocab", front: "sperare", reading: "sperare", meaning: "to hope", example: { jp: "Spero di trovare un lavoro che mi piace.", en: "I hope to find a job I like." }, drill: { jp: "Continuo a sperare di vincere.", en: "I keep hoping to win." }, accept: ["to hope for", "to hope that", "to be hopeful"], hint: "\"speh-RAH-reh\" — same subject: spero DI + infinitive (spero di vincere). Spero di sì = I hope so. With a new subject it takes che + subjunctive (B1)." },
        { id: "it-u36l4-evitare", type: "vocab", front: "evitare", reading: "evitare", meaning: "to avoid", example: { jp: "Evito di bere caffè la sera, perché poi non dormo.", en: "I avoid drinking coffee in the evening, because then I don't sleep." }, drill: { jp: "Voglio evitare la coda.", en: "I want to avoid the queue." }, accept: ["to steer clear of", "to stay away from", "to prevent"], hint: "\"eh-vee-TAH-reh\" — stress on TAH. A noun or DI + infinitive: evito la coda, evito di uscire." },
      ],
    },
  ],
};
