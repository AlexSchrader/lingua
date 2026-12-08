// IT Unit 88 — Argomentare (slot: argument) — B2
// The machinery of an argument: a thesis and its premises, what you deduce from
// them, how persuasion works on a listener, conceding a point without giving up
// the case, and holding a position under fire. Relies on B1 u51 (opinione,
// ritenere, obiettare, persuadere, ammettere), u52 (causa/conseguenza), u69
// (benché, purché, congiuntivo after che) and the connectives of u29/u36/u80.
// Every example joins two clauses with the move it teaches. il ragionamento is
// not carded (no plan slot); argomentazione carries "the chain of reasoning".
export const IT_UNIT88 = {
  id: "it-u88",
  lang: "it",
  title: "Argomentare",
  order: 88,
  stage: "b2",
  lessons: [
    {
      id: "it-u88l1",
      unit: 88,
      lesson: 1,
      title: "La tesi",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Lay out an argument — state your thesis, name the premises it rests on and show what follows from them.",
      items: [
        { id: "it-u88l1-latesi", type: "vocab", front: "la tesi", reading: "latesi", meaning: "thesis", example: { jp: "La tesi del libro è che la povertà provoca la violenza, ma non tutti sono d'accordo.", en: "The book's thesis is that poverty causes violence, but not everyone agrees." }, drill: { jp: "Non condivido la tesi di Marco", en: "I don't share Marco's thesis" }, accept: ["claim", "contention", "dissertation", "main argument"], hint: "\"TEH-zee\" — feminine and invariable: la tesi, le tesi (like la crisi). La tesi di laurea = a degree dissertation." },
        { id: "it-u88l1-lapremessa", type: "vocab", front: "la premessa", reading: "lapremessa", meaning: "premise", example: { jp: "Se la premessa è falsa, anche la conclusione che ne deriva è sbagliata.", en: "If the premise is false, the conclusion that follows from it is wrong too." }, drill: { jp: "La premessa del discorso è chiara", en: "The premise of the speech is clear" }, accept: ["premiss", "assumption", "starting point", "preamble"], hint: "\"preh-MES-sa\" — hold the ss. From premettere, to put before. Also the preface of a book; fatta questa premessa = with that said." },
        { id: "it-u88l1-largomentazione", type: "vocab", front: "l'argomentazione", reading: "largomentazione", meaning: "line of argument", example: { jp: "La sua argomentazione è logica, però parte da una premessa che non condivido.", en: "His line of argument is logical, but it starts from a premise I don't share." }, drill: { jp: "L'argomentazione di Paolo è debole", en: "Paolo's line of argument is weak" }, accept: ["argumentation", "reasoning", "argument", "case"], hint: "\"ar-go-men-ta-TSYOH-neh\" — feminine: un'argomentazione. The whole chain of reasoning; l'argomento (u74) is only the topic." },
        { id: "it-u88l1-dedurre", type: "vocab", front: "dedurre", reading: "dedurre", meaning: "to deduce", example: { jp: "Dalla sua faccia deduco che non è d'accordo, anche se non l'ha detto.", en: "From his face I deduce that he doesn't agree, even though he hasn't said so." }, drill: { jp: "Non è facile dedurre la verità", en: "It isn't easy to deduce the truth" }, accept: ["to infer", "to conclude", "to work out", "to derive"], hint: "\"deh-DOOR-reh\" — a -durre verb like produrre and ridurre: deduco, deduci, past dedotto. Ne deduco che … = from this I conclude that …" },
        { id: "it-u88l1-pertinente", type: "vocab", front: "pertinente", reading: "pertinente", meaning: "pertinent", example: { jp: "La domanda è interessante, ma non è pertinente al tema di cui stiamo discutendo.", en: "The question is interesting, but it isn't pertinent to the topic we're discussing." }, drill: { jp: "Il tuo commento non è pertinente", en: "Your comment isn't pertinent" }, accept: ["to the point", "apposite", "on topic", "germane"], hint: "\"per-tee-NEN-teh\" — one form for both genders. Pertinente a = relevant to; in speech the opposite is fuori tema." },
        { id: "it-u88l1-infondato", type: "vocab", front: "infondato", reading: "infondato", meaning: "groundless", example: { jp: "La tua paura è infondata, perché i risultati mostrano che il progetto funziona.", en: "Your fear is groundless, because the results show that the project works." }, drill: { jp: "Questo pregiudizio è completamente infondato", en: "This prejudice is completely groundless" }, accept: ["unfounded", "baseless", "without foundation", "unjustified"], hint: "\"een-fon-DAH-toh\" — in- + fondato (founded): nothing built underneath it. Agrees: un'accusa infondata." },
      ],
    },
    {
      id: "it-u88l2",
      unit: 88,
      lesson: 2,
      title: "Persuadere",
      cefr: "B2",
      dominantMode: "recognize",
      canDo: "Spot how a speech persuades — what it plays on, what it stresses, what it slips in — and pick its argument apart.",
      items: [
        { id: "it-u88l2-laretorica", type: "vocab", front: "la retorica", reading: "laretorica", meaning: "rhetoric", example: { jp: "Il discorso del ministro era pieno di retorica, ma non diceva niente di concreto.", en: "The minister's speech was full of rhetoric, but it said nothing concrete." }, drill: { jp: "La retorica da sola non convince", en: "Rhetoric alone doesn't convince" }, accept: ["oratory", "empty words", "bombast", "the art of persuasion"], hint: "\"reh-TOH-ree-ka\" — stress on TO. Also the adjective retorico: una domanda retorica = a rhetorical question." },
        { id: "it-u88l2-persuasivo", type: "vocab", front: "persuasivo", reading: "persuasivo", meaning: "persuasive", example: { jp: "L'avvocato è stato così persuasivo che anche il giudice sembrava convinto.", en: "The lawyer was so persuasive that even the judge seemed convinced." }, drill: { jp: "Il suo discorso era molto persuasivo", en: "His speech was very persuasive" }, accept: ["compelling", "convincing", "cogent", "winning"], hint: "\"per-swah-ZEE-voh\" — from persuadere (u51); s between vowels is a z sound. Close to convincente, but persuasivo leans on the speaker's skill." },
        { id: "it-u88l2-farlevasu", type: "vocab", front: "far leva su", reading: "farlevasu", meaning: "to play on", example: { jp: "La pubblicità fa leva sulle nostre paure, così compriamo cose di cui non abbiamo bisogno.", en: "Advertising plays on our fears, so we buy things we don't need." }, drill: { jp: "È facile far leva su chi ha paura", en: "It's easy to play on people who are afraid" }, accept: ["to exploit", "to leverage", "to appeal to", "to work on"], hint: "\"far LEH-va soo\" — literally \"use as a lever on\". It conjugates on fare, and su fuses with the article: fa leva sulle emozioni." },
        { id: "it-u88l2-sottolineare", type: "vocab", front: "sottolineare", reading: "sottolineare", meaning: "to emphasise", example: { jp: "Il medico ha sottolineato che, senza una dieta equilibrata, la cura non basta.", en: "The doctor stressed that without a balanced diet the treatment isn't enough." }, drill: { jp: "Vorrei sottolineare un aspetto importante", en: "I'd like to stress one important aspect" }, accept: ["to stress", "to underline", "to highlight", "to emphasize"], hint: "\"sot-toh-lee-neh-AH-reh\" — literally to under-line, and it does both: underline a word, stress a point. Ci tengo a sottolineare che … = I want to stress that …" },
        { id: "it-u88l2-insinuare", type: "vocab", front: "insinuare", reading: "insinuare", meaning: "to insinuate", example: { jp: "Non lo dice direttamente, però insinua che il sindaco sapesse già tutto.", en: "He doesn't say it directly, but he insinuates that the mayor already knew everything." }, drill: { jp: "Cosa vuoi insinuare con questa frase", en: "What are you insinuating with that sentence" }, accept: ["to hint", "to imply", "to intimate", "to suggest slyly"], hint: "\"een-see-noo-AH-reh\" — the present stresses the second syllable: insìnuo, insìnua. Insinuare che + congiuntivo; the noun is un'insinuazione." },
        { id: "it-u88l2-smontare", type: "vocab", front: "smontare", reading: "smontare", meaning: "to pick apart", example: { jp: "In pochi minuti ha smontato la sua tesi, dimostrando che le premesse erano false.", en: "In a few minutes she picked his thesis apart, showing that the premises were false." }, drill: { jp: "È facile smontare questa tesi", en: "It's easy to pick this thesis apart" }, accept: ["to dismantle", "to take apart", "to demolish", "to tear apart"], hint: "\"zmon-TAH-reh\" — s before m is a z sound. Literally to take apart (a machine, a shelf); smontare un'argomentazione = to tear it down piece by piece." },
      ],
    },
    {
      id: "it-u88l3",
      unit: 88,
      lesson: 3,
      title: "Concedere un punto",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Concede part of the other side's case — admittedly, up to a point, partially — while keeping your own position standing.",
      items: [
        { id: "it-u88l3-epurveroche", type: "vocab", front: "è pur vero che", reading: "epurveroche", meaning: "admittedly", example: { jp: "È pur vero che il progetto costa molto, ma i vantaggi superano di gran lunga gli svantaggi.", en: "Admittedly the project costs a lot, but the advantages far outweigh the disadvantages." }, drill: { jp: "Però è pur vero che costa molto", en: "But admittedly it costs a lot" }, accept: ["granted", "it is true that", "true enough", "it must be said that"], hint: "\"eh poor VEH-roh keh\" — pur softens the concession: \"it is true, granted\". A ma always follows: è pur vero che …, ma …" },
        { id: "it-u88l3-finoauncertopunto", type: "vocab", front: "fino a un certo punto", reading: "finoauncertopunto", meaning: "up to a point", example: { jp: "Sono d'accordo con te fino a un certo punto, perché il problema è più complesso di così.", en: "I agree with you up to a point, because the problem is more complex than that." }, drill: { jp: "Hai ragione fino a un certo punto", en: "You're right up to a point" }, accept: ["to some extent", "to a certain extent", "only so far", "within limits"], hint: "\"FEE-noh ah oon CHER-toh POON-toh\" — the classic polite concession: grant the point, keep the rest. Literal too: fino a un certo punto della strada." },
        { id: "it-u88l3-parzialmente", type: "vocab", front: "parzialmente", reading: "parzialmente", meaning: "partially", example: { jp: "Hai parzialmente ragione, perché il metodo funziona, ma è troppo lento.", en: "You're partly right, because the method works, but it's too slow." }, drill: { jp: "Il problema è stato parzialmente risolto", en: "The problem has been partially solved" }, accept: ["partly", "in part", "not fully", "to some degree"], hint: "\"par-tsyal-MEN-teh\" — parziale (partial) + -mente. Opposite: completamente (u71). Careful: parziale also means biased — un giudice parziale." },
        { id: "it-u88l3-fermorestandoche", type: "vocab", front: "fermo restando che", reading: "fermorestandoche", meaning: "it being understood that", example: { jp: "Puoi lavorare da casa il venerdì, fermo restando che la riunione del lunedì è obbligatoria.", en: "You can work from home on Fridays, it being understood that the Monday meeting is compulsory." }, drill: { jp: "Va bene fermo restando che decidiamo insieme", en: "All right, on the understanding that we decide together" }, accept: ["on the understanding that", "with the proviso that", "granted that", "bearing in mind that"], hint: "\"FER-moh res-TAN-doh keh\" — literally \"remaining firm that\": it fixes a condition that does not move. Formal; frequent in contracts and meetings." },
        { id: "it-u88l3-lobiezione", type: "vocab", front: "l'obiezione", reading: "lobiezione", meaning: "objection", example: { jp: "Capisco la tua obiezione, ma non credo che cambi il risultato.", en: "I understand your objection, but I don't think it changes the result." }, drill: { jp: "L'obiezione di Sara è giusta", en: "Sara's objection is fair" }, accept: ["protest", "counterargument", "challenge", "demurral"], hint: "\"oh-byeh-TSYOH-neh\" — feminine: un'obiezione. The noun of obiettare (u51): fare un'obiezione = to raise an objection." },
        { id: "it-u88l3-laconcessione", type: "vocab", front: "la concessione", reading: "laconcessione", meaning: "concession", example: { jp: "Ho fatto una concessione sul prezzo, però sulla data non ho intenzione di cedere.", en: "I made a concession on the price, but on the date I have no intention of giving way." }, drill: { jp: "La concessione non cambia niente", en: "The concession changes nothing" }, accept: ["allowance", "grant", "yielding", "giving ground"], hint: "\"kon-ches-SYOH-neh\" — from concedere (u61): concedo un punto → una concessione. Also an official licence: la concessione edilizia." },
      ],
    },
    {
      id: "it-u88l4",
      unit: 88,
      lesson: 4,
      title: "Tenere il punto",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Hold your position under pressure — restate it, rebut the objection, and show where the other side contradicts itself.",
      items: [
        { id: "it-u88l4-ribadire", type: "vocab", front: "ribadire", reading: "ribadire", meaning: "to reiterate", example: { jp: "Il sindaco ha ribadito che non ci saranno nuove tasse, anche se molti cittadini non gli credono.", en: "The mayor reiterated that there will be no new taxes, even though many citizens don't believe him." }, drill: { jp: "Voglio ribadire la mia posizione", en: "I want to restate my position" }, accept: ["to restate", "to reaffirm", "to repeat", "to insist on"], hint: "\"ree-ba-DEE-reh\" — an -isc verb: ribadisco, ribadisci. Literally to clinch a nail: ribadire un concetto = to drive a point home." },
        { id: "it-u88l4-controbattere", type: "vocab", front: "controbattere", reading: "controbattere", meaning: "to rebut", example: { jp: "Quando lui ha detto che il piano era troppo caro, lei ha controbattuto che costava meno di quello vecchio.", en: "When he said the plan was too expensive, she countered that it cost less than the old one." }, drill: { jp: "È difficile controbattere a questa obiezione", en: "It's hard to counter this objection" }, accept: ["to counter", "to answer back", "to hit back", "to argue back"], hint: "\"kon-troh-BAT-teh-reh\" — contro + battere (to beat): you strike back at an argument. Controbattere a qualcosa; past controbattuto." },
        { id: "it-u88l4-confutare", type: "vocab", front: "confutare", reading: "confutare", meaning: "to refute", example: { jp: "Per confutare una teoria basta un solo esperimento che dimostri il contrario.", en: "To refute a theory, a single experiment that proves the opposite is enough." }, drill: { jp: "Nessuno è riuscito a confutare la tesi", en: "Nobody managed to refute the thesis" }, accept: ["to disprove", "to debunk", "to prove wrong", "to invalidate"], hint: "\"kon-foo-TAH-reh\" — confùto, confùti. Stronger than controbattere: you don't just answer the argument, you prove it false." },
        { id: "it-u88l4-lacoerenza", type: "vocab", front: "la coerenza", reading: "lacoerenza", meaning: "consistency", example: { jp: "Chiedo solo un po' di coerenza: non puoi criticare gli altri se poi fai la stessa cosa.", en: "I'm only asking for a bit of consistency: you can't criticise others if you then do the same thing." }, drill: { jp: "Nel suo discorso manca la coerenza", en: "His speech lacks consistency" }, accept: ["coherence", "integrity", "logical consistency", "sticking to your principles"], hint: "\"koh-eh-REN-tsa\" — false friend: la consistenza is thickness or texture. Coerenza = saying and doing the same thing." },
        { id: "it-u88l4-coerente", type: "vocab", front: "coerente", reading: "coerente", meaning: "consistent", example: { jp: "Se dici di amare l'ambiente ma prendi l'aereo ogni settimana, non sei molto coerente.", en: "If you say you love the environment but fly every week, you're not very consistent." }, drill: { jp: "Il ministro non è mai coerente", en: "The minister is never consistent" }, accept: ["coherent", "logical", "true to oneself", "in line"], hint: "\"koh-eh-REN-teh\" — one form for both genders. Coerente con = consistent with: coerente con le sue idee." },
        { id: "it-u88l4-laposizione", type: "vocab", front: "la posizione", reading: "laposizione", meaning: "stance", example: { jp: "Ascolto volentieri le vostre obiezioni, ma la mia posizione resta la stessa.", en: "I'm happy to hear your objections, but my position stays the same." }, drill: { jp: "La posizione del governo è chiara", en: "The government's position is clear" }, accept: ["position", "standpoint", "stand", "view on an issue"], hint: "\"poh-zee-TSYOH-neh\" — also a plain physical position: la posizione della casa. Prendere posizione = to take a stand." },
      ],
    },
  ],
};
