// NL Unit 24 — Werk en studie ("Work and study") — A2
// Slot u24. Theme fixed by the A2 allocation: school, exams, applying for work,
// and the workplace. Conventions: nl/unit1.js.
//
// A1 already carded studeren (u3), de baas, de baan, de collega, het kantoor,
// het werk, de school, de les, de leraar, de toets and de klas (u20) — used
// here, never re-carded. de toets (u20) is a test; het examen is the big one.
// slagen / zakken take zijn in the perfect and voor before the exam:
// Ik ben geslaagd voor het examen. Both hints say so.
// Fill beyond the allocation: de cursus, het vak, de leerling, de basisschool,
// het cijfer, het rapport, het beroep, de ervaring, het gesprek, werkloos,
// het bedrijf, verdienen, de taak, de directeur.
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT24 = {
  id: "nl-u24",
  lang: "nl",
  title: "Werk en studie",
  order: 24,
  stage: "a2",
  lessons: [
    {
      id: "nl-u24l1",
      unit: 24,
      lesson: 1,
      title: "School and study",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Say what and where you study: Ik doe een cursus Nederlands. Mijn zoon zit op de basisschool.",
      items: [
        { id: "nl-u24l1-opleiding", type: "vocab", front: "de opleiding", reading: "deopleiding", meaning: "training (course of education)", example: { jp: "Daan doet een opleiding in Rotterdam.", en: "Daan is doing a training course in Rotterdam." }, accept: ["education", "course (training)", "vocational training"], drill: { jp: "De opleiding is heel moeilijk", en: "The course is very hard" }, hint: "OP-lay-ding. Plural: opleidingen. Any education that trains you for something — university or vocational. Wat voor opleiding doe je? = What are you studying?" },
        { id: "nl-u24l1-universiteit", type: "vocab", front: "de universiteit", reading: "deuniversiteit", meaning: "university", example: { jp: "Mijn broer studeert Engels aan de universiteit van Utrecht.", en: "My brother studies English at the University of Utrecht." }, accept: ["uni", "universities", "college (university)"], drill: { jp: "De universiteit is in het centrum", en: "The university is in the centre" }, hint: "uu-nie-ver-sie-TAYT, stress at the end; ei ≈ ay. Plural: universiteiten. Aan de universiteit = at university (aan, not op). Informal: de uni." },
        { id: "nl-u24l1-cursus", type: "vocab", front: "de cursus", reading: "decursus", meaning: "course (series of classes)", example: { jp: "Ik doe op dinsdag een cursus Nederlands.", en: "I do a Dutch course on Tuesdays." }, accept: ["class (course)", "evening course", "short course"], drill: { jp: "De cursus is heel leuk", en: "The course is great fun" }, hint: "KUR-sus. Plural: cursussen. A series of lessons, usually short: een cursus koken. Een opleiding is longer and ends in a diploma." },
        { id: "nl-u24l1-vak", type: "vocab", front: "het vak", reading: "hetvak", meaning: "subject (at school)", example: { jp: "Welk vak vind jij het moeilijkst?", en: "Which subject do you find hardest?" }, accept: ["school subject", "topic (school)", "trade (craft)"], drill: { jp: "Ik vind het vak leuk", en: "I like the subject" }, hint: "VAK, short a. Plural: vakken. A school subject, but also a trade (een vak leren) and a box on a form. De vakman = the craftsman." },
        { id: "nl-u24l1-wiskunde", type: "vocab", front: "de wiskunde", reading: "dewiskunde", meaning: "mathematics", example: { jp: "Mijn zoon heeft morgen een toets wiskunde, dus hij moet nog leren.", en: "My son has a maths test tomorrow, so he still has to study." }, accept: ["maths", "math", "maths (school subject)"], drill: { jp: "De wiskunde op deze school is moeilijk", en: "The maths at this school is hard" }, hint: "WIS-kun-de. A de-word, no plural. Dutch kept its own word where most languages borrowed 'mathematics'. At primary school the subject is called rekenen (sums); from secondary school on it is wiskunde." },
        { id: "nl-u24l1-leerling", type: "vocab", front: "de leerling", reading: "deleerling", meaning: "pupil", example: { jp: "De leraar geeft de leerlingen huiswerk.", en: "The teacher gives the pupils homework." }, accept: ["schoolchild", "learner", "student (school)"], drill: { jp: "De leerling heeft een vraag", en: "The pupil has a question" }, hint: "LAYR-ling. Plural: leerlingen. From leren (u3). A pupil at school; a student (u3) studies at college or university." },
        { id: "nl-u24l1-basisschool", type: "vocab", front: "de basisschool", reading: "debasisschool", meaning: "primary school", example: { jp: "Mijn zoon is zeven en zit op de basisschool.", en: "My son is seven and goes to primary school." }, accept: ["elementary school", "grade school", "junior school"], drill: { jp: "Wij lopen naar de basisschool", en: "We walk to the primary school" }, hint: "BAA-sis-skhool. Plural: basisscholen. Children go from 4 to 12, then on to de middelbare school. Op de basisschool zitten = to be at primary school." },
      ],
    },
    {
      id: "nl-u24l2",
      unit: 24,
      lesson: 2,
      title: "Exams and marks",
      cefr: "A2",
      dominantMode: "recognize",
      canDo: "Understand talk about exams and results: Fleur is geslaagd! Bram is gezakt. Ik heb een acht.",
      items: [
        { id: "nl-u24l2-examen", type: "vocab", front: "het examen", reading: "hetexamen", meaning: "exam", example: { jp: "Ik heb morgen examen, dus ik moet nog veel leren.", en: "I've got an exam tomorrow, so I've still got a lot to learn." }, accept: ["examination", "final exam", "exams"], drill: { jp: "Het examen begint om negen uur", en: "The exam starts at nine" }, hint: "ek-SAA-men, stress on saa. Plural: examens. Examen doen = to sit an exam. A toets (u20) is a test; het examen is the big one at the end." },
        { id: "nl-u24l2-slagen", type: "vocab", front: "slagen", reading: "slagen", meaning: "to pass (an exam)", example: { jp: "Fleur is geslaagd voor haar examen!", en: "Fleur has passed her exam!" }, accept: ["pass", "succeed (exam)", "get through"], drill: { jp: "Ik wil voor het examen slagen", en: "I want to pass the exam" }, hint: "SLAA-khen, throat g. Weak, with zijn: ik ben geslaagd. Slagen voor = to pass (an exam). Geslaagd! is the cheer; families hang a flag and a school bag out of the window." },
        { id: "nl-u24l2-zakken", type: "vocab", front: "zakken", reading: "zakken", meaning: "to fail (an exam)", example: { jp: "Bram is gezakt voor het examen, maar hij doet het nog een keer.", en: "Bram failed the exam, but he's taking it again." }, accept: ["fail", "flunk", "not pass"], drill: { jp: "Ik wil niet zakken", en: "I don't want to fail" }, hint: "ZAK-ken. Weak, with zijn: ik ben gezakt. Literally 'to sink, drop' — prices and water levels zakken too. Opposite: slagen." },
        { id: "nl-u24l2-diploma", type: "vocab", front: "het diploma", reading: "hetdiploma", meaning: "diploma", example: { jp: "Met dit diploma kun je aan de universiteit studeren.", en: "With this diploma you can study at university." }, accept: ["certificate", "qualification", "degree certificate"], drill: { jp: "Wanneer krijg je het diploma", en: "When do you get the diploma" }, hint: "die-PLOO-maa. Plural: diploma's. Also the swimming certificate every Dutch child earns: het zwemdiploma." },
        { id: "nl-u24l2-cijfer", type: "vocab", front: "het cijfer", reading: "hetcijfer", meaning: "mark (grade)", example: { jp: "Ik heb een acht voor Engels, dat is een mooi cijfer.", en: "I got an eight for English, that's a nice mark." }, accept: ["grade", "score", "digit"], drill: { jp: "Het cijfer is niet goed", en: "The mark isn't good" }, hint: "SAY-fer: c says s, ij ≈ ay. Plural: cijfers. Dutch marks run from 1 to 10, and a 6 is a pass. Also a digit: het cijfer 7." },
        { id: "nl-u24l2-rapport", type: "vocab", front: "het rapport", reading: "hetrapport", meaning: "school report", example: { jp: "Mijn zoon heeft een goed rapport.", en: "My son has a good school report." }, accept: ["report card", "report", "school report card"], drill: { jp: "Mijn ouders lezen het rapport", en: "My parents read the report" }, hint: "ra-PORT, stress on port. Plural: rapporten. The school report, two or three times a year, with a cijfer for every vak. At work, een rapport is a written report." },
      ],
    },
    {
      id: "nl-u24l3",
      unit: 24,
      lesson: 3,
      title: "Looking for a job",
      cefr: "A2",
      dominantMode: "produce",
      canDo: "Talk about applying for work: Ik solliciteer naar een baan. Morgen heb ik een gesprek.",
      items: [
        { id: "nl-u24l3-solliciteren", type: "vocab", front: "solliciteren", reading: "solliciteren", meaning: "to apply (for a job)", example: { jp: "Ik solliciteer bij een groot bedrijf in Utrecht.", en: "I'm applying to a big company in Utrecht." }, accept: ["apply", "apply for a job", "send an application"], drill: { jp: "Ik ga naar de baan solliciteren", en: "I'm going to apply for the job" }, hint: "so-lie-sie-TAY-ren. Weak: solliciteerde, heeft gesolliciteerd. Solliciteren naar een baan = to apply for a job (naar!); solliciteren bij = to apply to a company. De sollicitatiebrief = the cover letter." },
        { id: "nl-u24l3-stage", type: "vocab", front: "de stage", reading: "destage", meaning: "internship", example: { jp: "Ik loop drie maanden stage bij een hotel.", en: "I'm doing a three-month internship at a hotel." }, accept: ["work placement", "placement", "traineeship"], drill: { jp: "Ik vind de stage heel leuk", en: "I really enjoy the internship" }, hint: "STAA-zhe — French: g like the s in 'pleasure'. Plural: stages. Stage lopen = to do an internship (literally 'walk' one). De stagiair = the intern." },
        { id: "nl-u24l3-beroep", type: "vocab", front: "het beroep", reading: "hetberoep", meaning: "profession", example: { jp: "Wat is jouw beroep? Ik ben leraar.", en: "What is your profession? I'm a teacher." }, accept: ["occupation", "line of work", "trade (profession)"], drill: { jp: "Het beroep van dokter is moeilijk", en: "Being a doctor is a hard profession" }, hint: "buh-ROOP, stress on roep, oe says oo. Plural: beroepen. The formal word on forms; in speech people ask Wat voor werk doe je? No article before a job: ik ben leraar." },
        { id: "nl-u24l3-ervaring", type: "vocab", front: "de ervaring", reading: "deervaring", meaning: "experience", example: { jp: "Heb je ervaring met computers?", en: "Do you have experience with computers?" }, accept: ["know-how", "experiences", "practice (experience)"], drill: { jp: "De ervaring in Rotterdam was goed", en: "The experience in Rotterdam was good" }, hint: "er-VAA-ring. Plural: ervaringen. Uncountable for job experience (ervaring hebben met…), countable for things that happened to you (een leuke ervaring)." },
        { id: "nl-u24l3-gesprek", type: "vocab", front: "het gesprek", reading: "hetgesprek", meaning: "conversation (talk)", example: { jp: "Morgen heb ik een gesprek voor een nieuwe baan.", en: "Tomorrow I have an interview for a new job." }, accept: ["talk", "chat", "interview (job)"], drill: { jp: "Het gesprek was heel goed", en: "The conversation went very well" }, hint: "khuh-SPREK, throat g. Plural: gesprekken. From spreken (u3). Het sollicitatiegesprek = the job interview. In gesprek = engaged (on the phone)." },
        { id: "nl-u24l3-werkloos", type: "vocab", front: "werkloos", reading: "werkloos", meaning: "unemployed", example: { jp: "Daan is nu werkloos, maar hij solliciteert elke week.", en: "Daan is unemployed now, but he applies for jobs every week." }, accept: ["jobless", "out of work", "without a job"], drill: { jp: "Is Sanne nog werkloos", en: "Is Sanne still unemployed" }, hint: "WERK-loos: het werk (u20) + -loos (-less). -e form: werkloze (s → z). De werkloosheid = unemployment." },
      ],
    },
    {
      id: "nl-u24l4",
      unit: 24,
      lesson: 4,
      title: "At work",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Describe your job: Ik werk bij een groot bedrijf. Mijn taak is de klanten helpen. Het salaris is niet hoog.",
      items: [
        { id: "nl-u24l4-salaris", type: "vocab", front: "het salaris", reading: "hetsalaris", meaning: "salary", example: { jp: "Het salaris is niet hoog, maar het werk is leuk.", en: "The salary isn't high, but the work is fun." }, accept: ["wage", "pay", "pay packet"], drill: { jp: "Het salaris komt elke maand", en: "The salary comes every month" }, hint: "sa-LAA-ris. Plural: salarissen. Paid monthly, plus holiday pay (vakantiegeld) in May. Het loon is a wage, often paid per hour or week." },
        { id: "nl-u24l4-vergadering", type: "vocab", front: "de vergadering", reading: "devergadering", meaning: "meeting", example: { jp: "De baas is er niet, want hij zit in een vergadering.", en: "The boss isn't here, because he's in a meeting." }, accept: ["meetings", "staff meeting", "conference (meeting)"], drill: { jp: "De vergadering was heel lang", en: "The meeting was very long" }, hint: "ver-KHAA-de-ring. Plural: vergaderingen. Vergaderen = to hold a meeting — the Dutch are famous for it. In een vergadering zitten = to be in a meeting." },
        { id: "nl-u24l4-bedrijf", type: "vocab", front: "het bedrijf", reading: "hetbedrijf", meaning: "company", example: { jp: "Mijn vader werkt bij een groot bedrijf in Rotterdam.", en: "My father works for a big company in Rotterdam." }, accept: ["firm", "business", "enterprise"], drill: { jp: "Het bedrijf verkoopt fietsen", en: "The company sells bikes" }, hint: "be-DRAYF, stress on drijf. Plural: bedrijven. Werken bij een bedrijf = to work for a company (bij!)." },
        { id: "nl-u24l4-verdienen", type: "vocab", front: "verdienen", reading: "verdienen", meaning: "to earn", example: { jp: "Hoeveel verdien je in de maand?", en: "How much do you earn a month?" }, accept: ["make (money)", "earn money", "deserve"], drill: { jp: "Hij gaat veel geld verdienen", en: "He's going to earn a lot of money" }, hint: "ver-DIE-nen. Weak: verdiende, heeft verdiend. Also 'to deserve': Dat heb je verdiend! = You've earned that!" },
        { id: "nl-u24l4-taak", type: "vocab", front: "de taak", reading: "detaak", meaning: "task", example: { jp: "Klanten helpen is mijn belangrijkste taak.", en: "Helping customers is my most important task." }, accept: ["duty", "job (task)", "chore (task)"], drill: { jp: "De taak is makkelijk", en: "The task is easy" }, hint: "TAAK, long aa. Plural: taken. Huishoudelijke taken = household chores." },
        { id: "nl-u24l4-directeur", type: "vocab", front: "de directeur", reading: "dedirecteur", meaning: "director (head of a company)", example: { jp: "De directeur van het bedrijf heet meneer De Vries.", en: "The director of the company is called Mr De Vries." }, accept: ["managing director", "manager (director)", "head (of a school)"], drill: { jp: "De directeur heeft geen tijd", en: "The director has no time" }, hint: "die-rek-TEUR, eu as in leuk, stress at the end. Plural: directeuren. The head of a firm or a school. De baas (u20) is the everyday word for whoever is above you." },
      ],
    },
  ],
};
