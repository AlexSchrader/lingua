// IT Unit 37 — Meglio, peggio, magari (slot: grammar-5) — A2
// Grammar 5: comparison, likelihood, ability and advice. L1 the irregular
// comparatives (meglio/peggio adverbs vs migliore/peggiore adjectives, and
// maggiore/minore for siblings). L2 equality and difference. L3–L4 bring in the
// CONDIZIONALE through the A1 modals — vorrei, potrei, dovrei, preferirei live in
// examples as forms of volere/potere/dovere/preferire and are not carded (§8).
// più/meno/come/se are A1 fronts; the conditional of other verbs waits for B1.
export const IT_UNIT37 = {
  id: "it-u37",
  lang: "it",
  title: "Meglio, peggio, magari",
  order: 37,
  stage: "a2",
  lessons: [
    // Lesson 1: the irregular comparatives.
    {
      id: "it-u37l1",
      unit: 37,
      lesson: 1,
      title: "Meglio e peggio",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Say what is better or worse — sto meglio, il ristorante migliore — and who is the older or younger sibling.",
      items: [
        { id: "it-u37l1-meglio", type: "vocab", front: "meglio", reading: "meglio", meaning: "better", example: { jp: "Oggi sto meglio di ieri, ma sono ancora stanco.", en: "Today I feel better than yesterday, but I'm still tired." }, drill: { jp: "Giulia canta meglio di Marco.", en: "Giulia sings better than Marco." }, accept: ["better off", "rather", "in a better way"], hint: "\"MEH-lyo\" — gli is the soft lly. The ADVERB: better at doing (canta meglio). A better thing is migliore. È meglio + infinitive = it's better to: è meglio partire presto." },
        { id: "it-u37l1-peggio", type: "vocab", front: "peggio", reading: "peggio", meaning: "worse", example: { jp: "Ieri stavo male, ma oggi sto ancora peggio.", en: "Yesterday I felt ill, but today I feel even worse." }, drill: { jp: "Marco guida peggio di Luca.", en: "Marco drives worse than Luca." }, accept: ["worse off", "more badly", "in a worse way"], hint: "\"PED-jo\" — hold the gg. The adverb, opposite of meglio: guida peggio. Tanto peggio = too bad." },
        { id: "it-u37l1-migliore", type: "vocab", front: "migliore", reading: "migliore", meaning: "best", example: { jp: "È il ristorante migliore della città, ma è anche il più caro.", en: "It's the best restaurant in town, but it's also the most expensive." }, drill: { jp: "Luca è il mio migliore amico.", en: "Luca is my best friend." }, accept: ["better", "finest", "top"], hint: "\"mee-LYOH-reh\" — the ADJECTIVE: un vino migliore = a better wine; il migliore = the best. Plural migliori. It replaces più buono, except when talking about taste." },
        { id: "it-u37l1-peggiore", type: "vocab", front: "peggiore", reading: "peggiore", meaning: "worst", example: { jp: "Il lunedì è il giorno peggiore della settimana, perché devo lavorare.", en: "Monday is the worst day of the week, because I have to work." }, drill: { jp: "Questo caffè è il peggiore della città.", en: "This coffee is the worst in town." }, accept: ["worse", "poorest", "the worst one"], hint: "\"ped-JOH-reh\" — the adjective; peggio is the adverb. Il peggiore = the worst. Plural peggiori." },
        { id: "it-u37l1-maggiore", type: "vocab", front: "maggiore", reading: "maggiore", meaning: "elder", example: { jp: "Ho una sorella maggiore che abita a Milano.", en: "I have an older sister who lives in Milan." }, drill: { jp: "Il problema maggiore è il prezzo.", en: "The main problem is the price." }, accept: ["older", "eldest", "bigger", "main"], hint: "\"mad-JOH-reh\" — with family it means older: un fratello maggiore. Elsewhere bigger or main: il problema maggiore. Opposite: minore." },
        { id: "it-u37l1-minore", type: "vocab", front: "minore", reading: "minore", meaning: "younger", example: { jp: "Il fratello minore di Giulia ha solo sei anni, ma legge già.", en: "Giulia's younger brother is only six, but he can already read." }, drill: { jp: "Luca è il figlio minore.", en: "Luca is the younger son." }, accept: ["youngest", "smaller", "minor", "lesser"], hint: "\"mee-NOH-reh\" — with family it means younger; elsewhere smaller or lesser. Opposite: maggiore. Same form for masculine and feminine." },
      ],
    },
    // Lesson 2: as much as, the same as, different from.
    {
      id: "it-u37l2",
      unit: 37,
      lesson: 2,
      title: "Tanto quanto",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Compare two things as equal or different — tanto quanto, così … come, rispetto a, uguale, diverso, simile.",
      items: [
        { id: "it-u37l2-tanto", type: "vocab", front: "tanto", reading: "tanto", meaning: "so much", example: { jp: "Lavoro tanto quanto mio fratello, ma guadagno meno.", en: "I work as much as my brother, but I earn less." }, drill: { jp: "Grazie tanto per il regalo.", en: "Thanks so much for the present." }, accept: ["a lot", "as much", "so"], hint: "\"TAHN-toh\" — tanto quanto = as much as. As an adjective it agrees: tanta gente, tanti amici. Grazie tanto = thanks so much." },
        { id: "it-u37l2-cosi", type: "vocab", front: "così", reading: "cosi", meaning: "like this", example: { jp: "Non è così difficile come pensavo.", en: "It isn't as difficult as I thought." }, drill: { jp: "Il pane si fa così.", en: "This is how you make bread." }, accept: ["this way", "like that", "thus", "as"], hint: "\"koh-ZEE\" — accent on the last i. così … come = as … as: non è così caro come dicono. Così così (u2) = so-so." },
        { id: "it-u37l2-rispettoa", type: "vocab", front: "rispetto a", reading: "rispettoa", meaning: "compared with", example: { jp: "Rispetto all'anno scorso, quest'anno ho studiato di più.", en: "Compared with last year, I've studied more this year." }, drill: { jp: "Bologna è piccola rispetto a Roma.", en: "Bologna is small compared with Rome." }, accept: ["compared to", "in comparison with", "relative to", "as opposed to"], hint: "\"rees-PET-toh a\" — the a fuses with an article: rispetto al mese scorso. Il rispetto alone is respect." },
        { id: "it-u37l2-uguale", type: "vocab", front: "uguale", reading: "uguale", meaning: "equal", example: { jp: "Le due giacche sono uguali, ma una costa cento euro di più.", en: "The two jackets are the same, but one costs a hundred euros more." }, drill: { jp: "Il prezzo è uguale per tutti.", en: "The price is the same for everyone." }, accept: ["the same", "identical", "alike"], hint: "\"oo-GWAH-leh\" — one form for masculine and feminine, plural uguali. uguale A: è uguale al mio. Per me è uguale = it's all the same to me." },
        { id: "it-u37l2-diverso", type: "vocab", front: "diverso", reading: "diverso", meaning: "different", example: { jp: "Mio fratello è molto diverso da mia sorella: lui è timido e lei è allegra.", en: "My brother is very different from my sister: he is shy and she is cheerful." }, drill: { jp: "Questo vino è diverso.", en: "This wine is different." }, accept: ["unlike", "distinct", "dissimilar"], hint: "\"dee-VER-so\" — diverso DA, not di: diverso da Marco. Before a plural noun it means several: diverse volte = several times." },
        { id: "it-u37l2-simile", type: "vocab", front: "simile", reading: "simile", meaning: "similar", example: { jp: "Il tuo cane è simile al mio: anche lui ha paura dei gatti.", en: "Your dog is similar to mine: he's scared of cats too." }, drill: { jp: "Il colore è simile.", en: "The colour is similar." }, accept: ["alike", "like", "comparable"], hint: "\"SEE-mee-leh\" — stress on the FIRST syllable, not si-MEE-leh. simile A: simile al mio. Plural simili." },
      ],
    },
    // Lesson 3: how likely, and what you wish — with vorrei / potrei.
    {
      id: "it-u37l3",
      unit: 37,
      lesson: 3,
      title: "Magari!",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Say how likely something is — forse, probabilmente, certo — and wish or ask politely with magari and the conditional (potrei, preferirei).",
      items: [
        { id: "it-u37l3-invece", type: "vocab", front: "invece", reading: "invece", meaning: "instead", example: { jp: "Volevo andare al mare, invece sono restato a casa.", en: "I wanted to go to the seaside; instead I stayed at home." }, drill: { jp: "Prendo un tè invece del caffè.", en: "I'll have a tea instead of coffee." }, accept: ["on the other hand", "whereas", "but rather"], hint: "\"een-VEH-cheh\" — invece DI + noun or infinitive: invece di lavorare. Alone it flips a contrast: io lavoro, tu invece dormi." },
        { id: "it-u37l3-magari", type: "vocab", front: "magari", reading: "magari", meaning: "if only", example: { jp: "Domani vieni al mare? — Magari! Ma devo lavorare.", en: "Coming to the seaside tomorrow? — I wish! But I have to work." }, drill: { jp: "Magari ci vediamo domani.", en: "Maybe we'll see each other tomorrow." }, accept: ["I wish", "maybe", "hopefully"], hint: "\"ma-GAH-ree\" — stress on GAH. Alone, Magari! = if only / I wish. Inside a sentence it softens to maybe: magari vengo anch'io." },
        { id: "it-u37l3-forse", type: "vocab", front: "forse", reading: "forse", meaning: "perhaps", example: { jp: "Forse potrei venire anch'io, ma non sono sicuro.", en: "Maybe I could come too, but I'm not sure." }, drill: { jp: "Forse Marco è già partito.", en: "Perhaps Marco has already left." }, accept: ["maybe", "possibly", "might"], hint: "\"FOR-seh\" — the plain everyday maybe, with the normal indicative: forse è tardi. Forse sì, forse no." },
        { id: "it-u37l3-probabilmente", type: "vocab", front: "probabilmente", reading: "probabilmente", meaning: "probably", example: { jp: "Luca non risponde: probabilmente dorme ancora.", en: "Luca isn't answering: he's probably still asleep." }, drill: { jp: "Probabilmente il negozio è chiuso.", en: "The shop is probably closed." }, accept: ["most likely", "likely", "in all likelihood"], hint: "\"pro-ba-beel-MEN-teh\" — -mente is Italian's -ly: probabile → probabilmente. Stress on MEN." },
        { id: "it-u37l3-certo", type: "vocab", front: "certo", reading: "certo", meaning: "of course", example: { jp: "Potrei usare il tuo telefono? — Certo, è sul tavolo.", en: "Could I use your phone? — Of course, it's on the table." }, drill: { jp: "Certo che vengo anch'io.", en: "Of course I'm coming too." }, accept: ["certainly", "definitely", "surely"], hint: "\"CHER-toh\" — the everyday yes-of-course. Certo che sì! = of course! As an adjective it means certain: a un certo punto." },
        { id: "it-u37l3-sicuro", type: "vocab", front: "sicuro", reading: "sicuro", meaning: "sure", example: { jp: "Non sono sicuro di poter venire, ma ci provo.", en: "I'm not sure I can come, but I'll try." }, drill: { jp: "Questo quartiere è sicuro.", en: "This neighbourhood is safe." }, accept: ["certain", "safe", "secure"], hint: "\"see-KOO-roh\" — sure AND safe: sei sicuro? / una strada sicura. sicuro DI + infinitive: sono sicuro di vincere." },
      ],
    },
    // Lesson 4: being able, being good at, and soft advice (dovresti, potresti).
    {
      id: "it-u37l4",
      unit: 37,
      lesson: 4,
      title: "Saper fare",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Say what someone is able to do or good at, and give advice gently with the conditional — dovresti, ti consiglio di…",
      items: [
        { id: "it-u37l4-capace", type: "vocab", front: "capace", reading: "capace", meaning: "capable", example: { jp: "Non sono capace di cucinare, quindi mangio spesso al ristorante.", en: "I can't cook, so I often eat at restaurants." }, drill: { jp: "Marco è capace di tutto.", en: "Marco is capable of anything." }, accept: ["able", "competent", "skilled"], hint: "\"ka-PAH-cheh\" — capace DI + infinitive: sei capace di nuotare? One form for masculine and feminine." },
        { id: "it-u37l4-bravo", type: "vocab", front: "bravo", reading: "bravo", meaning: "good at something", example: { jp: "Giulia è brava a disegnare, ma non sa cantare.", en: "Giulia is good at drawing, but she can't sing." }, drill: { jp: "Mio figlio è bravo a scuola.", en: "My son does well at school." }, accept: ["skilled", "clever", "talented", "well done"], hint: "\"BRAH-vo\" — bravo A + infinitive: brava a cantare. It agrees: brava, bravi. Bravo! alone = well done!" },
        { id: "it-u37l4-ingradodi", type: "vocab", front: "in grado di", reading: "ingradodi", meaning: "able to", example: { jp: "Dopo un anno di corso, Luca era in grado di leggere il giornale.", en: "After a year of classes, Luca was able to read the newspaper." }, drill: { jp: "Non sono in grado di guidare.", en: "I'm not able to drive." }, accept: ["capable of", "in a position to", "fit to"], hint: "\"een GRAH-doh dee\" — essere in grado di + infinitive: a little more formal than potere. Il grado alone is a degree." },
        { id: "it-u37l4-ilconsiglio", type: "vocab", front: "il consiglio", reading: "ilconsiglio", meaning: "advice", example: { jp: "Ti do un consiglio: se vuoi imparare, dovresti leggere ogni giorno.", en: "Here's some advice: if you want to learn, you should read every day." }, drill: { jp: "Il consiglio di Marco è buono.", en: "Marco's advice is good." }, accept: ["tip", "suggestion", "piece of advice"], hint: "\"kon-SEE-lyo\" — countable in Italian: un consiglio, due consigli. Also a council: il consiglio comunale." },
        { id: "it-u37l4-consigliare", type: "vocab", front: "consigliare", reading: "consigliare", meaning: "to advise", example: { jp: "Il medico mi ha consigliato di camminare ogni giorno, invece di prendere la macchina.", en: "The doctor advised me to walk every day instead of taking the car." }, drill: { jp: "Posso consigliare questo ristorante.", en: "I can recommend this restaurant." }, accept: ["to recommend", "to suggest", "to counsel"], hint: "\"kon-see-LYAH-reh\" — consigliare a qualcuno DI fare: ti consiglio di partire presto. Che cosa mi consiglia? = what do you recommend?" },
        { id: "it-u37l4-preferire", type: "vocab", front: "preferire", reading: "preferire", meaning: "to prefer", example: { jp: "Preferirei restare a casa stasera, perché sono stanco.", en: "I'd rather stay at home tonight, because I'm tired." }, drill: { jp: "È normale preferire il mare.", en: "It's normal to prefer the sea." }, accept: ["to like better", "to favour", "would rather", "to favor"], hint: "\"preh-feh-REE-reh\" — an -isc- verb: preferisco, preferisci, preferisce. No di before an infinitive: preferisco camminare. Preferirei = I'd rather." },
      ],
    },
  ],
};
