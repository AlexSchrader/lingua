// IT Unit 29 — Le parole che collegano (slot: connectors) — A2
// The coordinators and sentence adverbs that join two ideas: contrast (però,
// tuttavia, eppure), result (quindi, perciò, allora), adding and correcting
// (inoltre, infatti, anzi, cioè), including/excluding (né, tranne, senza) and
// structuring a turn (prima di tutto, infine, insomma). Every example is two
// clauses joined by the word it teaches. Subordinators (mentre, siccome, anche se)
// are u36's. Relies on A1 e/ma/o/se/quando/perché/poi/anche.
// FREE: Bologna
export const IT_UNIT29 = {
  id: "it-u29",
  lang: "it",
  title: "Le parole che collegano",
  order: 29,
  stage: "a2",
  lessons: [
    {
      id: "it-u29l1",
      unit: 29,
      lesson: 1,
      title: "Però e quindi",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Join two ideas with a contrast, a result or a correction — however, so, well then, on the contrary, that is, or else.",
      items: [
        { id: "it-u29l1-pero", type: "vocab", front: "però", reading: "pero", meaning: "however", example: { jp: "Il ristorante è caro, però il pesce è delizioso.", en: "The restaurant is expensive, but the fish is delicious." }, drill: { jp: "È tardi però non sono stanco", en: "It's late but I'm not tired" }, accept: ["but", "though", "yet"], hint: "\"peh-ROH\" — accent on the o. Softer than ma, and it can move later in the clause: il pesce però è buono." },
        { id: "it-u29l1-quindi", type: "vocab", front: "quindi", reading: "quindi", meaning: "so", example: { jp: "Sono stanco, quindi stasera resto a casa.", en: "I'm tired, so I'm staying in tonight." }, drill: { jp: "Non ho fame quindi non mangio", en: "I'm not hungry so I'm not eating" }, accept: ["thus", "hence", "that's why"], hint: "\"KWEEN-dee\" — stress on the first syllable. The everyday \"so\" for a result; perciò does the same job, a little more formally." },
        { id: "it-u29l1-allora", type: "vocab", front: "allora", reading: "allora", meaning: "well then", example: { jp: "Oggi non hai tempo, allora ci vediamo domani.", en: "You haven't got time today, so we'll see each other tomorrow." }, drill: { jp: "Allora andiamo a casa", en: "Well then let's go home" }, accept: ["then", "in that case", "so then"], hint: "\"ahl-LOH-ra\" — the great Italian filler: Allora… = so…, well… It can also mean \"back then\"." },
        { id: "it-u29l1-anzi", type: "vocab", front: "anzi", reading: "anzi", meaning: "on the contrary", example: { jp: "Il film non è brutto, anzi è molto interessante.", en: "The film isn't bad — on the contrary, it's very interesting." }, drill: { jp: "Non sono stanco anzi sto benissimo", en: "I'm not tired — actually I feel great" }, accept: ["rather", "quite the opposite", "if anything"], hint: "\"AHN-tsee\" — z is ts. It corrects UPWARD: not just not bad, but the opposite. Anzi! on its own = actually, better still." },
        { id: "it-u29l1-cioe", type: "vocab", front: "cioè", reading: "cioe", meaning: "that is", example: { jp: "Lavoro da casa, cioè non vado mai in ufficio.", en: "I work from home — that is, I never go to the office." }, drill: { jp: "Arrivo dopodomani cioè giovedì", en: "I arrive the day after tomorrow that is Thursday" }, accept: ["in other words", "i mean", "that is to say"], hint: "\"choh-EH\" — two syllables, stress on the accented è. Literally ciò è, \"that is\". In speech it is also a filler, like \"I mean\"." },
        { id: "it-u29l1-oppure", type: "vocab", front: "oppure", reading: "oppure", meaning: "or else", example: { jp: "Prendi il treno oppure vieni in macchina?", en: "Are you taking the train, or are you coming by car?" }, drill: { jp: "Stasera esco oppure resto a casa", en: "Tonight I'll go out or else stay home" }, accept: ["or", "otherwise", "alternatively"], hint: "\"op-POO-reh\" — hold the pp. A fuller o, for two real options: a casa oppure fuori." },
      ],
    },
    {
      id: "it-u29l2",
      unit: 29,
      lesson: 2,
      title: "Inoltre e infatti",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Add a point, confirm one, or concede one — moreover, in fact, anyway, nevertheless, and yet, not even.",
      items: [
        { id: "it-u29l2-inoltre", type: "vocab", front: "inoltre", reading: "inoltre", meaning: "moreover", example: { jp: "L'appartamento è economico, inoltre è vicino alla stazione.", en: "The flat is cheap; moreover, it's near the station." }, drill: { jp: "Inoltre il prezzo è basso", en: "Moreover the price is low" }, accept: ["furthermore", "besides", "in addition"], hint: "\"ee-NOL-treh\" — stress on NOL. It adds a second point and sounds a little formal; in chat Italians say e poi." },
        { id: "it-u29l2-infatti", type: "vocab", front: "infatti", reading: "infatti", meaning: "in fact", example: { jp: "Marco era stanco, infatti è andato a letto presto.", en: "Marco was tired — indeed, he went to bed early." }, drill: { jp: "Infatti non è venuto", en: "Sure enough he didn't come" }, accept: ["indeed", "as a matter of fact", "sure enough"], hint: "\"een-FAHT-tee\" — a near false friend: it CONFIRMS what was just said (indeed, sure enough), it never contradicts. \"Actually, no\" is in realtà." },
        { id: "it-u29l2-comunque", type: "vocab", front: "comunque", reading: "comunque", meaning: "anyway", example: { jp: "Il tempo è brutto, comunque usciamo lo stesso.", en: "The weather's awful, but we're going out anyway." }, drill: { jp: "Comunque è stato un bel viaggio", en: "Anyway it was a lovely trip" }, accept: ["anyhow", "in any case", "all the same"], hint: "\"koh-MOON-kweh\" — stress on MOON. At the start of a sentence it changes the subject: Comunque… = anyway…" },
        { id: "it-u29l2-tuttavia", type: "vocab", front: "tuttavia", reading: "tuttavia", meaning: "nevertheless", example: { jp: "Il lavoro è difficile, tuttavia mi piace molto.", en: "The work is hard; nevertheless, I like it a lot." }, drill: { jp: "Tuttavia non è facile", en: "Nevertheless it isn't easy" }, accept: ["nonetheless", "even so", "still"], hint: "\"toot-tah-VEE-a\" — stress on VI. The written, formal però: you will read it far more often than you say it." },
        { id: "it-u29l2-eppure", type: "vocab", front: "eppure", reading: "eppure", meaning: "and yet", example: { jp: "Ho studiato molto, eppure non ho superato l'esame.", en: "I studied a lot, and yet I didn't pass the exam." }, drill: { jp: "Eppure lui non è stanco", en: "And yet he isn't tired" }, accept: ["yet", "and still", "but still"], hint: "\"ep-POO-reh\" — e + pure, hold the pp. It marks surprise at a contrast: Eppure… = and yet…" },
        { id: "it-u29l2-neanche", type: "vocab", front: "neanche", reading: "neanche", meaning: "not even", example: { jp: "Luca non ha chiamato e non ha neanche scritto.", en: "Luca hasn't phoned and he hasn't even written." }, drill: { jp: "Non ho neanche un euro", en: "I haven't even got one euro" }, accept: ["either", "neither", "nor even"], hint: "\"neh-AHN-keh\" — ne + anche, the negative of anche. Neanche io = me neither. Nemmeno and neppure mean the same." },
      ],
    },
    {
      id: "it-u29l3",
      unit: 29,
      lesson: 3,
      title: "Né… né",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Include and exclude — neither… nor, both, not only… but also, except, without, apart from.",
      items: [
        { id: "it-u29l3-ne", type: "vocab", front: "né", reading: "ne", meaning: "nor", example: { jp: "Non mi ha scritto né mi ha chiamato.", en: "He neither wrote to me nor called me." }, drill: { jp: "Non mangio né carne né pesce", en: "I eat neither meat nor fish" }, accept: ["neither", "neither nor", "and not"], hint: "\"NEH\" — WITH the accent: ne without one is a pronoun. Non… né… né = neither… nor: non parlo né inglese né italiano." },
        { id: "it-u29l3-entrambi", type: "vocab", front: "entrambi", reading: "entrambi", meaning: "both", example: { jp: "Ho due fratelli ed entrambi abitano a Milano.", en: "I have two brothers and both of them live in Milan." }, drill: { jp: "Entrambi parlano italiano", en: "Both of them speak Italian" }, accept: ["both of them", "the two of them", "each of the two"], hint: "\"en-TRAHM-bee\" — it agrees: entrambi (m), entrambe (f). Before a noun it keeps the article: entrambi i fratelli." },
        { id: "it-u29l3-nonsolo", type: "vocab", front: "non solo", reading: "nonsolo", meaning: "not only", example: { jp: "Quest'albergo non solo è bello, ma è anche economico.", en: "This hotel is not only beautiful but also cheap." }, drill: { jp: "Parlo non solo italiano ma anche inglese", en: "I speak not only Italian but also English" }, accept: ["not just", "not merely", "not simply"], hint: "\"non SOH-loh\" — it pairs with ma anche: non solo… ma anche… = not only… but also…" },
        { id: "it-u29l3-tranne", type: "vocab", front: "tranne", reading: "tranne", meaning: "except", example: { jp: "Lavoro tutti i giorni tranne la domenica, quando resto a casa.", en: "I work every day except Sunday, when I stay at home." }, drill: { jp: "Tutti tranne Marco sono qui", en: "Everyone except Marco is here" }, accept: ["excluding", "save", "other than"], hint: "\"TRAHN-neh\" — hold the nn. Tutti tranne uno = all except one." },
        { id: "it-u29l3-senza", type: "vocab", front: "senza", reading: "senza", meaning: "without", example: { jp: "Sono uscito senza giacca e adesso ho freddo.", en: "I went out without a jacket and now I'm cold." }, drill: { jp: "Non esco mai senza il telefono", en: "I never go out without my phone" }, accept: ["with no", "lacking", "minus"], hint: "\"SEN-tsa\" — z is ts. Before a verb it takes the infinitive: senza parlare = without speaking." },
        { id: "it-u29l3-aparte", type: "vocab", front: "a parte", reading: "aparte", meaning: "apart from", example: { jp: "A parte Luca, che è sempre in ritardo, sono arrivati tutti in tempo.", en: "Apart from Luca, who is always late, everyone arrived on time." }, drill: { jp: "A parte questo va tutto bene", en: "Apart from that everything's fine" }, accept: ["except for", "besides", "aside from"], hint: "\"ah PAR-teh\" — softer than tranne. On its own it also means \"separately\": pagare a parte = to pay separately." },
      ],
    },
    {
      id: "it-u29l4",
      unit: 29,
      lesson: 4,
      title: "Per esempio",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Structure what you say — first of all, for example, on the other hand, therefore, lastly, in short.",
      items: [
        { id: "it-u29l4-peresempio", type: "vocab", front: "per esempio", reading: "peresempio", meaning: "for example", example: { jp: "In Italia ci sono città molto belle: Bologna, per esempio, è fantastica.", en: "There are some very beautiful cities in Italy — Bologna, for example, is fantastic." }, drill: { jp: "Per esempio io parlo inglese", en: "For example I speak English" }, accept: ["for instance", "e.g.", "such as"], hint: "\"per eh-ZEM-pyoh\" — s between vowels is a z sound. Written p. es." },
        { id: "it-u29l4-insomma", type: "vocab", front: "insomma", reading: "insomma", meaning: "in short", example: { jp: "Il treno era in ritardo e non c'era posto, insomma è stato un viaggio difficile.", en: "The train was late and there were no seats — in short, it was a hard journey." }, drill: { jp: "Insomma è andato tutto bene", en: "In short it all went well" }, accept: ["in a word", "all in all", "basically"], hint: "\"een-SOHM-ma\" — it sums up. Said alone with a shrug, Insomma… means so-so, not great." },
        { id: "it-u29l4-infine", type: "vocab", front: "infine", reading: "infine", meaning: "lastly", example: { jp: "Prima studio, poi vado in palestra e infine mangio con gli amici.", en: "First I study, then I go to the gym, and lastly I eat with my friends." }, drill: { jp: "Infine chiudo la porta", en: "Lastly I close the door" }, accept: ["last of all", "in the end", "to finish"], hint: "\"een-FEE-neh\" — the last step of a list: prima… poi… infine. \"At last!\" with relief is finalmente." },
        { id: "it-u29l4-primaditutto", type: "vocab", front: "prima di tutto", reading: "primaditutto", meaning: "first of all", example: { jp: "Prima di tutto leggi la domanda, poi scrivi la risposta.", en: "First of all read the question, then write the answer." }, drill: { jp: "Prima di tutto devo mangiare", en: "First of all I have to eat" }, accept: ["first", "firstly", "above all"], hint: "\"PREE-ma dee TOOT-toh\" — literally \"before everything\". It opens a list that goes on with poi." },
        { id: "it-u29l4-daltraparte", type: "vocab", front: "d'altra parte", reading: "daltraparte", meaning: "on the other hand", example: { jp: "La casa in campagna è tranquilla, d'altra parte è lontana da tutto.", en: "The house in the country is quiet; on the other hand, it's far from everything." }, drill: { jp: "D'altra parte è molto caro", en: "On the other hand it's very expensive" }, accept: ["then again", "but then", "on the flip side"], hint: "\"DAHL-tra PAR-teh\" — d' is di before a vowel. Often paired: da una parte… d'altra parte = on the one hand… on the other." },
        { id: "it-u29l4-percio", type: "vocab", front: "perciò", reading: "percio", meaning: "therefore", example: { jp: "Domani ho un esame, perciò stasera non esco.", en: "I've got an exam tomorrow, so I'm not going out tonight." }, drill: { jp: "Era tardi perciò sono tornato", en: "It was late so I came back" }, accept: ["for this reason", "consequently", "for that reason"], hint: "\"per-CHOH\" — per + ciò (for that), stress on the end. Same job as quindi, slightly more formal." },
      ],
    },
  ],
};
