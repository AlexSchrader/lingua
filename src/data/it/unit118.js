// IT Unit 118 — Avverbi di modo (slot: coverage) — B2
// Coverage: adverbs of manner the -mente cards of A2–B1 never reached — intent
// (volutamente, involontariamente), tone (bruscamente, seccamente, con calma),
// recurrence and time (ripetutamente, temporaneamente, definitivamente) and the
// speaker's judgement (giustamente, malvolentieri, a malapena, rispettivamente).
// Relies on B1 u59 gradualmente, u71 -mente set, u43 volentieri, u49 apposta.
// False friends flagged in hints: accuratamente, definitivamente, rispettivamente.
export const IT_UNIT118 = {
  id: "it-u118",
  lang: "it",
  title: "Avverbi di modo",
  order: 118,
  stage: "b2",
  lessons: [
    {
      id: "it-u118l1",
      unit: 118,
      lesson: 1,
      title: "Di proposito",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Say whether someone acted on purpose or by accident, carefully or in a rush, and argue how much that changes their responsibility.",
      items: [
        { id: "it-u118l1-volutamente", type: "vocab", front: "volutamente", reading: "volutamente", meaning: "deliberately", example: { jp: "Ha scelto volutamente parole vaghe, perché non voleva prendere posizione.", en: "He deliberately chose vague words, because he didn't want to take a stand." }, drill: { jp: "Ha ignorato volutamente la mia domanda", en: "She deliberately ignored my question" }, accept: ["on purpose", "intentionally", "purposely", "wilfully"], hint: "\"vo-loo-ta-MEN-teh\" — from voluto, the participle of volere: literally 'in a wanted way'. More formal than apposta (u49)." },
        { id: "it-u118l1-involontariamente", type: "vocab", front: "involontariamente", reading: "involontariamente", meaning: "unintentionally", example: { jp: "Se ti ho offeso, l'ho fatto involontariamente, quindi non prendertela.", en: "If I offended you, I did it unintentionally, so don't take it badly." }, drill: { jp: "Ha cancellato involontariamente il messaggio", en: "He deleted the message by mistake" }, accept: ["involuntarily", "inadvertently", "accidentally", "by mistake"], hint: "\"een-vo-lon-ta-rya-MEN-teh\" — seven syllables, stress on MEN like every -mente adverb. The opposite of volontariamente." },
        { id: "it-u118l1-accuratamente", type: "vocab", front: "accuratamente", reading: "accuratamente", meaning: "carefully", example: { jp: "Ho letto accuratamente il contratto prima di accettare l'offerta, perché non volevo sorprese.", en: "I read the contract carefully before accepting the offer, because I didn't want any surprises." }, drill: { jp: "Pulisci accuratamente il pavimento della cucina", en: "Clean the kitchen floor thoroughly" }, accept: ["thoroughly", "meticulously", "painstakingly", "with care"], hint: "\"ak-koo-ra-ta-MEN-teh\" — mainly a false friend: it means carefully, thoroughly — usually not 'accurately' (that is con precisione, esattamente)." },
        { id: "it-u118l1-faticosamente", type: "vocab", front: "faticosamente", reading: "faticosamente", meaning: "laboriously", example: { jp: "Siamo saliti faticosamente fino alla vetta, ma il paesaggio era così bello che abbiamo dimenticato la stanchezza.", en: "We climbed laboriously to the summit, but the landscape was so beautiful that we forgot how tired we were." }, drill: { jp: "Il vecchio camminava faticosamente verso casa", en: "The old man walked home with great effort" }, accept: ["with difficulty", "with great effort", "arduously", "painfully"], hint: "\"fa-tee-ko-za-MEN-teh\" — the s is z in the north, s in Tuscany and Rome: both correct. From la fatica, effort, toil: faticoso = hard-going, exhausting." },
        { id: "it-u118l1-frettolosamente", type: "vocab", front: "frettolosamente", reading: "frettolosamente", meaning: "hastily", example: { jp: "Ha preso la decisione frettolosamente, e adesso se ne pente.", en: "She made the decision hastily, and now she regrets it." }, drill: { jp: "Abbiamo mangiato frettolosamente in piedi", en: "We ate hurriedly standing up" }, accept: ["hurriedly", "in a hurry", "in haste", "rashly"], hint: "\"fret-to-lo-za-MEN-teh\" — from la fretta (avere fretta, u81). Usually a criticism: done too fast to be done well." },
        { id: "it-u118l1-istintivamente", type: "vocab", front: "istintivamente", reading: "istintivamente", meaning: "instinctively", example: { jp: "Quando ho sentito il rumore, mi sono voltato istintivamente, anche se non c'era nessuno.", en: "When I heard the noise I instinctively turned round, even though there was nobody there." }, drill: { jp: "Ha frenato istintivamente davanti al pedone", en: "He braked instinctively in front of the pedestrian" }, accept: ["by instinct", "intuitively", "automatically", "without thinking"], hint: "\"ee-steen-tee-va-MEN-teh\" — Italian drops the n of English 'instinct': l'istinto (masculine)." },
      ],
    },
    {
      id: "it-u118l2",
      unit: 118,
      lesson: 2,
      title: "Con quale tono",
      cefr: "B2",
      dominantMode: "recognize",
      canDo: "Report not just what someone said but how they said it — curtly, gently, ironically, under their breath — and read what that tone meant.",
      items: [
        { id: "it-u118l2-bruscamente", type: "vocab", front: "bruscamente", reading: "bruscamente", meaning: "abruptly", example: { jp: "Mi ha risposto bruscamente, perciò ho capito che non era il momento di insistere.", en: "He answered me abruptly, so I understood it wasn't the moment to insist." }, drill: { jp: "Il treno si è fermato bruscamente.", en: "The train stopped abruptly." }, accept: ["brusquely", "sharply", "suddenly", "harshly"], hint: "\"broo-ska-MEN-teh\" — sc before a is a plain sk. Brusco covers both a rough tone and a sudden stop." },
        { id: "it-u118l2-dolcemente", type: "vocab", front: "dolcemente", reading: "dolcemente", meaning: "gently", example: { jp: "Ha parlato dolcemente al bambino finché non ha smesso di piangere.", en: "She spoke gently to the child until he stopped crying." }, drill: { jp: "La nonna cantava dolcemente una canzone", en: "Grandma was softly singing a song" }, accept: ["sweetly", "tenderly", "lightly"], hint: "\"dol-cheh-MEN-teh\" — from dolce (u48), sweet: -e adjectives simply add -mente. Gentle in voice and in touch." },
        { id: "it-u118l2-sommessamente", type: "vocab", front: "sommessamente", reading: "sommessamente", meaning: "softly", example: { jp: "Parlavano sommessamente in fondo alla stanza, perché il concerto era già cominciato.", en: "They were talking softly at the back of the room, because the concert had already begun." }, drill: { jp: "Ha protestato sommessamente ma nessuno l'ha ascoltato", en: "He protested quietly but nobody listened to him" }, accept: ["quietly", "in a low voice", "in hushed tones", "under one's breath"], hint: "\"som-mes-sa-MEN-teh\" — double m, double s. From sommesso, low and subdued: a voice, a protest, a laugh." },
        { id: "it-u118l2-ironicamente", type: "vocab", front: "ironicamente", reading: "ironicamente", meaning: "ironically", example: { jp: "Ha definito la riunione utilissima, ma parlava ironicamente, visto che non avevamo deciso niente.", en: "He called the meeting extremely useful, but he was being ironic, given that we hadn't decided anything." }, drill: { jp: "Ha sorriso ironicamente al suo capo", en: "She smiled ironically at her boss" }, accept: ["sarcastically", "mockingly", "wryly", "with irony"], hint: "\"ee-ro-nee-ka-MEN-teh\" — ironico is stressed on RO, the adverb on MEN. Also 'as irony would have it': Ironicamente, …" },
        { id: "it-u118l2-seccamente", type: "vocab", front: "seccamente", reading: "seccamente", meaning: "curtly", example: { jp: "Quando gli ho chiesto un giorno libero, mi ha risposto seccamente di no.", en: "When I asked him for a day off, he curtly said no." }, drill: { jp: "Il capo ha rifiutato seccamente la proposta", en: "The boss flatly turned down the proposal" }, accept: ["dryly", "bluntly", "tersely", "flatly"], hint: "\"sek-ka-MEN-teh\" — double k sound. From secco, dry: a curt refusal is un no secco." },
        { id: "it-u118l2-concalma", type: "vocab", front: "con calma", reading: "concalma", meaning: "calmly", example: { jp: "Fai con calma, perché il treno parte solo tra un'ora.", en: "Take your time, because the train only leaves in an hour." }, drill: { jp: "Ne parliamo con calma domani", en: "We'll talk about it calmly tomorrow" }, accept: ["unhurriedly", "without hurrying", "take your time", "in a relaxed way"], hint: "\"kon KAL-ma\" — la calma is feminine. Fai con calma! = take your time! Far more common than calmamente." },
      ],
    },
    {
      id: "it-u118l3",
      unit: 118,
      lesson: 3,
      title: "Pian piano",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Describe how a situation developed over time — steadily, repeatedly, all at once, only for now or for good.",
      items: [
        { id: "it-u118l3-progressivamente", type: "vocab", front: "progressivamente", reading: "progressivamente", meaning: "progressively", example: { jp: "I prezzi sono aumentati progressivamente, finché molte famiglie non sono più riuscite a pagare l'affitto.", en: "Prices rose steadily, until many families could no longer pay the rent." }, drill: { jp: "La situazione è peggiorata progressivamente", en: "The situation got progressively worse" }, accept: ["step by step", "increasingly", "steadily", "by degrees"], hint: "\"pro-gres-see-va-MEN-teh\" — double s. Close to gradualmente (u59), but it stresses steady growth: aumentare progressivamente." },
        { id: "it-u118l3-regolarmente", type: "vocab", front: "regolarmente", reading: "regolarmente", meaning: "regularly", example: { jp: "Se ti alleni regolarmente, vedrai i risultati nel giro di qualche mese.", en: "If you train regularly, you'll see results within a few months." }, drill: { jp: "Pago regolarmente le bollette", en: "I pay the bills regularly" }, accept: ["routinely", "on a regular basis", "habitually", "duly"], hint: "\"reh-go-lar-MEN-teh\" — -le and -re adjectives drop their e: regolare → regolarmente. Also 'duly, by the rules': regolarmente iscritto." },
        { id: "it-u118l3-ripetutamente", type: "vocab", front: "ripetutamente", reading: "ripetutamente", meaning: "repeatedly", example: { jp: "L'avevo avvisato ripetutamente, eppure ha continuato a fare lo stesso errore.", en: "I had warned him repeatedly, and yet he kept making the same mistake." }, drill: { jp: "Ti ho chiamato ripetutamente ieri sera", en: "I called you over and over last night" }, accept: ["again and again", "over and over", "time and again", "several times"], hint: "\"ree-peh-too-ta-MEN-teh\" — from ripetuto, the participle of ripetere (u47). Often part of a complaint." },
        { id: "it-u118l3-contemporaneamente", type: "vocab", front: "contemporaneamente", reading: "contemporaneamente", meaning: "simultaneously", example: { jp: "Non riesco a lavorare e a studiare contemporaneamente, quindi ho deciso di finire prima gli esami.", en: "I can't work and study at the same time, so I've decided to finish my exams first." }, drill: { jp: "Le due squadre sono arrivate contemporaneamente", en: "The two teams arrived at the same time" }, accept: ["at the same time", "concurrently", "at once", "in parallel"], hint: "\"kon-tem-po-ra-neh-a-MEN-teh\" — eight syllables. From contemporaneo, which means both 'simultaneous' and 'contemporary'." },
        { id: "it-u118l3-temporaneamente", type: "vocab", front: "temporaneamente", reading: "temporaneamente", meaning: "temporarily", example: { jp: "Il museo è chiuso temporaneamente perché stanno riparando il tetto, ma aprirà di nuovo a maggio.", en: "The museum is temporarily closed because they're repairing the roof, but it will reopen in May." }, drill: { jp: "Vivo temporaneamente a casa dei miei genitori", en: "I'm living at my parents' for the time being" }, accept: ["for the time being", "for now", "provisionally", "for a while"], hint: "\"tem-po-ra-neh-a-MEN-teh\" — don't mix it up with contemporaneamente. On shop doors: chiuso temporaneamente." },
        { id: "it-u118l3-definitivamente", type: "vocab", front: "definitivamente", reading: "definitivamente", meaning: "for good", example: { jp: "Dopo vent'anni a Londra è tornato definitivamente in Italia, perché voleva stare vicino ai suoi genitori.", en: "After twenty years in London he came back to Italy for good, because he wanted to be near his parents." }, drill: { jp: "Ha smesso definitivamente di fumare", en: "He has quit smoking for good" }, accept: ["permanently", "definitively", "once and for all", "for ever"], hint: "\"deh-fee-nee-tee-va-MEN-teh\" — a false friend: NOT 'definitely' (that is sicuramente, senz'altro). It means for good, conclusively — like definitivo (u116)." },
      ],
    },
    {
      id: "it-u118l4",
      unit: 118,
      lesson: 4,
      title: "A malapena",
      cefr: "B2",
      dominantMode: "recognize",
      canDo: "Pass judgement on how something was done — rightly, unfairly, grudgingly, only just — and pair two lists item by item with rispettivamente.",
      items: [
        { id: "it-u118l4-giustamente", type: "vocab", front: "giustamente", reading: "giustamente", meaning: "rightly", example: { jp: "Come ha giustamente osservato il professore, i dati non bastano se mancano le fonti.", en: "As the professor rightly pointed out, data isn't enough if the sources are missing." }, drill: { jp: "Si è giustamente lamentata del servizio", en: "She rightly complained about the service" }, accept: ["justly", "fairly", "correctly", "with good reason"], hint: "\"joo-sta-MEN-teh\" — from giusto (u48). Often a nod to someone else's point: come hai giustamente detto… = as you rightly said…" },
        { id: "it-u118l4-ingiustamente", type: "vocab", front: "ingiustamente", reading: "ingiustamente", meaning: "unjustly", example: { jp: "È stato condannato ingiustamente, e ci sono voluti tre anni prima che un giudice lo assolvesse.", en: "He was unjustly convicted, and it took three years before a judge acquitted him." }, drill: { jp: "Mi sento trattato ingiustamente", en: "I feel I've been treated unfairly" }, accept: ["unfairly", "wrongly", "wrongfully", "undeservedly"], hint: "\"een-joo-sta-MEN-teh\" — in- + giustamente. Accusato ingiustamente = wrongly accused." },
        { id: "it-u118l4-opportunamente", type: "vocab", front: "opportunamente", reading: "opportunamente", meaning: "appropriately", example: { jp: "Se il modulo non è opportunamente compilato, l'ufficio non può accettare la richiesta.", en: "If the form isn't duly filled in, the office can't accept the application." }, drill: { jp: "Ha risposto opportunamente alla critica", en: "She responded appropriately to the criticism" }, accept: ["suitably", "duly", "fittingly", "as appropriate"], hint: "\"op-por-too-na-MEN-teh\" — from opportuno, suitable, timely — not 'opportunistically'. A bureaucratic favourite: opportunamente compilato = duly completed." },
        { id: "it-u118l4-malvolentieri", type: "vocab", front: "malvolentieri", reading: "malvolentieri", meaning: "reluctantly", example: { jp: "Sono andato alla festa malvolentieri, ma alla fine mi sono divertito moltissimo.", en: "I went to the party reluctantly, but in the end I had a great time." }, drill: { jp: "Ha accettato malvolentieri di aiutarmi", en: "He grudgingly agreed to help me" }, accept: ["unwillingly", "grudgingly", "half-heartedly", "against my will"], hint: "\"mal-vo-len-TYEH-ree\" — the opposite of volentieri (u43), gladly. No -mente: one of the few manner adverbs without it." },
        { id: "it-u118l4-amalapena", type: "vocab", front: "a malapena", reading: "amalapena", meaning: "barely", example: { jp: "Era così stanco che riusciva a malapena a tenere gli occhi aperti.", en: "He was so tired that he could barely keep his eyes open." }, drill: { jp: "La sento a malapena", en: "I can barely hear her" }, accept: ["hardly", "scarcely", "only just", "just about"], hint: "\"a ma-la-PEH-na\" — from mala pena, 'bad effort'. Ci vedo a malapena = I can barely see." },
        { id: "it-u118l4-rispettivamente", type: "vocab", front: "rispettivamente", reading: "rispettivamente", meaning: "respectively", example: { jp: "Marco e Giulia lavorano rispettivamente a Milano e a Torino, quindi si vedono solo il fine settimana.", en: "Marco and Giulia work in Milan and Turin respectively, so they only see each other at weekends." }, drill: { jp: "Sono rispettivamente medico e avvocato", en: "They are a doctor and a lawyer respectively" }, accept: ["in that order", "in the order given", "correspondingly", "each in turn"], hint: "\"ree-spet-tee-va-MEN-teh\" — not 'respectfully' (that is rispettosamente). It pairs two lists in order, exactly as in English." },
      ],
    },
  ],
};
