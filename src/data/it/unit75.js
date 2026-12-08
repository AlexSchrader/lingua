// IT Unit 75 — Verbi frequenti I (slot: coverage) — B1
// Coverage: frequent B1 verbs no theme owns — thinking and judging
// (considerare, comprendere, dimostrare), showing and proposing (presentare,
// proporre, suggerire), handling things (togliere, contenere, sostituire) and
// leading, warning, waiting (condurre, avvertire, attendere, rimanere).
// Measured gap: carded in 0 units of A1+A2+u51–u74. Irregulars are flagged in
// the hints (tolgo/tolto, propongo/proposto, rimango/rimasto, riduco/ridotto).
export const IT_UNIT75 = {
  id: "it-u75",
  lang: "it",
  title: "Verbi frequenti I",
  order: 75,
  stage: "b1",
  lessons: [
    // Lesson 1: thinking and judging.
    {
      id: "it-u75l1",
      unit: 75,
      lesson: 1,
      title: "Pensare e valutare",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Weigh up a decision out loud — consider the price, notice a problem, admit what you can't understand and prove that you were right.",
      items: [
        { id: "it-u75l1-considerare", type: "vocab", front: "considerare", reading: "considerare", meaning: "to consider", example: { jp: "Prima di decidere devi considerare anche il prezzo, perché la casa ha bisogno di molti lavori.", en: "Before deciding you also have to consider the price, because the house needs a lot of work." }, drill: { jp: "Bisogna considerare tutte le possibilità", en: "We have to consider every possibility" }, accept: ["to take into account", "to think about", "to regard", "to weigh up"], hint: "\"kon-see-deh-RAH-reh\" — stress on RAH; io considero (KON-see-deh-ro). Also \"to regard as\": lo considero un amico." },
        { id: "it-u75l1-notare", type: "vocab", front: "notare", reading: "notare", meaning: "to note", example: { jp: "Ho notato che sei stanco, quindi stasera cucino io.", en: "I've noticed you're tired, so tonight I'll cook." }, drill: { jp: "È facile notare la differenza", en: "It's easy to notice the difference" }, accept: ["to notice", "to observe", "to spot", "to remark"], hint: "\"no-TAH-reh\" — mostly \"to notice\", not \"to write down\" (that is prendere nota / annotare). Far notare (u70) = to point out." },
        { id: "it-u75l1-ammirare", type: "vocab", front: "ammirare", reading: "ammirare", meaning: "to admire", example: { jp: "Dal balcone si può ammirare tutto il lago, perciò questa camera costa di più.", en: "From the balcony you can admire the whole lake, so this room costs more." }, drill: { jp: "Possiamo ammirare il paesaggio da qui", en: "We can admire the landscape from here" }, accept: ["to look up to", "to marvel at", "to gaze at", "to esteem"], hint: "\"am-mee-RAH-reh\" — held mm. Both to look at with pleasure (a view) and to respect (a person): ammiro mio padre." },
        { id: "it-u75l1-comprendere", type: "vocab", front: "comprendere", reading: "comprendere", meaning: "to comprehend", example: { jp: "Non riesco a comprendere perché abbia detto di no, visto che l'offerta era ottima.", en: "I can't understand why he said no, given that the offer was excellent." }, drill: { jp: "È difficile comprendere il problema", en: "It's hard to understand the problem" }, accept: ["to understand", "to grasp", "to make sense of", "to include"], hint: "\"kom-PREN-deh-reh\" — stress on PREN; past compreso. A formal capire — and also \"to include\": il prezzo comprende la colazione." },
        { id: "it-u75l1-definire", type: "vocab", front: "definire", reading: "definire", meaning: "to define", example: { jp: "È difficile definire la felicità, anche se tutti la cerchiamo.", en: "It's hard to define happiness, even though we all look for it." }, drill: { jp: "Dobbiamo definire la data della festa", en: "We have to set the date of the party" }, accept: ["to specify", "to settle", "to describe precisely", "to call"], hint: "\"deh-fee-NEE-reh\" — an -isc- verb: definisco, definisce. Also \"to fix, settle\": definire un accordo." },
        { id: "it-u75l1-dimostrare", type: "vocab", front: "dimostrare", reading: "dimostrare", meaning: "to demonstrate", example: { jp: "Il risultato dimostra che avevamo ragione, quindi adesso il capo ci ascolta.", en: "The result shows we were right, so now the boss listens to us." }, drill: { jp: "Devi dimostrare che hai ragione", en: "You have to prove you're right" }, accept: ["to prove", "to show", "to display", "to look (one's age)"], hint: "\"dee-mo-STRAH-reh\" — mostrare + di-. Also to look an age: dimostra trent'anni = he looks thirty." },
      ],
    },
    // Lesson 2: showing, describing and proposing.
    {
      id: "it-u75l2",
      unit: 75,
      lesson: 2,
      title: "Presentare e descrivere",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Introduce people, describe someone or something, point the way and put forward a proposal or a suggestion.",
      items: [
        { id: "it-u75l2-presentare", type: "vocab", front: "presentare", reading: "presentare", meaning: "to introduce", example: { jp: "Ti voglio presentare mia sorella, perché anche lei studia medicina.", en: "I want to introduce my sister to you, because she studies medicine too." }, drill: { jp: "Voglio presentare Giulia ai miei genitori", en: "I want to introduce Giulia to my parents" }, accept: ["to present", "to submit", "to hand in", "to show"], hint: "\"preh-zen-TAH-reh\" — s between vowels is a z sound. Presentare qualcuno a qualcuno = introduce someone to someone; presentarsi = introduce yourself." },
        { id: "it-u75l2-descrivere", type: "vocab", front: "descrivere", reading: "descrivere", meaning: "to describe", example: { jp: "Può descrivere l'uomo che ha visto, così la polizia lo può cercare?", en: "Can you describe the man you saw, so the police can look for him?" }, drill: { jp: "Puoi descrivere la casa nuova", en: "Can you describe the new house" }, accept: ["to portray", "to depict", "to give an account of", "to outline"], hint: "\"deh-SKREE-veh-reh\" — scrivere + de-, conjugated the same: descritto." },
        { id: "it-u75l2-indicare", type: "vocab", front: "indicare", reading: "indicare", meaning: "to indicate", example: { jp: "Mi può indicare la strada per la stazione, visto che non sono di qui?", en: "Could you show me the way to the station, since I'm not from here?" }, drill: { jp: "Il medico deve indicare la cura", en: "The doctor has to indicate the treatment" }, accept: ["to point to", "to point out", "to signal", "to show the way"], hint: "\"een-dee-KAH-reh\" — but io INdico, stress on the first syllable. Mi può indicare…? is the polite way to ask directions." },
        { id: "it-u75l2-rappresentare", type: "vocab", front: "rappresentare", reading: "rappresentare", meaning: "to represent", example: { jp: "Il quadro rappresenta una donna che legge, ma nessuno sa chi sia.", en: "The painting depicts a woman reading, but nobody knows who she is." }, drill: { jp: "Questo quadro vuole rappresentare la pace", en: "This painting is meant to represent peace" }, accept: ["to depict", "to stand for", "to portray", "to act on behalf of"], hint: "\"rap-preh-zen-TAH-reh\" — held pp. Also to stand for: il sindaco rappresenta la città." },
        { id: "it-u75l2-proporre", type: "vocab", front: "proporre", reading: "proporre", meaning: "to propose", example: { jp: "Vorrei proporre una soluzione diversa, perché questa costa troppo.", en: "I'd like to propose a different solution, because this one costs too much." }, drill: { jp: "Posso proporre una gita al lago", en: "May I propose a trip to the lake" }, accept: ["to put forward", "to offer", "to suggest an idea", "to put to someone"], hint: "\"pro-POR-reh\" — irregular, like porre: propongo, proponi, proposto. la proposta = the proposal." },
        { id: "it-u75l2-suggerire", type: "vocab", front: "suggerire", reading: "suggerire", meaning: "to suggest", example: { jp: "Il cameriere ci ha suggerito il pesce, dato che era freschissimo.", en: "The waiter suggested the fish to us, since it was very fresh." }, drill: { jp: "Mi puoi suggerire un buon libro", en: "Can you suggest a good book" }, accept: ["to recommend", "to advise", "to hint", "to prompt"], hint: "\"sood-jeh-REE-reh\" — held gg, soft before e. An -isc- verb: suggerisco. Suggerire di + infinitive: mi ha suggerito di aspettare." },
      ],
    },
    // Lesson 3: handling things — taking off, putting in, swapping, owning.
    {
      id: "it-u75l3",
      unit: 75,
      lesson: 3,
      title: "Togliere e mettere",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Deal with objects and what's in them — take something off, say what a price includes or a box contains, replace a part and say who something belongs to.",
      items: [
        { id: "it-u75l3-togliere", type: "vocab", front: "togliere", reading: "togliere", meaning: "to remove", example: { jp: "A casa di Luca bisogna togliere le scarpe, perché il pavimento è nuovo.", en: "At Luca's you have to take your shoes off, because the floor is new." }, drill: { jp: "Puoi togliere la giacca qui", en: "You can take your jacket off here" }, accept: ["to take off", "to take away", "to get rid of", "to take out"], hint: "\"TOH-lyeh-reh\" — stress on TOH; gli is a soft lly. Irregular: tolgo, togli, tolto. The opposite of mettere." },
        { id: "it-u75l3-includere", type: "vocab", front: "includere", reading: "includere", meaning: "to include", example: { jp: "Il prezzo include la colazione, quindi non dobbiamo pagare altro.", en: "The price includes breakfast, so we don't have to pay anything else." }, drill: { jp: "Bisogna includere anche il coperto", en: "The cover charge has to be included too" }, accept: ["to comprise", "to count in", "to incorporate", "to take in"], hint: "\"een-KLOO-deh-reh\" — stress on KLOO; past incluso. Tutto incluso = all included." },
        { id: "it-u75l3-contenere", type: "vocab", front: "contenere", reading: "contenere", meaning: "to contain", example: { jp: "La scatola contiene vecchie lettere della nonna, perciò la tengo in cantina.", en: "The box contains Grandma's old letters, so I keep it in the cellar." }, drill: { jp: "La bottiglia può contenere un litro", en: "The bottle can hold a litre" }, accept: ["to hold", "to have inside", "to keep in", "to have in it"], hint: "\"kon-teh-NEH-reh\" — conjugated like tenere: contengo, contiene. il contenuto = the contents." },
        { id: "it-u75l3-sostituire", type: "vocab", front: "sostituire", reading: "sostituire", meaning: "to replace", example: { jp: "Il meccanico deve sostituire la batteria, perché la macchina non parte.", en: "The mechanic has to replace the battery, because the car won't start." }, drill: { jp: "Chi può sostituire Marco domani", en: "Who can stand in for Marco tomorrow" }, accept: ["to substitute", "to swap", "to stand in for", "to change"], hint: "\"so-stee-too-EE-reh\" — an -isc- verb: sostituisco. Of a person it means to stand in for: sostituisco un collega." },
        { id: "it-u75l3-ridurre", type: "vocab", front: "ridurre", reading: "ridurre", meaning: "to reduce", example: { jp: "Dobbiamo ridurre le spese, visto che lo stipendio non basta.", en: "We have to cut our spending, since the salary isn't enough." }, drill: { jp: "Il governo vuole ridurre le tasse", en: "The government wants to cut taxes" }, accept: ["to cut", "to lower", "to decrease", "to cut down"], hint: "\"ree-DOOR-reh\" — irregular, from Latin ducere like condurre: riduco, riduci, ridotto. Prezzi ridotti = reduced prices." },
        { id: "it-u75l3-appartenere", type: "vocab", front: "appartenere", reading: "appartenere", meaning: "to belong", example: { jp: "Questa borsa deve appartenere a Giulia, perché qui c'è anche la sua giacca.", en: "This bag must belong to Giulia, because her jacket is here too." }, drill: { jp: "La casa sembra appartenere a un attore", en: "The house seems to belong to an actor" }, accept: ["to be owned by", "to be part of", "to be a member of", "to be someone's"], hint: "\"ap-par-teh-NEH-reh\" — conjugated like tenere: appartengo, appartiene. Takes a: appartiene a me (it's mine)." },
      ],
    },
    // Lesson 4: leading, directing, warning, waiting, remaining, dealing with.
    {
      id: "it-u75l4",
      unit: 75,
      lesson: 4,
      title: "Guidare e aspettare",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Talk about running things and waiting on them — who leads a meeting or runs a company, warning someone in time, waiting your turn, what's left over.",
      items: [
        { id: "it-u75l4-condurre", type: "vocab", front: "condurre", reading: "condurre", meaning: "to lead", example: { jp: "Sarà Giulia a condurre la riunione, perché il capo è in vacanza.", en: "Giulia will be the one leading the meeting, because the boss is on holiday." }, drill: { jp: "Chi vuole condurre la riunione oggi", en: "Who wants to lead the meeting today" }, accept: ["to conduct", "to guide", "to run", "to host"], hint: "\"kon-DOOR-reh\" — irregular: conduco, conduci, condotto. il conduttore (u64) is the one who hosts a show." },
        { id: "it-u75l4-dirigere", type: "vocab", front: "dirigere", reading: "dirigere", meaning: "to direct", example: { jp: "Vuole dirigere l'azienda di famiglia, anche se è ancora molto giovane.", en: "She wants to run the family company, even though she's still very young." }, drill: { jp: "Il regista vuole dirigere un film nuovo", en: "The director wants to direct a new film" }, accept: ["to manage", "to run", "to head", "to conduct an orchestra"], hint: "\"dee-REE-jeh-reh\" — stress on REE; past diretto. il direttore = the manager, the head." },
        { id: "it-u75l4-avvertire", type: "vocab", front: "avvertire", reading: "avvertire", meaning: "to warn", example: { jp: "Se arrivi tardi, devi avvertire i colleghi, così non ti aspettano.", en: "If you're going to be late, you have to let your colleagues know, so they don't wait for you." }, drill: { jp: "Devo avvertire la polizia subito", en: "I have to alert the police right away" }, accept: ["to alert", "to let know", "to notify", "to caution"], hint: "\"av-ver-TEE-reh\" — held vv. Also to feel, to sense: avverto un dolore. Ti avverto! = I'm warning you!" },
        { id: "it-u75l4-attendere", type: "vocab", front: "attendere", reading: "attendere", meaning: "to await", example: { jp: "Bisogna attendere il proprio turno, quindi si accomodi e aspetti.", en: "You have to wait your turn, so please take a seat and wait." }, drill: { jp: "Il cliente deve attendere qualche minuto", en: "The customer has to wait a few minutes" }, accept: ["to wait for", "to wait", "to expect", "to stand by"], hint: "\"at-TEN-deh-reh\" — formal aspettare (attenda in linea). FALSE FRIEND: to attend a class is frequentare." },
        { id: "it-u75l4-rimanere", type: "vocab", front: "rimanere", reading: "rimanere", meaning: "to be left", example: { jp: "Dopo la festa è rimasta solo una bottiglia di vino, quindi la apriamo stasera.", en: "After the party only one bottle of wine was left, so we'll open it tonight." }, drill: { jp: "Voglio rimanere a casa stasera", en: "I want to stay home tonight" }, accept: ["to remain", "to stay on", "to be left over", "to stay behind"], hint: "\"ree-ma-NEH-reh\" — irregular: rimango, rimani, rimasto, with essere. A twin of restare: ci sono rimasto male = I was hurt by it." },
        { id: "it-u75l4-trattare", type: "vocab", front: "trattare", reading: "trattare", meaning: "to deal with", example: { jp: "Il libro tratta di una famiglia povera, che vive in campagna dopo la guerra.", en: "The book is about a poor family who live in the countryside after the war." }, drill: { jp: "Bisogna trattare bene i clienti", en: "Customers have to be treated well" }, accept: ["to treat", "to handle", "to be about", "to negotiate"], hint: "\"trat-TAH-reh\" — held tt. Trattare di = to be about; si tratta di = it's a matter of; trattare il prezzo = to haggle." },
      ],
    },
  ],
};
