// FR Unit 28 — Les activités ("Activities and routine") — A2
// FIRST UNIT OF FRENCH A2. Conventions are fr/unit1.js's (front = real
// orthography, reading = its ASCII fold, example.jp = the French sentence,
// nouns taught with their article). Two A2-specific decisions, applied across
// blocks 28-37 and documented here once:
//   1. NEW ORDINARY VERBS ARE TAUGHT AS INFINITIVES (nettoyer, jouer, courir).
//      This CONTINUES an A1 convention rather than starting an A2 one: u23l1
//      already teaches five bare infinitives as items (manger, partir, voir,
//      faire, boire) alongside "je vais manger". What A1 left undone was doing it
//      systematically. Examples put every new infinitive in an A1-taught modal
//      frame (je vais / je veux / je peux / je voudrais / j'aime + infinitive),
//      so an A2 verb costs no untaught grammar.
//   2. REFLEXIVE ROUTINE VERBS STAY je-FORMS (je me lave). The reason is
//      GRAMMATICAL, not stylistic, and matters if you are tempted to "tidy" the
//      inconsistency: a reflexive infinitive cannot enter the modal frame that
//      makes decision 1 free, because the pronoun has to agree — je vais me
//      laver, not je vais se laver. Teaching se laver and then modelling it would
//      require pronoun agreement the learner has not met. So the frame trick does
//      NOT transfer, and the je-form set A1 opened at u12l3 (je me lève / je me
//      couche) is extended instead. Do not convert these to infinitives.
//   Note on u45/u46: these infinitives are the natural input for the planned
//   conjugation-drill units, but that is a hope, not a delivery — the conjugate
//   card is Japanese-only today (cardRouting's shouldConjugate needs item.group,
//   which src/data/index.js stamps only from the ja verb-group table). French
//   conjugation needs Feature-lane work that is already logged in
//   BUILD-CHECKLIST.md. Nothing in this block depends on it.
// Examples use only vocab introduced at or before this unit (A1 = u1-u27), plus
// proper names and transparent cognates, plus regular inflections of taught words
// (plural -s, feminine -e) — A1 teaches both rules explicitly (u26l3 le pluriel,
// u5l1 bon/bonne) and its own examples already rely on them. Verbs are the strict
// part: a third-person or other-person form is used ONLY where A1 taught that
// exact chunk (il est / il a / il y a / il fait / il pleut / il neige / il va /
// il vient / ils sont / ils ont / nous sommes / nous avons / nous allons /
// vous êtes / vous avez / tu es / tu as / tu vas), though those chunks are freely
// used with a lexical subject in place of the pronoun (mon père est agriculteur).
// The A1 corpus holds that line and this block holds it too.
// NOT TAUGHT HERE, deliberately: au. The front is already owned by the sounds
// unit (fr-u27l2, where au is the spelling that sounds like "oh"), and one word
// gets one home. The contraction à + le = au is instead glossed by a hint on
// le cinéma below — which is exactly the treatment fr/unit1.js's header already
// records for au as a high-frequency function word met before it is formalised.
// lang/unit/lesson are stamped in index.js.
export const FR_UNIT28 = {
  id: "fr-u28",
  lang: "fr",
  title: "Les activités",
  order: 28,
  stage: "a2",
  lessons: [
    {
      id: "fr-u28l1",
      unit: 28,
      lesson: 1,
      title: "My morning routine",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Walk someone through your morning: wake up, wash, shower, get dressed, brush your teeth — and say when you're hurrying.",
      items: [
        { id: "fr-u28l1-jemereveille", type: "vocab", front: "je me réveille", reading: "jemereveille", meaning: "I wake up", example: { jp: "Je me réveille à sept heures.", en: "I wake up at seven o'clock." }, accept: ["i wake", "wake up", "i awake"], drill: { jp: "Je me réveille tôt le matin", en: "I wake up early in the morning" }, hint: "Two different moments: je me réveille is opening your eyes, je me lève is getting out of bed." },
        { id: "fr-u28l1-jemelave", type: "vocab", front: "je me lave", reading: "jemelave", meaning: "I wash (myself)", example: { jp: "Je me lave les mains dans la salle de bain.", en: "I wash my hands in the bathroom." }, accept: ["i wash", "i wash myself", "i get washed"], drill: { jp: "Je me lave avec de l'eau chaude", en: "I wash with hot water" }, hint: "\"zhuh muh LAV\" — the final e is silent so the word ends on the v. The me is what makes it reflexive: laver on its own is washing a thing." },
        { id: "fr-u28l1-jemedouche", type: "vocab", front: "je me douche", reading: "jemedouche", meaning: "I take a shower", example: { jp: "Le matin, je me douche vite.", en: "In the morning I shower quickly." }, accept: ["i shower", "i have a shower", "i take a shower"], drill: { jp: "Je me douche tous les jours", en: "I take a shower every day" }, hint: "\"DOOSH\" — ou is \"oo\" and -che is sh. From se doucher, and une douche is the shower itself." },
        { id: "fr-u28l1-jemhabille", type: "vocab", front: "je m'habille", reading: "jemhabille", meaning: "I get dressed", example: { jp: "Je m'habille dans ma chambre.", en: "I get dressed in my bedroom." }, accept: ["i dress", "i put my clothes on", "i am getting dressed"], drill: { jp: "Je m'habille très vite le matin", en: "I get dressed very quickly in the morning" }, hint: "\"zhuh ma-BEE-y\" — me elides to m' across the silent h, and ill is the \"ee-y\" glide. From s'habiller, built on un habit, a garment." },
        { id: "fr-u28l1-jemebrosselesdents", type: "vocab", front: "je me brosse les dents", reading: "jemebrosselesdents", meaning: "I brush my teeth", example: { jp: "Je me brosse les dents le matin et le soir.", en: "I brush my teeth morning and evening." }, accept: ["brush my teeth", "i clean my teeth", "i am brushing my teeth"], drill: { jp: "Le soir je me brosse les dents", en: "In the evening I brush my teeth" }, hint: "\"BROSS\" — the double s stays hard and the final e is silent. Note that French says LES dents, not my teeth: the me has already told you whose they are." },
        { id: "fr-u28l1-jemedepeche", type: "vocab", front: "je me dépêche", reading: "jemedepeche", meaning: "I hurry", example: { jp: "Je me dépêche, le bus est là !", en: "I'm hurrying, the bus is here!" }, accept: ["i hurry", "i hurry up", "i rush"], drill: { jp: "Je me dépêche pour le bus", en: "I hurry for the bus" }, hint: "\"day-PESH\" — the é is \"ay\", the ê open, and -che is sh. From se dépêcher. Dépêche-toi ! is hurry up." },
      ],
    },
    {
      id: "fr-u28l2",
      unit: 28,
      lesson: 2,
      title: "Chores",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Say which chores you do and when — the housework, the dishes, the laundry — and what you're going to clean or tidy.",
      items: [
        { id: "fr-u28l2-lemenage", type: "vocab", front: "le ménage", reading: "lemenage", meaning: "the housework", example: { jp: "Je fais le ménage le samedi.", en: "I do the housework on Saturdays." }, accept: ["housework", "the cleaning", "cleaning", "keeping the home tidy"], drill: { jp: "Ma mère fait le ménage aujourd'hui", en: "My mother does the housework today" }, hint: "\"may-NAZH\" — the é is \"ay\" and -age is the soft zh. Masculine: le ménage, which also means the household itself." },
        { id: "fr-u28l2-lavaisselle", type: "vocab", front: "la vaisselle", reading: "lavaisselle", meaning: "the dishes", example: { jp: "Je ne fais pas la vaisselle aujourd'hui.", en: "I'm not doing the dishes today." }, accept: ["the washing-up", "washing up", "dishes"], drill: { jp: "Mon frère fait la vaisselle ce soir", en: "My brother does the dishes tonight" }, hint: "\"veh-SEL\" — ai is the open \"eh\" and -elle a clean \"el\". Feminine: la vaisselle is the crockery, so faire la vaisselle is to wash up." },
        { id: "fr-u28l2-lalessive", type: "vocab", front: "la lessive", reading: "lalessive", meaning: "the laundry", example: { jp: "Le dimanche, je fais la lessive.", en: "On Sundays I do the laundry." }, accept: ["the washing", "laundry", "the wash"], drill: { jp: "Je fais la lessive avec ma mère", en: "I do the laundry with my mother" }, hint: "\"lay-SEEV\" — the double s is hard and the final e makes the v sound. Feminine: la lessive, which is also the washing powder." },
        { id: "fr-u28l2-nettoyer", type: "vocab", front: "nettoyer", reading: "nettoyer", meaning: "to clean", example: { jp: "Je vais nettoyer la cuisine.", en: "I'm going to clean the kitchen." }, accept: ["clean", "to clean up", "to wipe down"], drill: { jp: "Je veux nettoyer la salle de bain", en: "I want to clean the bathroom" }, hint: "An A2 first: verbs now arrive in their dictionary form. Slot one straight after je vais, je veux, je peux or j'aime — je vais nettoyer." },
        { id: "fr-u28l2-ranger", type: "vocab", front: "ranger", reading: "ranger", meaning: "to tidy up", example: { jp: "Je vais ranger ma chambre.", en: "I'm going to tidy my bedroom." }, accept: ["tidy", "to put away", "to tidy"], drill: { jp: "Tu peux ranger tes livres", en: "You can tidy up your books" }, hint: "\"ron-ZHAY\" — nasal -an, soft zh, and -er as the closed \"ay\" like every -er infinitive. Think un rang, a row: putting things back in line." },
        { id: "fr-u28l2-laver", type: "vocab", front: "laver", reading: "laver", meaning: "to wash (something)", example: { jp: "Je veux laver la voiture.", en: "I want to wash the car." }, accept: ["wash", "to wash", "to give a wash", "to clean with water"], drill: { jp: "Je vais laver mes chaussettes", en: "I am going to wash my socks" }, hint: "laver is washing a thing; je me lave (with me) is washing yourself." },
      ],
    },
    {
      id: "fr-u28l3",
      unit: 28,
      lesson: 3,
      title: "Free time",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Say what you like doing in your free time — play, swim, run, dance, sing.",
      items: [
        { id: "fr-u28l3-letempslibre", type: "vocab", front: "le temps libre", reading: "letempslibre", meaning: "free time", example: { jp: "Le week-end, j'ai du temps libre.", en: "At the weekend I have some free time." }, accept: ["spare time", "time off", "free time"], drill: { jp: "Le temps libre est important pour moi", en: "Free time is important to me" }, hint: "\"ton LEEBR\" — temps is nasal with the -ps silent, and libre ends on a breath. Libre is free as in unconstrained; free of charge is gratuit." },
        { id: "fr-u28l3-jouer", type: "vocab", front: "jouer", reading: "jouer", meaning: "to play", example: { jp: "J'aime jouer avec mon chien.", en: "I like playing with my dog." }, accept: ["play", "to have fun", "to play a game"], drill: { jp: "Les enfants aiment jouer dans le parc", en: "The children like to play in the park" }, hint: "\"zhoo-AY\" — soft zh, ou as \"oo\", -er as \"ay\". It takes à for games and de for instruments: jouer au foot, jouer du piano." },
        { id: "fr-u28l3-nager", type: "vocab", front: "nager", reading: "nager", meaning: "to swim", example: { jp: "En été, j'aime nager dans la mer.", en: "In summer I like swimming in the sea." }, accept: ["swim", "to go swimming", "to have a swim"], drill: { jp: "Je veux nager avec mes amis", en: "I want to swim with my friends" }, hint: "\"na-ZHAY\" — the g before e is the soft zh and -er is \"ay\". Une nageoire is a fin, which is a neat hook for the stem." },
        { id: "fr-u28l3-courir", type: "vocab", front: "courir", reading: "courir", meaning: "to run", example: { jp: "Je vais courir dans le parc.", en: "I'm going to run in the park." }, accept: ["run", "to go running", "to go for a run"], drill: { jp: "Le matin j'aime courir très vite", en: "In the morning I like to run very fast" }, hint: "\"koo-REER\" — ou is \"oo\", and the final r of an -ir infinitive is sounded. Une course is a race; faire les courses is the shopping." },
        { id: "fr-u28l3-danser", type: "vocab", front: "danser", reading: "danser", meaning: "to dance", example: { jp: "J'aime danser avec mes amis.", en: "I like dancing with my friends." }, accept: ["dance", "to go dancing", "to have a dance"], drill: { jp: "Nous allons danser ce soir", en: "We are going to dance tonight" }, hint: "\"don-SAY\" — nasal -an, and the s stays hard between the n and the e. Une danse is a dance, un danseur a dancer." },
        { id: "fr-u28l3-chanter", type: "vocab", front: "chanter", reading: "chanter", meaning: "to sing", example: { jp: "J'aime chanter dans la voiture.", en: "I like singing in the car." }, accept: ["sing", "to sing a song", "to have a sing"], drill: { jp: "Je veux chanter avec toi", en: "I want to sing with you" }, hint: "\"shon-TAY\" — ch is sh and -an is nasal. Une chanson is a song and un chanteur a singer." },
      ],
    },
    {
      id: "fr-u28l4",
      unit: 28,
      lesson: 4,
      title: "Going out",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Name what you do for fun — sport, games, a party, the cinema — and say you're going out at the weekend.",
      items: [
        { id: "fr-u28l4-lesport", type: "vocab", front: "le sport", reading: "lesport", meaning: "sport", example: { jp: "Je fais du sport tous les jours.", en: "I do sport every day." }, accept: ["exercise", "sports", "athletics"], drill: { jp: "J'aime beaucoup le sport", en: "I really like sport" }, hint: "\"spor\" — the t is silent, so it ends on the r. Masculine: le sport. You DO sport with faire: je fais du sport." },
        { id: "fr-u28l4-lejeu", type: "vocab", front: "le jeu", reading: "lejeu", meaning: "game", example: { jp: "C'est un jeu facile.", en: "It's an easy game." }, drill: { jp: "Le jeu est très facile", en: "The game is very easy" }, accept: ["a game", "the game", "play", "something you play for fun"], hint: "\"zhuh\" — soft zh and the rounded eu of bleu. Masculine: le jeu, with an irregular plural, les jeux." },
        { id: "fr-u28l4-lafete", type: "vocab", front: "la fête", reading: "lafete", meaning: "party", example: { jp: "Samedi, il y a une fête à l'école.", en: "On Saturday there's a party at the school." }, accept: ["a party", "celebration", "festival"], drill: { jp: "La fête commence à huit heures", en: "The party starts at eight o'clock" }, hint: "\"fet\" — the ê is open and the final e makes the t sound. The hat marks the lost s English kept in \"feast\". Feminine: la fête." },
        { id: "fr-u28l4-lecinema", type: "vocab", front: "le cinéma", reading: "lecinema", meaning: "cinema", example: { jp: "Je vais au cinéma avec Paul.", en: "I'm going to the cinema with Paul." }, accept: ["the movies", "movie theatre", "the cinema", "movie theater"], drill: { jp: "Le cinéma est près de la gare", en: "The cinema is near the station" }, hint: "Watch the little word: à + le squeeze together into au. Je vais au cinéma, but je vais à la gare — a feminine word changes nothing." },
        { id: "fr-u28l4-sortir", type: "vocab", front: "sortir", reading: "sortir", meaning: "to go out", example: { jp: "Le samedi, j'aime sortir avec mes amis.", en: "On Saturdays I like going out with my friends." }, accept: ["go out", "to head out", "to leave the house"], drill: { jp: "Je veux sortir ce soir", en: "I want to go out tonight" }, hint: "The dictionary form of je sors." },
        { id: "fr-u28l4-lapromenade", type: "vocab", front: "la promenade", reading: "lapromenade", meaning: "a walk", example: { jp: "Le dimanche, je fais une promenade dans le parc.", en: "On Sundays I go for a walk in the park." }, accept: ["a stroll", "walk", "the walk", "a short trip on foot"], drill: { jp: "La promenade dans la forêt est longue", en: "The walk in the forest is long" }, hint: "\"prom-NAD\" — the middle e disappears and the final e makes the d sound. Feminine: la promenade, from se promener. You take one with faire." },
      ],
    },
  ],
};
