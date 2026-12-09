// NL Unit 65 — Milieu en klimaat ("Environment and climate") — B1
// Slot u65, theme: pollution, climate change, clean energy, green habits at home.
// het afval (u30), de natuur (u34) and de overstroming (u49) were carded in A1/A2,
// as were het klimaat, het milieu, de energie, verspillen and beschermen (u34):
// all used freely, none re-carded. Allocation's "de zonnepaneel" is carded with its
// real article, het zonnepaneel (het paneel). Refills stay in theme: schadelijk,
// de fabriek, het plastic, de droogte, de hittegolf, de zeespiegel, uitsterven…
// de benzine (u81), biologisch (u86) and gooien (u75) belong to later slots — kept out.
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT65 = {
  id: "nl-u65",
  lang: "nl",
  title: "Milieu en klimaat",
  order: 65,
  stage: "b1",
  lessons: [
    {
      id: "nl-u65l1",
      unit: 65,
      lesson: 1,
      title: "Pollution",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Say what pollutes the air and water, and explain why it is harmful.",
      items: [
        { id: "nl-u65l1-vervuiling", type: "vocab", front: "de vervuiling", reading: "devervuiling", meaning: "pollution", example: { jp: "Door de vervuiling is de lucht in sommige steden zo vies dat je beter niet buiten kunt sporten.", en: "Because of the pollution the air in some cities is so dirty that you'd better not exercise outdoors." }, accept: ["contamination", "environmental damage", "dirtying"], drill: { jp: "De vervuiling in de stad is groot", en: "The pollution in the city is bad" }, hint: "ver-VUY-ling — ui of u1. Uncountable. vervuilen + -ing. Luchtvervuiling = air pollution." },
        { id: "nl-u65l1-vervuilen", type: "vocab", front: "vervuilen", reading: "vervuilen", meaning: "to pollute", example: { jp: "Een oude auto vervuilt de lucht veel meer dan een nieuwe, daarom mag hij niet in het centrum komen.", en: "An old car pollutes the air far more than a new one, which is why it isn't allowed in the centre." }, accept: ["contaminate", "make dirty", "foul"], drill: { jp: "Plastic kan de zee vervuilen", en: "Plastic can pollute the sea" }, hint: "ver-VUY-len — ui of u1. Regular: vervuilde, heeft vervuild. From vuil = dirty (as in de vuilnisbak, u30). Many Dutch cities have a milieuzone that bans old diesels." },
        { id: "nl-u65l1-uitstoot", type: "vocab", front: "de uitstoot", reading: "deuitstoot", meaning: "emissions (of gases)", example: { jp: "Vliegen is slecht voor het klimaat, omdat de uitstoot van een vliegtuig heel groot is.", en: "Flying is bad for the climate, because a plane's emissions are very large." }, accept: ["emission", "discharge", "exhaust gases"], drill: { jp: "De uitstoot daalt elk jaar", en: "Emissions fall every year" }, hint: "UYT-stoht — ui of u1, then long oo. Uncountable. From uitstoten = to give off. CO2-uitstoot = carbon emissions (SAY-oh-TWAY)." },
        { id: "nl-u65l1-schadelijk", type: "vocab", front: "schadelijk", reading: "schadelijk", meaning: "harmful", example: { jp: "Plastic in de zee is schadelijk voor vogels en vissen, omdat ze denken dat het eten is.", en: "Plastic in the sea is harmful to birds and fish, because they think it's food." }, accept: ["damaging", "bad for you", "injurious"], drill: { jp: "Te veel suiker is schadelijk", en: "Too much sugar is harmful" }, hint: "SKHAA-de-luk — sch = s + throat ch, -lijk said 'luk'. -e form: schadelijke stoffen. From de schade = damage." },
        { id: "nl-u65l1-fabriek", type: "vocab", front: "de fabriek", reading: "defabriek", meaning: "factory", example: { jp: "De fabriek is dicht, waardoor de rivier nu veel schoner is.", en: "The factory has closed, which means the river is much cleaner now." }, accept: ["plant (factory)", "works", "manufacturing plant"], drill: { jp: "Mijn vader werkt in de fabriek", en: "My father works in the factory" }, hint: "fa-BREEK, stress at the end. Plural: fabrieken. A false friend: English 'fabric' is de stof." },
        { id: "nl-u65l1-plastic", type: "vocab", front: "het plastic", reading: "hetplastic", meaning: "plastic (material)", example: { jp: "In Nederland moet je voor een plastic tas betalen, zodat mensen minder plastic gebruiken.", en: "In the Netherlands you have to pay for a plastic bag, so that people use less plastic." }, accept: ["plastics", "plastic packaging", "plastic waste"], drill: { jp: "Het plastic moet in een aparte zak", en: "The plastic has to go in a separate bag" }, hint: "PLES-tik — said the English way, often with a short e. A het-word, and also an adjective with no -e: een plastic tas. Dutch households sort it out of the rest of the rubbish." },
      ],
    },
    {
      id: "nl-u65l2",
      unit: 65,
      lesson: 2,
      title: "Climate change",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Explain what climate change does: warming, drought, heatwaves, a rising sea and animals dying out.",
      items: [
        { id: "nl-u65l2-opwarming", type: "vocab", front: "de opwarming", reading: "deopwarming", meaning: "warming (global)", example: { jp: "Door de opwarming van de aarde smelt het ijs, waardoor de zeespiegel stijgt.", en: "Because of global warming the ice is melting, which makes the sea level rise." }, accept: ["global warming", "heating up", "rise in temperature"], drill: { jp: "De opwarming gaat steeds sneller", en: "The warming is going faster and faster" }, hint: "OP-war-ming. Uncountable. From opwarmen = to warm up (also: reheat food). De opwarming van de aarde = global warming." },
        { id: "nl-u65l2-klimaatverandering", type: "vocab", front: "de klimaatverandering", reading: "deklimaatverandering", meaning: "climate change", example: { jp: "De klimaatverandering is voor Nederland een serieus probleem, omdat een groot deel van het land onder de zeespiegel ligt.", en: "Climate change is a serious problem for the Netherlands, because a large part of the country lies below sea level." }, accept: ["climate crisis", "changing climate", "climatic change"], drill: { jp: "Iedereen praat over de klimaatverandering", en: "Everyone is talking about climate change" }, hint: "klee-MAAT-ver-an-de-ring. Uncountable. A compound of het klimaat (u34) + de verandering: the last part decides the article, so de." },
        { id: "nl-u65l2-droogte", type: "vocab", front: "de droogte", reading: "dedroogte", meaning: "drought", example: { jp: "Door de droogte is het gras overal geel, en de boeren hebben te weinig water voor hun land.", en: "Because of the drought the grass is yellow everywhere, and the farmers have too little water for their land." }, accept: ["dry spell", "dryness", "lack of rain"], drill: { jp: "De droogte duurt al weken", en: "The drought has lasted for weeks" }, hint: "DROHKH-te — long oo, throat g. Plural rare (droogtes). droog (u8) + -te, like warm → de warmte." },
        { id: "nl-u65l2-hittegolf", type: "vocab", front: "de hittegolf", reading: "dehittegolf", meaning: "heatwave", example: { jp: "Tijdens de hittegolf was het zo warm dat de treinen niet konden rijden.", en: "During the heatwave it was so hot that the trains couldn't run." }, accept: ["heat wave", "hot spell", "spell of extreme heat"], drill: { jp: "De hittegolf duurt nog drie dagen", en: "The heatwave will last three more days" }, hint: "HIT-te-kholf — de hitte (u34) + de golf (wave, u49). Plural: hittegolven. Officially in NL: five days above 25°, three of them above 30°." },
        { id: "nl-u65l2-zeespiegel", type: "vocab", front: "de zeespiegel", reading: "dezeespiegel", meaning: "sea level", example: { jp: "Als de zeespiegel blijft stijgen, moeten we de dijken nog hoger maken.", en: "If the sea level keeps rising, we'll have to make the dikes even higher." }, accept: ["level of the sea", "ocean level", "mean sea level"], drill: { jp: "De zeespiegel stijgt elk jaar", en: "The sea level rises every year" }, hint: "ZAY-spee-khel — de zee + de spiegel (mirror, u43): the sea's mirror surface. Uncountable. Onder de zeespiegel = below sea level, like about a quarter of NL." },
        { id: "nl-u65l2-uitsterven", type: "vocab", front: "uitsterven", reading: "uitsterven", meaning: "to die out (become extinct)", example: { jp: "Veel dieren sterven uit, omdat de bossen waar ze wonen verdwijnen.", en: "Many animals are dying out, because the forests they live in are disappearing." }, accept: ["become extinct", "go extinct", "vanish (as a species)"], drill: { jp: "Deze vogel kan snel uitsterven", en: "This bird could die out soon" }, hint: "UYT-ster-ven — ui of u1. Separable and strong, with zijn: sterft uit, stierf uit, is uitgestorven. Built on sterven (u39). Uitgestorven = extinct." },
      ],
    },
    {
      id: "nl-u65l3",
      unit: 65,
      lesson: 3,
      title: "Clean energy and transport",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Talk about sustainable energy at home and greener ways to get around.",
      items: [
        { id: "nl-u65l3-duurzaam", type: "vocab", front: "duurzaam", reading: "duurzaam", meaning: "sustainable", example: { jp: "We kopen liever duurzame kleding, ook al is die vaak duurder.", en: "We'd rather buy sustainable clothing, even though it's often more expensive." }, accept: ["durable", "long-lasting", "green (lasting)"], drill: { jp: "Ons nieuwe huis is heel duurzaam", en: "Our new house is very sustainable" }, hint: "DUUR-zaam — uu is a long rounded ee. -e form: duurzame energie. Literally 'lasting'; today mostly 'sustainable, green'. De duurzaamheid = sustainability." },
        { id: "nl-u65l3-zonnepaneel", type: "vocab", front: "het zonnepaneel", reading: "hetzonnepaneel", meaning: "solar panel", example: { jp: "Sinds we zonnepanelen op ons huis hebben, betalen we bijna niets meer voor stroom.", en: "Since we've had solar panels on our house, we pay almost nothing for electricity." }, accept: ["photovoltaic panel", "PV panel", "solar module"], drill: { jp: "Het zonnepaneel is kapot", en: "The solar panel is broken" }, hint: "ZON-ne-paa-nayl — de zon (u8) + het paneel, so het. Plural: zonnepanelen. Dutch roofs are full of them." },
        { id: "nl-u65l3-windmolen", type: "vocab", front: "de windmolen", reading: "dewindmolen", meaning: "wind turbine (windmill)", example: { jp: "In de Noordzee bouwen ze steeds meer windmolens, omdat daar altijd veel wind is.", en: "In the North Sea they're building more and more wind turbines, because there's always a lot of wind there." }, accept: ["windmill", "turbine", "wind generator"], drill: { jp: "De windmolen staat in de zee", en: "The wind turbine stands in the sea" }, hint: "WINT-moh-len — de wind (u8) + de molen (u49). Plural: windmolens. Used for both the old mills and modern turbines (officially: de windturbine)." },
        { id: "nl-u65l3-stroom", type: "vocab", front: "de stroom", reading: "destroom", meaning: "electricity (power)", example: { jp: "Omdat de stroom zo duur is, zet ik de verwarming lager.", en: "Because electricity is so expensive, I turn the heating down." }, accept: ["electric power", "current", "power supply"], drill: { jp: "De stroom komt van de zon", en: "The electricity comes from the sun" }, hint: "STROHM — long oo. Uncountable in this sense. Also a stream or current of water. De elektriciteit is the formal word; at home people say stroom." },
        { id: "nl-u65l3-elektrisch", type: "vocab", front: "elektrisch", reading: "elektrisch", meaning: "electric", example: { jp: "Ik wil een elektrische auto, maar ze zijn nog te duur.", en: "I want an electric car, but they're still too expensive." }, accept: ["electrical", "battery-powered", "powered by electricity"], drill: { jp: "Onze nieuwe fiets is elektrisch", en: "Our new bike is electric" }, hint: "ay-LEK-trees — -isch said 'ees'. -e form: een elektrische fiets, the e-bike, now very common in NL." },
        { id: "nl-u65l3-openbaarvervoer", type: "vocab", front: "het openbaar vervoer", reading: "hetopenbaarvervoer", meaning: "public transport", example: { jp: "Ik reis met het openbaar vervoer, omdat het beter is voor het milieu en ik dan kan lezen.", en: "I travel by public transport, because it's better for the environment and I can read." }, accept: ["public transportation", "transit", "buses and trains"], drill: { jp: "Het openbaar vervoer is hier goed", en: "Public transport is good here" }, hint: "O-pen-baar ver-VOOR — oe = 'oo'. A het-phrase, usually shortened to het ov (oh-VAY): you pay with an ov-chipkaart or your bank card. Openbaar = public." },
      ],
    },
    {
      id: "nl-u65l4",
      unit: 65,
      lesson: 4,
      title: "Green habits at home",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Say what you do at home to waste less and save energy: recycling, reusing, deposits, using less.",
      items: [
        { id: "nl-u65l4-recyclen", type: "vocab", front: "recyclen", reading: "recyclen", meaning: "to recycle", example: { jp: "Glas kun je heel goed recyclen, daarom doe ik flessen nooit in de vuilnisbak.", en: "Glass can be recycled very well, which is why I never put bottles in the bin." }, accept: ["reprocess", "process again", "turn into new material"], drill: { jp: "We moeten meer plastic recyclen", en: "We have to recycle more plastic" }, hint: "ree-SAI-klen — the English word with -en. Regular, with odd spelling: recyclede, heeft gerecycled. Flemish often says recycleren." },
        { id: "nl-u65l4-hergebruiken", type: "vocab", front: "hergebruiken", reading: "hergebruiken", meaning: "to reuse", example: { jp: "Lege potten hergebruik ik voor de soep, zodat ik minder afval heb.", en: "I reuse empty jars for soup, so that I have less waste." }, accept: ["use again", "use a second time", "repurpose"], drill: { jp: "Je kunt deze tassen hergebruiken", en: "You can reuse these bags" }, hint: "HER-khe-bruy-ken — throat g, ui of u1. Inseparable: hergebruikte, heeft hergebruikt. her- = re- + gebruiken (u38). Het hergebruik = reuse." },
        { id: "nl-u65l4-besparen", type: "vocab", front: "besparen", reading: "besparen", meaning: "to save (use less)", example: { jp: "Als je korter onder de douche staat, bespaar je veel water en geld.", en: "If you spend less time in the shower, you save a lot of water and money." }, accept: ["cut down on", "economise", "save on", "economize"], drill: { jp: "Zo kun je stroom besparen", en: "That way you can save electricity" }, hint: "be-SPAA-ren. Inseparable: bespaarde, heeft bespaard. besparen OP = save on. sparen (u27) = save money up; besparen = spend or use less." },
        { id: "nl-u65l4-statiegeld", type: "vocab", front: "het statiegeld", reading: "hetstatiegeld", meaning: "bottle deposit", example: { jp: "Op flesjes zit statiegeld, dus je krijgt geld terug als je ze naar de supermarkt brengt.", en: "There's a deposit on small bottles, so you get money back if you take them to the supermarket." }, accept: ["deposit on bottles", "refundable deposit", "container deposit"], drill: { jp: "Het statiegeld krijg je terug", en: "You get the deposit back" }, hint: "STAA-tsee-khelt — -tie said 'tsee', throat g, final d said t. A het-word, like het geld (u18). Very Dutch: now on small bottles and cans too, 15 cents each." },
        { id: "nl-u65l4-milieuvriendelijk", type: "vocab", front: "milieuvriendelijk", reading: "milieuvriendelijk", meaning: "environmentally friendly", example: { jp: "Fietsen is milieuvriendelijk en gezond, dus ik pak bijna nooit de auto.", en: "Cycling is environmentally friendly and healthy, so I almost never take the car." }, accept: ["eco-friendly", "green (eco-friendly)", "good for the environment"], drill: { jp: "Onze nieuwe auto is milieuvriendelijk", en: "Our new car is environmentally friendly" }, hint: "mil-YEU-vreen-de-luk — milieu said mil-YEU (French), -lijk = 'luk'. -e form: milieuvriendelijke producten. het milieu (u34) + vriendelijk (u31)." },
        { id: "nl-u65l4-verbruik", type: "vocab", front: "het verbruik", reading: "hetverbruik", meaning: "consumption (of energy)", example: { jp: "Sinds we een nieuwe koelkast hebben, is ons verbruik van stroom veel lager.", en: "Since we've had a new fridge, our electricity consumption is much lower." }, accept: ["usage", "energy use", "amount used"], drill: { jp: "Het verbruik van water stijgt", en: "Water consumption is rising" }, hint: "ver-BRUYK — ui of u1. A het-word, uncountable. From verbruiken = to consume, use up. Het energieverbruik = energy consumption." },
      ],
    },
  ],
};
