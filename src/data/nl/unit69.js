// NL Unit 69 — Erover, daarmee, waarop ("Pronominal adverbs") — B1
// Slot u69, Grammar 6. Dutch never puts a preposition before het/dat/wat when they
// stand for a THING: over het → erover, met dat → daarmee, op wat → waarop. Each
// pronominal adverb is its own card. Every example shows the JOINED form and the SPLIT
// form (er … over, daar … aan), because the split is what a learner actually hears;
// every drill carries the joined form as one whole word.
// waarover and waarmee are u36's and are used freely here, not re-carded.
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT69 = {
  id: "nl-u69",
  lang: "nl",
  title: "Erover, daarmee, waarop",
  order: 69,
  stage: "b1",
  lessons: [
    {
      id: "nl-u69l1",
      unit: 69,
      lesson: 1,
      title: "er + preposition: about it, of it, on it",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Talk about a thing without naming it again — erover, ervan, erop, ermee, erin, eraan — and split them round the middle of the clause: ik heb er niet aan gedacht.",
      items: [
        { id: "nl-u69l1-erover", type: "vocab", front: "erover", reading: "erover", meaning: "about it", example: { jp: "Het boek was spannend, maar ik kan er nu niet over praten. Morgen vertel ik je erover.", en: "The book was exciting, but I can't talk about it now. Tomorrow I'll tell you about it." }, accept: ["about it", "concerning it", "on the subject"], drill: { jp: "Ik wil erover praten", en: "I want to talk about it" }, hint: "er-OH-ver, stress on the o. For a THING Dutch never says 'over het': over het boek → erover. Anything in between splits it: ik praat er niet over." },
        { id: "nl-u69l1-ervan", type: "vocab", front: "ervan", reading: "ervan", meaning: "of it (from it)", example: { jp: "Hou je van koffie? Ja, ik hou ervan, maar ik drink er niet te veel van.", en: "Do you like coffee? Yes, I love it, but I don't drink too much of it." }, accept: ["of it", "from it", "out of it"], drill: { jp: "Ik heb ervan genoten", en: "I enjoyed it" }, hint: "er-VAN. houden van, genieten van, weten van: van + it = ervan. Split: ik weet er niets van." },
        { id: "nl-u69l1-erop", type: "vocab", front: "erop", reading: "erop", meaning: "on it", example: { jp: "Daar staat de tafel. Zet de koffie erop, maar ga er niet op zitten!", en: "There's the table. Put the coffee on it, but don't sit on it!" }, accept: ["on it", "onto it", "upon it", "for it (waiting)"], drill: { jp: "Sanne wacht erop", en: "Sanne is waiting for it" }, hint: "er-OP. wachten op, hopen op, trots op: op + it = erop. Split: we wachten er al een uur op." },
        { id: "nl-u69l1-ermee", type: "vocab", front: "ermee", reading: "ermee", meaning: "with it (using it)", example: { jp: "Ik heb een oude laptop. Wat moet ik ermee doen? Ik werk er nooit meer mee.", en: "I've got an old laptop. What should I do with it? I never work with it any more." }, accept: ["with it", "using it", "by means of it"], drill: { jp: "Je moet ermee stoppen", en: "You have to stop it" }, hint: "er-MAY — met turns into mee here, never 'ermet'. stoppen met, blij met: ermee. Split: ik ben er blij mee." },
        { id: "nl-u69l1-erin", type: "vocab", front: "erin", reading: "erin", meaning: "in it (into it)", example: { jp: "De doos is nog leeg. Stop de boeken erin, maar doe er geen glas in.", en: "The box is still empty. Put the books in it, but don't put any glass in it." }, accept: ["in it", "into it", "inside it"], drill: { jp: "Ik geloof erin", en: "I believe in it" }, hint: "er-IN. in + it = erin — in a box AND in an idea: ik geloof erin. Split: er zit niets in." },
        { id: "nl-u69l1-eraan", type: "vocab", front: "eraan", reading: "eraan", meaning: "to it (thinking of it)", example: { jp: "Morgen is de toets. Denk eraan, want vorige week had Daan er ook niet aan gedacht.", en: "The test is tomorrow. Remember it, because last week Daan didn't think of it either." }, accept: ["to it", "of it (thinking)", "on it (working)"], drill: { jp: "Ik werk eraan", en: "I'm working on it" }, hint: "er-AAN. denken aan, werken aan: aan + it = eraan. Denk eraan! = remember! Split: ik heb er niet aan gedacht." },
      ],
    },
    {
      id: "nl-u69l2",
      unit: 69,
      lesson: 2,
      title: "More er-words: for it, against it, behind it",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Say you are for or against something, that you were there, and that you found something out: ik ben ervoor, ik was erbij, ik kwam erachter.",
      items: [
        { id: "nl-u69l2-ervoor", type: "vocab", front: "ervoor", reading: "ervoor", meaning: "for it (in favour)", example: { jp: "Een nieuw park in de buurt? Ik ben ervoor, en ik wil er ook voor stemmen.", en: "A new park in the neighbourhood? I'm for it, and I want to vote for it too." }, accept: ["for it", "in favour of it", "before it", "for it (in favor)", "in favor of it"], drill: { jp: "Ik heb ervoor betaald", en: "I paid for it" }, hint: "er-VOHR. voor + it = ervoor: betalen voor, kiezen voor, bang voor. Ik ben ervoor = I'm in favour. Split: ik ben er niet bang voor." },
        { id: "nl-u69l2-erbij", type: "vocab", front: "erbij", reading: "erbij", meaning: "along with it (there, present)", example: { jp: "Het feest was leuk. Was jij erbij? Nee, maar Sanne was er wel bij.", en: "The party was fun. Were you there? No, but Sanne was." }, accept: ["along with it", "there (present)", "with it (added)", "present"], drill: { jp: "Ik wil erbij zijn", en: "I want to be there" }, hint: "er-BAY. Two uses: erbij zijn = be there, take part; and 'added to it': wil je er melk bij? Split: ik was er niet bij." },
        { id: "nl-u69l2-ernaar", type: "vocab", front: "ernaar", reading: "ernaar", meaning: "at it (towards it)", example: { jp: "Dit is een mooi lied. Luister ernaar! Ik luister er elke dag naar.", en: "This is a lovely song. Listen to it! I listen to it every day." }, accept: ["at it", "to it (listening)", "towards it", "for it (searching)"], drill: { jp: "Wij kijken ernaar", en: "We're looking at it" }, hint: "er-NAAR. naar + it = ernaar: kijken naar, luisteren naar, zoeken naar. Split: ik zoek er al een uur naar." },
        { id: "nl-u69l2-ertegen", type: "vocab", front: "ertegen", reading: "ertegen", meaning: "against it", example: { jp: "De gemeente wil een nieuwe weg, maar de buren zijn ertegen. Ik heb er niets tegen.", en: "The council wants a new road, but the neighbours are against it. I have nothing against it." }, accept: ["against it", "opposed to it", "not in favour", "not in favor"], drill: { jp: "Wij stemmen ertegen", en: "We are voting against it" }, hint: "er-TAY-khen. tegen + it = ertegen. Er niets tegen hebben = not to mind. Split: ik kan er niet tegen = I can't stand it." },
        { id: "nl-u69l2-erachter", type: "vocab", front: "erachter", reading: "erachter", meaning: "behind it (finding out)", example: { jp: "Hoe ben je erachter gekomen? Ik kwam er gisteren pas achter.", en: "How did you find out? I only found out yesterday." }, accept: ["behind it", "find out", "get to the bottom of it"], drill: { jp: "Ik wil erachter komen", en: "I want to find out" }, hint: "er-AKH-ter. Literally 'behind it'; erachter komen = to find out. Split: ik kwam er pas later achter." },
        { id: "nl-u69l2-eronder", type: "vocab", front: "eronder", reading: "eronder", meaning: "under it (underneath)", example: { jp: "Waar zijn mijn schoenen? Kijk onder het bed, misschien liggen ze eronder. Nee, er ligt niets onder.", en: "Where are my shoes? Look under the bed, maybe they're under it. No, there's nothing under it." }, accept: ["under it", "underneath it", "below it"], drill: { jp: "De kat slaapt eronder", en: "The cat sleeps under it" }, hint: "er-ON-der. onder + it = eronder. Split: er ligt niets onder. Boven, naast and achter work the same: erboven, ernaast." },
      ],
    },
    {
      id: "nl-u69l3",
      unit: 69,
      lesson: 3,
      title: "daar + preposition: pointing back at 'that'",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Point back at what someone just said and put it first for weight: Daar heb ik niet aan gedacht. Daarvoor heb ik geen tijd.",
      items: [
        { id: "nl-u69l3-daarmee", type: "vocab", front: "daarmee", reading: "daarmee", meaning: "with that", example: { jp: "Je bent altijd te laat. Wat wil je daarmee zeggen? Daar ben ik niet blij mee!", en: "You're always late. — What do you mean by that? I'm not happy about that!" }, accept: ["with that", "by that", "with that thing"], drill: { jp: "Daarmee is alles duidelijk", en: "That makes everything clear" }, hint: "DAAR-may, stress on daar. Like ermee, but pointing: 'with THAT'. Daar can go first and leave mee at the end: daar ben ik blij mee." },
        { id: "nl-u69l3-daarover", type: "vocab", front: "daarover", reading: "daarover", meaning: "about that", example: { jp: "Je wilt verhuizen? Daar heb je niets over gezegd! Daarover moeten we echt praten.", en: "You want to move house? You didn't say anything about that! We really need to talk about that." }, accept: ["about that", "on that subject", "concerning that"], drill: { jp: "Daarover praten we morgen", en: "We'll talk about that tomorrow" }, hint: "DAAR-oh-ver. A stressed 'about THAT' — the form for answering back and arguing. Split: daar weet ik niets over." },
        { id: "nl-u69l3-daarvan", type: "vocab", front: "daarvan", reading: "daarvan", meaning: "of that (from that)", example: { jp: "Wil je nog taart? Nee, dank je, daarvan heb ik al genoeg gegeten.", en: "More cake? No thanks, I've already eaten enough of that." }, accept: ["of that", "from that", "about that (knowing)"], drill: { jp: "Daarvan weet ik niets", en: "I know nothing about that" }, hint: "DAAR-van. 'Of/from THAT': Daar … van often splits round the verb: daar heb ik genoeg van = I've had enough of that." },
        { id: "nl-u69l3-daarop", type: "vocab", front: "daarop", reading: "daarop", meaning: "on that", example: { jp: "Zet de koffie maar op de kast. Daarop? Daar liggen al drie boeken op!", en: "Just put the coffee on the cupboard. — On that? There are already three books on it!" }, accept: ["on that", "for that (waiting)", "upon that"], drill: { jp: "Daarop wachten we al lang", en: "We've been waiting for that for a long time" }, hint: "DAAR-op. 'On THAT', and with wachten or hopen 'for that'. In stories daarop also means 'after that, thereupon'." },
        { id: "nl-u69l3-daaraan", type: "vocab", front: "daaraan", reading: "daaraan", meaning: "to that (thinking of that)", example: { jp: "Morgen is de toets. Daar had ik niet aan gedacht! Daaraan zie je dat ik moe ben.", en: "The test is tomorrow. — I hadn't thought of that! That shows you I'm tired." }, accept: ["to that", "of that (thinking)", "on that (working)"], drill: { jp: "Daaraan werk ik nu", en: "I'm working on that now" }, hint: "DAAR-aan. denken aan, werken aan: 'of/on THAT'. The classic: daar heb ik niet aan gedacht = I hadn't thought of that. Daaraan zie je… = that shows you…" },
        { id: "nl-u69l3-daarvoor", type: "vocab", front: "daarvoor", reading: "daarvoor", meaning: "for that (before that)", example: { jp: "Je wilt naar Japan? Daar heb je veel geld voor nodig. Daarvoor moet je eerst sparen.", en: "You want to go to Japan? You need a lot of money for that. For that you have to save first." }, accept: ["for that", "before that", "for this purpose"], drill: { jp: "Daarvoor heb ik geen tijd", en: "I have no time for that" }, hint: "DAAR-vohr. 'For THAT' — and in time 'before that': daarvoor woonde ik in Utrecht. Split: daar heb je geld voor nodig." },
      ],
    },
    {
      id: "nl-u69l4",
      unit: 69,
      lesson: 4,
      title: "waar + preposition: what … on, of, for?",
      cefr: "B1",
      dominantMode: "produce",
      canDo: "Ask what something is about, for or on — Waar wacht je op? — and link a clause to a thing: het huis waarin ik woon.",
      items: [
        { id: "nl-u69l4-waarop", type: "vocab", front: "waarop", reading: "waarop", meaning: "on which (what on)", example: { jp: "Waar wacht je op? Op vrijdag, de dag waarop mijn vakantie begint.", en: "What are you waiting for? For Friday, the day my holiday starts." }, accept: ["on which", "what on", "what for (waiting)", "upon which"], drill: { jp: "Dat is de stoel waarop ik zit", en: "That's the chair I'm sitting on" }, hint: "WAAR-op. Question: waar … op? (Waar wacht je op?). Relative, for things: de dag waarop = the day on which. For people: op wie." },
        { id: "nl-u69l4-waarvan", type: "vocab", front: "waarvan", reading: "waarvan", meaning: "of which (what of)", example: { jp: "Ik zoek een film waarvan ik de naam vergeten ben. Weet jij waar ik het over heb?", en: "I'm looking for a film whose name I've forgotten. Do you know what I'm talking about?" }, accept: ["of which", "what of", "whose (things)", "from which"], drill: { jp: "Waarvan is die tafel gemaakt", en: "What is that table made of" }, hint: "WAAR-van. Question: waar … van? (Waar hou je van?). Relative, for things: waarvan = of which, whose: de film waarvan ik de naam vergeten ben." },
        { id: "nl-u69l4-waaraan", type: "vocab", front: "waaraan", reading: "waaraan", meaning: "to which (what to)", example: { jp: "Waar denk je aan? Aan het werk waaraan ik morgen moet beginnen.", en: "What are you thinking about? About the work I have to start on tomorrow." }, accept: ["to which", "what of (thinking)", "on which (working)"], drill: { jp: "Waaraan denk jij nu", en: "What are you thinking of now" }, hint: "WAAR-aan. denken aan, werken aan, beginnen aan: Waar denk je aan? Relative: het werk waaraan ik begin." },
        { id: "nl-u69l4-waarvoor", type: "vocab", front: "waarvoor", reading: "waarvoor", meaning: "for which (what for)", example: { jp: "Waar is dit geld voor? Dat is het geld waarvoor ik twee jaar heb gespaard.", en: "What is this money for? That's the money I saved for two years for." }, accept: ["for which", "what for", "why (what for)"], drill: { jp: "Waarvoor heb je dat nodig", en: "What do you need that for" }, hint: "WAAR-vohr. Waar is dit voor? = what's this for? Joined it also asks 'why, what for': waarvoor doe je dat?" },
        { id: "nl-u69l4-waarin", type: "vocab", front: "waarin", reading: "waarin", meaning: "in which (what in)", example: { jp: "Het huis waarin ik woon is oud, maar de straat waar het in staat is mooi.", en: "The house I live in is old, but the street it stands in is lovely." }, accept: ["in which", "what in", "where (inside which)"], drill: { jp: "De kamer waarin ik slaap is klein", en: "The room I sleep in is small" }, hint: "WAAR-in. For places and things: het huis waarin ik woon. In speech it often splits: het huis waar ik in woon." },
        { id: "nl-u69l4-waarnaar", type: "vocab", front: "waarnaar", reading: "waarnaar", meaning: "towards which (what at)", example: { jp: "Waar zoek je naar? Naar het boek waarnaar je gisteren vroeg.", en: "What are you looking for? For the book you asked about yesterday." }, accept: ["towards which", "what at", "what for (searching)"], drill: { jp: "Waarnaar kijk je", en: "What are you looking at" }, hint: "WAAR-naar. kijken naar, zoeken naar, vragen naar. Joined it sounds a bit formal; in speech: waar kijk je naar?" },
      ],
    },
  ],
};
