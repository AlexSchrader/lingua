// FR Unit 94 — Tournures courantes ("Everyday turns of phrase") — B1
// Strand D, coverage unit 14 of 14 (block 3) — the last unit of French B1.
// Slot: coverage-b1-14 (generic "Vocabulary 14 (B1)"); given a real theme so the
// lessons cohere — slot number kept.
//
// The fixed expressions a B1 speaker needs to sound like a person rather than a
// textbook. Deliberately NOT discourse connectors — the crew board assigns those to
// block 1's u58-u60 (néanmoins, en revanche, par conséquent, davantage…) and block
// 2 owns grammar-6/7/8 and register-1/2. What's left, and taken here, is the
// verb+noun collocation: expressions that behave like single vocabulary items.
// See unit84.js for the block-3 strategy.
export const FR_UNIT94 = {
  id: "fr-u94",
  lang: "fr",
  title: "Tournures courantes",
  order: 94,
  stage: "b1",
  lessons: [
    {
      id: "fr-u94l1",
      unit: 94,
      lesson: 1,
      title: "Coping and realising",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Say how you're managing: struggle to do something, realise it, take it into account, do your best — and say it's worth it.",
      items: [
        { id: "fr-u94l1-avoirdumala", type: "vocab", front: "avoir du mal à", reading: "avoirdumala", meaning: "to struggle to", example: { jp: "J'ai du mal à comprendre cet article.", en: "I struggle to understand this article." }, drill: { jp: "Elle va avoir du mal à venir", en: "She's going to struggle to come" }, accept: ["find it hard to", "have trouble", "have difficulty"], hint: "Followed by an infinitive: avoir du mal à faire quelque chose." },
        { id: "fr-u94l1-serendrecompte", type: "vocab", front: "se rendre compte", reading: "serendrecompte", meaning: "to realise", example: { jp: "Je me rends compte que c'est difficile.", en: "I realise that it's difficult." }, drill: { jp: "Il faut se rendre compte du problème", en: "You have to realise the problem" }, accept: ["realize", "become aware", "notice"], hint: "Takes que before a clause: se rendre compte que…" },
        { id: "fr-u94l1-tenircomptede", type: "vocab", front: "tenir compte de", reading: "tenircomptede", meaning: "to take into account", example: { jp: "Il faut tenir compte du prix.", en: "You have to take the price into account." }, drill: { jp: "Il faut tenir compte de ça", en: "You have to take that into account" }, accept: ["allow for", "bear in mind", "factor in"], hint: "To take into account — literally to keep account of. Built on compte, the word you met as a bank account." },
        { id: "fr-u94l1-fairedesonmieux", type: "vocab", front: "faire de son mieux", reading: "fairedesonmieux", meaning: "to do one's best", example: { jp: "Je fais de mon mieux.", en: "I'm doing my best." }, drill: { jp: "Il faut faire de son mieux", en: "You have to do your best" }, accept: ["try one's hardest", "do all one can", "give it one's best"], hint: "The possessive changes with the person: je fais de MON mieux, tu fais de TON mieux." },
        { id: "fr-u94l1-valoirlapeine", type: "vocab", front: "valoir la peine", reading: "valoirlapeine", meaning: "to be worth it", example: { jp: "Ce voyage en vaut la peine.", en: "This trip is worth it." }, drill: { jp: "Ce voyage doit valoir la peine", en: "This trip must be worth it" }, accept: ["be worthwhile", "be worth the trouble", "be worth doing"], hint: "To be worth it — la peine is trouble or effort, so it is worth the trouble. Ça vaut la peine de + verb." },
        { id: "fr-u94l1-enavoirmarre", type: "vocab", front: "en avoir marre", reading: "enavoirmarre", meaning: "to be fed up", example: { jp: "J'en ai marre de la pluie.", en: "I'm fed up with the rain." }, drill: { jp: "Je commence à en avoir marre", en: "I'm starting to be fed up" }, accept: ["be sick of", "have had enough", "be tired of it"], hint: "Casual but everywhere. Fed up WITH something: en avoir marre de." },
      ],
    },
    {
      id: "fr-u94l2",
      unit: 94,
      lesson: 2,
      title: "Shrugging it off",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Wave something away: it doesn't matter, it's worth a go, to be honest, in any case — and after all.",
      items: [
        { id: "fr-u94l2-peuimporte", type: "vocab", front: "peu importe", reading: "peuimporte", meaning: "it doesn't matter", example: { jp: "Peu importe, on ira demain.", en: "It doesn't matter, we'll go tomorrow." }, drill: { jp: "Peu importe le prix", en: "It doesn't matter what it costs" }, accept: ["never mind", "whatever", "no matter"], hint: "It doesn't matter — literally little matters. It takes a question word straight after: peu importe qui, peu importe quand." },
        { id: "fr-u94l2-cavautlecoup", type: "vocab", front: "ça vaut le coup", reading: "cavautlecoup", meaning: "it's worth a go", example: { jp: "Essaie, ça vaut le coup.", en: "Try it, it's worth a go." }, drill: { jp: "Ça vaut le coup d'essayer", en: "It's worth a try" }, accept: ["it's worth it", "worth a shot", "worth trying"], hint: "The casual cousin of valoir la peine — same idea, more spoken." },
        { id: "fr-u94l2-entoutcas", type: "vocab", front: "en tout cas", reading: "entoutcas", meaning: "in any case", example: { jp: "En tout cas, je serai là.", en: "In any case, I'll be there." }, drill: { jp: "En tout cas merci beaucoup", en: "In any case thank you very much" }, accept: ["at any rate", "either way", "in any event"], hint: "In any case, built on le cas. It changes tack or sums up; it does not argue a point." },
        { id: "fr-u94l2-detoutefacon", type: "vocab", front: "de toute façon", reading: "detoutefacon", meaning: "anyway (in any case)", example: { jp: "De toute façon, c'est trop tard.", en: "Anyway, it's too late." }, drill: { jp: "De toute façon je pars demain", en: "Anyway I'm leaving tomorrow" }, accept: ["regardless", "whatever happens", "in any case"], hint: "Anyway, built on la façon, the way. It dismisses what came before as not changing the outcome." },
        { id: "fr-u94l2-apretout", type: "vocab", front: "après tout", reading: "aprestout", meaning: "after all", example: { jp: "Après tout, ce n'est pas grave.", en: "After all, it's not serious." }, drill: { jp: "Après tout ce n'est rien", en: "After all it's nothing" }, accept: ["when all's said and done", "at the end of the day", "after everything"], hint: "After all — the t of tout links onto the vowel: \"a-preh TOO\". It introduces a reason you had not yet mentioned." },
        { id: "fr-u94l2-alalimite", type: "vocab", front: "à la limite", reading: "alalimite", meaning: "at a push / if need be", example: { jp: "À la limite, je peux le faire demain.", en: "At a push, I can do it tomorrow." }, drill: { jp: "À la limite on peut attendre", en: "At a push we can wait" }, accept: ["at a push", "if need be", "if it comes to it"], hint: "Offers a fallback you are not thrilled about. Not 'at the limit' — that is à la limite de." },
      ],
    },
    {
      id: "fr-u94l3",
      unit: 94,
      lesson: 3,
      title: "Bit by bit",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Say how something unfolded over time: gradually, by dint of doing it, all at once, at the same time — or at the time.",
      items: [
        { id: "fr-u94l3-aufuretamesure", type: "vocab", front: "au fur et à mesure", reading: "aufuretamesure", meaning: "as you go along", example: { jp: "Je range au fur et à mesure.", en: "I tidy up as I go along." }, drill: { jp: "Je note au fur et à mesure", en: "I take notes as I go along" }, accept: ["progressively", "gradually", "step by step"], hint: "Long but completely fixed — learn it as one word. fur is an old noun that survives only here." },
        { id: "fr-u94l3-aforcede", type: "vocab", front: "à force de", reading: "aforcede", meaning: "by dint of", example: { jp: "À force de travailler, il a réussi.", en: "By dint of working, he succeeded." }, drill: { jp: "À force de parler il a compris", en: "By dint of talking he understood" }, accept: ["through sheer", "by doing it so much", "after enough"], hint: "By dint of doing something over and over — la force is strength. À force de répéter, on apprend." },
        { id: "fr-u94l3-petitapetit", type: "vocab", front: "petit à petit", reading: "petitapetit", meaning: "bit by bit", example: { jp: "Petit à petit, je comprends mieux.", en: "Little by little, I understand better." }, drill: { jp: "Petit à petit tout devient clair", en: "Bit by bit everything becomes clear" }, accept: ["little by little", "gradually", "step by step"], hint: "Little by little — from the proverb petit à petit, l'oiseau fait son nid: bit by bit, the bird builds its nest." },
        { id: "fr-u94l3-dunseulcoup", type: "vocab", front: "d'un seul coup", reading: "dunseulcoup", meaning: "all at once", example: { jp: "Il a tout mangé d'un seul coup.", en: "He ate it all at once." }, drill: { jp: "Elle a tout compris d'un seul coup", en: "She understood everything all at once" }, accept: ["in one go", "suddenly", "in a single go"], hint: "All at once, in one go — un coup is a blow or a go. The direct opposite of petit à petit." },
        { id: "fr-u94l3-alafois", type: "vocab", front: "à la fois", reading: "alafois", meaning: "at once", example: { jp: "On ne peut pas tout faire à la fois.", en: "You can't do everything at the same time." }, drill: { jp: "Il fait deux choses à la fois", en: "He does two things at once" }, accept: ["at the same time", "both", "simultaneously"], hint: "At once, at the same time — une fois is one time, so literally at the one time: deux choses à la fois." },
        { id: "fr-u94l3-surlecoup", type: "vocab", front: "sur le coup", reading: "surlecoup", meaning: "at the time", example: { jp: "Sur le coup, je n'ai rien dit.", en: "At the time, I didn't say anything." }, drill: { jp: "Sur le coup je n'ai pas compris", en: "At the time I didn't understand" }, accept: ["at first", "in the moment", "there and then"], hint: "At the time, in the moment — often with the sense of only realising later: sur le coup, je n'ai rien dit." },
      ],
    },
    {
      id: "fr-u94l4",
      unit: 94,
      lesson: 4,
      title: "Fixed pairings",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Use the verb+noun pairs French insists on: queue up, take your time, take place, finalise something, do someone a favour — and cause a problem.",
      items: [
        { id: "fr-u94l4-fairelaqueue", type: "vocab", front: "faire la queue", reading: "fairelaqueue", meaning: "to stand in line", example: { jp: "Il faut faire la queue à la caisse.", en: "You have to queue at the till." }, drill: { jp: "Personne n'aime faire la queue", en: "Nobody likes standing in line" }, accept: ["queue", "wait in line", "queue up"], hint: "Literally \"to do the tail\" — la queue is an animal's tail as well as a queue." },
        { id: "fr-u94l4-prendresontemps", type: "vocab", front: "prendre son temps", reading: "prendresontemps", meaning: "to take one's time", example: { jp: "Tu peux prendre ton temps.", en: "You can take your time." }, drill: { jp: "Il aime prendre son temps", en: "He likes taking his time" }, accept: ["not rush", "go slowly", "take your time"], hint: "To take your time, and the possessive changes with the person: je prends MON temps, tu prends TON temps." },
        { id: "fr-u94l4-avoirlieu", type: "vocab", front: "avoir lieu", reading: "avoirlieu", meaning: "to take place", example: { jp: "La réunion aura lieu jeudi.", en: "The meeting will take place on Thursday." }, drill: { jp: "La fête va avoir lieu samedi", en: "The party is going to take place on Saturday" }, accept: ["happen", "be held", "occur"], hint: "To take place — un lieu is a place, so literally to have a place. No article: avoir lieu, never \"avoir un lieu\"." },
        { id: "fr-u94l4-mettreaupoint", type: "vocab", front: "mettre au point", reading: "mettreaupoint", meaning: "to finalise", example: { jp: "Il faut mettre au point les détails.", en: "We need to finalise the details." }, drill: { jp: "Nous allons mettre au point le plan", en: "We're going to finalise the plan" }, accept: ["sort out", "perfect", "develop", "to finalize"], hint: "To finalise or perfect, built on le point. Une mise au point is both a clarification and a camera's focusing." },
        { id: "fr-u94l4-rendreservice", type: "vocab", front: "rendre service", reading: "rendreservice", meaning: "to do a favour", example: { jp: "Tu m'as rendu service, merci.", en: "You did me a favour, thank you." }, drill: { jp: "Tu peux rendre service à ton frère", en: "You can do your brother a favour" }, accept: ["help out", "be of service", "do someone a favour", "to do a favor", "do someone a favor"], hint: "To do a favour — rendre service à quelqu'un. No article, exactly like poser problème in this same lesson." },
        { id: "fr-u94l4-poserprobleme", type: "vocab", front: "poser problème", reading: "poserprobleme", meaning: "to cause a problem", example: { jp: "Ce détail peut poser problème.", en: "This detail can cause a problem." }, drill: { jp: "Ce retard peut poser problème", en: "This delay can cause a problem" }, accept: ["be an issue", "create difficulty", "cause trouble"], hint: "No article — poser problème, not « poser un problème », when you mean it in general." },
      ],
    },
  ],
};
