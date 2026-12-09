// NL Unit 34 — Natuur en wetenschap ("Nature and science") — A2
// Slot: science (block 2). Earth and sky, climate, research, the environment.
// `de lucht` (allocated here) is already carded at u8 — A1 owns it; refilled.
// Fill beyond the allocation: de planeet, de ruimte, het heelal, de hitte, smelten,
// meten, ontdekken, de oplossing, de wereld, verspillen, vies, beschermen, groeien.
// (het licht u30, de mens u32, het afval u30 are owned lower down — used freely.)
// Conventions: nl/unit1.js header (binding).
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT34 = {
  id: "nl-u34",
  lang: "nl",
  title: "Natuur en wetenschap",
  order: 34,
  stage: "a2",
  lessons: [
    {
      id: "nl-u34l1",
      unit: 34,
      lesson: 1,
      title: "Earth, moon, stars and the universe",
      cefr: "A2",
      dominantMode: "recognize",
      canDo: "Talk about the earth, the moon and the stars, and what you can see in the sky at night.",
      items: [
        { id: "nl-u34l1-aarde", type: "vocab", front: "de aarde", reading: "deaarde", meaning: "earth (planet)", example: { jp: "De aarde is onze planeet, en de zon is een ster.", en: "The earth is our planet, and the sun is a star." }, accept: ["the Earth", "soil", "ground (soil)"], drill: { jp: "De aarde is heel oud", en: "The earth is very old" }, hint: "AAR-duh, long aa. A de-word, no plural for the planet. Also soil: aarde in een pot. Op aarde = on earth." },
        { id: "nl-u34l1-maan", type: "vocab", front: "de maan", reading: "demaan", meaning: "moon", example: { jp: "Kijk, je ziet de maan al, en het is pas vijf uur!", en: "Look, you can already see the moon, and it's only five o'clock!" }, accept: ["the Moon", "moons", "moonlight"], drill: { jp: "Ik zie de maan niet", en: "I can't see the moon" }, hint: "MAAN, long aa. A de-word; plural manen (one a: open syllable). Volle maan = full moon. Maandag is literally moon-day." },
        { id: "nl-u34l1-ster", type: "vocab", front: "de ster", reading: "dester", meaning: "star", example: { jp: "In de stad zie je 's nachts geen sterren, maar hier wel.", en: "In the city you see no stars at night, but here you do." }, accept: ["stars", "celebrity (star)", "starlight"], drill: { jp: "De ster is heel ver", en: "The star is very far away" }, hint: "STER, short e. A de-word; plural sterren. Also a star in the fame sense: een filmster. De zon is ook een ster." },
        { id: "nl-u34l1-planeet", type: "vocab", front: "de planeet", reading: "deplaneet", meaning: "planet", example: { jp: "Mars is een planeet, maar de maan is geen planeet.", en: "Mars is a planet, but the moon is not a planet." }, accept: ["planets", "heavenly body", "globe"], drill: { jp: "De planeet is heel groot", en: "The planet is very big" }, hint: "plaa-NAYT, stress on the end. A de-word; plural planeten (one e: open syllable). Onze planeet = the earth." },
        { id: "nl-u34l1-ruimte", type: "vocab", front: "de ruimte", reading: "deruimte", meaning: "space (outer space)", example: { jp: "Op foto's uit de ruimte is de aarde blauw en wit.", en: "In photos from space the earth is blue and white." }, accept: ["outer space", "room (space)", "the cosmos"], drill: { jp: "Ik wil naar de ruimte vliegen", en: "I want to fly into space" }, hint: "RUYM-tuh, ui as in het huis. A de-word. Two senses: outer space, and room to move: Er is geen ruimte in de kast." },
        { id: "nl-u34l1-heelal", type: "vocab", front: "het heelal", reading: "hetheelal", meaning: "universe", example: { jp: "Niemand weet hoe groot het heelal is.", en: "Nobody knows how big the universe is." }, accept: ["the cosmos", "outer space (universe)", "creation (universe)"], drill: { jp: "Het heelal is heel oud", en: "The universe is very old" }, hint: "HAYL-al: heel (whole) + al (all) — the whole lot. A het-word, no plural. De ruimte is the space you fly into; het heelal is everything there is." },
      ],
    },
    {
      id: "nl-u34l2",
      unit: 34,
      lesson: 2,
      title: "Climate, temperature, heat, ice — thunder and lightning",
      cefr: "A2",
      dominantMode: "recognize",
      canDo: "Say how warm it is, talk about heat, ice and melting, thunder and lightning, and describe the Dutch climate.",
      items: [
        { id: "nl-u34l2-klimaat", type: "vocab", front: "het klimaat", reading: "hetklimaat", meaning: "climate", example: { jp: "Het klimaat in Nederland is nat en niet heel koud.", en: "The climate in the Netherlands is wet and not very cold." }, accept: ["climates", "climatic conditions", "conditions (climate)"], drill: { jp: "Hoe is het klimaat daar", en: "What is the climate like there" }, hint: "klee-MAAT, stress on the end. A het-word; plural klimaten. Het weer is today; het klimaat is the long run." },
        { id: "nl-u34l2-temperatuur", type: "vocab", front: "de temperatuur", reading: "detemperatuur", meaning: "temperature", example: { jp: "In de zomer is de temperatuur hier niet hoog.", en: "In summer the temperature here isn't high." }, accept: ["temperatures", "temp", "how warm it is"], drill: { jp: "De temperatuur is heel laag", en: "The temperature is very low" }, hint: "tem-puh-raa-TUUR, stress on the end, uu as in u. A de-word; plural temperaturen. Twintig graden = twenty degrees." },
        { id: "nl-u34l2-hitte", type: "vocab", front: "de hitte", reading: "dehitte", meaning: "heat", example: { jp: "In de zomer is de hitte soms te veel voor de dieren.", en: "In summer the heat is sometimes too much for the animals." }, accept: ["hot weather", "great heat", "the heat"], drill: { jp: "De hitte maakt mij moe", en: "The heat makes me tired" }, hint: "HIT-tuh. A de-word, no plural. Related to heet (hot). Een hittegolf = a heatwave." },
        { id: "nl-u34l2-ijs", type: "vocab", front: "het ijs", reading: "hetijs", meaning: "ice (also: ice cream)", example: { jp: "In de winter ligt er soms ijs op de gracht.", en: "In winter there is sometimes ice on the canal." }, accept: ["ice cream", "ices", "frozen water"], drill: { jp: "Het ijs is lekker", en: "The ice cream is tasty" }, hint: "AYS, ij as in unit 1. A het-word. Two senses: ice and ice cream. Een ijsje = an ice cream (one portion). Skating on natural ice is the Dutch winter dream." },
        { id: "nl-u34l2-smelten", type: "vocab", front: "smelten", reading: "smelten", meaning: "to melt", example: { jp: "Het is warm, dus het ijs smelt snel.", en: "It's warm, so the ice is melting fast." }, accept: ["to thaw", "to defrost", "to melt away"], drill: { jp: "De sneeuw zal snel smelten", en: "The snow will melt fast" }, hint: "SMEL-tuh. Strong verb: smolt – gesmolten, with zijn: het ijs is gesmolten. Ice and snow smelten; a freezer ontdooit." },
        { id: "nl-u34l2-energie", type: "vocab", front: "de energie", reading: "deenergie", meaning: "energy", example: { jp: "De zon geeft ons gratis energie.", en: "The sun gives us free energy." }, accept: ["power (energy)", "electricity", "energy supply"], drill: { jp: "De energie is heel duur", en: "Energy is very expensive" }, hint: "ay-ner-ZHEE: the g is soft, as in French — a loanword, not the throaty Dutch g. A de-word. Also personal energy: Ik heb geen energie = I'm drained." },
        { id: "nl-u34l2-bliksem", type: "vocab", front: "de bliksem", reading: "debliksem", meaning: "lightning", example: { jp: "Bij onweer zie je de bliksem en hoor je de donder.", en: "In a thunderstorm you see the lightning and hear the thunder." }, accept: ["lightning bolt", "flash of lightning", "bolt"], drill: { jp: "De bliksem was dichtbij", en: "The lightning was close" }, hint: "BLIK-sum. A de-word, no everyday plural. Het bliksemt = there's lightning. Count the seconds between de bliksem and de donder and divide by three: that's the distance in kilometres." },
        { id: "nl-u34l2-donder", type: "vocab", front: "de donder", reading: "dedonder", meaning: "thunder", example: { jp: "Het kind is bang voor de donder.", en: "The child is afraid of the thunder." }, accept: ["thunderclap", "peal of thunder", "rumble"], drill: { jp: "Ik hoor de donder", en: "I hear the thunder" }, hint: "DON-der, short o. A de-word, no plural. Het dondert = it's thundering. Donderdag is named after the thunder god Donar (Thor) — like English Thursday." },
      ],
    },
    {
      id: "nl-u34l3",
      unit: 34,
      lesson: 3,
      title: "Science, research and discovery",
      cefr: "A2",
      dominantMode: "recognize",
      canDo: "Say what scientists do: research, measure and discover things about people and the world.",
      items: [
        { id: "nl-u34l3-wetenschap", type: "vocab", front: "de wetenschap", reading: "dewetenschap", meaning: "science", example: { jp: "Wat weet de wetenschap over de maan?", en: "What does science know about the moon?" }, accept: ["sciences", "scholarship", "academic research"], drill: { jp: "Ze werkt in de wetenschap", en: "She works in science" }, hint: "WAY-tuh-skhap: weten (to know) + -schap. A de-word; plural wetenschappen. Een wetenschapper = a scientist." },
        { id: "nl-u34l3-onderzoek", type: "vocab", front: "het onderzoek", reading: "hetonderzoek", meaning: "research", example: { jp: "Het onderzoek van mijn zus gaat over het klimaat.", en: "My sister's research is about the climate." }, accept: ["study (research)", "investigation", "examination (medical)"], drill: { jp: "Het onderzoek is klaar", en: "The research is finished" }, hint: "ON-der-zook: onder + zoeken (to look for, unit 18). A het-word; plural onderzoeken. Also a medical examination at the doctor's." },
        { id: "nl-u34l3-meten", type: "vocab", front: "meten", reading: "meten", meaning: "to measure", example: { jp: "Wij meten elke dag de temperatuur van het water.", en: "We measure the temperature of the water every day." }, accept: ["to gauge", "to measure out", "to determine (by measuring)"], drill: { jp: "Kun jij de kamer meten", en: "Can you measure the room" }, hint: "MAY-tuh, long e. Strong verb: mat – gemeten. Related: de meter (metre)." },
        { id: "nl-u34l3-ontdekken", type: "vocab", front: "ontdekken", reading: "ontdekken", meaning: "to discover", example: { jp: "Ik heb een leuke winkel in de stad ontdekt.", en: "I've discovered a nice shop in town." }, accept: ["to find out", "to detect", "to uncover"], drill: { jp: "Wij willen Nederland ontdekken", en: "We want to discover the Netherlands" }, hint: "ont-DEK-kuh, stress on dek. Weak verb, no ge- (ont- prefix): ontdekte – ontdekt. Literally un-cover: dekken = to cover." },
        { id: "nl-u34l3-oplossing", type: "vocab", front: "de oplossing", reading: "deoplossing", meaning: "solution", example: { jp: "De wetenschap zoekt een oplossing voor het probleem van het klimaat.", en: "Science is looking for a solution to the climate problem." }, accept: ["solutions", "answer (to a problem)", "fix"], drill: { jp: "De oplossing is heel makkelijk", en: "The solution is very easy" }, hint: "OP-los-sing. A de-word; plural oplossingen. From oplossen (to solve; also to dissolve, like sugar in tea). Een oplossing voor = a solution to." },
        { id: "nl-u34l3-wereld", type: "vocab", front: "de wereld", reading: "dewereld", meaning: "world", example: { jp: "Mijn opa heeft de hele wereld gezien.", en: "My grandpa has seen the whole world." }, accept: ["worlds", "the whole world", "globe (world)"], drill: { jp: "De wereld is groot", en: "The world is big" }, hint: "WAY-relt, final d = t. A de-word; plural werelden. De hele wereld = the whole world — heel here means whole, not very." },
      ],
    },
    {
      id: "nl-u34l4",
      unit: 34,
      lesson: 4,
      title: "Nature and the environment",
      cefr: "A2",
      dominantMode: "recognize",
      canDo: "Talk about nature and the environment: what grows, what is dirty, and what we have to protect.",
      items: [
        { id: "nl-u34l4-natuur", type: "vocab", front: "de natuur", reading: "denatuur", meaning: "nature", example: { jp: "In het weekend wandel ik graag in de natuur.", en: "At the weekend I like walking in nature." }, accept: ["wildlife", "natural world", "nature"], drill: { jp: "De natuur is hier mooi", en: "The nature here is beautiful" }, hint: "naa-TUUR, stress on the end, uu as in u. A de-word, no plural. Natuurlijk = natural — and also 'of course!'." },
        { id: "nl-u34l4-milieu", type: "vocab", front: "het milieu", reading: "hetmilieu", meaning: "environment (nature)", example: { jp: "Fietsen is goed voor het milieu.", en: "Cycling is good for the environment." }, accept: ["ecology", "habitat", "the environment"], drill: { jp: "Het milieu is belangrijk", en: "The environment is important" }, hint: "mil-YEU — French spelling, eu as in leuk. A het-word. Always the environment in the green sense; your surroundings are je omgeving." },
        { id: "nl-u34l4-verspillen", type: "vocab", front: "verspillen", reading: "verspillen", meaning: "to waste", example: { jp: "Lange douches verspillen veel water en energie.", en: "Long showers waste a lot of water and energy." }, accept: ["to squander", "to throw away (waste)", "to use up needlessly"], drill: { jp: "Je moet geen eten verspillen", en: "You shouldn't waste food" }, hint: "ver-SPIL-luh. Weak verb, no ge- (ver- prefix): verspilde – verspild. Zonde! = what a waste! — what Dutch people say when food is thrown away." },
        { id: "nl-u34l4-vies", type: "vocab", front: "vies", reading: "vies", meaning: "dirty", example: { jp: "Het water in de gracht is vies, dus zwem er niet in.", en: "The water in the canal is dirty, so don't swim in it." }, accept: ["filthy", "gross", "disgusting"], drill: { jp: "Mijn handen zijn vies", en: "My hands are dirty" }, hint: "VEES, ie = ee. Adjective: een vies huis, de vieze straat (s becomes z before -e). About food it means gross: Dat is vies! Opposite: schoon." },
        { id: "nl-u34l4-beschermen", type: "vocab", front: "beschermen", reading: "beschermen", meaning: "to protect", example: { jp: "De politie beschermt de mensen in de stad.", en: "The police protect the people in the city." }, accept: ["to defend", "to guard", "to shield"], drill: { jp: "Wij willen het milieu beschermen", en: "We want to protect the environment" }, hint: "buh-SKHER-muh, sch = s + throaty ch. Weak verb, no ge- (be- prefix): beschermde – beschermd. Beschermen tegen = protect against." },
        { id: "nl-u34l4-groeien", type: "vocab", front: "groeien", reading: "groeien", meaning: "to grow", example: { jp: "In de lente groeien de bloemen en het gras weer.", en: "In spring the flowers and the grass grow again." }, accept: ["to get bigger", "to sprout", "grow"], drill: { jp: "Bomen kunnen heel lang groeien", en: "Trees can grow for a very long time" }, hint: "KHROO-yuh: throaty g, oe = 'oo', then a y-glide. Weak verb: groeide – gegroeid. For plants, children and cities alike." },
      ],
    },
  ],
};
