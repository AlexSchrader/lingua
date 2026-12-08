// NL Unit 83 — Kinderen en school ("Children and school") — B1
// Slot u83, coverage strand: small children, raising them, and the Dutch school
// system from the kleuterklas to the middelbare school. Already carded at A1/A2
// and used freely here: de basisschool, het rapport, het cijfer (u24), het
// huiswerk, de klas (u20); de baby and de puber are u76's. Refills: de peuter,
// de kleuter, de oppas, opvoeden, het speelgoed, de brugklas, het proefwerk…
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT83 = {
  id: "nl-u83",
  lang: "nl",
  title: "Kinderen en school",
  order: 83,
  stage: "b1",
  lessons: [
    {
      id: "nl-u83l1",
      unit: 83,
      lesson: 1,
      title: "Toddlers, nappies and childcare",
      cefr: "B1",
      dominantMode: "recognize",
      canDo: "Talk about small children by age and arrange childcare or a babysitter.",
      items: [
        { id: "nl-u83l1-peuter", type: "vocab", front: "de peuter", reading: "depeuter", meaning: "toddler", example: { jp: "Een peuter wil alles zelf doen, ook als het nog niet lukt.", en: "A toddler wants to do everything themselves, even if they can't manage it yet." }, accept: ["small child (2 to 4)", "tot", "little kid"], drill: { jp: "De peuter wil niet slapen", en: "The toddler doesn't want to sleep" }, hint: "PEU-ter, with the eu of u1. Plural: peuters. Roughly age 2 to 4. De peuterspeelzaal = a playgroup for them." },
        { id: "nl-u83l1-kleuter", type: "vocab", front: "de kleuter", reading: "dekleuter", meaning: "young child (age 4 to 6)", example: { jp: "In Nederland gaan kinderen met vier jaar naar school, dus de kleuters zitten al op de basisschool.", en: "In the Netherlands children start school at four, so the kleuters are already at primary school." }, accept: ["kindergartner", "preschooler", "infant-class pupil"], drill: { jp: "De kleuter speelt op het schoolplein", en: "The little one is playing in the school playground" }, hint: "KLEU-ter, with the eu of u1. Plural: kleuters. Groep 1 and 2 of the basisschool are the kleuterklassen. English has no exact word for it." },
        { id: "nl-u83l1-kinderwagen", type: "vocab", front: "de kinderwagen", reading: "dekinderwagen", meaning: "pram", example: { jp: "In de tram is weinig ruimte, dus met een kinderwagen moet je soms op de volgende wachten.", en: "There's little room on the tram, so with a pram you sometimes have to wait for the next one." }, accept: ["baby carriage", "pushchair", "stroller"], drill: { jp: "De kinderwagen staat buiten voor de deur", en: "The pram is outside the front door" }, hint: "KIN-der-waa-khen. Plural: kinderwagens. kinderen + de wagen (cart, carriage). Many Dutch parents skip it and use a bakfiets — a bike with a box in front." },
        { id: "nl-u83l1-kinderopvang", type: "vocab", front: "de kinderopvang", reading: "dekinderopvang", meaning: "childcare", example: { jp: "De kinderopvang is duur, maar je kunt een toeslag krijgen als jullie allebei werken.", en: "Childcare is expensive, but you can get an allowance if you both work." }, accept: ["day care", "nursery (day care)", "crèche"], drill: { jp: "De kinderopvang sluit om zes uur", en: "The childcare closes at six" }, hint: "KIN-der-op-fang, v ≈ f. No plural. kinderen + de opvang (care, shelter). The place itself is het kinderdagverblijf, informally de crèche." },
        { id: "nl-u83l1-oppas", type: "vocab", front: "de oppas", reading: "deoppas", meaning: "babysitter", example: { jp: "Zaterdag gaan we uit eten, dus de dochter van de buren is onze oppas.", en: "On Saturday we're going out for dinner, so the neighbours' daughter is our babysitter." }, accept: ["childminder", "sitter", "nanny"], drill: { jp: "De oppas komt om acht uur", en: "The babysitter is coming at eight" }, hint: "OP-pas. Plural: oppassen. From oppassen = to look after — and to watch out: pas op! Very often it's oma: de oppasoma is a Dutch institution." },
        { id: "nl-u83l1-luier", type: "vocab", front: "de luier", reading: "deluier", meaning: "nappy", example: { jp: "Kun jij een schone luier pakken? Deze is helemaal nat.", en: "Can you grab a clean nappy? This one is soaking wet." }, accept: ["diaper", "disposable nappy", "cloth nappy"], drill: { jp: "Waar is de luier van Noor", en: "Where is Noor's nappy" }, hint: "LUY-er, with the ui of huis. Plural: luiers. Een luier verschonen = to change a nappy." },
      ],
    },
    {
      id: "nl-u83l2",
      unit: 83,
      lesson: 2,
      title: "Raising children: spoiling, rewards, toys",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Talk about how children are brought up: spoiling or rewarding them, naughty behaviour, toys and the playground.",
      items: [
        { id: "nl-u83l2-opvoeden", type: "vocab", front: "opvoeden", reading: "opvoeden", meaning: "to bring up (a child)", example: { jp: "Mijn ouders hebben ons streng opgevoed, maar ze waren ook altijd eerlijk.", en: "My parents brought us up strictly, but they were always fair too." }, accept: ["raise (children)", "rear", "parent (a child)"], drill: { jp: "Hoe wil jij je kinderen opvoeden", en: "How do you want to bring up your children" }, hint: "OP-voo-den, oe = 'oo'. Separable: ik voed op, ik heb opgevoed. de opvoeding = upbringing. Dutch parents are known for making children zelfstandig (u31) early." },
        { id: "nl-u83l2-verwennen", type: "vocab", front: "verwennen", reading: "verwennen", meaning: "to spoil (a child)", example: { jp: "Opa en oma verwennen de kinderen altijd, waardoor ze daarna thuis niet willen luisteren.", en: "Grandpa and grandma always spoil the children, so afterwards they won't listen at home." }, accept: ["pamper", "indulge", "treat (spoil)"], drill: { jp: "Je moet hem niet zo verwennen", en: "You shouldn't spoil him like that" }, hint: "fer-WEN-nen. verwende, heeft verwend. Een verwend kind = a spoiled child. Also positive: jezelf verwennen = to treat yourself." },
        { id: "nl-u83l2-stout", type: "vocab", front: "stout", reading: "stout", meaning: "naughty", example: { jp: "Als je stout bent, mag je vanavond geen televisie kijken.", en: "If you're naughty, you can't watch television tonight." }, accept: ["badly behaved", "disobedient", "mischievous"], drill: { jp: "Daan was vandaag heel stout", en: "Daan was very naughty today" }, hint: "STOWT, with the ou of u1. -e form: een stout kind (het-word), de stoute kinderen. Said to and about children; about adults it's playful." },
        { id: "nl-u83l2-belonen", type: "vocab", front: "belonen", reading: "belonen", meaning: "to reward", example: { jp: "Wij belonen de kinderen niet met snoepjes, maar met een uurtje langer buiten spelen.", en: "We don't reward the children with sweets, but with an extra hour of playing outside." }, accept: ["give a reward", "recompense", "reward with a treat"], drill: { jp: "Je moet goed gedrag belonen", en: "You should reward good behaviour" }, hint: "be-LOH-nen. beloonde, heeft beloond. de beloning = reward. Same root as het loon (u66, wage): what you get for doing well. Its opposite is straffen (u61)." },
        { id: "nl-u83l2-speelgoed", type: "vocab", front: "het speelgoed", reading: "hetspeelgoed", meaning: "toys", example: { jp: "Ruim je speelgoed op voordat we gaan eten, anders valt iemand erover.", en: "Tidy your toys away before we eat, otherwise someone will trip over them." }, accept: ["toy", "playthings", "children's toys"], drill: { jp: "Het speelgoed ligt overal", en: "The toys are everywhere" }, hint: "SPAYL-khoot. A het-word and a mass noun — het speelgoed = toys, no plural. One toy is een stuk speelgoed or een speeltje." },
        { id: "nl-u83l2-speeltuin", type: "vocab", front: "de speeltuin", reading: "despeeltuin", meaning: "playground", example: { jp: "Na school gaan de kinderen vaak naar de speeltuin, terwijl de ouders op een bankje zitten te praten.", en: "After school the children often go to the playground, while the parents sit on a bench and chat." }, accept: ["play park", "children's park", "play area"], drill: { jp: "De speeltuin is om de hoek", en: "The playground is round the corner" }, hint: "SPAYL-tuyn, with the ui of huis. Plural: speeltuinen. spelen + de tuin (garden). The school's own play area is het schoolplein." },
      ],
    },
    {
      id: "nl-u83l3",
      unit: 83,
      lesson: 3,
      title: "Primary school: teachers, talks and trips",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Talk about your child's primary school: the teacher, a parents' evening, a class talk and the school trip.",
      items: [
        { id: "nl-u83l3-juf", type: "vocab", front: "de juf", reading: "dejuf", meaning: "teacher (female, primary school)", example: { jp: "De juf zegt dat Emma goed kan lezen, maar dat ze in de klas soms te veel praat.", en: "The teacher says Emma reads well, but that she sometimes talks too much in class." }, accept: ["Miss (teacher)", "schoolmistress", "primary teacher (woman)"], drill: { jp: "De juf leest een verhaal voor", en: "The teacher reads a story aloud" }, hint: "YUF, j = y. Plural: juffen. Short for juffrouw. Children call her juf, or juf Sanne — never mevrouw. A male teacher is meester." },
        { id: "nl-u83l3-meester", type: "vocab", front: "de meester", reading: "demeester", meaning: "teacher (male, primary school)", example: { jp: "Bij meester Ahmed moeten de kinderen elke ochtend vertellen wat ze gisteren hebben gedaan.", en: "In Mr Ahmed's class the children have to say what they did yesterday every morning." }, accept: ["Sir (teacher)", "schoolmaster", "primary teacher (man)"], drill: { jp: "De meester heeft een nieuwe fiets", en: "The teacher has a new bike" }, hint: "MAY-ster. Plural: meesters. Literally master — also a master craftsman, and een meesterwerk = a masterpiece. At school: meester Bram." },
        { id: "nl-u83l3-schoolplein", type: "vocab", front: "het schoolplein", reading: "hetschoolplein", meaning: "school playground", example: { jp: "In de pauze spelen de kinderen op het schoolplein, en als het regent blijven ze binnen.", en: "At break the children play in the school playground, and when it rains they stay inside." }, accept: ["schoolyard", "school grounds", "yard (at school)"], drill: { jp: "Het schoolplein is na school dicht", en: "The school playground is closed after school" }, hint: "SKHOHL-playn, sch = s + throat g. A het-word (het plein, u7); plural schoolpleinen." },
        { id: "nl-u83l3-ouderavond", type: "vocab", front: "de ouderavond", reading: "deouderavond", meaning: "parents' evening", example: { jp: "Op de ouderavond hoorden we dat onze zoon vaak te laat op school komt.", en: "At the parents' evening we heard that our son often gets to school late." }, accept: ["parent-teacher evening", "parents' night", "parent-teacher meeting"], drill: { jp: "De ouderavond is op dinsdag", en: "The parents' evening is on Tuesday" }, hint: "OW-der-aa-vont. Plural: ouderavonden. ouders + de avond. Usually a short talk with the teacher about your child — het tienminutengesprek." },
        { id: "nl-u83l3-spreekbeurt", type: "vocab", front: "de spreekbeurt", reading: "despreekbeurt", meaning: "class talk (presentation)", example: { jp: "Noor houdt morgen een spreekbeurt over haar konijn, en ze is er nu al zenuwachtig voor.", en: "Noor is giving a talk about her rabbit tomorrow, and she's already nervous about it." }, accept: ["oral presentation", "school talk", "talk in front of the class"], drill: { jp: "De spreekbeurt ging over Japan", en: "The talk was about Japan" }, hint: "SPRAYK-beurt, with the eu of u1. Plural: spreekbeurten. spreken + de beurt (turn, u27). Een spreekbeurt houden = to give a talk — every Dutch child gives one." },
        { id: "nl-u83l3-schoolreisje", type: "vocab", front: "het schoolreisje", reading: "hetschoolreisje", meaning: "school trip", example: { jp: "Het schoolreisje gaat dit jaar naar het strand, tenzij het die dag regent.", en: "This year the school trip is going to the beach, unless it rains that day." }, accept: ["class trip", "field trip", "school outing"], drill: { jp: "Morgen is het schoolreisje", en: "Tomorrow is the school trip" }, hint: "SKHOHL-ray-sye. A het-word, a lexicalised diminutive of de reis; plural schoolreisjes. Older pupils go on a longer schoolreis or excursie." },
      ],
    },
    {
      id: "nl-u83l4",
      unit: 83,
      lesson: 4,
      title: "Secondary school: tests, timetable, truancy",
      cefr: "B1",
      dominantMode: "produce",
      canDo: "Explain how Dutch secondary school works: the first year, written tests, the timetable, skipping school and compulsory education.",
      items: [
        { id: "nl-u83l4-middelbareschool", type: "vocab", front: "de middelbare school", reading: "demiddelbareschool", meaning: "secondary school", example: { jp: "Na de basisschool gaan kinderen naar de middelbare school, meestal als ze twaalf zijn.", en: "After primary school children go to secondary school, usually when they're twelve." }, accept: ["high school", "secondary education", "grammar school"], drill: { jp: "Mijn zus zit op de middelbare school", en: "My sister is at secondary school" }, hint: "MID-del-baa-re skhohl. middelbaar = middle. The levels are vmbo, havo and vwo — the primary school's advice (het schooladvies) decides which. Informally just de middelbare." },
        { id: "nl-u83l4-brugklas", type: "vocab", front: "de brugklas", reading: "debrugklas", meaning: "first year (of secondary school)", example: { jp: "In de brugklas krijg je les van veel verschillende leraren, en dat is in het begin best moeilijk.", en: "In the first year you're taught by lots of different teachers, and that's quite hard at first." }, accept: ["first form", "bridge class", "year seven"], drill: { jp: "Mijn dochter zit in de brugklas", en: "My daughter is in the first year" }, hint: "BRUKH-klas. Plural: brugklassen. de brug (bridge, u7) + de klas: the bridge between primary and secondary. Een brugklasser = a first-year pupil." },
        { id: "nl-u83l4-proefwerk", type: "vocab", front: "het proefwerk", reading: "hetproefwerk", meaning: "written test (at secondary school)", example: { jp: "Ik moet vanavond leren, want morgen hebben we een proefwerk Engels.", en: "I have to study tonight, because tomorrow we've got an English test." }, accept: ["class test", "written exam", "end-of-topic test"], drill: { jp: "Het proefwerk was erg moeilijk", en: "The test was very hard" }, hint: "PROOF-werk, oe = 'oo'. A het-word; plural proefwerken. A bigger, announced test than a toets (u20) — pupils shorten it to pw." },
        { id: "nl-u83l4-rooster", type: "vocab", front: "het rooster", reading: "hetrooster", meaning: "timetable", example: { jp: "Volgens het rooster hebben we morgen pas om tien uur les, dus ik kan lang slapen.", en: "According to the timetable we don't have lessons until ten tomorrow, so I can sleep in." }, accept: ["schedule", "rota", "class schedule"], drill: { jp: "Het rooster is weer veranderd", en: "The timetable has changed again" }, hint: "ROH-ster. A het-word; plural roosters. Also a work rota (het werkrooster) and a grill. Een roostervrije dag = a day off school for the teachers' training." },
        { id: "nl-u83l4-spijbelen", type: "vocab", front: "spijbelen", reading: "spijbelen", meaning: "to skip school (play truant)", example: { jp: "Hij spijbelde zo vaak dat zijn ouders een brief van school kregen.", en: "He skipped school so often that his parents got a letter from the school." }, accept: ["play truant", "skip class", "bunk off"], drill: { jp: "Wie gaat er morgen spijbelen", en: "Who's skipping school tomorrow" }, hint: "SPAY-be-len. spijbelde, heeft gespijbeld. A pupil who spijbelt too often gets a visit from de leerplichtambtenaar, the truancy officer." },
        { id: "nl-u83l4-leerplicht", type: "vocab", front: "de leerplicht", reading: "deleerplicht", meaning: "compulsory education", example: { jp: "Door de leerplicht mogen ouders hun kinderen niet zonder toestemming thuis houden.", en: "Because of compulsory education, parents may not keep their children at home without permission." }, accept: ["compulsory schooling", "duty to attend school", "school attendance law"], drill: { jp: "De leerplicht geldt voor alle kinderen", en: "Compulsory education applies to all children" }, hint: "LAYR-plicht, ch in the throat. leren + de plicht (duty). From age 5 to 16 — so no holidays in term time without the school's permission." },
      ],
    },
  ],
};
