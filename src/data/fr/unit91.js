// FR Unit 91 — Se comporter ("Behaving") — B1
// Strand D, coverage unit 11 of 14 (block 3). Slot: coverage-b1-11 (generic
// "Vocabulary 11 (B1)"); given a real theme so the lessons cohere — slot number kept.
// How people ACT rather than how they feel: obeying, giving in, coping, pretending,
// and the praise or telling-off that follows. Deliberately not "emotion, finer
// shades" (block 1's u64) nor "relationships" (block 2's u75).
// See unit84.js for the block-3 strategy.
export const FR_UNIT91 = {
  id: "fr-u91",
  lang: "fr",
  title: "Se comporter",
  order: 91,
  stage: "b1",
  lessons: [
    {
      id: "fr-u91l1",
      unit: 91,
      lesson: 1,
      title: "Going along or not",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Say how someone responded to being told: behave, react, obey, disobey, give in — or give up.",
      items: [
        { id: "fr-u91l1-secomporter", type: "vocab", front: "se comporter", reading: "secomporter", meaning: "to behave", example: { jp: "Il se comporte bien à l'école.", en: "He behaves well at school." }, drill: { jp: "Chacun doit bien se comporter", en: "Everyone must behave well" }, accept: ["act", "conduct oneself", "behave oneself"], hint: "To behave — built on porter, to carry: literally how you carry yourself. Un comportement is behaviour." },
        { id: "fr-u91l1-reagir", type: "vocab", front: "réagir", reading: "reagir", meaning: "to react", example: { jp: "Je ne sais pas comment réagir.", en: "I don't know how to react." }, drill: { jp: "Je dois réagir tout de suite", en: "I have to react right away" }, accept: ["respond", "act on it", "give a reaction"], hint: "To react — réagir à quelque chose. Built on agir, to act, so it runs like an -ir verb: je réagis." },
        { id: "fr-u91l1-obeir", type: "vocab", front: "obéir", reading: "obeir", meaning: "to obey", example: { jp: "Le chien obéit à mon frère.", en: "The dog obeys my brother." }, drill: { jp: "Cet enfant veut obéir", en: "This child wants to obey" }, accept: ["do as told", "comply", "follow orders"], hint: "You obey TO someone in French: obéir à quelqu'un." },
        { id: "fr-u91l1-desobeir", type: "vocab", front: "désobéir", reading: "desobeir", meaning: "to disobey", example: { jp: "Il désobéit souvent à ses parents.", en: "He often disobeys his parents." }, drill: { jp: "Il va désobéir à ses parents", en: "He is going to disobey his parents" }, accept: ["defy", "not do as told", "break the rules"], hint: "To disobey — dés- plus obéir, and like obéir it takes à: désobéir à ses parents." },
        { id: "fr-u91l1-ceder", type: "vocab", front: "céder", reading: "ceder", meaning: "to give in", example: { jp: "Je ne veux pas céder cette fois.", en: "I don't want to give in this time." }, drill: { jp: "Elle ne va pas céder", en: "She isn't going to give in" }, accept: ["yield", "back down", "give way"], hint: "To give in or give way — céder à la pression. With je the accent flips: je cède. Cédez le passage is the Give Way sign." },
        { id: "fr-u91l1-renoncer", type: "vocab", front: "renoncer", reading: "renoncer", meaning: "to give up on", example: { jp: "Il a renoncé à ce voyage.", en: "He gave up on that trip." }, drill: { jp: "Il va renoncer à ce voyage", en: "He is going to give up on this trip" }, accept: ["give up", "renounce", "drop", "forgo"], hint: "You give up ON something: renoncer à. Note it's giving up a plan, not quitting an activity — that's arrêter." },
      ],
    },
    {
      id: "fr-u91l2",
      unit: 91,
      lesson: 2,
      title: "Coping and pretending",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Describe managing a situation: get by, get used to it, take care of it, take it on, pretend — or do it on purpose.",
      items: [
        { id: "fr-u91l2-sedebrouiller", type: "vocab", front: "se débrouiller", reading: "sedebrouiller", meaning: "to get by", example: { jp: "Je me débrouille bien en français.", en: "I get by well in French." }, drill: { jp: "Il faut se débrouiller seul", en: "You have to get by on your own" }, accept: ["manage", "cope", "sort it out"], hint: "One of the most useful verbs in spoken French. « Débrouille-toi ! » = sort it out yourself." },
        { id: "fr-u91l2-shabituer", type: "vocab", front: "s'habituer", reading: "shabituer", meaning: "to get used to", example: { jp: "Je m'habitue à mon nouveau travail.", en: "I'm getting used to my new job." }, drill: { jp: "On peut s'habituer à tout", en: "You can get used to anything" }, accept: ["grow accustomed", "adjust", "get accustomed"], hint: "Takes à: s'habituer à quelque chose." },
        { id: "fr-u91l2-soccuperde", type: "vocab", front: "s'occuper de", reading: "soccuperde", meaning: "to take care of", example: { jp: "Je m'occupe des enfants ce soir.", en: "I'm taking care of the children this evening." }, drill: { jp: "Elle va s'occuper de tout", en: "She's going to take care of everything" }, accept: ["look after", "deal with", "handle"], hint: "To take care of or deal with — je m'occupe de ça. Without the se, occuper means to occupy a space." },
        { id: "fr-u91l2-sechargerde", type: "vocab", front: "se charger de", reading: "sechargerde", meaning: "to take on (to take charge of)", example: { jp: "Je me charge de la réservation.", en: "I'll take care of the booking." }, drill: { jp: "Il va se charger de la cuisine", en: "He's going to take on the cooking" }, accept: ["undertake", "see to", "take responsibility for"], hint: "A shade more formal than s'occuper de, and more about accepting the job." },
        { id: "fr-u91l2-fairesemblant", type: "vocab", front: "faire semblant", reading: "fairesemblant", meaning: "to pretend", example: { jp: "Il fait semblant de dormir.", en: "He's pretending to sleep." }, drill: { jp: "Arrête de faire semblant", en: "Stop pretending" }, accept: ["make believe", "act as if", "fake it"], hint: "Followed by de + infinitive: faire semblant de dormir." },
        { id: "fr-u91l2-expres", type: "vocab", front: "exprès", reading: "expres", meaning: "on purpose", example: { jp: "Je ne l'ai pas fait exprès.", en: "I didn't do it on purpose." }, drill: { jp: "Tu as fait ça exprès", en: "You did that on purpose" }, accept: ["deliberately", "intentionally", "on purpose"], hint: "« Je ne l'ai pas fait exprès » is THE apology for an accident — learn it whole." },
      ],
    },
    {
      id: "fr-u91l3",
      unit: 91,
      lesson: 3,
      title: "Habits and manner",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Name the pattern in how someone acts: their conduct, their attitude, a gesture, a habit, a reflex, a quirk.",
      items: [
        { id: "fr-u91l3-laconduite", type: "vocab", front: "la conduite", reading: "laconduite", meaning: "conduct", example: { jp: "Sa conduite en classe est parfaite.", en: "Their conduct in class is perfect." }, drill: { jp: "La conduite de son frère me surprend", en: "His brother's conduct surprises me" }, accept: ["behaviour", "the conduct", "driving", "behavior"], hint: "Also driving — the noun behind the je conduis you already know. « Une leçon de conduite » is a driving lesson." },
        { id: "fr-u91l3-lattitude", type: "vocab", front: "l'attitude", reading: "lattitude", meaning: "attitude", example: { jp: "Je n'aime pas son attitude.", en: "I don't like their attitude." }, drill: { jp: "L'attitude a changé depuis hier", en: "The attitude has changed since yesterday" }, accept: ["the attitude", "stance", "outlook"], hint: "An attitude or stance — the double t is a single t sound. Feminine, hidden by l': une attitude." },
        { id: "fr-u91l3-lereflexe", type: "vocab", front: "le réflexe", reading: "lereflexe", meaning: "reflex", example: { jp: "C'est devenu un réflexe.", en: "It's become a reflex." }, drill: { jp: "Le réflexe est venu tout seul", en: "The reflex came all by itself" }, accept: ["the reflex", "automatic reaction", "a reflex", "a movement you do not decide"], hint: "A reflex, in the body and figuratively — avoir le réflexe de faire. Masculine: le réflexe." },
        { id: "fr-u91l3-lamanie", type: "vocab", front: "la manie", reading: "lamanie", meaning: "quirk", example: { jp: "Il a la manie de tout ranger.", en: "He has this quirk of tidying everything." }, drill: { jp: "La manie de son père me fatigue", en: "His father's quirk tires me out" }, accept: ["odd habit", "obsession", "the mania"], hint: "An odd habit or quirk, much milder than the English mania — il a la manie de tout ranger. Maniaque means fussy." },
        { id: "fr-u91l3-laroutine", type: "vocab", front: "la routine", reading: "laroutine", meaning: "routine", example: { jp: "Il n'aime pas la routine de tous les jours.", en: "He doesn't like the everyday routine." }, drill: { jp: "La routine est parfois utile", en: "Routine is sometimes useful" }, accept: ["routine", "the routine", "the daily grind", "the same things done every day"], hint: "Everyday routine — la routine quotidienne. Sometimes negative: sortir de la routine." },
        { id: "fr-u91l3-letemperament", type: "vocab", front: "le tempérament", reading: "letemperament", meaning: "temperament", example: { jp: "Elle a un tempérament calme.", en: "She has a calm temperament." }, drill: { jp: "Le tempérament de ma sœur est doux", en: "My sister's temperament is gentle" }, accept: ["temperament", "the temperament", "the nature", "the way a person usually is"], hint: "Someone's basic nature — un tempérament calme. Close to le caractère." },
      ],
    },
    {
      id: "fr-u91l4",
      unit: 91,
      lesson: 4,
      title: "Telling off and praising",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "React to how someone behaved: tell them off, punish them, reward them, congratulate them, encourage them — or put them off.",
      items: [
        { id: "fr-u91l4-gronder", type: "vocab", front: "gronder", reading: "gronder", meaning: "to tell off", example: { jp: "Sa mère va le gronder.", en: "His mother is going to tell him off." }, drill: { jp: "Il ne faut pas gronder l'enfant", en: "You mustn't tell the child off" }, accept: ["scold", "give a telling-off", "rebuke"], hint: "To tell off, said of a parent or teacher to a child. It also means to rumble: le tonnerre gronde." },
        { id: "fr-u91l4-punir", type: "vocab", front: "punir", reading: "punir", meaning: "to punish", example: { jp: "Le professeur ne veut pas punir la classe.", en: "The teacher doesn't want to punish the class." }, drill: { jp: "Personne ne veut punir la classe", en: "Nobody wants to punish the class" }, accept: ["penalize", "discipline", "hand out a punishment"], hint: "To punish — une punition is the punishment. An -ir verb: je punis, nous punissons." },
        { id: "fr-u91l4-recompenser", type: "vocab", front: "récompenser", reading: "recompenser", meaning: "to reward", example: { jp: "Il faut récompenser les élèves.", en: "You have to reward the pupils." }, drill: { jp: "On doit récompenser les élèves", en: "We must reward the pupils" }, accept: ["give a reward", "reward", "repay"], hint: "To reward — une récompense is the reward. Not to be confused with rembourser, to pay back." },
        { id: "fr-u91l4-feliciter", type: "vocab", front: "féliciter", reading: "feliciter", meaning: "to congratulate", example: { jp: "Je veux féliciter mon collègue.", en: "I want to congratulate my colleague." }, drill: { jp: "Nous allons féliciter cette équipe", en: "We're going to congratulate this team" }, accept: ["praise", "compliment", "offer congratulations"], hint: "« Félicitations ! » is the word on every congratulations card." },
        { id: "fr-u91l4-encourager", type: "vocab", front: "encourager", reading: "encourager", meaning: "to encourage", example: { jp: "Mes parents m'encouragent beaucoup.", en: "My parents encourage me a lot." }, drill: { jp: "Tu dois encourager ton frère", en: "You have to encourage your brother" }, accept: ["cheer on", "spur on", "support"], hint: "To encourage — encourager quelqu'un à faire. Built on courage, so it is literally putting heart into someone." },
        { id: "fr-u91l4-decourager", type: "vocab", front: "décourager", reading: "decourager", meaning: "to discourage", example: { jp: "Ce résultat peut décourager les élèves.", en: "This result can discourage the pupils." }, drill: { jp: "Ce prix peut décourager les clients", en: "This price can discourage customers" }, accept: ["put off", "dishearten", "demoralize"], hint: "To discourage, the exact mirror of encourager. Se décourager is to lose heart." },
      ],
    },
  ],
};
