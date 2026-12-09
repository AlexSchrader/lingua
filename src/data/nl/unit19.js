// NL Unit 19 — Onderweg ("On the way") — A1
// Slot u19, coverage strand ("Vocabulary 5"). Theme fixed by the A1 allocation:
// transport and travel. u7 owns de fiets; every other vehicle is carded here.
// Conventions are declared in nl/unit1.js.
//
// SEPARABLE vs INSEPARABLE, side by side in lesson 2–3: aankomen, overstappen and
// instappen split (de trein komt om tien uur aan); vertrekken never does — ver-
// is an inseparable prefix (de trein vertrekt om acht uur). Every separable drill
// keeps the verb whole after a modal, per unit1.js rule 2.
// Station words are the Dutch railway's own: het perron, de vertraging, overstappen.
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT19 = {
  id: "nl-u19",
  lang: "nl",
  title: "Onderweg",
  order: 19,
  stage: "a1",
  lessons: [
    {
      id: "nl-u19l1",
      unit: 19,
      lesson: 1,
      title: "Getting around",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Say how you get somewhere and which way: met de trein, met de bus, met de auto — via Utrecht.",
      items: [
        { id: "nl-u19l1-trein", type: "vocab", front: "de trein", reading: "detrein", meaning: "train", example: { jp: "Ik ga met de trein naar Utrecht.", en: "I am going to Utrecht by train." }, accept: ["trains", "railway train", "rail"], drill: { jp: "De trein is te laat", en: "The train is late" }, hint: "TRAYN — ei is roughly 'ay'. Plural: treinen. Met de trein = by train: Dutch says 'with the', where English says 'by'." },
        { id: "nl-u19l1-bus", type: "vocab", front: "de bus", reading: "debus", meaning: "bus", example: { jp: "De bus komt om tien over acht.", en: "The bus comes at ten past eight." }, accept: ["buses", "coach", "city bus"], drill: { jp: "De bus gaat naar het station", en: "The bus goes to the station" }, hint: "BUS — but the u is the short Dutch u of 'fur', not English 'bus'. Plural: bussen. Met de bus = by bus." },
        { id: "nl-u19l1-tram", type: "vocab", front: "de tram", reading: "detram", meaning: "tram", example: { jp: "In Amsterdam ga ik met de tram.", en: "In Amsterdam I go by tram." }, accept: ["trams", "streetcar", "trolley"], drill: { jp: "De tram komt nu", en: "The tram is coming now" }, hint: "TREM — said the English way, with an e. Plural: trams. Amsterdam, Rotterdam, Den Haag and Utrecht all have them." },
        { id: "nl-u19l1-auto", type: "vocab", front: "de auto", reading: "deauto", meaning: "car", example: { jp: "Mijn vader gaat met de auto naar Rotterdam.", en: "My father is going to Rotterdam by car." }, accept: ["automobile", "motor car", "cars"], drill: { jp: "De auto is oud maar goed", en: "The car is old but good" }, hint: "OW-toh — au as in 'house'. Plural: auto's. Met de auto = by car. In a Dutch city the bike is often faster." },
        { id: "nl-u19l1-vliegtuig", type: "vocab", front: "het vliegtuig", reading: "hetvliegtuig", meaning: "plane", example: { jp: "Het vliegtuig gaat om drie uur.", en: "The plane leaves at three." }, accept: ["aeroplane", "airplane", "aircraft"], drill: { jp: "Het vliegtuig is heel groot", en: "The plane is very big" }, hint: "VLEEKH-tuykh: vlieg (from vliegen, to fly) + tuig (gear), ending in the throat g. A het-word, plural vliegtuigen." },
        { id: "nl-u19l1-metro", type: "vocab", front: "de metro", reading: "demetro", meaning: "metro", example: { jp: "In Rotterdam gaan we met de metro.", en: "In Rotterdam we take the metro." }, accept: ["subway", "underground", "tube"], drill: { jp: "De metro is snel", en: "The metro is fast" }, hint: "MAY-troh. Plural: metro's. Only Amsterdam and Rotterdam have one." },
        { id: "nl-u19l1-via", type: "vocab", front: "via", reading: "via", meaning: "via (by way of)", example: { jp: "Ik ga met de trein via Utrecht naar Rotterdam.", en: "I'm going by train via Utrecht to Rotterdam." }, accept: ["by way of", "by means of", "passing through"], drill: { jp: "De bus gaat via het centrum", en: "The bus goes via the centre" }, hint: "VEE-yaa. Two uses: a route — via Utrecht naar Rotterdam — and a means: via internet, via een vriend = through a friend." },
      ],
    },
    {
      id: "nl-u19l2",
      unit: 19,
      lesson: 2,
      title: "At the station",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Find your platform and your stop, cope with a delay, and change trains: Je moet in Utrecht overstappen.",
      items: [
        { id: "nl-u19l2-perron", type: "vocab", front: "het perron", reading: "hetperron", meaning: "platform", example: { jp: "Het perron is daar rechts.", en: "The platform is over there on the right." }, accept: ["railway platform", "track (platform)", "station platform"], drill: { jp: "Ik sta op het perron", en: "I am standing on the platform" }, hint: "per-RON — French origin, stressed at the end. A het-word, plural perrons. The departure boards use spoor (track) and a number: spoor 5." },
        { id: "nl-u19l2-kaartje", type: "vocab", front: "het kaartje", reading: "hetkaartje", meaning: "ticket", example: { jp: "Een kaartje naar Rotterdam, alstublieft.", en: "A ticket to Rotterdam, please." }, accept: ["travel ticket", "train ticket", "fare"], drill: { jp: "Het kaartje kost twaalf euro", en: "The ticket costs twelve euros" }, hint: "KAAR-tye: a lexicalised diminutive of de kaart (card, map), so it is a het-word. Plural: kaartjes. Most people now just tap a bank card or ov-chipkaart at the gate." },
        { id: "nl-u19l2-halte", type: "vocab", front: "de halte", reading: "dehalte", meaning: "stop (for a bus)", example: { jp: "De halte is hier links.", en: "The stop is here on the left." }, accept: ["bus stop", "tram stop", "stopping place"], drill: { jp: "Waar is de halte", en: "Where is the stop" }, hint: "HAL-te — both syllables said. Plural: haltes. The stop for a bus or tram; a train stops at a station. The announcement: Volgende halte … = Next stop …" },
        { id: "nl-u19l2-vertraging", type: "vocab", front: "de vertraging", reading: "devertraging", meaning: "delay", example: { jp: "De trein heeft tien minuten vertraging.", en: "The train is ten minutes late." }, accept: ["hold-up", "lateness", "delays"], drill: { jp: "De vertraging is heel lang", en: "The delay is very long" }, hint: "ver-TRAA-khing, throat g. Plural: vertragingen. Dutch says the train HAS delay: de trein heeft vertraging. The word you will hear most on a Dutch platform." },
        { id: "nl-u19l2-overstappen", type: "vocab", front: "overstappen", reading: "overstappen", meaning: "to change (trains)", example: { jp: "Ik stap in Utrecht over.", en: "I change trains in Utrecht." }, accept: ["transfer", "change trains", "switch (vehicles)"], drill: { jp: "Je moet in Utrecht overstappen", en: "You have to change in Utrecht" }, hint: "OH-ver-stap-pen. Separable: ik stap in Utrecht over — after a modal, whole: je moet overstappen. Perfect with zijn: is overgestapt." },
        { id: "nl-u19l2-instappen", type: "vocab", front: "instappen", reading: "instappen", meaning: "to get on (board)", example: { jp: "De trein is er. Stap nu in!", en: "The train is here. Get on now!" }, accept: ["board", "get in", "get on board"], drill: { jp: "Wij moeten nu instappen", en: "We have to get on now" }, hint: "IN-stap-pen. Separable: ik stap in. Opposite: uitstappen, to get off. Perfect with zijn: is ingestapt." },
        { id: "nl-u19l2-informatie", type: "vocab", front: "de informatie", reading: "deinformatie", meaning: "information", example: { jp: "Ik zoek informatie over de trein.", en: "I'm looking for information about the train." }, accept: ["information", "info", "details", "information desk"], drill: { jp: "De informatie staat op het perron", en: "The information is on the platform" }, hint: "in-for-MAA-see — ti = 'see', stress on MAA. A de-word, no plural, as in English. At a station de informatie is also the information desk." },
      ],
    },
    {
      id: "nl-u19l3",
      unit: 19,
      lesson: 3,
      title: "Leaving and arriving",
      cefr: "A1",
      dominantMode: "produce",
      canDo: "Say how you travel and when you leave and arrive: De trein vertrekt om acht uur en komt om tien uur aan.",
      items: [
        { id: "nl-u19l3-rijden", type: "vocab", front: "rijden", reading: "rijden", meaning: "to drive (ride)", example: { jp: "Mijn moeder rijdt in een rode auto.", en: "My mother drives a red car." }, accept: ["ride", "go by car", "be driving"], drill: { jp: "Kun jij auto rijden", en: "Can you drive a car" }, hint: "RAY-den, and the final -en is often just -e. ik rijd (RAYT), jij rijdt — past reed, reden — perfect heeft or is gereden. For anything on wheels: de trein rijdt niet vandaag." },
        { id: "nl-u19l3-fietsen", type: "vocab", front: "fietsen", reading: "fietsen", meaning: "to cycle", example: { jp: "Ik fiets altijd naar het station.", en: "I always cycle to the station." }, accept: ["ride a bike", "bike", "go by bike"], drill: { jp: "Wij gaan vandaag fietsen", en: "We are going cycling today" }, hint: "FEET-sen — ie is 'ee'. From de fiets (u7). The Dutch default for any short trip. Perfect: heeft or is gefietst." },
        { id: "nl-u19l3-vliegen", type: "vocab", front: "vliegen", reading: "vliegen", meaning: "to fly", example: { jp: "Morgen vliegen we naar Spanje.", en: "Tomorrow we fly to Spain." }, accept: ["go by plane", "take a flight", "be flying"], drill: { jp: "Ik wil niet graag vliegen", en: "I'd rather not fly" }, hint: "VLEE-khen, throat g. Past vloog, vlogen — perfect is or heeft gevlogen. Het vliegtuig and het vliegveld are built on it; de vlieg is the insect." },
        { id: "nl-u19l3-vertrekken", type: "vocab", front: "vertrekken", reading: "vertrekken", meaning: "to leave (depart)", example: { jp: "De trein vertrekt om acht uur.", en: "The train leaves at eight." }, accept: ["depart", "set off", "pull out (train)"], drill: { jp: "Wanneer moeten we vertrekken", en: "When do we have to leave" }, hint: "ver-TREK-ken. ver- never splits off: de trein vertrekt. Past vertrok — perfect is vertrokken (with zijn). Het vertrek = the departure." },
        { id: "nl-u19l3-aankomen", type: "vocab", front: "aankomen", reading: "aankomen", meaning: "to arrive", example: { jp: "De trein komt om tien uur in Utrecht aan.", en: "The train arrives in Utrecht at ten." }, accept: ["reach (a place)", "get there", "get in (arrive)"], drill: { jp: "Wij willen vroeg aankomen", en: "We want to arrive early" }, hint: "AAN-koh-men. Separable: de trein komt om tien uur aan — after a modal, whole: we willen vroeg aankomen. Perfect: is aangekomen. Careful: aankomen also means to put on weight." },
        { id: "nl-u19l3-reizen", type: "vocab", front: "reizen", reading: "reizen", meaning: "to travel", example: { jp: "Ik reis graag met de trein.", en: "I like travelling by train." }, accept: ["make a trip", "go travelling", "journey", "go traveling"], drill: { jp: "Wij willen veel reizen", en: "We want to travel a lot" }, hint: "RAY-zen — ei is roughly 'ay', s says z. Past reisde — perfect heeft or is gereisd. De reis (coming in lesson 4) is the noun." },
        { id: "nl-u19l3-veilig", type: "vocab", front: "veilig", reading: "veilig", meaning: "safe", example: { jp: "Fietsen in Nederland is veilig.", en: "Cycling in the Netherlands is safe." }, accept: ["safe", "secure", "safely", "out of danger"], drill: { jp: "Rijd veilig naar huis", en: "Drive home safely" }, hint: "VAY-lukh — ei = 'ay', -ig = 'ukh'. -e form: een veilige weg. Opposite: onveilig." },
      ],
    },
    {
      id: "nl-u19l4",
      unit: 19,
      lesson: 4,
      title: "Trips and holidays",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Talk about a trip — where you are staying, what you are taking — and text that you are on your way: Ik ben onderweg!",
      items: [
        { id: "nl-u19l4-reis", type: "vocab", front: "de reis", reading: "dereis", meaning: "trip", example: { jp: "De reis naar Spanje is lang.", en: "The trip to Spain is long." }, accept: ["journey", "voyage", "tour"], drill: { jp: "Was de reis leuk", en: "Was the trip fun" }, hint: "RAYS. Plural: reizen (s → z). Goede reis! = Have a good trip! From reizen." },
        { id: "nl-u19l4-hotel", type: "vocab", front: "het hotel", reading: "hethotel", meaning: "hotel", example: { jp: "Op vakantie slapen we in een hotel.", en: "On holiday we sleep in a hotel." }, accept: ["hotels", "inn", "place to stay"], drill: { jp: "Het hotel is dichtbij", en: "The hotel is close by" }, hint: "hoh-TEL, stressed at the end as in English, with the h said. A het-word, plural hotels. Cheaper places to stay: het hostel, de camping." },
        { id: "nl-u19l4-koffer", type: "vocab", front: "de koffer", reading: "dekoffer", meaning: "suitcase", example: { jp: "Mijn koffer is groot en blauw.", en: "My suitcase is big and blue." }, accept: ["case (luggage)", "trunk", "suitcase"], drill: { jp: "Ik moet de koffer meenemen", en: "I have to take the suitcase with me" }, hint: "KOF-fer, short o. Plural: koffers. Je koffer pakken = to pack your case. A car's boot is also de kofferbak." },
        { id: "nl-u19l4-vliegveld", type: "vocab", front: "het vliegveld", reading: "hetvliegveld", meaning: "airport", example: { jp: "Ik ga met de trein naar het vliegveld.", en: "I am going to the airport by train." }, accept: ["airfield", "aerodrome", "air terminal"], drill: { jp: "Het vliegveld is ver", en: "The airport is far away" }, hint: "VLEEKH-velt: vlieg (fly) + veld (field) — the final d says t. A het-word, plural vliegvelden. Schiphol is the big one, a train ride from Amsterdam." },
        { id: "nl-u19l4-paspoort", type: "vocab", front: "het paspoort", reading: "hetpaspoort", meaning: "passport", example: { jp: "Je hebt een paspoort nodig voor de reis.", en: "You need a passport for the trip." }, accept: ["passports", "travel document", "ID for travel"], drill: { jp: "Ik moet het paspoort meenemen", en: "I have to take the passport with me" }, hint: "PAS-pohrt. A het-word, plural paspoorten. Inside the EU a Dutch ID card (de identiteitskaart, or just ID-kaart) is enough." },
        { id: "nl-u19l4-onderweg", type: "vocab", front: "onderweg", reading: "onderweg", meaning: "on the way", example: { jp: "Ik ben onderweg, ik ben er om drie uur.", en: "I am on my way, I will be there at three." }, accept: ["on my way", "en route", "underway"], drill: { jp: "Wij zijn nu onderweg naar Utrecht", en: "We are on our way to Utrecht now" }, hint: "on-der-WEKH, stressed at the end, throat g: onder + weg (way). Ik ben onderweg! is the standard text when you are running late — and the title of this unit." },
        { id: "nl-u19l4-voorzichtig", type: "vocab", front: "voorzichtig", reading: "voorzichtig", meaning: "careful", example: { jp: "Wees voorzichtig onderweg!", en: "Be careful on the way!" }, accept: ["careful", "cautious", "carefully", "with care"], drill: { jp: "Mijn vader rijdt heel voorzichtig", en: "My father drives very carefully" }, hint: "VOOR-zikh-tukh — ch and g both throaty. -e form: een voorzichtige man. Wees voorzichtig! = Be careful!" },
        { id: "nl-u87l1-vijftig", type: "vocab", front: "vijftig", reading: "vijftig", meaning: "fifty", example: { jp: "Een nacht in het hotel kost vijftig euro.", en: "A night in the hotel costs fifty euros." }, accept: ["50", "number fifty", "fifty of them"], drill: { jp: "Tot het vliegveld is het vijftig kilometer", en: "The airport is fifty kilometres away" }, hint: "VAYF-tukh. From here the tens are regular: vijftig, zestig (60), zeventig (70), negentig (90) — the unit + -tig. Turning fifty: Abraham zien (men) or Sara zien (women)." },
      ],
    },
  ],
};
