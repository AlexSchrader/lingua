// NL Unit 87 — Getallen en rekenen ("Numbers and arithmetic") — B1
// Slot u87, coverage strand, the last B1 unit: the numbers A1 left out and the
// language of sums, percentages and averages. Closes the measured gap `duizend`.
// A1 carded nul–twaalf, twintig, honderd, half and kwart (u5); de helft and
// het aantal are u47's, delen u38's, het cijfer u24's: all used, none re-carded.
// The teens and tens are carded for their irregular stems (der-, veer-, t-acht);
// the regular ones (zestig, zeventig, negentig…) are taught in the hints.
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT87 = {
  id: "nl-u87",
  lang: "nl",
  title: "Getallen en rekenen",
  order: 87,
  stage: "b1",
  lessons: [
    {
      id: "nl-u87l1",
      unit: 87,
      lesson: 1,
      title: "Teens and tens: 13 to 100",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Say any number up to a hundred — ages, prices and speeds — including the irregular ones.",
      items: [
        { id: "nl-u87l1-dertien", type: "vocab", front: "dertien", reading: "dertien", meaning: "thirteen", example: { jp: "Mijn dochter wordt volgende week dertien, en ze wil een feest met de hele klas.", en: "My daughter turns thirteen next week, and she wants a party with the whole class." }, accept: ["13", "number thirteen", "thirteen of them"], drill: { jp: "Er zitten dertien kinderen in de groep", en: "There are thirteen children in the group" }, hint: "DER-teen — not 'drietien': drie becomes der-, just as in dertig (30). Then veertien, and regular from there: vijftien, zestien, zeventien, achttien, negentien." },
        { id: "nl-u87l1-veertien", type: "vocab", front: "veertien", reading: "veertien", meaning: "fourteen", example: { jp: "Ik moet het boek binnen veertien dagen terugbrengen, anders moet ik betalen.", en: "I have to return the book within fourteen days, otherwise I have to pay." }, accept: ["14", "number fourteen", "fourteen of them"], drill: { jp: "Het hotel heeft veertien kamers", en: "The hotel has fourteen rooms" }, hint: "FAYR-teen, v ≈ f. vier becomes veer-: veertien, veertig (40). Over veertien dagen = in two weeks' time — Dutch counts a fortnight as fourteen days." },
        { id: "nl-u87l1-dertig", type: "vocab", front: "dertig", reading: "dertig", meaning: "thirty", example: { jp: "In veel straten in de stad mag je maar dertig rijden, omdat er kinderen spelen.", en: "In many streets in town you can only drive at thirty, because children play there." }, accept: ["30", "number thirty", "thirty of them"], drill: { jp: "Mijn broer wordt dertig", en: "My brother is turning thirty" }, hint: "DER-tukh, -tig said -tukh as in twintig. Like dertien: der-, not drie-. Units come first: eenendertig = 31, vijfendertig = 35." },
        { id: "nl-u87l1-veertig", type: "vocab", front: "veertig", reading: "veertig", meaning: "forty", example: { jp: "Mijn vader is veertig geworden, en hij zegt dat hij zich nog steeds twintig voelt.", en: "My father has turned forty, and he says he still feels twenty." }, accept: ["40", "number forty", "forty of them"], drill: { jp: "De trein heeft veertig minuten vertraging", en: "The train is forty minutes late" }, hint: "FAYR-tukh, v ≈ f. Like veertien: veer-, not vier-. Tweeënveertig = 42 — note the trema on the e after twee." },
        { id: "nl-u87l1-vijftig", type: "vocab", front: "vijftig", reading: "vijftig", meaning: "fifty", example: { jp: "Een kaartje voor het concert kost vijftig euro, maar voor studenten is het de helft.", en: "A ticket for the concert costs fifty euros, but for students it's half." }, accept: ["50", "number fifty", "fifty of them"], drill: { jp: "Ik heb vijftig euro gepind", en: "I took out fifty euros" }, hint: "VAYF-tukh. Regular from here: vijftig, zestig (60), zeventig (70), negentig (90) — the unit plus -tig. Turning fifty: Abraham zien (men) or Sara zien (women)." },
        { id: "nl-u87l1-tachtig", type: "vocab", front: "tachtig", reading: "tachtig", meaning: "eighty", example: { jp: "Mijn oma is tachtig, maar ze fietst nog elke dag naar de markt.", en: "My grandma is eighty, but she still cycles to the market every day." }, accept: ["80", "number eighty", "eighty of them"], drill: { jp: "Op deze weg mag je tachtig", en: "On this road you can do eighty" }, hint: "TACH-tukh — the odd one out: acht gets a t in front. So 80 is tachtig, but 18 is achttien. Negentig = 90." },
      ],
    },
    {
      id: "nl-u87l2",
      unit: 87,
      lesson: 2,
      title: "Big numbers and percentages",
      cefr: "B1",
      dominantMode: "recognize",
      canDo: "Read and say big numbers, discounts and percentages in the shop and in the news.",
      items: [
        { id: "nl-u87l2-duizend", type: "vocab", front: "duizend", reading: "duizend", meaning: "a thousand", example: { jp: "Meer dan duizend mensen stonden in de file, omdat de snelweg dicht was.", en: "More than a thousand people were stuck in the traffic jam, because the motorway was closed." }, accept: ["1000", "one thousand", "thousand (1000)"], drill: { jp: "Deze fiets kost duizend euro", en: "This bike costs a thousand euros" }, hint: "DUY-zent, with the ui of huis; final d said t. No een in front: duizend = a thousand. Tweeduizend = 2000. Written with a dot — 1.000 — because the comma is for decimals: 1,5." },
        { id: "nl-u87l2-miljoen", type: "vocab", front: "het miljoen", reading: "hetmiljoen", meaning: "million", example: { jp: "Amsterdam heeft bijna een miljoen inwoners, maar de stad voelt veel kleiner.", en: "Amsterdam has almost a million inhabitants, but the city feels much smaller." }, accept: ["1000000", "one million", "million (1000000)"], drill: { jp: "Wat doe jij met het miljoen", en: "What are you doing with the million" }, hint: "mil-YOON. A het-word; plural miljoenen. Unlike honderd and duizend it takes een: een miljoen. Written 1.000.000." },
        { id: "nl-u87l2-miljard", type: "vocab", front: "het miljard", reading: "hetmiljard", meaning: "billion (thousand million)", example: { jp: "De regering wil een miljard euro uitgeven aan nieuwe huizen, omdat er te weinig woningen zijn.", en: "The government wants to spend a billion euros on new houses, because there are too few homes." }, accept: ["1000000000", "a thousand million", "one billion"], drill: { jp: "Het miljard gaat naar nieuwe scholen", en: "The billion is going to new schools" }, hint: "mil-YART, final d said t. A het-word; plural miljarden. ⚠️ English billion = Dutch miljard. Dutch biljoen is a million million — a classic false friend." },
        { id: "nl-u87l2-getal", type: "vocab", front: "het getal", reading: "hetgetal", meaning: "number (in maths)", example: { jp: "Kies een getal tussen één en honderd, maar vertel me niet welk getal het is.", en: "Choose a number between one and a hundred, but don't tell me which number it is." }, accept: ["figure", "numeral", "integer"], drill: { jp: "Het getal zeven brengt geluk", en: "The number seven brings luck" }, hint: "khe-TAL. A het-word; plural getallen. The number itself: een even getal = an even number. A phone or house number is het nummer (u48); a single digit or a school mark is het cijfer (u24)." },
        { id: "nl-u87l2-procent", type: "vocab", front: "procent", reading: "procent", meaning: "per cent", example: { jp: "In de winkel krijg je vandaag twintig procent korting, maar alleen als je met je pinpas betaalt.", en: "In the shop you get twenty per cent off today, but only if you pay by card." }, accept: ["percent", "percentage", "per hundred"], drill: { jp: "Tien procent is niet veel", en: "Ten per cent isn't much" }, hint: "pro-SENT, c said s. Carded bare because it is used bare: twintig procent, hoeveel procent? No plural after a number. With an article it is het, but you will rarely need one. Written 20% or 20 procent; het percentage = the percentage." },
        { id: "nl-u87l2-dubbel", type: "vocab", front: "dubbel", reading: "dubbel", meaning: "double", example: { jp: "In het weekend is de prijs van het hotel dubbel, dus we gaan liever op maandag.", en: "At the weekend the hotel price is double, so we'd rather go on a Monday." }, accept: ["twice as much", "twofold", "twice"], drill: { jp: "Ik heb deze foto dubbel", en: "I've got this photo twice" }, hint: "DUB-bel. -e form: een dubbele kamer = a double room. Dubbel zo groot = twice as big. Dubbel parkeren = double-parking." },
      ],
    },
    {
      id: "nl-u87l3",
      unit: 87,
      lesson: 3,
      title: "Doing sums: add, subtract, multiply",
      cefr: "B1",
      dominantMode: "produce",
      canDo: "Do sums out loud in Dutch — add, subtract, multiply and divide — and check the answer.",
      items: [
        { id: "nl-u87l3-rekenen", type: "vocab", front: "rekenen", reading: "rekenen", meaning: "to do sums (calculate)", example: { jp: "Mijn zoon kan goed rekenen, maar lezen vindt hij nog moeilijk.", en: "My son is good at sums, but he still finds reading hard." }, accept: ["calculate", "do arithmetic", "work out figures"], drill: { jp: "Kun jij snel rekenen", en: "Can you do sums quickly" }, hint: "RAY-ke-nen. rekende, heeft gerekend. At primary school the subject is rekenen; at secondary school it's wiskunde (maths). Rekenen op iemand = to count on someone." },
        { id: "nl-u87l3-optellen", type: "vocab", front: "optellen", reading: "optellen", meaning: "to add (up)", example: { jp: "Als je alle bedragen optelt, kom je op ongeveer honderd euro per week.", en: "If you add up all the amounts, you get about a hundred euros a week." }, accept: ["add up", "add together", "total up"], drill: { jp: "Je moet de getallen optellen", en: "You have to add the numbers up" }, hint: "OP-tel-len, separable: ik tel op, ik heb opgeteld. tellen (u38) + op. Out loud: drie plus vier is zeven (or drie en vier is zeven)." },
        { id: "nl-u87l3-aftrekken", type: "vocab", front: "aftrekken", reading: "aftrekken", meaning: "to subtract", example: { jp: "Als je de huur van je salaris aftrekt, blijft er niet veel over.", en: "If you subtract the rent from your salary, there's not much left." }, accept: ["take away", "deduct", "minus"], drill: { jp: "Je kunt die kosten aftrekken", en: "You can deduct those costs" }, hint: "AF-trek-ken, separable: ik trek af, ik heb afgetrokken. trekken (to pull, u75) + af. Out loud: tien min drie is zeven. Aftrekbaar = tax-deductible." },
        { id: "nl-u87l3-vermenigvuldigen", type: "vocab", front: "vermenigvuldigen", reading: "vermenigvuldigen", meaning: "to multiply", example: { jp: "Als je drie met vier vermenigvuldigt, krijg je twaalf, maar de meeste mensen zeggen gewoon drie keer vier.", en: "If you multiply three by four, you get twelve, but most people just say three times four." }, accept: ["multiply by", "times (multiply)", "do multiplication"], drill: { jp: "Je moet het getal met tien vermenigvuldigen", en: "You have to multiply the number by ten" }, hint: "fer-MAY-ne-khe-vul-de-khen — say it slowly once. vermenigvuldigde, heeft vermenigvuldigd. Not separable. Dividing is delen (u38): twaalf gedeeld door drie is vier." },
        { id: "nl-u87l3-rekenmachine", type: "vocab", front: "de rekenmachine", reading: "derekenmachine", meaning: "calculator", example: { jp: "Bij de toets mag je geen rekenmachine gebruiken, dus je moet alles uit je hoofd doen.", en: "You're not allowed to use a calculator in the test, so you have to do everything in your head." }, accept: ["pocket calculator", "calculating machine", "adding machine"], drill: { jp: "De rekenmachine zit in mijn tas", en: "The calculator is in my bag" }, hint: "RAY-ken-maa-shee-ne, ch said sh. Plural: rekenmachines. Uit je hoofd = in your head (and by heart)." },
        { id: "nl-u87l3-som", type: "vocab", front: "de som", reading: "desom", meaning: "sum (arithmetic problem)", example: { jp: "De juf schrijft tien sommen op het bord, en de kinderen moeten ze zelf maken.", en: "The teacher writes ten sums on the board, and the children have to do them themselves." }, accept: ["calculation", "arithmetic problem", "maths problem"], drill: { jp: "De som klopt niet", en: "The sum isn't right" }, hint: "SOM. Plural: sommen. Sommen maken = to do sums. Also an amount of money: een grote som geld." },
      ],
    },
    {
      id: "nl-u87l4",
      unit: 87,
      lesson: 4,
      title: "Averages, totals, fractions and order",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Understand averages, totals, fractions and rankings: the second city, a third of the people, the average mark.",
      items: [
        { id: "nl-u87l4-gemiddelde", type: "vocab", front: "het gemiddelde", reading: "hetgemiddelde", meaning: "average", example: { jp: "Het gemiddelde van mijn cijfers is een zeven, dus ik mag naar de volgende klas.", en: "The average of my marks is a seven, so I can move up to the next year." }, accept: ["mean (average)", "arithmetic mean", "middle value"], drill: { jp: "Het gemiddelde ligt veel lager", en: "The average is much lower" }, hint: "khe-MID-del-de. A het-word, the noun of gemiddeld (average, on average): gemiddeld werk ik veertig uur. Dutch marks run from 1 to 10, and a 6 is a pass." },
        { id: "nl-u87l4-totaal", type: "vocab", front: "het totaal", reading: "hettotaal", meaning: "total", example: { jp: "Het totaal staat onderaan de rekening, en de fooi zit er nog niet bij.", en: "The total is at the bottom of the bill, and the tip isn't included yet." }, accept: ["sum total", "grand total", "overall amount"], drill: { jp: "Wat is het totaal", en: "What's the total" }, hint: "toh-TAAL, stress at the end. A het-word; plural totalen. In totaal = altogether: in totaal tachtig euro. As an adverb totaal = totally: totaal vergeten." },
        { id: "nl-u87l4-uitkomst", type: "vocab", front: "de uitkomst", reading: "deuitkomst", meaning: "outcome (of a sum)", example: { jp: "Als je de som twee keer maakt en de uitkomst anders is, dan klopt er iets niet.", en: "If you do the sum twice and the outcome is different, then something isn't right." }, accept: ["answer (to a sum)", "result of a calculation", "solution (maths)"], drill: { jp: "De uitkomst is precies honderd", en: "The answer is exactly a hundred" }, hint: "UYT-komst, with the ui of huis. Plural: uitkomsten. From uitkomen (u48) = to come out. Also the outcome of a vote or a study." },
        { id: "nl-u87l4-breuk", type: "vocab", front: "de breuk", reading: "debreuk", meaning: "fraction", example: { jp: "Veel leerlingen vinden breuken moeilijk, maar met een taart is het makkelijk te begrijpen: een half, een kwart.", en: "Many pupils find fractions hard, but with a cake it's easy to understand: a half, a quarter." }, accept: ["fractional number", "part of a whole", "fracture (bone)"], drill: { jp: "Schrijf de breuk zo klein mogelijk", en: "Write the fraction as simply as possible" }, hint: "BREUK, with the eu of u1. Plural: breuken. From breken (to break, u25): a broken number — and also a bone fracture. Saying fractions: een derde, een kwart, twee derde." },
        { id: "nl-u87l4-tweede", type: "vocab", front: "tweede", reading: "tweede", meaning: "second (2nd)", example: { jp: "Rotterdam is de tweede stad van Nederland, maar de haven is de grootste van Europa.", en: "Rotterdam is the second city of the Netherlands, but its port is the biggest in Europe." }, accept: ["2nd", "second place", "number two (in order)"], drill: { jp: "Ze werd tweede bij de wedstrijd", en: "She came second in the competition" }, hint: "TWAY-de. Ordinals add -de or -ste: tweede, vierde, vijfde… achtste, twintigste, honderdste. First is eerste, third is derde. They never change form: de tweede dag, het tweede huis." },
        { id: "nl-u87l4-derde", type: "vocab", front: "derde", reading: "derde", meaning: "third", example: { jp: "Een derde van de mensen in de stad heeft geen auto, omdat ze alles met de fiets doen.", en: "A third of the people in the city don't have a car, because they do everything by bike." }, accept: ["3rd", "third place", "one third"], drill: { jp: "Ik woon op de derde verdieping", en: "I live on the third floor" }, hint: "DER-de — irregular: drie becomes der-, as in dertien and dertig. As a fraction: een derde = ⅓, twee derde = ⅔ (no -s)." },
      ],
    },
  ],
};
