// NL Unit 77 — Aardrijkskunde ("Geography") — B1
// Slot u77, coverage strand (coverage-b1-4). The compass points were measured as
// missing after A2 (north/south/west); this unit gives all four, then provinces
// and regions, landforms the Netherlands lacks (hills, valleys, mountains, rock),
// and the wider world. A2 owns het dorp, het land, de grens, de berg, de rivier,
// de zee, het eiland, het platteland, de wereld (u23–u49): used freely.
// Compass nouns keep their article (het noorden); the adjectives noordelijk etc.
// and the prefixes noord-/zuid- are taught in the hints, not carded.
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT77 = {
  id: "nl-u77",
  lang: "nl",
  title: "Aardrijkskunde",
  order: 77,
  stage: "b1",
  lessons: [
    {
      id: "nl-u77l1",
      unit: 77,
      lesson: 1,
      title: "North, south, east and west",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Say where a place lies — in the north, south, east or west — and name the neighbouring countries.",
      items: [
        { id: "nl-u77l1-noorden", type: "vocab", front: "het noorden", reading: "hetnoorden", meaning: "north (the north)", example: { jp: "Groningen ligt in het noorden van het land, en daar is het vaak kouder dan hier.", en: "Groningen is in the north of the country, and it's often colder there than here." }, accept: ["north", "the north", "northern part", "up north"], drill: { jp: "Het noorden is heel vlak", en: "The north is very flat" }, hint: "NOOR-duh, long oo, final -n dropped. A het-word: IN HET noorden = in the north; naar het noorden = northwards. Noord- in names: Noord-Holland, de Noordzee. Adjective: noordelijk." },
        { id: "nl-u77l1-zuiden", type: "vocab", front: "het zuiden", reading: "hetzuiden", meaning: "south (the south)", example: { jp: "In het zuiden is het landschap anders, want daar zijn wel heuvels.", en: "In the south the landscape is different, because there are hills there." }, accept: ["south", "the south", "southern part", "down south"], drill: { jp: "We gaan op vakantie naar het zuiden", en: "We're going on holiday to the south" }, hint: "ZUI-duh, ui as in huis. A het-word. Zuid- in names: Zuid-Holland, Zuid-Afrika. Carnaval is mostly a thing of het zuiden — 'below the rivers' (onder de rivieren)." },
        { id: "nl-u77l1-oosten", type: "vocab", front: "het oosten", reading: "hetoosten", meaning: "east (the east)", example: { jp: "De zon komt op in het oosten en gaat onder in het westen.", en: "The sun rises in the east and sets in the west." }, accept: ["east", "the east", "eastern part", "the Orient"], drill: { jp: "Mijn oma woont in het oosten", en: "My grandma lives in the east" }, hint: "OAS-tuh, long oo. A het-word. Oost- in names: Oost-Europa; het Midden-Oosten = the Middle East. Adjective: oostelijk." },
        { id: "nl-u77l1-westen", type: "vocab", front: "het westen", reading: "hetwesten", meaning: "west (the west)", example: { jp: "Omdat de wind meestal uit het westen komt, regent het aan de kust vaak.", en: "Because the wind mostly comes from the west, it often rains on the coast." }, accept: ["west", "the west", "western part", "the Western world"], drill: { jp: "Amsterdam ligt in het westen", en: "Amsterdam is in the west" }, hint: "WES-tuh, w a soft v-ish. A het-word. West- in names: West-Europa. The big cities (de Randstad) lie in het westen; het Westen with a capital = the Western world." },
        { id: "nl-u77l1-buurland", type: "vocab", front: "het buurland", reading: "hetbuurland", meaning: "neighbouring country", example: { jp: "België en Duitsland zijn onze buurlanden, en je kunt er met de trein binnen een paar uur zijn.", en: "Belgium and Germany are our neighbouring countries, and you can get there by train within a few hours." }, accept: ["neighboring country", "bordering country", "country next door", "neighbour country"], drill: { jp: "Het buurland heeft ook een koning", en: "The neighbouring country has a king too" }, hint: "BUUR-lant, the Dutch u (rounded ee). A het-word like het land; plural buurlanden. De buur = neighbour. Nederland has two: België en Duitsland." },
        { id: "nl-u77l1-windrichting", type: "vocab", front: "de windrichting", reading: "dewindrichting", meaning: "compass point (direction)", example: { jp: "Als je de vier windrichtingen kent, kun je een kaart veel makkelijker lezen.", en: "If you know the four points of the compass, you can read a map much more easily." }, accept: ["point of the compass", "cardinal direction", "wind direction", "compass direction"], drill: { jp: "De windrichting verandert morgen", en: "The wind direction changes tomorrow" }, hint: "WINT-rikh-ting. A de-word; plural windrichtingen. Literally 'wind direction' — and it means that too — but also the four compass points: noord, oost, zuid, west, said clockwise in that order." },
      ],
    },
    {
      id: "nl-u77l2",
      unit: 77,
      lesson: 2,
      title: "Provinces, regions and dialects",
      cefr: "B1",
      dominantMode: "recognize",
      canDo: "Name a province and its capital, and describe a region, its surroundings and how people speak there.",
      items: [
        { id: "nl-u77l2-provincie", type: "vocab", front: "de provincie", reading: "deprovincie", meaning: "province", example: { jp: "Nederland heeft twaalf provincies, en elke provincie heeft een eigen hoofdstad.", en: "The Netherlands has twelve provinces, and each province has its own capital." }, accept: ["region (province)", "provincial region", "state (province)", "county"], drill: { jp: "De provincie Utrecht is klein", en: "The province of Utrecht is small" }, hint: "proh-VIN-see. A de-word; plural provincies. Twelve, each with its own elected council (de Provinciale Staten) and a King's Commissioner (de commissaris van de Koning)." },
        { id: "nl-u77l2-hoofdstad", type: "vocab", front: "de hoofdstad", reading: "dehoofdstad", meaning: "capital (city)", example: { jp: "Amsterdam is de hoofdstad, maar de regering zit in Den Haag.", en: "Amsterdam is the capital, but the government sits in The Hague." }, accept: ["capital", "capital city", "chief city", "main city"], drill: { jp: "De hoofdstad van Friesland is Leeuwarden", en: "The capital of Friesland is Leeuwarden" }, hint: "HOAFT-stat — het hoofd (head) + de stad. A de-word like stad; plural hoofdsteden. The famous trap: Amsterdam is de hoofdstad, but parliament and the government are in Den Haag." },
        { id: "nl-u77l2-streek", type: "vocab", front: "de streek", reading: "destreek", meaning: "region (area)", example: { jp: "In deze streek wonen veel boeren, en je ziet overal koeien en schapen.", en: "Lots of farmers live in this region, and you see cows and sheep everywhere." }, accept: ["region", "district", "part of the country", "countryside area"], drill: { jp: "De streek is bekend om kaas", en: "The region is known for cheese" }, hint: "STRAYK, long ee. A de-word; plural streken. A region people feel part of: de streek rond Gouda. Streek- = regional: het streekproduct. Also 'trick': een rotstreek = a dirty trick." },
        { id: "nl-u77l2-gebied", type: "vocab", front: "het gebied", reading: "hetgebied", meaning: "area (territory)", example: { jp: "Dit hele gebied was vroeger een meer, maar nu is het een polder waar boeren wonen.", en: "This whole area used to be a lake, but now it's a polder where farmers live." }, accept: ["territory", "zone", "area", "field (of study)"], drill: { jp: "Het gebied is heel groot", en: "The area is very large" }, hint: "khuh-BEET, final d = t. A het-word; plural gebieden. Also figurative: op het gebied van = in the field of — op dit gebied weet ik weinig." },
        { id: "nl-u77l2-omgeving", type: "vocab", front: "de omgeving", reading: "deomgeving", meaning: "surroundings", example: { jp: "We wonen midden in de stad, maar in de omgeving kun je heel mooi fietsen.", en: "We live right in the city, but you can cycle beautifully in the surrounding area." }, accept: ["surrounding area", "vicinity", "neighbourhood (around)", "environment (surroundings)"], drill: { jp: "De omgeving van Utrecht is mooi", en: "The area around Utrecht is lovely" }, hint: "OM-khay-ving. A de-word; plural omgevingen. In de omgeving van = near, around. Also your social circle: in mijn omgeving = among people I know." },
        { id: "nl-u77l2-dialect", type: "vocab", front: "het dialect", reading: "hetdialect", meaning: "dialect", example: { jp: "Mijn oma spreekt Limburgs dialect, en ik begrijp haar soms bijna niet.", en: "My grandma speaks Limburg dialect, and sometimes I can hardly understand her." }, accept: ["regional speech", "local accent", "vernacular", "local dialect"], drill: { jp: "Het dialect klinkt heel anders", en: "The dialect sounds very different" }, hint: "dee-ah-LEKT. A het-word; plural dialecten. Friesland is the exception: Fries is not a dialect but a second official language (het Fries)." },
      ],
    },
    {
      id: "nl-u77l3",
      unit: 77,
      lesson: 3,
      title: "Hills, valleys and mountains",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Describe a landscape abroad: hills, valleys, mountain ranges, rocks and waterfalls.",
      items: [
        { id: "nl-u77l3-landschap", type: "vocab", front: "het landschap", reading: "hetlandschap", meaning: "landscape", example: { jp: "Het landschap in Nederland is vlak, maar daardoor zie je de lucht heel goed.", en: "The landscape in the Netherlands is flat, but because of that you see the sky really well." }, accept: ["scenery", "countryside (view)", "terrain", "landscape view"], drill: { jp: "Het landschap verandert in de herfst", en: "The landscape changes in autumn" }, hint: "LANT-skhap, sch = s + throat sound. A het-word; plural landschappen. English 'landscape' was borrowed from this word, via the Dutch painters of the 1600s." },
        { id: "nl-u77l3-heuvel", type: "vocab", front: "de heuvel", reading: "deheuvel", meaning: "hill", example: { jp: "In Limburg zijn er een paar heuvels, maar echte bergen heeft Nederland niet.", en: "There are a few hills in Limburg, but the Netherlands has no real mountains." }, accept: ["hillock", "rise", "mound", "small hill"], drill: { jp: "De heuvel is niet hoog", en: "The hill isn't high" }, hint: "HEU-vel, eu as in leuk. A de-word; plural heuvels. The highest point in Nederland, de Vaalserberg (322 m), is a berg in name and a heuvel in fact." },
        { id: "nl-u77l3-dal", type: "vocab", front: "het dal", reading: "hetdal", meaning: "valley", example: { jp: "Boven op de berg kun je het hele dal zien, met een rivier en een klein dorp.", en: "From the top of the mountain you can see the whole valley, with a river and a small village." }, accept: ["vale", "dale", "valley floor", "glen"], drill: { jp: "Het dal ligt onder ons", en: "The valley lies below us" }, hint: "DAL, short a. A het-word; plural dalen. De vallei means the same and is a little more formal. English 'dale' is the same old word." },
        { id: "nl-u77l3-gebergte", type: "vocab", front: "het gebergte", reading: "hetgebergte", meaning: "mountain range", example: { jp: "Elke zomer wandelen we in een gebergte in Oostenrijk, omdat Nederland zelf geen bergen heeft.", en: "Every summer we go walking in a mountain range in Austria, because the Netherlands itself has no mountains." }, accept: ["mountains", "range of mountains", "mountain chain", "mountain range"], drill: { jp: "Het gebergte is erg hoog", en: "The mountain range is very high" }, hint: "khuh-BERKH-tuh. A het-word; plural gebergten or gebergtes. Ge- + berg + -te is a collective: all the mountains together. De Alpen is a gebergte." },
        { id: "nl-u77l3-rots", type: "vocab", front: "de rots", reading: "derots", meaning: "rock (large, cliff)", example: { jp: "Pas op als je op de rotsen klimt, want na de regen zijn ze nat.", en: "Be careful when you climb on the rocks, because after the rain they're wet." }, accept: ["rock", "boulder", "cliff", "crag"], drill: { jp: "Hij zit op de rots", en: "He is sitting on the rock" }, hint: "ROTS, short o. A de-word; plural rotsen. A big rock or a cliff; a small stone you can pick up is de steen. Rotsvast = rock-solid." },
        { id: "nl-u77l3-waterval", type: "vocab", front: "de waterval", reading: "dewaterval", meaning: "waterfall", example: { jp: "Nadat we lang hadden gewandeld, kwamen we bij een waterval, waar we even hebben gezwommen.", en: "After we had walked for a long time, we came to a waterfall, where we swam for a while." }, accept: ["falls", "cascade", "cataract", "water fall"], drill: { jp: "De waterval is hoog", en: "The waterfall is high" }, hint: "WAA-ter-val. A de-word; plural watervallen. Water + vallen, just as in English. Nederland has no natural one." },
      ],
    },
    {
      id: "nl-u77l4",
      unit: 77,
      lesson: 4,
      title: "Continents, oceans and the wider world",
      cefr: "B1",
      dominantMode: "recognize",
      canDo: "Talk about the continents and the big features of the world: oceans, deserts, rainforests and volcanoes.",
      items: [
        { id: "nl-u77l4-werelddeel", type: "vocab", front: "het werelddeel", reading: "hetwerelddeel", meaning: "continent", example: { jp: "Ik heb in vier werelddelen gewoond, maar Europa voelt nog steeds als thuis.", en: "I've lived on four continents, but Europe still feels like home." }, accept: ["part of the world", "landmass", "world region", "continent (world part)"], drill: { jp: "Het werelddeel Afrika is heel groot", en: "The continent of Africa is very big" }, hint: "WAY-relt-dayl. A het-word; plural werelddelen. De wereld + het deel (part). Het continent exists too, but school Dutch counts de werelddelen." },
        { id: "nl-u77l4-woestijn", type: "vocab", front: "de woestijn", reading: "dewoestijn", meaning: "desert", example: { jp: "In de woestijn is het 's middags erg warm, maar 's nachts wordt het juist koud.", en: "In the desert it's very hot in the afternoon, but at night it actually gets cold." }, accept: ["wasteland", "arid land", "sandy desert", "the desert"], drill: { jp: "De woestijn is droog en leeg", en: "The desert is dry and empty" }, hint: "woes-TAYN, oe = oo, ij = 'ay'. A de-word; plural woestijnen. Not dessert — that's het toetje or het nagerecht (u42)." },
        { id: "nl-u77l4-oceaan", type: "vocab", front: "de oceaan", reading: "deoceaan", meaning: "ocean", example: { jp: "De Atlantische Oceaan is zo groot dat een boot er een week over doet.", en: "The Atlantic Ocean is so big that a ship takes a week to cross it." }, accept: ["open sea", "great sea", "the deep", "ocean (sea)"], drill: { jp: "Wij varen over de oceaan", en: "We sail across the ocean" }, hint: "oh-say-AAN. A de-word; plural oceanen. De zee (u49) is a sea; de oceaan is one of the five big ones: de Atlantische Oceaan, de Stille Oceaan (the Pacific)." },
        { id: "nl-u77l4-regenwoud", type: "vocab", front: "het regenwoud", reading: "hetregenwoud", meaning: "rainforest", example: { jp: "Het regenwoud is belangrijk voor het klimaat, maar elk jaar verdwijnt er een groot deel van.", en: "The rainforest is important for the climate, but every year a large part of it disappears." }, accept: ["rain forest", "jungle", "tropical forest", "tropical rainforest"], drill: { jp: "Het regenwoud is heel nat", en: "The rainforest is very wet" }, hint: "RAY-khuh-wout, ou = ow, final d = t. A het-word; plural regenwouden. De regen + het woud (an old word for forest; het bos is the everyday one)." },
        { id: "nl-u77l4-vulkaan", type: "vocab", front: "de vulkaan", reading: "devulkaan", meaning: "volcano", example: { jp: "Er is een vulkaan op IJsland, en soms kunnen vliegtuigen daardoor niet vliegen.", en: "There's a volcano in Iceland, and sometimes planes can't fly because of it." }, accept: ["volcanic mountain", "active volcano", "fire mountain", "volcanic peak"], drill: { jp: "Ik wil de vulkaan zien", en: "I want to see the volcano" }, hint: "vul-KAAN, the short u of 'fur'. A de-word; plural vulkanen. Uitbarsten = to erupt. The Dutch Caribbean island Saba is an old vulkaan." },
        { id: "nl-u77l4-evenaar", type: "vocab", front: "de evenaar", reading: "deevenaar", meaning: "equator", example: { jp: "Bij de evenaar is het altijd warm, omdat de zon daar bijna recht boven je staat.", en: "At the equator it's always warm, because the sun is almost straight above you there." }, accept: ["the equator", "equatorial line", "the line (equator)", "earth's middle line"], drill: { jp: "Wij wonen ver van de evenaar", en: "We live far from the equator" }, hint: "AY-vuh-naar. A de-word, no plural. From even (equal): it cuts the earth into two equal halves. Suriname and Indonesië lie close to de evenaar." },
      ],
    },
  ],
};
