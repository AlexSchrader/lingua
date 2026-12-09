// NL Unit 58 — Abstracte begrippen ("Abstract ideas") — B1
// Slot u58 (abstract-ideas). The big nouns a B1 speaker needs to talk about
// society and values: freedom, equality, truth, value, purpose, power, trust.
// Most are -heid nouns (always de-words), so the unit also teaches that pattern.
// Every example is two clauses that put the idea to work in an everyday situation.
// Refills beyond the twelve OWNED words: rechtvaardigheid, discriminatie, tolerantie,
// werkelijkheid, geloof, hoop, geweten, betekenis, belang, feit, respect, eerlijkheid.
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT58 = {
  id: "nl-u58",
  lang: "nl",
  title: "Abstracte begrippen",
  order: 58,
  stage: "b1",
  lessons: [
    {
      id: "nl-u58l1",
      unit: 58,
      lesson: 1,
      title: "Freedom, equality and justice",
      cefr: "B1",
      dominantMode: "recognize",
      canDo: "Follow and join a conversation about freedom, equal rights and fairness in society.",
      items: [
        { id: "nl-u58l1-vrijheid", type: "vocab", front: "de vrijheid", reading: "devrijheid", meaning: "freedom", example: { jp: "Studenten genieten van hun vrijheid, maar ze moeten ook leren hun eigen keuzes te maken.", en: "Students enjoy their freedom, but they also have to learn to make their own choices." }, accept: ["liberty", "independence", "autonomy"], drill: { jp: "De vrijheid is voor iedereen belangrijk", en: "Freedom is important for everyone" }, hint: "VRAY-hayt — ij and ei both 'ay'. From vrij (free) + -heid, which turns adjectives into nouns and is always a de-word. Plural: vrijheden (freedoms)." },
        { id: "nl-u58l1-gelijkheid", type: "vocab", front: "de gelijkheid", reading: "degelijkheid", meaning: "equality", example: { jp: "Iedereen praat over gelijkheid, maar vrouwen verdienen nog steeds minder dan mannen.", en: "Everyone talks about equality, but women still earn less than men." }, accept: ["equal rights", "parity", "sameness"], drill: { jp: "De gelijkheid tussen mensen is belangrijk", en: "Equality between people is important" }, hint: "khe-LAYK-hayt. From gelijk (equal, u44) + -heid. Gelijke rechten = equal rights. A de-word, like every -heid noun." },
        { id: "nl-u58l1-recht", type: "vocab", front: "het recht", reading: "hetrecht", meaning: "right (entitlement)", example: { jp: "Iedereen heeft het recht om te zeggen wat hij denkt, ook als anderen het er niet mee eens zijn.", en: "Everyone has the right to say what they think, even if others don't agree." }, accept: ["entitlement", "claim", "law (the field)"], drill: { jp: "Ieder kind heeft het recht om te leren", en: "Every child has the right to learn" }, hint: "REKHT, ch as in 'loch'. A het-word; plural rechten. Recht hebben op = to be entitled to: je hebt recht op vakantie. Rechten studeren = to study law. The adjective recht (straight) is a different word." },
        { id: "nl-u58l1-rechtvaardigheid", type: "vocab", front: "de rechtvaardigheid", reading: "derechtvaardigheid", meaning: "justice (fairness)", example: { jp: "De mensen gingen de straat op, omdat ze vonden dat er geen rechtvaardigheid was.", en: "People took to the streets, because they felt there was no justice." }, accept: ["fairness", "righteousness", "equity"], drill: { jp: "De rechtvaardigheid wint niet altijd", en: "Justice doesn't always win" }, hint: "rekht-VAAR-dukh-hayt. From rechtvaardig (just, fair) + -heid. Bigger and more formal than eerlijk: rechtvaardigheid is about society and the law. De straat op gaan = to protest in the streets." },
        { id: "nl-u58l1-discriminatie", type: "vocab", front: "de discriminatie", reading: "dediscriminatie", meaning: "discrimination", example: { jp: "Discriminatie is verboden, maar toch krijgen sommige mensen moeilijker een baan dan anderen.", en: "Discrimination is forbidden, but some people still find it harder to get a job than others." }, accept: ["prejudice", "unequal treatment", "bias"], drill: { jp: "De discriminatie op het werk moet stoppen", en: "Discrimination at work has to stop" }, hint: "dis-kree-mee-NAA-tsee — -tie is said tsee. Usually no plural. Verb: discrimineren. Article 1 of the Dutch constitution forbids it — 'artikel 1' is a phrase every Dutch person knows." },
        { id: "nl-u58l1-tolerantie", type: "vocab", front: "de tolerantie", reading: "detolerantie", meaning: "tolerance", example: { jp: "Nederland staat bekend om zijn tolerantie, maar niet iedereen vindt dat terecht.", en: "The Netherlands is known for its tolerance, but not everyone thinks that's deserved." }, accept: ["open-mindedness", "acceptance", "forbearance"], drill: { jp: "De tolerantie in de stad is groot", en: "Tolerance in the city is high" }, hint: "toh-le-RAN-see — -tie is said see or tsee. A de-word, no plural. Tolerant = tolerant. The Dutch gedoogbeleid — officially forbidden but tolerated — is tolerance turned into policy." },
      ],
    },
    {
      id: "nl-u58l2",
      unit: 58,
      lesson: 2,
      title: "Truth, belief and principle",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Talk about what is true, what you believe and what you will or won't do on principle.",
      items: [
        { id: "nl-u58l2-waarheid", type: "vocab", front: "de waarheid", reading: "dewaarheid", meaning: "truth", example: { jp: "Hij vertelde niet de hele waarheid, omdat hij bang was dat ze boos zou zijn.", en: "He didn't tell the whole truth, because he was afraid she would be angry." }, accept: ["the facts", "veracity", "honest account"], drill: { jp: "Ik wil de waarheid weten", en: "I want to know the truth" }, hint: "WAAR-hayt. From waar (true) + -heid. Plural: waarheden. De waarheid zeggen / vertellen = to tell the truth. Eerlijk gezegd… = to be honest…" },
        { id: "nl-u58l2-werkelijkheid", type: "vocab", front: "de werkelijkheid", reading: "dewerkelijkheid", meaning: "reality", example: { jp: "Op de foto's lijkt het hotel heel groot, maar in werkelijkheid is het klein.", en: "In the photos the hotel looks very big, but in reality it's small." }, accept: ["actuality", "the real world", "real life"], drill: { jp: "De werkelijkheid is vaak anders", en: "Reality is often different" }, hint: "WER-ke-luk-hayt — the -lijk is a weak 'luk'. From werkelijk (real, really) + -heid. In werkelijkheid = in reality. De realiteit is its more formal twin." },
        { id: "nl-u58l2-geloof", type: "vocab", front: "het geloof", reading: "hetgeloof", meaning: "faith (belief)", example: { jp: "Voor mijn oma is het geloof heel belangrijk, en daarom gaat ze elke zondag naar de kerk.", en: "For my grandma faith is very important, and that's why she goes to church every Sunday." }, accept: ["belief", "religion", "creed"], drill: { jp: "Het geloof geeft haar rust", en: "Faith gives her peace of mind" }, hint: "khe-LOHF. A het-word; plural geloven (faiths). Linked to geloven (to believe, u38). Wat is jouw geloof? = What's your religion?" },
        { id: "nl-u58l2-hoop", type: "vocab", front: "de hoop", reading: "dehoop", meaning: "hope", example: { jp: "De dokters hebben nog hoop, hoewel de patiënt nog heel ziek is.", en: "The doctors still have hope, although the patient is still very ill." }, accept: ["optimism", "expectation (hope)", "wish (hope)"], drill: { jp: "Wij geven de hoop niet op", en: "We're not giving up hope" }, hint: "HOHP. A de-word, no plural. Linked to hopen (u37). De hoop opgeven = to give up hope. Een hoop… is also 'a lot of…' (een hoop gedoe) — same word, different sense." },
        { id: "nl-u58l2-geweten", type: "vocab", front: "het geweten", reading: "hetgeweten", meaning: "conscience", example: { jp: "Ik heb de portemonnee naar de politie gebracht, want anders had ik een slecht geweten gehad.", en: "I took the wallet to the police, because otherwise I'd have had a guilty conscience." }, accept: ["sense of right and wrong", "inner voice", "moral sense"], drill: { jp: "Het geweten van Daan is schoon", en: "Daan's conscience is clear" }, hint: "khe-WAY-ten. A het-word — the same form as the participle of weten, but a noun. Een slecht geweten = a guilty conscience; een schoon geweten = a clear one." },
        { id: "nl-u58l2-principe", type: "vocab", front: "het principe", reading: "hetprincipe", meaning: "principle", example: { jp: "Ik eet geen vlees, niet omdat ik het niet lekker vind, maar uit principe.", en: "I don't eat meat, not because I don't like it, but on principle." }, accept: ["rule (principle)", "moral standard", "tenet"], drill: { jp: "Het principe is heel duidelijk", en: "The principle is very clear" }, hint: "prin-SEE-pe — the c is an s. A het-word; plural principes. Uit principe = on principle. In principe = in principle, often meaning 'normally, unless…': in principe kom ik." },
      ],
    },
    {
      id: "nl-u58l3",
      unit: 58,
      lesson: 3,
      title: "Value, purpose, meaning and fact",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Say what something is worth, what it is for and what it means, and separate facts from opinions.",
      items: [
        { id: "nl-u58l3-waarde", type: "vocab", front: "de waarde", reading: "dewaarde", meaning: "value (worth)", example: { jp: "Het schilderij heeft weinig waarde, maar het is het eerste cadeau van mijn vader.", en: "The painting isn't worth much, but it's the first present from my father." }, accept: ["worth", "merit", "importance (value)"], drill: { jp: "De waarde van het huis is hoog", en: "The value of the house is high" }, hint: "WAAR-de. A de-word; plural waarden — also moral values: Nederlandse waarden. Waardevol = valuable. Linked to waarderen (u57)." },
        { id: "nl-u58l3-doel", type: "vocab", front: "het doel", reading: "hetdoel", meaning: "goal (aim)", example: { jp: "Mijn doel is om dit jaar goed Nederlands te leren, zodat ik hier kan blijven werken.", en: "My goal is to learn Dutch well this year, so that I can keep working here." }, accept: ["aim", "purpose", "objective", "target"], drill: { jp: "Het doel van de les is duidelijk", en: "The aim of the lesson is clear" }, hint: "DOOL, oe = 'oo'. A het-word; plural doelen. Also the goal frame in football — a scored goal is het doelpunt. Met als doel = with the aim of." },
        { id: "nl-u58l3-betekenis", type: "vocab", front: "de betekenis", reading: "debetekenis", meaning: "meaning", example: { jp: "Ik ken de betekenis van dit woord niet, dus ik vraag het aan mijn leraar.", en: "I don't know the meaning of this word, so I'll ask my teacher." }, accept: ["sense (meaning)", "significance", "definition"], drill: { jp: "De betekenis van de zin is anders", en: "The meaning of the sentence is different" }, hint: "be-TAY-ke-nis. Plural: betekenissen. From betekenen (u13). Also significance: de betekenis van deze dag." },
        { id: "nl-u58l3-belang", type: "vocab", front: "het belang", reading: "hetbelang", meaning: "importance (interest)", example: { jp: "Ouders begrijpen het belang van school, maar kinderen zien dat vaak pas later.", en: "Parents understand the importance of school, but children often only see it later." }, accept: ["significance", "relevance", "interest (stake)"], drill: { jp: "Het belang van sport is duidelijk", en: "The importance of sport is clear" }, hint: "be-LANG, ng as in 'sing'. A het-word; plural belangen (interests). Same root as belangrijk (u14). In het belang van = in the interest of. Van belang = of importance." },
        { id: "nl-u58l3-kwaliteit", type: "vocab", front: "de kwaliteit", reading: "dekwaliteit", meaning: "quality", example: { jp: "Deze schoenen zijn duurder, maar de kwaliteit is veel beter, dus ze gaan langer mee.", en: "These shoes are more expensive, but the quality is much better, so they last longer." }, accept: ["standard (quality)", "grade", "calibre"], drill: { jp: "De kwaliteit van het eten is slecht", en: "The quality of the food is poor" }, hint: "kwaa-lee-TAYT — stress at the end. Plural: kwaliteiten, also a person's qualities. Lang meegaan = to last a long time. Kwaliteit boven kwantiteit." },
        { id: "nl-u58l3-feit", type: "vocab", front: "het feit", reading: "hetfeit", meaning: "fact", example: { jp: "Het is een feit dat Nederland veel fietsen heeft, maar niet iedereen fietst elke dag.", en: "It's a fact that the Netherlands has a lot of bikes, but not everyone cycles every day." }, accept: ["truth (fact)", "given", "reality (fact)"], drill: { jp: "Het feit is dat ik moe ben", en: "The fact is that I'm tired" }, hint: "FAYT. A het-word; plural feiten. Het feit is (dat)… = the fact is (that)… In feite = in fact, a written twin of eigenlijk (u29)." },
      ],
    },
    {
      id: "nl-u58l4",
      unit: 58,
      lesson: 4,
      title: "Power, trust and responsibility",
      cefr: "B1",
      dominantMode: "produce",
      canDo: "Talk about who has power, whom you trust and who is responsible, and show understanding and respect.",
      items: [
        { id: "nl-u58l4-macht", type: "vocab", front: "de macht", reading: "demacht", meaning: "power", example: { jp: "De regering heeft veel macht, maar ook de regering moet zich aan de wet houden.", en: "The government has a lot of power, but even the government has to obey the law." }, accept: ["control", "authority", "might"], drill: { jp: "De macht van de koning is klein", en: "The king's power is small" }, hint: "MAKHT, ch as in 'loch'. A de-word; plural machten. Machtig = powerful. Aan de macht = in power. Electric power is NOT macht — that is stroom." },
        { id: "nl-u58l4-vertrouwen", type: "vocab", front: "het vertrouwen", reading: "hetvertrouwen", meaning: "trust (confidence)", example: { jp: "Als je het vertrouwen van je collega's wilt, moet je doen wat je belooft.", en: "If you want your colleagues' trust, you have to do what you promise." }, accept: ["trust", "confidence", "reliance"], drill: { jp: "Het vertrouwen komt langzaam terug", en: "The trust is slowly coming back" }, hint: "ver-TROW-en, ou = 'ow'. A het-word, no plural. Also the verb vertrouwen (to trust): ik vertrouw hem niet. Zelfvertrouwen = self-confidence." },
        { id: "nl-u58l4-verantwoordelijkheid", type: "vocab", front: "de verantwoordelijkheid", reading: "deverantwoordelijkheid", meaning: "responsibility", example: { jp: "Als ouder heb je een grote verantwoordelijkheid, omdat je kinderen je nodig hebben.", en: "As a parent you have a big responsibility, because your children need you." }, accept: ["accountability", "liability", "duty (responsibility)"], drill: { jp: "Ik neem de verantwoordelijkheid voor de fout", en: "I take responsibility for the mistake" }, hint: "ver-ant-WOHR-de-luk-hayt — long, but built from parts: verantwoordelijk (responsible) + -heid. Plural: verantwoordelijkheden. De verantwoordelijkheid nemen = to take responsibility." },
        { id: "nl-u58l4-respect", type: "vocab", front: "het respect", reading: "hetrespect", meaning: "respect (esteem)", example: { jp: "Ik heb veel respect voor verpleegkundigen, omdat ze dag en nacht voor anderen zorgen.", en: "I have a lot of respect for nurses, because they care for others day and night." }, accept: ["esteem", "regard", "respect"], drill: { jp: "Het respect voor leraren is groot", en: "Respect for teachers is great" }, hint: "res-PEKT. A het-word, no plural. Respect hebben VOOR iemand. Respectvol = respectful. Respect! on its own is street praise." },
        { id: "nl-u58l4-begrip", type: "vocab", front: "het begrip", reading: "hetbegrip", meaning: "understanding (sympathy)", example: { jp: "Mijn baas had veel begrip voor de situatie, toen mijn kind ziek was.", en: "My boss was very understanding about the situation when my child was ill." }, accept: ["sympathy", "comprehension", "concept"], drill: { jp: "Het begrip voor elkaar is belangrijk", en: "Understanding each other is important" }, hint: "be-KHRIP, throat g. A het-word; plural begrippen = concepts (this unit's title). Begrip hebben voor = to be understanding about. From begrijpen (u13)." },
        { id: "nl-u58l4-eerlijkheid", type: "vocab", front: "de eerlijkheid", reading: "deeerlijkheid", meaning: "honesty", example: { jp: "Ik waardeer je eerlijkheid, ook al doet het pijn.", en: "I appreciate your honesty, even though it hurts." }, accept: ["sincerity", "openness", "fairness (honesty)"], drill: { jp: "De eerlijkheid van kinderen is mooi", en: "Children's honesty is lovely" }, hint: "AYR-luk-hayt. From eerlijk (honest, u31) + -heid. Saying: eerlijk duurt het langst = honesty is the best policy (literally: honest lasts longest)." },
      ],
    },
  ],
};
