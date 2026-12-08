// IT Unit 108 — Grammatica 11 — il discorso (slot: grammar-11) — B2
// Discourse markers as words: ordering an argument, reformulating it, hedging a
// claim and weighing it. Relies on the A2/B1 connectives (in primo luogo, d'altra
// parte, in effetti, insomma, quindi, però, tuttavia, poiché, benché — u29/u36/
// u52/u69/u80) and on the congiuntivo (u66/u69): si direbbe che and non è escluso
// che take it. Every example is two clauses with the marker doing the work; the
// drills show the marker opening or framing a short claim.
export const IT_UNIT108 = {
  id: "it-u108",
  lang: "it",
  title: "Grammatica 11 — il discorso",
  order: 108,
  stage: "b2",
  lessons: [
    // Lesson 1: signposting — first, second, then, on the one hand, finally.
    {
      id: "it-u108l1",
      unit: 108,
      lesson: 1,
      title: "Ordinare il discorso",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Structure a spoken or written argument point by point — open it, number the points, balance two sides and close with a summary verdict.",
      items: [
        { id: "it-u108l1-anzitutto", type: "vocab", front: "anzitutto", reading: "anzitutto", meaning: "first and foremost", example: { jp: "Anzitutto vorrei ringraziare tutti, poi passerò ai problemi del progetto.", en: "First and foremost I'd like to thank everyone, then I'll move on to the project's problems." }, drill: { jp: "Anzitutto bisogna capire il problema", en: "First of all we need to understand the problem" }, accept: ["first of all", "above all", "to begin with", "first"], hint: "\"an-tsee-TOOT-toh\" — anzi + tutto. More formal than prima di tutto: it opens the first point of a speech or an essay." },
        { id: "it-u108l1-insecondoluogo", type: "vocab", front: "in secondo luogo", reading: "insecondoluogo", meaning: "secondly", example: { jp: "In primo luogo il progetto costa troppo, e in secondo luogo nessuno ha chiesto l'opinione dei cittadini.", en: "Firstly the project costs too much, and secondly nobody asked the citizens' opinion." }, drill: { jp: "In secondo luogo manca il tempo", en: "Secondly there isn't enough time" }, accept: ["in the second place", "second", "second of all", "next"], hint: "\"een seh-KON-doh LWOH-go\" — follows in primo luogo; the third point is in terzo luogo. Literally \"in second place\"." },
        { id: "it-u108l1-successivamente", type: "vocab", front: "successivamente", reading: "successivamente", meaning: "subsequently", example: { jp: "Prima abbiamo raccolto i dati e successivamente li abbiamo confrontati con quelli dell'anno scorso.", en: "First we collected the data and subsequently we compared them with last year's." }, drill: { jp: "Successivamente il governo ha cambiato la legge", en: "Subsequently the government changed the law" }, accept: ["afterwards", "later on", "thereafter", "after that"], hint: "\"soot-ches-see-va-MEN-teh\" — the written poi or dopo. Successivo = following: il giorno successivo, the next day." },
        { id: "it-u108l1-daunlato", type: "vocab", front: "da un lato", reading: "daunlato", meaning: "on the one hand", example: { jp: "Da un lato il lavoro da casa fa risparmiare tempo, dall'altro ci fa sentire più soli.", en: "On the one hand working from home saves time, on the other it makes us feel more alone." }, drill: { jp: "Da un lato capisco la tua scelta", en: "On the one hand I understand your choice" }, accept: ["on one hand", "on the one side", "for one thing", "on one side"], hint: "\"da oon LAH-toh\" — il lato = side. It waits for its partner: dall'altro (lato) or d'altra parte. Da una parte works the same way." },
        { id: "it-u108l1-indefinitiva", type: "vocab", front: "in definitiva", reading: "indefinitiva", meaning: "ultimately", example: { jp: "Il progetto ha avuto molti problemi, ma in definitiva è stato un successo.", en: "The project had lots of problems, but ultimately it was a success." }, drill: { jp: "In definitiva la colpa è nostra", en: "Ultimately the fault is ours" }, accept: ["in the end", "all things considered", "when all is said and done", "at the end of the day"], hint: "\"een deh-fee-nee-TEE-va\" — weighs everything and gives the verdict. Not \"definitively\" (that is definitivamente). Spoken: alla fine." },
        { id: "it-u108l1-riassumendo", type: "vocab", front: "riassumendo", reading: "riassumendo", meaning: "to sum up", example: { jp: "Riassumendo, il piano è buono, però servono più tempo e più denaro di quanto pensassimo.", en: "To sum up, the plan is good, but it needs more time and more money than we thought." }, drill: { jp: "Riassumendo il progetto è troppo caro", en: "To sum up the project is too expensive" }, accept: ["in summary", "summing up", "to summarise", "in short", "to summarize"], hint: "\"ree-as-soo-MEN-doh\" — the gerund of riassumere (to summarise): \"summarising\". It opens the last paragraph, like in sintesi and insomma." },
      ],
    },
    // Lesson 2: clarifying and reformulating — what is actually the case.
    {
      id: "it-u108l2",
      unit: 108,
      lesson: 2,
      title: "Precisare",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Correct an appearance with the reality behind it, boil a long argument down to its core and narrow a general rule to the case in front of you.",
      items: [
        { id: "it-u108l2-inrealta", type: "vocab", front: "in realtà", reading: "inrealta", meaning: "actually", example: { jp: "Sembra un compito facile, ma in realtà richiede molta attenzione.", en: "It looks like an easy task, but actually it takes a lot of care." }, drill: { jp: "In realtà il problema è diverso", en: "Actually the problem is different" }, accept: ["in reality", "in fact", "really", "as a matter of fact"], hint: "\"een reh-al-TAH\" — false friend: English \"actually\" is in realtà, while attualmente means \"currently\". It corrects what something seems to be." },
        { id: "it-u108l2-difatto", type: "vocab", front: "di fatto", reading: "difatto", meaning: "in practice", example: { jp: "La legge esiste da anni, ma di fatto nessuno la rispetta.", en: "The law has existed for years, but in practice nobody respects it." }, drill: { jp: "Di fatto il capo decide tutto", en: "In practice the boss decides everything" }, accept: ["effectively", "in effect", "practically", "as things stand"], hint: "\"dee FAHT-toh\" — the Latin de facto in Italian: what really happens, whatever the rules say. Not infatti (indeed), which agrees with what came before." },
        { id: "it-u108l2-insostanza", type: "vocab", front: "in sostanza", reading: "insostanza", meaning: "in essence", example: { jp: "Il discorso del ministro era lungo e complicato, ma in sostanza ha detto di no.", en: "The minister's speech was long and complicated, but in essence he said no." }, drill: { jp: "In sostanza hai ragione tu", en: "Essentially you're right" }, accept: ["essentially", "basically", "in substance", "at bottom"], hint: "\"een sos-TAN-tsa\" — la sostanza = substance. Strips a long argument to its core; in sintesi shortens it, in sostanza finds its heart." },
        { id: "it-u108l2-nellafattispecie", type: "vocab", front: "nella fattispecie", reading: "nellafattispecie", meaning: "in the case at hand", example: { jp: "Il regolamento prevede alcune eccezioni, ma nella fattispecie nessuna di queste si può usare.", en: "The regulations allow for some exceptions, but in the case at hand none of them can be used." }, drill: { jp: "Nella fattispecie la regola non vale", en: "In this specific case the rule doesn't apply" }, accept: ["in this particular case", "in this specific case", "in the present case", "specifically"], hint: "\"NEL-la fat-tees-PEH-cheh\" — legal and bureaucratic: la fattispecie is \"the case as the law defines it\". In speech: in questo caso." },
        { id: "it-u108l2-perlopiu", type: "vocab", front: "per lo più", reading: "perlopiu", meaning: "for the most part", example: { jp: "Gli studenti di questo corso sono per lo più stranieri, perciò le lezioni si fanno in inglese.", en: "The students on this course are mostly foreigners, so the lessons are given in English." }, drill: { jp: "La sera resto per lo più a casa", en: "In the evening I mostly stay at home" }, accept: ["mostly", "mainly", "largely", "generally"], hint: "\"per lo PYOO\" — also written perlopiù, one word. Softer than sempre: true most of the time, not all of it." },
        { id: "it-u108l2-adognimodo", type: "vocab", front: "ad ogni modo", reading: "adognimodo", meaning: "at any rate", example: { jp: "Non so se il treno arriverà in orario; ad ogni modo ti chiamo appena arrivo.", en: "I don't know if the train will be on time; at any rate I'll call you as soon as I arrive." }, drill: { jp: "Ad ogni modo grazie di tutto", en: "Anyway thanks for everything" }, accept: ["anyway", "in any case", "anyhow", "at all events"], hint: "\"ad OH-nyee MOH-doh\" — also a ogni modo, in ogni modo. Closes a digression and goes back to the point, like comunque." },
      ],
    },
    // Lesson 3: hedging — say how sure you are, and whose claim it is.
    {
      id: "it-u108l3",
      unit: 108,
      lesson: 3,
      title: "Con cautela",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Report a claim you can't prove without overstating it — mark it as a guess, a likelihood, an appearance or hearsay, and keep a possibility open.",
      items: [
        { id: "it-u108l3-presumibilmente", type: "vocab", front: "presumibilmente", reading: "presumibilmente", meaning: "presumably", example: { jp: "Il volo è partito con due ore di ritardo, quindi presumibilmente arriveremo dopo cena.", en: "The flight left two hours late, so presumably we'll arrive after dinner." }, drill: { jp: "Presumibilmente la riunione finirà tardi", en: "Presumably the meeting will end late" }, accept: ["supposedly", "one presumes", "I presume", "I suppose"], hint: "\"preh-zoo-mee-beel-MEN-teh\" — from presumere (to presume). The writer guesses and says so: weaker than certamente, stronger than forse." },
        { id: "it-u108l3-verosimilmente", type: "vocab", front: "verosimilmente", reading: "verosimilmente", meaning: "in all likelihood", example: { jp: "I prezzi sono saliti di nuovo, perciò verosimilmente la gente spenderà meno quest'inverno.", en: "Prices have gone up again, so in all likelihood people will spend less this winter." }, drill: { jp: "Verosimilmente il governo cadrà presto", en: "In all likelihood the government will fall soon" }, accept: ["most likely", "very probably", "in all probability", "likely"], hint: "\"veh-ro-see-meel-MEN-teh\" — vero + simile, \"like the truth\". The journalist's hedge: likely, not proven. Verosimile = believable." },
        { id: "it-u108l3-sidirebbe", type: "vocab", front: "si direbbe", reading: "sidirebbe", meaning: "one would say", example: { jp: "Si direbbe che il nuovo direttore non abbia molta esperienza, perché esita su ogni decisione.", en: "One would say the new director doesn't have much experience, because he hesitates over every decision." }, drill: { jp: "Si direbbe che stia per piovere", en: "It looks as if it's about to rain" }, accept: ["it would seem", "it looks like", "you would think", "one would think"], hint: "\"see dee-REB-beh\" — conditional of dire with impersonal si: a cautious \"it seems\". Si direbbe che + congiuntivo: si direbbe che sia stanco." },
        { id: "it-u108l3-apparentemente", type: "vocab", front: "apparentemente", reading: "apparentemente", meaning: "seemingly", example: { jp: "Apparentemente è tutto a posto, ma i conti non tornano.", en: "Seemingly everything is fine, but the figures don't add up." }, drill: { jp: "Apparentemente il problema è risolto", en: "Seemingly the problem is solved" }, accept: ["on the surface", "outwardly", "to all appearances", "on the face of it"], hint: "\"ap-pa-ren-teh-MEN-teh\" — mostly \"on the surface (but not really)\". For \"apparently, I hear\", Italians say a quanto pare." },
        { id: "it-u108l3-aquantosidice", type: "vocab", front: "a quanto si dice", reading: "aquantosidice", meaning: "reportedly", example: { jp: "A quanto si dice, il ristorante chiuderà a gennaio perché l'affitto è diventato troppo caro.", en: "Reportedly the restaurant will close in January because the rent has become too expensive." }, drill: { jp: "A quanto si dice è molto ricco", en: "Reportedly he's very rich" }, accept: ["so they say", "rumour has it", "allegedly", "by all accounts", "rumor has it"], hint: "\"a KWAN-toh see DEE-cheh\" — \"according to what is said\": hearsay, and the speaker keeps their distance from it. Cousin of a quanto pare." },
        { id: "it-u108l3-noneesclusoche", type: "vocab", front: "non è escluso che", reading: "noneesclusoche", meaning: "it can't be ruled out that", example: { jp: "Non è escluso che il governo aumenti le tasse, anche se il ministro lo nega.", en: "It can't be ruled out that the government will raise taxes, even though the minister denies it." }, drill: { jp: "Non è escluso che piova domani", en: "It may well rain tomorrow" }, accept: ["it is possible that", "it may well be that", "one can't exclude that", "it's not impossible that"], hint: "\"non EH es-KLOO-zo keh\" — escludere = to rule out. Always che + congiuntivo: non è escluso che venga." },
      ],
    },
    // Lesson 4: weighing and emphasising — conceding, stressing, giving a view.
    {
      id: "it-u108l4",
      unit: 108,
      lesson: 4,
      title: "Dare peso",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Give your view and give it weight — concede a fair point, flag a cause that is no accident, cut to the point and add a reason that clinches it.",
      items: [
        { id: "it-u108l4-vadettoche", type: "vocab", front: "va detto che", reading: "vadettoche", meaning: "it must be said that", example: { jp: "Il film è lento, ma va detto che gli attori sono bravissimi.", en: "The film is slow, but it must be said that the actors are excellent." }, drill: { jp: "Va detto che il prezzo è giusto", en: "It has to be said that the price is fair" }, accept: ["it has to be said that", "admittedly", "to be fair", "it should be said that"], hint: "\"va DET-toh keh\" — andare + past participle = \"must be\": va fatto, it must be done. A fair concession before praise or criticism." },
        { id: "it-u108l4-nonacaso", type: "vocab", front: "non a caso", reading: "nonacaso", meaning: "it's no coincidence", example: { jp: "Non a caso la città è piena di turisti, visto che il suo centro storico è famoso in tutto il mondo.", en: "It's no coincidence that the city is full of tourists, since its old town is famous all over the world." }, drill: { jp: "Non a caso ha vinto il premio", en: "It's no accident that he won the prize" }, accept: ["not by chance", "not for nothing", "no wonder", "it's no accident"], hint: "\"non a KAH-zo\" — il caso = chance. Points the reader at a cause they should notice: non a caso … = and that's no accident." },
        { id: "it-u108l4-amioavviso", type: "vocab", front: "a mio avviso", reading: "amioavviso", meaning: "in my view", example: { jp: "A mio avviso la proposta è interessante, anche se va modificata in alcuni punti.", en: "In my view the proposal is interesting, even though it needs changing in a few places." }, drill: { jp: "A mio avviso hai torto", en: "In my view you're wrong" }, accept: ["in my opinion", "to my mind", "as I see it", "I think"], hint: "\"a MEE-oh av-VEE-zo\" — the written secondo me. Also a Suo avviso (in your view, formal). L'avviso alone is a notice or warning." },
        { id: "it-u108l4-plausibile", type: "vocab", front: "plausibile", reading: "plausibile", meaning: "plausible", example: { jp: "La sua ipotesi è plausibile, ma non abbiamo ancora nessuna prova.", en: "His hypothesis is plausible, but we don't have any proof yet." }, drill: { jp: "Mi sembra un motivo plausibile", en: "It seems a plausible reason to me" }, accept: ["believable", "credible", "reasonable", "likely"], hint: "\"plow-ZEE-bee-leh\" — stress on ZEE, the au is \"ow\". One form for both genders. A claim that could be true, not one that is." },
        { id: "it-u108l4-ilpuntoeche", type: "vocab", front: "il punto è che", reading: "ilpuntoeche", meaning: "the point is", example: { jp: "Il prezzo va bene, il punto è che non abbiamo bisogno di un'altra macchina.", en: "The price is fine; the point is that we don't need another car." }, drill: { jp: "Il punto è che sono stanco", en: "The point is that I'm tired" }, accept: ["the thing is", "the crux is", "what matters is", "the issue is"], hint: "\"eel POON-toh EH keh\" — cuts to the heart after a concession. Il punto = point, dot, and in writing the full stop." },
        { id: "it-u108l4-tantopiuche", type: "vocab", front: "tanto più che", reading: "tantopiuche", meaning: "all the more so since", example: { jp: "Stasera non ho voglia di uscire, tanto più che domani mi devo alzare presto.", en: "I don't feel like going out tonight, all the more so since I have to get up early tomorrow." }, drill: { jp: "Resto a casa tanto più che piove", en: "I'm staying home especially as it's raining" }, accept: ["especially as", "particularly since", "all the more because", "the more so as"], hint: "\"TAN-toh pyoo keh\" — adds a second reason that makes the first one stronger. Takes the indicative: tanto più che è tardi." },
      ],
    },
  ],
};
