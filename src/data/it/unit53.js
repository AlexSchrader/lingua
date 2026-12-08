// IT Unit 53 — Più o meno: confrontare (slot: comparison) — B1
// Comparison and degree beyond più/meno: the comparing verbs (confrontare,
// assomigliare, distinguere), extremes and the absolute superlatives ottimo /
// pessimo, trends (sempre di più, sempre meno, di gran lunga) and equality and
// proportion (tanto quanto, la metà, il livello). Relies on A2 u37 meglio /
// peggio / migliore / peggiore / uguale / diverso / simile / rispetto a, and on
// più / meno (u20). Every example compares two things in two clauses.
export const IT_UNIT53 = {
  id: "it-u53",
  lang: "it",
  title: "Più o meno: confrontare",
  order: 53,
  stage: "b1",
  lessons: [
    {
      id: "it-u53l1",
      unit: 53,
      lesson: 1,
      title: "Il confronto",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Compare two options point by point — what they share, how they differ, and where one is the opposite of the other.",
      items: [
        { id: "it-u53l1-confrontare", type: "vocab", front: "confrontare", reading: "confrontare", meaning: "to compare", example: { jp: "Se confronti i due prezzi, vedi che il secondo è molto più basso.", en: "If you compare the two prices, you see that the second is much lower." }, drill: { jp: "Voglio confrontare i due contratti", en: "I want to compare the two contracts" }, accept: ["to contrast", "to weigh up", "to set side by side", "to check against"], hint: "\"kon-fron-TAH-reh\" — confrontare A con B. Il confronto = the comparison. A false friend: it does NOT mean to confront." },
        { id: "it-u53l1-ladifferenza", type: "vocab", front: "la differenza", reading: "ladifferenza", meaning: "difference", example: { jp: "La differenza tra i due vini è piccola, ma io la sento subito.", en: "The difference between the two wines is small, but I notice it straight away." }, drill: { jp: "La differenza non è importante", en: "The difference isn't important" }, accept: ["distinction", "gap", "disparity", "discrepancy"], hint: "\"dif-feh-REN-tsa\" — feminine. Che differenza c'è? = What's the difference? Fare la differenza = to make the difference." },
        { id: "it-u53l1-lasomiglianza", type: "vocab", front: "la somiglianza", reading: "lasomiglianza", meaning: "similarity", example: { jp: "C'è una certa somiglianza tra te e tuo fratello, anche se lui è più alto.", en: "There's a certain likeness between you and your brother, even though he's taller." }, drill: { jp: "La somiglianza tra loro è forte", en: "The likeness between them is strong" }, accept: ["resemblance", "likeness", "affinity", "sameness"], hint: "\"soh-mee-LYAHN-tsa\" — gli is lly. From simile (u37). Feminine." },
        { id: "it-u53l1-assomigliare", type: "vocab", front: "assomigliare", reading: "assomigliare", meaning: "to resemble", example: { jp: "Marco assomiglia molto a suo padre, però ha il carattere della madre.", en: "Marco looks a lot like his father, but he has his mother's character." }, drill: { jp: "Non voglio assomigliare a nessuno", en: "I don't want to be like anyone" }, accept: ["to look like", "to take after", "to be similar to", "to be like"], hint: "\"as-soh-mee-LYAH-reh\" — assomigliare A qualcuno, with a. Reflexive for two people: si assomigliano = they look alike." },
        { id: "it-u53l1-distinguere", type: "vocab", front: "distinguere", reading: "distinguere", meaning: "to distinguish", example: { jp: "Le due sorelle sono così simili che nessuno riesce a distinguerle.", en: "The two sisters are so alike that nobody can tell them apart." }, drill: { jp: "Non riesco a distinguere i colori", en: "I can't tell the colours apart" }, accept: ["to tell apart", "to differentiate", "to tell the difference", "to discern"], hint: "\"dees-TEEN-gweh-reh\" — gu is gw. Past ho distinto. Distinguersi = to stand out." },
        { id: "it-u53l1-ilcontrario", type: "vocab", front: "il contrario", reading: "ilcontrario", meaning: "opposite", example: { jp: "Dico una cosa e lui fa il contrario, quindi non so più cosa fare.", en: "I say one thing and he does the opposite, so I no longer know what to do." }, drill: { jp: "Il contrario di caldo è freddo", en: "The opposite of hot is cold" }, accept: ["contrary", "reverse", "converse", "inverse"], hint: "\"kon-TRAH-ryoh\" — masculine. Al contrario = on the contrary; essere contrario a = to be against." },
      ],
    },
    {
      id: "it-u53l2",
      unit: 53,
      lesson: 2,
      title: "Il massimo",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Talk about extremes — the most and the least, the excellent and the dreadful — and set a limit on a budget.",
      items: [
        { id: "it-u53l2-ilmassimo", type: "vocab", front: "il massimo", reading: "ilmassimo", meaning: "maximum", example: { jp: "Possiamo spendere al massimo cento euro, perciò scegli bene.", en: "We can spend a hundred euros at most, so choose carefully." }, drill: { jp: "Questo è il massimo per me", en: "This is the most for me" }, accept: ["the most", "the top", "the peak", "the upper limit"], hint: "\"MAHS-see-moh\" — stress on MAHS. Al massimo = at most. È il massimo! = it's the best there is." },
        { id: "it-u53l2-ilminimo", type: "vocab", front: "il minimo", reading: "ilminimo", meaning: "minimum", example: { jp: "Per questo lavoro basta un minimo di esperienza, quindi puoi provarci.", en: "A minimum of experience is enough for this job, so you can give it a try." }, drill: { jp: "Il minimo è dieci euro", en: "The minimum is ten euros" }, accept: ["the least", "the lowest", "the bottom", "the smallest amount"], hint: "\"MEE-nee-moh\" — stress on MEE. Al minimo = at the lowest. Il minimo indispensabile = the bare minimum." },
        { id: "it-u53l2-estremo", type: "vocab", front: "estremo", reading: "estremo", meaning: "extreme", example: { jp: "Il caldo è estremo, perciò restiamo in casa fino a sera.", en: "The heat is extreme, so we're staying indoors until evening." }, drill: { jp: "Il freddo era estremo", en: "The cold was extreme" }, accept: ["utmost", "intense", "radical", "severe"], hint: "\"es-TREH-moh\" — stress on TREH. Also a noun: gli estremi = the extremes. L'Estremo Oriente = the Far East." },
        { id: "it-u53l2-ottimo", type: "vocab", front: "ottimo", reading: "ottimo", meaning: "excellent", example: { jp: "Il pranzo era ottimo, anche se il cameriere era lento.", en: "Lunch was excellent, even though the waiter was slow." }, drill: { jp: "È un ottimo prezzo", en: "It's an excellent price" }, accept: ["very good", "great", "superb", "first-rate"], hint: "\"OT-tee-moh\" — stress on OT. The absolute superlative of buono (buono → ottimo), so never più ottimo." },
        { id: "it-u53l2-pessimo", type: "vocab", front: "pessimo", reading: "pessimo", meaning: "dreadful", example: { jp: "Il film era pessimo, quindi siamo usciti dopo mezz'ora.", en: "The film was dreadful, so we left after half an hour." }, drill: { jp: "Ha un pessimo carattere", en: "He has an awful temper" }, accept: ["terrible", "awful", "very bad", "the worst"], hint: "\"PES-see-moh\" — stress on PES. The absolute superlative of cattivo (cattivo → pessimo): un pessimo cuoco = an awful cook." },
        { id: "it-u53l2-assoluto", type: "vocab", front: "assoluto", reading: "assoluto", meaning: "absolute", example: { jp: "Ho bisogno di pace assoluta, quindi per favore spegni la radio.", en: "I need absolute peace, so please turn the radio off." }, drill: { jp: "È il mio preferito in assoluto", en: "It's my favourite of all" }, accept: ["total", "complete", "utter", "unconditional"], hint: "\"as-soh-LOO-toh\" — stress on LOO. In assoluto = of all, bar none: il migliore in assoluto. Assolutamente = absolutely." },
      ],
    },
    {
      id: "it-u53l3",
      unit: 53,
      lesson: 3,
      title: "Sempre di più",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Describe a trend — more and more, less and less, by far, slightly — and say whether the change is large or too large.",
      items: [
        { id: "it-u53l3-sempredipiu", type: "vocab", front: "sempre di più", reading: "sempredipiu", meaning: "more and more", example: { jp: "La gente lavora sempre di più, eppure guadagna sempre meno.", en: "People work more and more, and yet they earn less and less." }, drill: { jp: "Mi piace sempre di più", en: "I like it more and more" }, accept: ["increasingly", "ever more", "more all the time", "more each time"], hint: "\"SEM-preh dee pyoo\" — after a verb keep the di: lavora sempre di più. Before an adjective drop it: sempre più caro." },
        { id: "it-u53l3-sempremeno", type: "vocab", front: "sempre meno", reading: "sempremeno", meaning: "less and less", example: { jp: "Leggo sempre meno libri, perché passo troppo tempo al cellulare.", en: "I read fewer and fewer books, because I spend too much time on my phone." }, drill: { jp: "Ho sempre meno tempo libero", en: "I have less and less free time" }, accept: ["fewer and fewer", "ever less", "decreasingly", "less all the time"], hint: "\"SEM-preh MEH-noh\" — no di needed: sempre meno caro, lavoro sempre meno. It covers fewer and fewer too: sempre meno persone." },
        { id: "it-u53l3-digranlunga", type: "vocab", front: "di gran lunga", reading: "digranlunga", meaning: "by far", example: { jp: "Questo è di gran lunga il miglior ristorante della città, anche se è caro.", en: "This is by far the best restaurant in town, even though it's expensive." }, drill: { jp: "È di gran lunga il migliore", en: "It's by far the best" }, accept: ["far and away", "by a long way", "easily", "by a mile"], hint: "\"dee grahn LOON-ga\" — literally \"of great length\". It goes with a superlative or a comparative: di gran lunga migliore." },
        { id: "it-u53l3-leggermente", type: "vocab", front: "leggermente", reading: "leggermente", meaning: "slightly", example: { jp: "Il prezzo è leggermente aumentato, ma resta più basso rispetto all'anno scorso.", en: "The price has gone up slightly, but it's still lower than last year." }, drill: { jp: "Sono leggermente in ritardo oggi", en: "I'm slightly late today" }, accept: ["a little", "a bit", "somewhat", "marginally"], hint: "\"lej-jer-MEN-teh\" — from leggero (u45) + -mente, an exception: normally -mente goes on the feminine (lenta → lentamente), and only -le/-re adjectives drop the e." },
        { id: "it-u53l3-notevole", type: "vocab", front: "notevole", reading: "notevole", meaning: "remarkable", example: { jp: "La differenza tra i due è notevole, quindi scelgo il secondo.", en: "The difference between the two is considerable, so I'm choosing the second." }, drill: { jp: "È un risultato notevole", en: "It's a remarkable result" }, accept: ["noteworthy", "considerable", "significant", "impressive"], hint: "\"noh-TEH-voh-leh\" — stress on TEH. Same form for masculine and feminine. Notevolmente = considerably." },
        { id: "it-u53l3-eccessivo", type: "vocab", front: "eccessivo", reading: "eccessivo", meaning: "excessive", example: { jp: "Il prezzo mi sembra eccessivo, perciò non lo compro.", en: "The price seems excessive to me, so I'm not buying it." }, drill: { jp: "Il traffico è eccessivo qui", en: "The traffic here is excessive" }, accept: ["too much", "over the top", "exorbitant", "undue"], hint: "\"et-ches-SEE-voh\" — cc before e is a held ch. In eccesso = in excess." },
      ],
    },
    {
      id: "it-u53l4",
      unit: 53,
      lesson: 4,
      title: "Tanto quanto",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Say two things are equal, or give a share of a whole — as much as, half, a percentage, a level.",
      items: [
        { id: "it-u53l4-tantoquanto", type: "vocab", front: "tanto quanto", reading: "tantoquanto", meaning: "as much as", example: { jp: "Lavoro tanto quanto te, però guadagno molto meno.", en: "I work as much as you, but I earn much less." }, drill: { jp: "Studia tanto quanto suo fratello", en: "She studies as much as her brother" }, accept: ["just as much as", "as many as", "every bit as much as", "as much"], hint: "\"TAHN-toh KWAHN-toh\" — with nouns both agree: tante persone quante… With verbs and adjectives they stay as they are." },
        { id: "it-u53l4-altrettanto", type: "vocab", front: "altrettanto", reading: "altrettanto", meaning: "equally", example: { jp: "Il primo libro era bello, e il secondo è altrettanto interessante.", en: "The first book was good, and the second is just as interesting." }, drill: { jp: "Grazie e altrettanto a te", en: "Thanks, and the same to you" }, accept: ["just as", "likewise", "the same to you", "similarly"], hint: "\"al-tret-TAHN-toh\" — altro + tanto. Altrettanto! = the same to you (in reply to Buon appetito!, Buona giornata!)." },
        { id: "it-u53l4-lameta", type: "vocab", front: "la metà", reading: "lameta", meaning: "one half", example: { jp: "Ho letto solo la metà del libro, perché la storia è noiosa.", en: "I've only read half the book, because the story is boring." }, drill: { jp: "La metà di noi è d'accordo", en: "Half of us agree" }, accept: ["half", "fifty percent", "half of it", "middle"], hint: "\"meh-TAH\" — stress on the accented end. Feminine. A metà = halfway: a metà strada, a metà prezzo." },
        { id: "it-u53l4-lapercentuale", type: "vocab", front: "la percentuale", reading: "lapercentuale", meaning: "percentage", example: { jp: "La percentuale dei disoccupati è scesa, ma resta troppo alta.", en: "The percentage of unemployed people has fallen, but it's still too high." }, drill: { jp: "La percentuale è molto bassa", en: "The percentage is very low" }, accept: ["percent", "proportion", "rate", "share"], hint: "\"per-chen-TWAH-leh\" — feminine. The sign itself is per cento: il dieci per cento = ten per cent." },
        { id: "it-u53l4-illivello", type: "vocab", front: "il livello", reading: "illivello", meaning: "level", example: { jp: "Il mio livello di italiano è migliorato, anche se faccio ancora molti errori.", en: "My level of Italian has improved, although I still make a lot of mistakes." }, drill: { jp: "Il livello del corso è alto", en: "The level of the course is high" }, accept: ["standard", "tier", "stage", "height"], hint: "\"lee-VEL-loh\" — hold the ll. Masculine. Il livello del mare = sea level; ad alto livello = high-level." },
        { id: "it-u53l4-ilgrado", type: "vocab", front: "il grado", reading: "ilgrado", meaning: "extent", example: { jp: "Lo stipendio dipende dal grado di esperienza, quindi i giovani guadagnano meno.", en: "The salary depends on the degree of experience, so young people earn less." }, drill: { jp: "Il grado di inquinamento è alto", en: "The degree of pollution is high" }, accept: ["degree", "measure", "amount", "intensity"], hint: "\"GRAH-doh\" — masculine. Also degrees of temperature: trenta gradi. Essere in grado di (u37) = to be able to — literally \"in the degree to\"." },
      ],
    },
  ],
};
