// NL Unit 50 — Woorden die je vaak nodig hebt ("Words you often need") — A2
// Slot u50, coverage strand, the last A2 unit: high-frequency words no theme owned.
// A1 already carded gebeuren, belangrijk, echt and misschien, and hetzelfde is u37's:
// all used freely here, none re-carded. iets, alles, iemand (u36), iedereen (u32),
// de mens (u34), anders (u29) and de kans (u36) went to lower slots first, so the
// refills are other everyday words: zelf, alleen, allebei, de groep, de situatie…
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT50 = {
  id: "nl-u50",
  lang: "nl",
  title: "Woorden die je vaak nodig hebt",
  order: 50,
  stage: "a2",
  lessons: [
    {
      id: "nl-u50l1",
      unit: 50,
      lesson: 1,
      title: "Things, ways and ideas",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Talk about things you don't know the word for, say how something is done and give an example: dat ding daar, op deze manier, bijvoorbeeld.",
      items: [
        { id: "nl-u50l1-ding", type: "vocab", front: "het ding", reading: "hetding", meaning: "thing", example: { jp: "Wat is dat voor ding?", en: "What kind of thing is that?" }, accept: ["object", "item", "gadget"], drill: { jp: "Het ding is kapot.", en: "The thing is broken." }, hint: "DING, the ng of 'sing'. A het-word; plural dingen. The word to reach for when you don't know the name. Wat voor… = what kind of…" },
        { id: "nl-u50l1-manier", type: "vocab", front: "de manier", reading: "demanier", meaning: "way (manner)", example: { jp: "Op deze manier is het makkelijk.", en: "This way it's easy." }, accept: ["manner", "method", "fashion"], drill: { jp: "De manier is niet belangrijk.", en: "The way doesn't matter." }, hint: "maa-NEER, stress at the end. Plural: manieren — which also means 'manners'. Always OP een manier: op deze manier = (in) this way." },
        { id: "nl-u50l1-idee", type: "vocab", front: "het idee", reading: "hetidee", meaning: "idea", example: { jp: "Goed idee! We gaan morgen naar zee.", en: "Good idea! We'll go to the seaside tomorrow." }, accept: ["notion", "thought", "concept"], drill: { jp: "Het idee van Fleur is leuk.", en: "Fleur's idea is nice." }, hint: "ee-DAY, stress at the end. A het-word; plural ideeën — the trema of u1. Ik heb geen idee = I have no idea." },
        { id: "nl-u50l1-onderwerp", type: "vocab", front: "het onderwerp", reading: "hetonderwerp", meaning: "topic (subject)", example: { jp: "Het weer is altijd een goed onderwerp.", en: "The weather is always a good topic." }, accept: ["subject", "theme", "subject matter"], drill: { jp: "Het onderwerp van de les is moeilijk.", en: "The topic of the lesson is hard." }, hint: "ON-der-werp. A het-word; plural onderwerpen. The topic of a talk or text — and in grammar the subject of a sentence." },
        { id: "nl-u50l1-situatie", type: "vocab", front: "de situatie", reading: "desituatie", meaning: "situation", example: { jp: "De situatie is nu anders.", en: "The situation is different now." }, accept: ["circumstances", "state of affairs", "position"], drill: { jp: "Ik begrijp de situatie niet.", en: "I don't understand the situation." }, hint: "see-tuu-AA-tsee — the t before -ie is said ts (or s), as in every -tie word: de informatie, de vakantie. Plural: situaties." },
        { id: "nl-u50l1-voorbeeld", type: "vocab", front: "het voorbeeld", reading: "hetvoorbeeld", meaning: "example", example: { jp: "Kun je een voorbeeld geven?", en: "Can you give an example?" }, accept: ["instance", "model", "sample"], drill: { jp: "Het voorbeeld in het boek is duidelijk.", en: "The example in the book is clear." }, hint: "VOHR-baylt. A het-word; plural voorbeelden. Bijvoorbeeld = for example (written bijv. or bv.)." },
      ],
    },
    {
      id: "nl-u50l2",
      unit: 50,
      lesson: 2,
      title: "People, groups and yourself",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Talk about people and groups and say whether you do something yourself, alone or both together: Ik doe het zelf. We gaan allebei.",
      items: [
        { id: "nl-u50l2-allebei", type: "vocab", front: "allebei", reading: "allebei", meaning: "both (of them)", example: { jp: "Mijn broer en ik spreken allebei Engels.", en: "My brother and I both speak English." }, accept: ["the two of them", "both of us", "the pair of them"], drill: { jp: "De jassen zijn allebei te klein.", en: "The coats are both too small." }, hint: "AL-le-bay. Comes after the verb, like allemaal (u47): allebei is for TWO, allemaal for more than two. Before a noun the word is beide: beide kinderen." },
        { id: "nl-u50l2-groep", type: "vocab", front: "de groep", reading: "degroep", meaning: "group", example: { jp: "Wij reizen met een groep van tien mensen.", en: "We're travelling with a group of ten people." }, accept: ["crowd", "bunch", "set of people"], drill: { jp: "De groep wacht bij het station.", en: "The group is waiting at the station." }, hint: "KHROOP — throat g, oe = 'oo'. Plural: groepen. In groepjes = in small groups (the diminutive). A school class is de klas (u20)." },
        { id: "nl-u50l2-persoon", type: "vocab", front: "de persoon", reading: "depersoon", meaning: "person", example: { jp: "Er is plek voor vier personen.", en: "There's room for four people." }, accept: ["individual", "someone (a person)", "human"], drill: { jp: "Wie is de persoon op de foto", en: "Who is the person in the photo?" }, hint: "per-SOHN, stress at the end. Plural: personen — the counting word: een tafel voor vier personen. In ordinary talk 'people' is mensen (u34)." },
        { id: "nl-u50l2-zelf", type: "vocab", front: "zelf", reading: "zelf", meaning: "self (myself)", example: { jp: "Ik maak het brood zelf.", en: "I make the bread myself." }, accept: ["myself", "yourself", "himself", "herself", "ourselves"], drill: { jp: "Doe het maar zelf.", en: "Just do it yourself." }, hint: "ZELF, buzzing z. One form for every person: ik zelf, jij zelf, wij zelf. Do not confuse with zelfs = even (zelfs Daan komt)." },
        { id: "nl-u50l2-alleen", type: "vocab", front: "alleen", reading: "alleen", meaning: "alone (only)", example: { jp: "Mijn opa woont alleen.", en: "My grandpa lives alone." }, accept: ["only", "on my own", "by myself"], drill: { jp: "Ik heb alleen een fiets.", en: "I only have a bike." }, hint: "a-LAYN. Two senses: alone (ik ben alleen) and only (alleen vandaag). Alleen maar = only, just." },
        { id: "nl-u50l2-deel", type: "vocab", front: "het deel", reading: "hetdeel", meaning: "part", example: { jp: "Een groot deel van Nederland ligt lager dan de zee.", en: "A large part of the Netherlands lies below sea level." }, accept: ["portion", "share", "section"], drill: { jp: "Het deel over Amsterdam is leuk.", en: "The part about Amsterdam is fun." }, hint: "DAYL. A het-word; plural delen. The verb delen = to share, to divide. Voor een deel = partly." },
      ],
    },
    {
      id: "nl-u50l3",
      unit: 50,
      lesson: 3,
      title: "Saying what you mean",
      cefr: "A2",
      dominantMode: "produce",
      canDo: "Check what someone means and say how sure you are: Wat bedoel je? Weet je het zeker? Dat is normaal.",
      items: [
        { id: "nl-u50l3-bedoelen", type: "vocab", front: "bedoelen", reading: "bedoelen", meaning: "to mean (intend)", example: { jp: "Wat bedoel je? Ik begrijp het niet.", en: "What do you mean? I don't understand." }, accept: ["intend", "have in mind", "refer to"], drill: { jp: "Ik weet niet wat jullie bedoelen.", en: "I don't know what you mean." }, hint: "be-DOO-len, oe = 'oo'. bedoelde, heeft bedoeld. A PERSON bedoelt; a WORD betekent (u13): wat betekent dit woord?" },
        { id: "nl-u50l3-zeker", type: "vocab", front: "zeker", reading: "zeker", meaning: "sure (certain)", example: { jp: "Weet je het zeker?", en: "Are you sure?" }, accept: ["certain", "certainly", "definitely"], drill: { jp: "Ik ben er niet zeker van.", en: "I'm not sure about it." }, hint: "ZAY-ker. Het zeker weten = to be sure. Zeker weten! = Absolutely! As an adverb: hij komt zeker = he's definitely coming." },
        { id: "nl-u50l3-normaal", type: "vocab", front: "normaal", reading: "normaal", meaning: "normal (ordinary)", example: { jp: "Het is normaal dat je moe bent.", en: "It's normal that you're tired." }, accept: ["ordinary", "usual", "regular"], drill: { jp: "Dit weer is niet normaal.", en: "This weather isn't normal." }, hint: "nor-MAAL, stress at the end. -e form: een normale dag. Normaal gesproken = normally. Doe normaal! = Behave yourself!" },
        { id: "nl-u50l3-mogelijk", type: "vocab", front: "mogelijk", reading: "mogelijk", meaning: "possible", example: { jp: "Is het mogelijk om morgen te komen?", en: "Is it possible to come tomorrow?" }, accept: ["feasible", "possibly", "doable"], drill: { jp: "Alles is mogelijk.", en: "Anything is possible." }, hint: "MOH-khe-luk, -lijk said 'luk'. From mogen (u13). Zo snel mogelijk = as soon as possible. The opposite is onmogelijk." },
        { id: "nl-u50l3-inderdaad", type: "vocab", front: "inderdaad", reading: "inderdaad", meaning: "indeed (that's right)", example: { jp: "Dat is inderdaad een goed idee.", en: "That is indeed a good idea." }, accept: ["really", "true", "quite right"], drill: { jp: "Het is inderdaad heel duur.", en: "It is indeed very expensive." }, hint: "in-der-DAAT, stress at the end, final d = t. Confirms what someone just said. On its own, Inderdaad! = Exactly! / Right!" },
        { id: "nl-u50l3-natuurlijk", type: "vocab", front: "natuurlijk", reading: "natuurlijk", meaning: "of course (naturally)", example: { jp: "Natuurlijk help ik je!", en: "Of course I'll help you!" }, accept: ["naturally", "sure", "natural"], drill: { jp: "Ik kom natuurlijk ook.", en: "Of course I'm coming too." }, hint: "naa-TUUR-luk. Of course — and the adjective natural: natuurlijke kleuren. From de natuur (nature, u34)." },
      ],
    },
    {
      id: "nl-u50l4",
      unit: 50,
      lesson: 4,
      title: "Change, results and mistakes",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Talk about change, results and mistakes, and say where something begins and ends.",
      items: [
        { id: "nl-u50l4-veranderen", type: "vocab", front: "veranderen", reading: "veranderen", meaning: "to change (become different)", example: { jp: "De stad is veel veranderd.", en: "The city has changed a lot." }, accept: ["change", "alter", "transform"], drill: { jp: "Ik wil niets veranderen.", en: "I don't want to change anything." }, hint: "ver-AN-de-ren. Inseparable: veranderde; perfect with zijn when something changes by itself (de stad is veranderd), with hebben when you change it (ik heb het plan veranderd). Changing trains is overstappen (u19)." },
        { id: "nl-u50l4-bijna", type: "vocab", front: "bijna", reading: "bijna", meaning: "almost", example: { jp: "Ik ben bijna klaar.", en: "I'm almost done." }, accept: ["nearly", "just about", "close to"], drill: { jp: "Het is bijna acht uur.", en: "It's almost eight o'clock." }, hint: "BAY-na, ij = 'ay'. Bijna nooit = hardly ever, bijna niemand = hardly anyone." },
        { id: "nl-u50l4-resultaat", type: "vocab", front: "het resultaat", reading: "hetresultaat", meaning: "result", example: { jp: "Het resultaat van de toets is goed.", en: "The test result is good." }, accept: ["outcome", "score", "effect"], drill: { jp: "Het resultaat is niet slecht.", en: "The result isn't bad." }, hint: "ray-zul-TAAT, stress at the end, s said z. A het-word; plural resultaten. Also used for sports scores and exam marks." },
        { id: "nl-u50l4-fout", type: "vocab", front: "de fout", reading: "defout", meaning: "mistake", example: { jp: "Er zitten twee fouten in je antwoord.", en: "There are two mistakes in your answer." }, accept: ["error", "fault", "slip"], drill: { jp: "Ik zie de fout niet.", en: "I don't see the mistake." }, hint: "FOWT, ou = 'ow'. Plural: fouten. As an adjective, fout = wrong: dat is fout. Een fout maken = to make a mistake." },
        { id: "nl-u50l4-begin", type: "vocab", front: "het begin", reading: "hetbegin", meaning: "beginning (start)", example: { jp: "Aan het begin van de les zeggen we hallo.", en: "At the start of the lesson we say hello." }, accept: ["start", "outset", "opening"], drill: { jp: "Het begin is altijd moeilijk.", en: "The beginning is always hard." }, hint: "be-KHIN, throat g. A het-word, the noun from beginnen (u13). Aan het begin = at the start; in het begin = at first." },
        { id: "nl-u50l4-einde", type: "vocab", front: "het einde", reading: "heteinde", meaning: "end", example: { jp: "Aan het einde van de straat is een supermarkt.", en: "There's a supermarket at the end of the street." }, accept: ["ending", "finish", "conclusion"], drill: { jp: "Het einde van de film is mooi.", en: "The ending of the film is beautiful." }, hint: "AYN-de, ei = 'ay'. A het-word; also shortened to het eind. Aan het einde = at the end; tot het einde = to the end. Einde on a screen = The End." },
      ],
    },
  ],
};
