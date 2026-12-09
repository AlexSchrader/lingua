// NL Unit 53 — Vergelijken ("Comparing") — B1
// Slot u53: alike and different, contrasting, how much, degree words.
// het verschil, vergelijken, even (= equally), hetzelfde (u37), terwijl (u36), ongeveer
// (u47) and zelfs (u29) are already carded — used freely. lijken op (u43) is carded, so
// bare lijken is not re-carded; even … als is taught through the u37 card + examples.
// steeds meer is two carded words (steeds u28 + meer u37), not a new lexeme — not carded.
// Refills: de vergelijking, identiek, het tegenovergestelde, uniek, daarentegen,
// enerzijds/anderzijds, zowel, ten opzichte van, evenveel, minstens, hoogstens,
// het niveau, nogal, behoorlijk, enigszins, ontzettend, bijzonder, zeer.
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT53 = {
  id: "nl-u53",
  lang: "nl",
  title: "Vergelijken",
  order: 53,
  stage: "b1",
  lessons: [
    {
      id: "nl-u53l1",
      unit: 53,
      lesson: 1,
      title: "Alike and different",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Say how alike or different two things are: vergelijkbaar met, een grote overeenkomst, precies het tegenovergestelde.",
      items: [
        { id: "nl-u53l1-vergelijkbaar", type: "vocab", front: "vergelijkbaar", reading: "vergelijkbaar", meaning: "comparable", example: { jp: "De prijzen in Utrecht zijn vergelijkbaar met die in Amsterdam, maar de huizen zijn kleiner.", en: "Prices in Utrecht are comparable to those in Amsterdam, but the houses are smaller." }, accept: ["similar", "alike", "on a par"], drill: { jp: "De twee banen zijn vergelijkbaar", en: "The two jobs are comparable" }, hint: "ver-khe-LAYK-baar, stress on the root. vergelijken (u37) + -baar (-able). Vergelijkbaar met = comparable to (met!). -e form: een vergelijkbare situatie." },
        { id: "nl-u53l1-overeenkomst", type: "vocab", front: "de overeenkomst", reading: "deovereenkomst", meaning: "similarity (also: agreement)", example: { jp: "Er is een grote overeenkomst tussen de twee talen, want veel woorden lijken op elkaar.", en: "There's a big similarity between the two languages, because many words look alike." }, accept: ["resemblance", "likeness", "something in common"], drill: { jp: "Ik zie de overeenkomst tussen jullie", en: "I can see the similarity between you" }, hint: "o-ver-AYN-komst. Plural: overeenkomsten. Two senses: a similarity, and an agreement or contract you sign. Overeenkomsten en verschillen = similarities and differences." },
        { id: "nl-u53l1-vergelijking", type: "vocab", front: "de vergelijking", reading: "devergelijking", meaning: "comparison", example: { jp: "In vergelijking met vorig jaar is het nu veel rustiger, omdat er minder toeristen komen.", en: "Compared with last year it's much quieter now, because fewer tourists are coming." }, accept: ["comparing", "parallel", "equation (maths)"], drill: { jp: "De vergelijking is niet eerlijk", en: "The comparison isn't fair" }, hint: "ver-khe-LAY-king, stress on the root. Plural: vergelijkingen. Made from vergelijken (u37). In vergelijking met = compared to. In maths: an equation." },
        { id: "nl-u53l1-identiek", type: "vocab", front: "identiek", reading: "identiek", meaning: "identical", example: { jp: "De twee jassen zien er identiek uit, maar de ene is twee keer zo duur als de andere.", en: "The two coats look identical, but one is twice as expensive as the other." }, accept: ["exactly the same", "the same", "indistinguishable"], drill: { jp: "Hun antwoorden zijn bijna identiek", en: "Their answers are almost identical" }, hint: "ee-den-TEEK, stress at the end. -e form: identieke tweelingen = identical twins. Stronger than hetzelfde (u37): really no difference at all." },
        { id: "nl-u53l1-tegenovergestelde", type: "vocab", front: "het tegenovergestelde", reading: "hettegenovergestelde", meaning: "opposite (the reverse)", example: { jp: "Ik dacht dat hij boos was, maar het was precies het tegenovergestelde: hij was heel blij.", en: "I thought he was angry, but it was exactly the opposite: he was very happy." }, accept: ["reverse", "contrary", "converse"], drill: { jp: "Hij doet altijd het tegenovergestelde", en: "He always does the opposite" }, hint: "TAY-khen-o-ver-khe-stel-de. Long, but it's tegenover (u45, across from) + gesteld (placed). As an adjective: de tegenovergestelde kant = the opposite side." },
        { id: "nl-u53l1-uniek", type: "vocab", front: "uniek", reading: "uniek", meaning: "unique", example: { jp: "Elke stad heeft iets unieks, maar Amsterdam is voor veel toeristen het bekendst.", en: "Every city has something unique, but for many tourists Amsterdam is the best known." }, accept: ["one of a kind", "singular", "exceptional"], drill: { jp: "Dit schilderij is echt uniek", en: "This painting is truly unique" }, hint: "uu-NEEK. -e form: een unieke kans. After iets an -s is added: iets unieks = something unique." },
      ],
    },
    {
      id: "nl-u53l2",
      unit: 53,
      lesson: 2,
      title: "Setting things side by side",
      cefr: "B1",
      dominantMode: "produce",
      canDo: "Weigh two sides against each other: Enerzijds… anderzijds… In tegenstelling tot mijn broer… Zowel A als B…",
      items: [
        { id: "nl-u53l2-integenstellingtot", type: "vocab", front: "in tegenstelling tot", reading: "integenstellingtot", meaning: "unlike (in contrast to)", example: { jp: "In tegenstelling tot mijn broer houd ik niet van sport, want ik zit liever met een boek op de bank.", en: "Unlike my brother I don't like sport, because I'd rather sit on the sofa with a book." }, accept: ["in contrast to", "contrary to", "as opposed to"], drill: { jp: "In tegenstelling tot gisteren schijnt de zon", en: "Unlike yesterday the sun is shining" }, hint: "in TAY-khen-stel-ling tot. A fixed phrase, always with tot, followed directly by a noun or a name. In speech you also hear anders dan." },
        { id: "nl-u53l2-daarentegen", type: "vocab", front: "daarentegen", reading: "daarentegen", meaning: "on the other hand (by contrast)", example: { jp: "Mijn zus houdt van de stad; ik daarentegen woon liever op het platteland.", en: "My sister loves the city; I, on the other hand, prefer living in the countryside." }, accept: ["by contrast", "in contrast", "conversely"], drill: { jp: "Daarentegen is de trein veel sneller", en: "The train, on the other hand, is much faster" }, hint: "daar-en-TAY-khen, stress on TAY. Formal-ish. Often right after the subject: zij daarentegen… = she, on the other hand… Always one word." },
        { id: "nl-u53l2-enerzijds", type: "vocab", front: "enerzijds", reading: "enerzijds", meaning: "on the one hand", example: { jp: "Enerzijds wil ik graag in de stad wonen, anderzijds is het daar veel te duur.", en: "On the one hand I'd like to live in the city, on the other hand it's far too expensive there." }, accept: ["for one thing", "in one way", "on one side"], drill: { jp: "Enerzijds is het werk leuk", en: "On the one hand the work is fun" }, hint: "AY-ner-zayts. Always paired with anderzijds. Formal; in speech: aan de ene kant … aan de andere kant. It starts a main clause, so the verb comes next." },
        { id: "nl-u53l2-anderzijds", type: "vocab", front: "anderzijds", reading: "anderzijds", meaning: "on the other hand (second point)", example: { jp: "De baan betaalt goed; anderzijds moet ik elke dag twee uur reizen.", en: "The job pays well; on the other hand, I have to travel two hours every day." }, accept: ["then again", "on the other side", "at the same time"], drill: { jp: "Anderzijds is het ook heel duur", en: "On the other hand it's also very expensive" }, hint: "AN-der-zayts. ander (u14) + zijde (side). The partner of enerzijds, and fine on its own too. The verb comes right after it: anderzijds is het duur." },
        { id: "nl-u53l2-zowel", type: "vocab", front: "zowel", reading: "zowel", meaning: "both (… and)", example: { jp: "Zowel mijn ouders als mijn vrienden vinden dat ik een goede keuze heb gemaakt.", en: "Both my parents and my friends think I made a good choice." }, accept: ["as well as", "both … and …", "not only (… but also)"], drill: { jp: "Ik spreek zowel Engels als Nederlands", en: "I speak both English and Dutch" }, hint: "zo-WEL. Always with als: zowel A als B = both A and B. Never 'zowel … en'. For one thing that is two: allebei (u50)." },
        { id: "nl-u53l2-tenopzichtevan", type: "vocab", front: "ten opzichte van", reading: "tenopzichtevan", meaning: "relative to (compared with)", example: { jp: "Ten opzichte van vorig jaar betalen we nu veel meer huur, hoewel het huis hetzelfde is gebleven.", en: "Compared with last year we're paying much more rent now, although the house has stayed the same." }, accept: ["in relation to", "with respect to", "compared to"], drill: { jp: "Ten opzichte van gisteren is het warm", en: "Compared to yesterday it's warm" }, hint: "ten op-ZIKH-te van. A formal fixed phrase — het opzicht = respect, aspect. In speech you'd more often say vergeleken met." },
      ],
    },
    {
      id: "nl-u53l3",
      unit: 53,
      lesson: 3,
      title: "How much",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Give limits and amounts when you compare: minstens een uur, hoogstens twee dagen, evenveel als ik, nauwelijks tijd.",
      items: [
        { id: "nl-u53l3-evenveel", type: "vocab", front: "evenveel", reading: "evenveel", meaning: "as much (as many)", example: { jp: "Mijn broer verdient evenveel als ik, maar hij werkt twee dagen minder.", en: "My brother earns as much as I do, but he works two days less." }, accept: ["the same amount", "equally much", "just as many"], drill: { jp: "Ze krijgen allebei evenveel geld", en: "They both get the same amount of money" }, hint: "AY-ven-vayl. even (u37) + veel, written as one word. Evenveel als = as much as. Evenveel mensen = as many people." },
        { id: "nl-u53l3-minstens", type: "vocab", front: "minstens", reading: "minstens", meaning: "at least", example: { jp: "Je moet minstens twee uur voor je vlucht op het vliegveld zijn, omdat het daar vaak druk is.", en: "You need to be at the airport at least two hours before your flight, because it's often busy there." }, accept: ["no less than", "a minimum of", "at the very least"], drill: { jp: "Het kost minstens honderd euro", en: "It costs at least a hundred euros" }, hint: "MIN-stens. From minder/minst (u37). Ten minste means the same and is more formal. Opposite: hoogstens." },
        { id: "nl-u53l3-hoogstens", type: "vocab", front: "hoogstens", reading: "hoogstens", meaning: "at most", example: { jp: "De reis duurt hoogstens een uur, als er geen file is.", en: "The journey takes an hour at most, if there's no traffic jam." }, accept: ["at the most", "no more than", "maximum"], drill: { jp: "Ik blijf hoogstens twee dagen", en: "I'll stay two days at most" }, hint: "HOHKH-stens. From hoog (u10) — literally 'at the highest'. Opposite: minstens." },
        { id: "nl-u53l3-nauwelijks", type: "vocab", front: "nauwelijks", reading: "nauwelijks", meaning: "hardly (barely)", example: { jp: "Ik heb vannacht nauwelijks geslapen, omdat de buren een feest hadden.", en: "I hardly slept last night, because the neighbours were having a party." }, accept: ["barely", "scarcely", "almost not"], drill: { jp: "Er is nauwelijks tijd over", en: "There's hardly any time left" }, hint: "NOW-we-luks. A negative word: no niet with it. Nauwelijks iets = hardly anything." },
        { id: "nl-u53l3-vooral", type: "vocab", front: "vooral", reading: "vooral", meaning: "especially (mainly)", example: { jp: "Ik lees veel, vooral als het buiten koud en donker is.", en: "I read a lot, especially when it's cold and dark outside." }, accept: ["mainly", "particularly", "above all"], drill: { jp: "Vooral de kinderen waren blij", en: "The children especially were happy" }, hint: "vohr-AL, stress at the end. Two senses: especially (vooral in de zomer) and by all means (doe vooral wat je wilt = do whatever you like)." },
        { id: "nl-u53l3-niveau", type: "vocab", front: "het niveau", reading: "hetniveau", meaning: "level (standard)", example: { jp: "Het niveau van de cursus was te hoog, dus ik ben naar een makkelijkere groep gegaan.", en: "The level of the course was too high, so I moved to an easier group." }, accept: ["standard", "grade (level)", "degree"], drill: { jp: "Het niveau is nu veel hoger", en: "The level is much higher now" }, hint: "nee-VOH — French spelling: eau = oh. A het-word; plural niveaus. Op niveau = of a good standard." },
      ],
    },
    {
      id: "nl-u53l4",
      unit: 53,
      lesson: 4,
      title: "Degree words",
      cefr: "B1",
      dominantMode: "recognize",
      canDo: "Turn a description up or down: enigszins moe, nogal duur, behoorlijk hoger, ontzettend leuk, zeer belangrijk.",
      items: [
        { id: "nl-u53l4-nogal", type: "vocab", front: "nogal", reading: "nogal", meaning: "rather (fairly)", example: { jp: "Het was nogal druk in de trein, dus ik heb de hele reis gestaan.", en: "It was rather crowded on the train, so I stood the whole journey." }, accept: ["quite", "fairly", "pretty (quite)"], drill: { jp: "Dat is nogal duur", en: "That's rather expensive" }, hint: "nokh-AL. A mild intensifier, often with a small complaint in it: nogal duur = rather pricey. Nogal wat = quite a lot of." },
        { id: "nl-u53l4-behoorlijk", type: "vocab", front: "behoorlijk", reading: "behoorlijk", meaning: "considerably (decent)", example: { jp: "De prijzen zijn behoorlijk hoger dan vorig jaar, terwijl de salarissen bijna hetzelfde zijn.", en: "Prices are considerably higher than last year, while salaries are almost the same." }, accept: ["pretty", "considerable", "decent"], drill: { jp: "Ik was behoorlijk moe", en: "I was pretty tired" }, hint: "be-HOHR-luk. Two senses: quite, considerably (behoorlijk moe) and decent, proper (een behoorlijk salaris). -e form: een behoorlijke afstand." },
        { id: "nl-u53l4-enigszins", type: "vocab", front: "enigszins", reading: "enigszins", meaning: "somewhat (slightly)", example: { jp: "Ik was enigszins verbaasd, want ik had niet verwacht dat zij zou komen.", en: "I was somewhat surprised, because I hadn't expected her to come." }, accept: ["slightly", "to some extent", "a little"], drill: { jp: "Het weer is enigszins beter", en: "The weather is slightly better" }, hint: "AY-nukhs-zins. Formal; in speech een beetje (u3). Mostly with adjectives: enigszins moe, enigszins anders." },
        { id: "nl-u53l4-ontzettend", type: "vocab", front: "ontzettend", reading: "ontzettend", meaning: "incredibly (terribly)", example: { jp: "Het was ontzettend leuk om je weer te zien, ook al was het maar kort.", en: "It was incredibly nice to see you again, even though it was only short." }, accept: ["tremendously", "extremely", "awfully"], drill: { jp: "Het is ontzettend warm vandaag", en: "It's incredibly hot today" }, hint: "ont-ZET-tent. Spoken and strong: ontzettend leuk, ontzettend duur. It once meant 'appalling' — now just 'very, very'." },
        { id: "nl-u53l4-bijzonder", type: "vocab", front: "bijzonder", reading: "bijzonder", meaning: "special (particularly)", example: { jp: "Het was geen bijzondere dag, maar ik was toch bijzonder blij toen ik thuiskwam.", en: "It wasn't a special day, but I was still particularly happy when I got home." }, accept: ["particular", "remarkable", "particularly"], drill: { jp: "Dit boek is heel bijzonder", en: "This book is very special" }, hint: "bee-ZON-der. Two senses: special (een bijzondere dag, -e form) and, as an adverb, particularly (bijzonder goed). In het bijzonder = in particular." },
        { id: "nl-u53l4-zeer", type: "vocab", front: "zeer", reading: "zeer", meaning: "very (formal)", example: { jp: "De leraar was zeer tevreden, omdat alle leerlingen voor het examen waren geslaagd.", en: "The teacher was very pleased, because all the pupils had passed the exam." }, accept: ["extremely", "highly", "greatly"], drill: { jp: "Dat is zeer belangrijk", en: "That is very important" }, hint: "ZAYR. The formal 'very' — in writing and speeches; in speech heel (u10). Also an old word for pain: het doet zeer = it hurts." },
      ],
    },
  ],
};
