// NL Unit 81 — Verkeer en de auto ("Traffic and the car") — B1
// Slot u81, coverage strand: driving in the Netherlands — the licence, the road,
// the rules, fuel and parking. `de file` (u23) and `de boete` (u32) were already
// carded at A2, so they are used in examples and the refills are other road words:
// de rijles, het kruispunt, de voetganger, de stoep, de spits, de pech…
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT81 = {
  id: "nl-u81",
  lang: "nl",
  title: "Verkeer en de auto",
  order: 81,
  stage: "b1",
  lessons: [
    {
      id: "nl-u81l1",
      unit: 81,
      lesson: 1,
      title: "Learning to drive",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Talk about getting your driving licence: the lessons, the speed limit, braking in time and wearing your seat belt.",
      items: [
        { id: "nl-u81l1-rijbewijs", type: "vocab", front: "het rijbewijs", reading: "hetrijbewijs", meaning: "driving licence", example: { jp: "Ik heb mijn rijbewijs pas sinds vorig jaar, dus ik rijd nog niet graag op drukke wegen.", en: "I've only had my driving licence since last year, so I don't like driving on busy roads yet." }, accept: ["driver's license", "licence to drive", "driving permit", "driving license", "license to drive"], drill: { jp: "Waar is het rijbewijs van Bram", en: "Where is Bram's driving licence" }, hint: "RAY-be-ways, the ij of u1 twice. A het-word; plural rijbewijzen. Je rijbewijs halen = to pass your driving test (literally: to fetch your licence)." },
        { id: "nl-u81l1-rijles", type: "vocab", front: "de rijles", reading: "derijles", meaning: "driving lesson", example: { jp: "Omdat rijles duur is, oefent Sanne in het weekend met haar vader.", en: "Because driving lessons are expensive, Sanne practises with her father at the weekend." }, accept: ["lesson in driving", "driving class", "car lesson"], drill: { jp: "De rijles begint om negen uur", en: "The driving lesson starts at nine o'clock" }, hint: "RAY-les. Plural: rijlessen. Rijles nemen = to take driving lessons — usually without an article. Most learners need dozens of lessons, which is why a Dutch licence is famously expensive." },
        { id: "nl-u81l1-bestuurder", type: "vocab", front: "de bestuurder", reading: "debestuurder", meaning: "driver", example: { jp: "De bestuurder van de bus remde plotseling, waardoor iedereen bijna viel.", en: "The bus driver braked suddenly, so that everyone almost fell over." }, accept: ["motorist", "person driving", "the one at the wheel"], drill: { jp: "De bestuurder belde meteen de politie", en: "The driver called the police straight away" }, hint: "be-STUUR-der, uu as in French 'tu'. Plural: bestuurders. The official word (police reports, signs, the news); a professional driver is also de chauffeur. From besturen = to steer, to run." },
        { id: "nl-u81l1-remmen", type: "vocab", front: "remmen", reading: "remmen", meaning: "to brake", example: { jp: "Als de weg nat is, moet je op tijd remmen, want de auto stopt dan minder snel.", en: "When the road is wet you have to brake in time, because the car stops less quickly then." }, accept: ["hit the brakes", "put on the brakes", "slow down (braking)"], drill: { jp: "Bram kon niet op tijd remmen", en: "Bram couldn't brake in time" }, hint: "REM-men, short e. remde, heeft geremd. The brake itself is de rem, plural remmen — so 'de remmen' are the brakes, spelled like the verb." },
        { id: "nl-u81l1-gordel", type: "vocab", front: "de gordel", reading: "degordel", meaning: "seat belt", example: { jp: "In de auto moet iedereen een gordel dragen, ook als je maar een stukje rijdt.", en: "In the car everyone has to wear a seat belt, even if you're only driving a short way." }, accept: ["safety belt", "seatbelt", "belt (in a car)"], drill: { jp: "Waar is de gordel van deze stoel", en: "Where is the seat belt for this seat" }, hint: "KHOR-del, throat g. Plural: gordels. Je gordel omdoen = to put your seat belt on. A belt for your trousers is de riem (u15)." },
        { id: "nl-u81l1-maximumsnelheid", type: "vocab", front: "de maximumsnelheid", reading: "demaximumsnelheid", meaning: "speed limit", example: { jp: "Hij reed veel sneller dan de maximumsnelheid, en daarom kreeg hij een hoge boete.", en: "He drove much faster than the speed limit, and that's why he got a big fine." }, accept: ["maximum speed", "top legal speed", "limit (speed)"], drill: { jp: "Wat is de maximumsnelheid hier", en: "What's the speed limit here" }, hint: "MAK-see-mum-snel-hayt. Plural: maximumsnelheden. de snelheid (u71) with maximum in front. Dutch roads: 30 or 50 in town, 80 outside it, 100 by day on the motorway." },
      ],
    },
    {
      id: "nl-u81l2",
      unit: 81,
      lesson: 2,
      title: "On the road: motorways, junctions and roundabouts",
      cefr: "B1",
      dominantMode: "recognize",
      canDo: "Follow and give driving directions: take the exit, turn at the crossroads, go round the roundabout and know who has right of way.",
      items: [
        { id: "nl-u81l2-snelweg", type: "vocab", front: "de snelweg", reading: "desnelweg", meaning: "motorway", example: { jp: "We nemen de snelweg naar Utrecht, tenzij er weer een file staat.", en: "We'll take the motorway to Utrecht, unless there's a traffic jam again." }, accept: ["highway", "freeway", "expressway"], drill: { jp: "De snelweg is vandaag dicht", en: "The motorway is closed today" }, hint: "SNEL-wekh — fast + way, final g said like ch. Plural: snelwegen. Dutch motorways are numbered: de A2, de A12. By day the limit is mostly 100." },
        { id: "nl-u81l2-afslag", type: "vocab", front: "de afslag", reading: "deafslag", meaning: "exit (off a motorway)", example: { jp: "Als je de afslag naar Delft mist, ben je meteen twintig minuten langer onderweg.", en: "If you miss the exit for Delft, your journey immediately takes twenty minutes longer." }, accept: ["turn-off", "slip road", "junction exit"], drill: { jp: "Neem hier de afslag naar Leiden", en: "Take the exit for Leiden here" }, hint: "AF-slakh, final g said like ch. Plural: afslagen. From afslaan = to turn off. On the signs you also see de afrit (exit) and de oprit (the slip road on)." },
        { id: "nl-u81l2-kruispunt", type: "vocab", front: "het kruispunt", reading: "hetkruispunt", meaning: "crossroads (junction)", example: { jp: "Bij het volgende kruispunt moet je links, en daarna ga je meteen rechts.", en: "At the next crossroads you need to go left, and after that you turn right straight away." }, accept: ["intersection", "junction", "road junction"], drill: { jp: "Het kruispunt is erg druk", en: "The crossroads is very busy" }, hint: "KRUYS-punt, with the ui of huis. A het-word (het punt); plural kruispunten. kruisen = to cross + het punt = point." },
        { id: "nl-u81l2-rotonde", type: "vocab", front: "de rotonde", reading: "derotonde", meaning: "roundabout", example: { jp: "Op de rotonde hebben fietsers meestal voorrang, maar niet altijd, dus kijk goed.", en: "At the roundabout cyclists usually have right of way, but not always, so look carefully." }, accept: ["traffic circle", "rotary", "circle (road)"], drill: { jp: "Ga bij de rotonde rechtdoor", en: "Go straight on at the roundabout" }, hint: "ro-TON-de, stress in the middle. Plural: rotondes. Dutch roundabouts often have a separate cycle path around them — watch the white triangles on the road (haaientanden, 'shark teeth')." },
        { id: "nl-u81l2-voorrang", type: "vocab", front: "de voorrang", reading: "devoorrang", meaning: "right of way", example: { jp: "Een auto van rechts heeft voorrang, tenzij er een bord staat dat iets anders zegt.", en: "A car from the right has right of way, unless there's a sign that says otherwise." }, accept: ["priority", "precedence", "the right to go first"], drill: { jp: "De voorrang is hier anders geregeld", en: "Right of way works differently here" }, hint: "VOHR-rang. Mostly used without an article: voorrang hebben, voorrang geven (= to give way). Rule of thumb: traffic from the right goes first, unless the signs say otherwise." },
        { id: "nl-u81l2-inhalen", type: "vocab", front: "inhalen", reading: "inhalen", meaning: "to overtake", example: { jp: "Je mag hier niet inhalen, ook al rijdt de bus voor je heel langzaam.", en: "You're not allowed to overtake here, even though the bus in front of you is going very slowly." }, accept: ["pass (a vehicle)", "catch up with", "make up (lost time)"], drill: { jp: "Die auto wil ons inhalen", en: "That car wants to overtake us" }, hint: "IN-haa-len, separable: ik haal in, ik heb ingehaald — so in a main clause it splits: hij haalt de bus in. Also = to catch up on: werk inhalen." },
      ],
    },
    {
      id: "nl-u81l3",
      unit: 81,
      lesson: 3,
      title: "Traffic, speed cameras and pedestrians",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Talk about busy traffic and speed cameras, and explain where to walk and how to cross the road as a pedestrian.",
      items: [
        { id: "nl-u81l3-verkeer", type: "vocab", front: "het verkeer", reading: "hetverkeer", meaning: "traffic", example: { jp: "Er is vandaag weinig verkeer, omdat veel mensen thuis werken.", en: "There's little traffic today, because lots of people are working from home." }, accept: ["road traffic", "flow of traffic", "vehicles on the road"], drill: { jp: "Het verkeer in Amsterdam is druk", en: "The traffic in Amsterdam is heavy" }, hint: "ver-KAYR, v ≈ f. A het-word, no plural. Druk verkeer = heavy traffic. In het verkeer = on the roads: veilig in het verkeer." },
        { id: "nl-u81l3-stoep", type: "vocab", front: "de stoep", reading: "destoep", meaning: "pavement (sidewalk)", example: { jp: "Fietsen op de stoep mag niet, want daar lopen mensen met kinderen.", en: "Cycling on the pavement isn't allowed, because people walk there with children." }, accept: ["sidewalk", "footpath", "walkway"], drill: { jp: "De kinderen spelen op de stoep", en: "The children are playing on the pavement" }, hint: "STOOP, oe = 'oo'. Plural: stoepen. A de-word. Cyclists and cars stay off it; de stoeprand = the kerb (curb). A traffic light, by the way, is het stoplicht." },
        { id: "nl-u81l3-flitser", type: "vocab", front: "de flitser", reading: "deflitser", meaning: "speed camera", example: { jp: "Ik reed maar een beetje te snel, maar de flitser heeft me toch gezien.", en: "I was only going a little too fast, but the speed camera caught me anyway." }, accept: ["traffic camera", "radar camera", "speed trap"], drill: { jp: "De flitser staat bij de brug", en: "The speed camera is by the bridge" }, hint: "FLIT-ser. Plural: flitsers. From flitsen = to flash. Geflitst worden = to be caught by a speed camera; the fine comes by post weeks later." },
        { id: "nl-u81l3-voetganger", type: "vocab", front: "de voetganger", reading: "devoetganger", meaning: "pedestrian", example: { jp: "Bij het kruispunt moet je stoppen als er een voetganger wil oversteken.", en: "At the crossroads you have to stop if a pedestrian wants to cross." }, accept: ["person on foot", "walker", "passer-by on foot"], drill: { jp: "De voetganger liep door rood", en: "The pedestrian walked through a red light" }, hint: "VOOT-khang-er, oe = 'oo'. Plural: voetgangers. de voet (foot) + gaan. Een voetgangersgebied = a pedestrian zone." },
        { id: "nl-u81l3-oversteken", type: "vocab", front: "oversteken", reading: "oversteken", meaning: "to cross (the road)", example: { jp: "Kijk eerst naar links en naar rechts voordat je oversteekt, ook als het licht groen is.", en: "Look left and right first before you cross, even if the light is green." }, accept: ["cross over", "go across", "cross the street"], drill: { jp: "De kinderen willen de straat oversteken", en: "The children want to cross the street" }, hint: "O-ver-stay-ken, separable: ik steek over, ik ben overgestoken (with zijn). Het zebrapad = the zebra crossing, where pedestrians go first." },
        { id: "nl-u81l3-spits", type: "vocab", front: "de spits", reading: "despits", meaning: "rush hour", example: { jp: "Ik vertrek altijd vroeg naar mijn werk, zodat ik niet in de spits rijd.", en: "I always leave for work early, so that I'm not driving in rush hour." }, accept: ["peak hour", "peak time", "busy hours"], drill: { jp: "De trein is vol in de spits", en: "The train is full in rush hour" }, hint: "SPITS. Usually in de spits = in rush hour: de ochtendspits, de avondspits. The quiet hours are de daluren — train travel is often cheaper then." },
      ],
    },
    {
      id: "nl-u81l4",
      unit: 81,
      lesson: 4,
      title: "Fuel, parking and breaking down",
      cefr: "B1",
      dominantMode: "produce",
      canDo: "Fill up the car, find a place to park and explain that you've broken down on the way.",
      items: [
        { id: "nl-u81l4-tanken", type: "vocab", front: "tanken", reading: "tanken", meaning: "to fill up (with fuel)", example: { jp: "We moeten nog tanken voordat we de snelweg op gaan, want we hebben bijna geen benzine meer.", en: "We still need to fill up before we get on the motorway, because we've almost run out of petrol." }, accept: ["refuel", "get petrol", "fill the tank"], drill: { jp: "Ik ga morgen tanken", en: "I'm going to fill up tomorrow" }, hint: "TENG-ken. From English 'tank'. tankte, heeft getankt. Volgooien = to fill it right up." },
        { id: "nl-u81l4-benzine", type: "vocab", front: "de benzine", reading: "debenzine", meaning: "petrol", example: { jp: "De benzine is in Nederland zo duur dat sommige mensen in België gaan tanken.", en: "Petrol is so expensive in the Netherlands that some people go to Belgium to fill up." }, accept: ["gasoline", "gas (fuel)", "motor fuel"], drill: { jp: "De benzine is weer duurder", en: "Petrol is more expensive again" }, hint: "ben-ZEE-ne, stress in the middle. No plural. A diesel car runs on de diesel; an electric car charges at een laadpaal." },
        { id: "nl-u81l4-tankstation", type: "vocab", front: "het tankstation", reading: "hettankstation", meaning: "petrol station", example: { jp: "Bij het tankstation kun je ook koffie kopen, maar die is meestal niet lekker.", en: "At the petrol station you can also buy coffee, but it usually isn't very nice." }, accept: ["gas station", "filling station", "service station"], drill: { jp: "Het tankstation is altijd open", en: "The petrol station is always open" }, hint: "TENK-sta-shon, station said sta-SHON. A het-word (het station); plural tankstations. In speech also de pomp: even naar de pomp = just popping to the petrol station." },
        { id: "nl-u81l4-parkeren", type: "vocab", front: "parkeren", reading: "parkeren", meaning: "to park", example: { jp: "In het centrum van Amsterdam is parkeren erg duur, dus ik ga liever met de fiets.", en: "In the centre of Amsterdam parking is very expensive, so I'd rather go by bike." }, accept: ["park the car", "find a spot", "leave the car"], drill: { jp: "Je mag hier niet parkeren", en: "You're not allowed to park here" }, hint: "par-KAY-ren, stress on -kee-. parkeerde, heeft geparkeerd. Betaald parkeren = paid parking; you usually pay with an app or at a machine." },
        { id: "nl-u81l4-parkeerplaats", type: "vocab", front: "de parkeerplaats", reading: "deparkeerplaats", meaning: "parking space", example: { jp: "Ik heb twintig minuten gezocht, maar ik kon geen parkeerplaats vinden.", en: "I searched for twenty minutes, but I couldn't find a parking space." }, accept: ["parking spot", "car park", "parking lot"], drill: { jp: "De parkeerplaats is voor de buren", en: "The parking space is for the neighbours" }, hint: "par-KAYR-plaats. Plural: parkeerplaatsen. Both a single space and a whole car park; a multi-storey car park is een parkeergarage." },
        { id: "nl-u81l4-pech", type: "vocab", front: "de pech", reading: "depech", meaning: "bad luck (breakdown)", example: { jp: "We kregen pech op de snelweg, dus we moesten twee uur langs de weg wachten.", en: "We broke down on the motorway, so we had to wait by the side of the road for two hours." }, accept: ["car trouble", "breakdown", "misfortune"], drill: { jp: "Door de pech kwamen we te laat", en: "Because of the breakdown we arrived late" }, hint: "PEKH, ch in the throat. No plural, usually no article: pech hebben = to be unlucky, or to break down. Pech onderweg? The ANWB Wegenwacht comes to help." },
      ],
    },
  ],
};
