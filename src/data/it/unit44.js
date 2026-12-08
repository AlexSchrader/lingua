// IT Unit 44 — Reagire (slot: coverage-a2-5) — A2
// Coverage: the reactions that carry a conversation. A1's formulas are greetings
// and politeness (u2); this unit adds che + noun/adjective exclamations, the
// spoken interjections (dai, boh, figurati), surprise and agreement, and wishes.
// Every front is a fixed expression carded whole (constitution §7): the drill
// carries it verbatim, the example shows the situation that calls for it.
// Relies on u43 il compleanno (buon compleanno) and u26 il lupo (in bocca al lupo).
export const IT_UNIT44 = {
  id: "it-u44",
  lang: "it",
  title: "Reagire",
  order: 44,
  stage: "a2",
  lessons: [
    {
      id: "it-u44l1",
      unit: 44,
      lesson: 1,
      title: "Che peccato!",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "React to news with a che… exclamation — what a shame, how lovely, how boring, what luck — and say thank goodness.",
      items: [
        { id: "it-u44l1-chepeccato", type: "vocab", front: "che peccato", reading: "chepeccato", meaning: "what a shame", example: { jp: "Non puoi venire alla festa? Che peccato!", en: "You can't come to the party? What a shame!" }, drill: { jp: "Che peccato per la gita.", en: "What a shame about the trip." }, accept: ["what a pity", "too bad", "shame", "pity"], hint: "\"keh pek-KAH-toh\" — literally what a sin. Just Peccato! works too." },
        { id: "it-u44l1-menomale", type: "vocab", front: "meno male", reading: "menomale", meaning: "thank goodness", example: { jp: "Ho perso il portafoglio, ma meno male che c'erano solo dieci euro.", en: "I lost my wallet, but thank goodness there were only ten euros in it." }, drill: { jp: "Meno male che sei qui.", en: "Thank goodness you're here." }, accept: ["thank God", "luckily", "just as well", "phew"], hint: "\"MEH-no MAH-leh\" — literally less bad. Relief after a near miss; add che + a sentence: meno male che sei arrivato." },
        { id: "it-u44l1-chebello", type: "vocab", front: "che bello", reading: "chebello", meaning: "how lovely", example: { jp: "Domani andiamo al mare? Che bello!", en: "We're going to the seaside tomorrow? How lovely!" }, drill: { jp: "Che bello vedere il mare.", en: "How lovely to see the sea." }, accept: ["how nice", "how wonderful", "great", "how beautiful"], hint: "\"keh BEL-lo\" — bello stays masculine when it reacts to a whole situation. Pointing at a feminine thing: che bella!" },
        { id: "it-u44l1-cheschifo", type: "vocab", front: "che schifo", reading: "cheschifo", meaning: "how disgusting", example: { jp: "C'è un insetto nell'insalata! Che schifo!", en: "There's an insect in the salad! Yuck!" }, drill: { jp: "Che schifo questo caffè.", en: "This coffee is disgusting." }, accept: ["gross", "yuck", "disgusting", "how revolting"], hint: "\"keh SKEE-fo\" — sch is a hard sk. Strong but everyday; mi fa schifo = it disgusts me." },
        { id: "it-u44l1-chenoia", type: "vocab", front: "che noia", reading: "chenoia", meaning: "how boring", example: { jp: "Un'altra riunione di due ore? Che noia!", en: "Another two-hour meeting? How boring!" }, drill: { jp: "Che noia questa lezione.", en: "This lesson is so boring." }, accept: ["what a bore", "so boring", "boring", "what a drag"], hint: "\"keh NOY-a\" — la noia = boredom, the root of annoiato. For a dull film, a long queue, a meeting." },
        { id: "it-u44l1-chefortuna", type: "vocab", front: "che fortuna", reading: "chefortuna", meaning: "how lucky", example: { jp: "Hai vinto il biglietto per il concerto? Che fortuna!", en: "You won the concert ticket? How lucky!" }, drill: { jp: "Che fortuna trovare parcheggio qui.", en: "How lucky to find parking here." }, accept: ["what luck", "lucky", "lucky you", "how fortunate"], hint: "\"keh for-TOO-na\" — la fortuna is luck, not a fortune in money. Buona fortuna = good luck." },
      ],
    },
    {
      id: "it-u44l2",
      unit: 44,
      lesson: 2,
      title: "Dai!",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Use the little words that run spoken Italian — come on, no idea, don't mention it, good heavens, damn, oh well.",
      items: [
        { id: "it-u44l2-dai", type: "vocab", front: "dai", reading: "dai", meaning: "come on", example: { jp: "Dai, siamo in ritardo! Andiamo!", en: "Come on, we're late! Let's go!" }, drill: { jp: "Dai vieni anche tu.", en: "Come on, you come too." }, accept: ["go on", "oh come on", "hurry up", "you can do it"], hint: "\"DAI\" — from dare, give. It pushes (hurry up), protests (oh come on!) or encourages (you can do it). Not the dai of dai bambini (from the children)." },
        { id: "it-u44l2-boh", type: "vocab", front: "boh", reading: "boh", meaning: "no idea", example: { jp: "Dove sono le chiavi? — Boh, non le ho viste.", en: "Where are the keys? — No idea, I haven't seen them." }, drill: { jp: "Boh non lo so.", en: "Dunno, I don't know." }, accept: ["dunno", "I don't know", "who knows", "no clue"], hint: "\"BOH\" — said with a shrug. Very informal: fine with friends, not at the bank counter." },
        { id: "it-u44l2-figurati", type: "vocab", front: "figurati", reading: "figurati", meaning: "don't mention it", example: { jp: "Grazie di tutto! — Figurati!", en: "Thanks for everything! — Don't mention it!" }, drill: { jp: "Figurati non è niente.", en: "Don't mention it, it's nothing." }, accept: ["not at all", "no problem", "no worries", "of course not"], hint: "\"fee-GOO-ra-tee\" — informal; to someone you call Lei it is Si figuri. Also disbelief: Figurati! = As if!" },
        { id: "it-u44l2-mammamia", type: "vocab", front: "mamma mia", reading: "mammamia", meaning: "good heavens", example: { jp: "Mamma mia, quanta gente in piazza!", en: "Good heavens, what a crowd in the square!" }, drill: { jp: "Mamma mia che caldo.", en: "Good heavens, it's hot." }, accept: ["oh my God", "my goodness", "wow", "good grief"], hint: "\"MAM-ma MEE-a\" — surprise, shock or admiration. Italians really do say it — about traffic, prices and good food." },
        { id: "it-u44l2-accidenti", type: "vocab", front: "accidenti", reading: "accidenti", meaning: "damn", example: { jp: "Accidenti, ho perso il treno!", en: "Damn, I've missed the train!" }, drill: { jp: "Accidenti la macchina non parte.", en: "Damn, the car won't start." }, accept: ["darn", "dang", "blast", "damn it"], hint: "\"at-chee-DEN-tee\" — mild, fine in front of anyone. Literally accidents." },
        { id: "it-u44l2-pazienza", type: "vocab", front: "pazienza", reading: "pazienza", meaning: "oh well", example: { jp: "Il museo è chiuso oggi? Pazienza, torniamo domani.", en: "The museum is closed today? Oh well, we'll come back tomorrow." }, drill: { jp: "Pazienza andiamo un altro giorno.", en: "Oh well, we'll go another day." }, accept: ["never mind", "too bad", "so be it", "it can't be helped"], hint: "\"pat-TSYEN-tsa\" — literally patience. A shrug at small bad luck. The adjective is paziente." },
      ],
    },
    {
      id: "it-u44l3",
      unit: 44,
      lesson: 3,
      title: "Davvero?",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Show surprise and agreement — really?, seriously?, I can't believe it, how strange — and tell someone they're right, or that something is embarrassing.",
      items: [
        { id: "it-u44l3-davvero", type: "vocab", front: "davvero", reading: "davvero", meaning: "really", example: { jp: "Luca ha venduto la macchina? Davvero?", en: "Luca has sold his car? Really?" }, drill: { jp: "Questo libro è davvero interessante.", en: "This book is really interesting." }, accept: ["truly", "honestly", "for real", "indeed"], hint: "\"dav-VEH-ro\" — da + vero, as true. Davvero? = Really? and before an adjective it means truly: è davvero bello." },
        { id: "it-u44l3-sulserio", type: "vocab", front: "sul serio", reading: "sulserio", meaning: "seriously", example: { jp: "Lasci il lavoro? Sul serio?", en: "You're leaving your job? Seriously?" }, drill: { jp: "Adesso parlo sul serio.", en: "Now I'm being serious." }, accept: ["no kidding", "are you serious", "in earnest", "for real"], hint: "\"sool SEH-ryo\" — su + il serio. Sul serio? = Are you serious? Prendere sul serio = to take seriously." },
        { id: "it-u44l3-noncicredo", type: "vocab", front: "non ci credo", reading: "noncicredo", meaning: "I can't believe it", example: { jp: "Ho superato l'esame! Non ci credo!", en: "I passed the exam! I can't believe it!" }, drill: { jp: "Ancora non ci credo.", en: "I still can't believe it." }, accept: ["I don't believe it", "unbelievable", "no way", "I can't believe that"], hint: "\"non chee KREH-do\" — ci stands for it: credere a qualcosa → crederci. Also plain disbelief: I don't buy it." },
        { id: "it-u44l3-chestrano", type: "vocab", front: "che strano", reading: "chestrano", meaning: "how strange", example: { jp: "Il bar è chiuso di sabato? Che strano.", en: "The bar is closed on a Saturday? How strange." }, drill: { jp: "Che strano non risponde nessuno.", en: "How strange, nobody's answering." }, accept: ["how odd", "that's weird", "strange", "how weird"], hint: "\"keh STRAH-no\" — strano = strange, odd. Not a stranger (uno sconosciuto), and not a foreigner (lo straniero)." },
        { id: "it-u44l3-hairagione", type: "vocab", front: "hai ragione", reading: "hairagione", meaning: "you're right", example: { jp: "Hai ragione, è meglio partire presto.", en: "You're right, it's better to leave early." }, drill: { jp: "Forse hai ragione tu.", en: "Maybe you're right." }, accept: ["you are right", "true", "fair point", "you have a point"], hint: "\"AI ra-JOH-neh\" — literally you have reason: avere ragione. To Lei: ha ragione. The opposite: hai torto." },
        { id: "it-u44l3-chevergogna", type: "vocab", front: "che vergogna", reading: "chevergogna", meaning: "how embarrassing", example: { jp: "Ho chiamato l'insegnante \"mamma\"! Che vergogna!", en: "I called the teacher \"Mum\"! How embarrassing!" }, drill: { jp: "Che vergogna tutta questa spazzatura.", en: "All this rubbish is a disgrace." }, accept: ["what a disgrace", "how shameful", "so embarrassing", "the shame"], hint: "\"keh ver-GOH-nya\" — gn is ny. Embarrassment (mi vergogno = I'm embarrassed) or outrage: Che vergogna! = Disgraceful!" },
      ],
    },
    {
      id: "it-u44l4",
      unit: 44,
      lesson: 4,
      title: "Auguri!",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Wish people well — best wishes, congratulations, good luck, a good trip, a happy birthday — and praise good work.",
      items: [
        { id: "it-u44l4-auguri", type: "vocab", front: "auguri", reading: "auguri", meaning: "best wishes", example: { jp: "Oggi è il compleanno di Sara: tanti auguri!", en: "It's Sara's birthday today: all the best!" }, drill: { jp: "Tanti auguri a tutti voi.", en: "Best wishes to you all." }, accept: ["all the best", "good wishes", "season's greetings", "warm wishes"], hint: "\"ow-GOO-ree\" — the all-purpose wish: birthdays, Christmas, weddings, a new job. Tanti auguri! is the usual form." },
        { id: "it-u44l4-congratulazioni", type: "vocab", front: "congratulazioni", reading: "congratulazioni", meaning: "congratulations", example: { jp: "Ti sei laureata? Congratulazioni!", en: "You've graduated? Congratulations!" }, drill: { jp: "Congratulazioni per il nuovo lavoro.", en: "Congratulations on the new job." }, accept: ["congrats", "many congratulations", "felicitations"], hint: "\"kon-gra-too-lat-TSYO-nee\" — for big news: a wedding, a baby, a degree. Smaller wins get complimenti." },
        { id: "it-u44l4-inboccaallupo", type: "vocab", front: "in bocca al lupo", reading: "inboccaallupo", meaning: "good luck", example: { jp: "Domani hai l'esame? In bocca al lupo!", en: "You've got the exam tomorrow? Good luck!" }, drill: { jp: "In bocca al lupo per domani.", en: "Good luck for tomorrow." }, accept: ["break a leg", "best of luck", "fingers crossed"], hint: "\"een BOK-ka al LOO-po\" — literally into the wolf's mouth. The answer is Crepi! (may it die) — never grazie." },
        { id: "it-u44l4-buonviaggio", type: "vocab", front: "buon viaggio", reading: "buonviaggio", meaning: "have a good trip", example: { jp: "Partite domani per Parigi? Buon viaggio!", en: "You're leaving for Paris tomorrow? Have a good trip!" }, drill: { jp: "Buon viaggio e a presto.", en: "Have a good trip and see you soon." }, accept: ["safe travels", "bon voyage", "have a nice trip", "safe journey"], hint: "\"bwon VYAD-jo\" — buono shortens to buon before a masculine noun: buon viaggio, buon appetito." },
        { id: "it-u44l4-complimenti", type: "vocab", front: "complimenti", reading: "complimenti", meaning: "well done", example: { jp: "Hai cucinato tu? Complimenti, è delizioso!", en: "Did you cook this? Well done, it's delicious!" }, drill: { jp: "Complimenti per il tuo italiano.", en: "Well done on your Italian." }, accept: ["nice work", "good job", "compliments", "my compliments"], hint: "\"kom-plee-MEN-tee\" — praise for something done well: a meal, an exam, a home. Complimenti per la casa! = Your home is lovely!" },
        { id: "it-u44l4-buoncompleanno", type: "vocab", front: "buon compleanno", reading: "buoncompleanno", meaning: "happy birthday", example: { jp: "Oggi è il tuo compleanno? Buon compleanno, Luca!", en: "It's your birthday today? Happy birthday, Luca!" }, drill: { jp: "Buon compleanno da tutti noi.", en: "Happy birthday from all of us." }, accept: ["happy bday", "many happy returns", "happy birthday to you"], hint: "\"bwon kom-pleh-AN-no\" — buon before a masculine noun. The song is Tanti auguri a te." },
      ],
    },
  ],
};
