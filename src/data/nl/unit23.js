// NL Unit 23 — Op reis ("Travelling") — A2
// Slot u23. Theme fixed by the A2 allocation: travel and lodging.
// Conventions: nl/unit1.js.
//
// A1 (u19) already carded het hotel, de koffer, het paspoort, het vliegveld,
// overstappen, de vertraging, de reis and het kaartje, and u9 carded de vakantie
// — all used freely here, none re-carded. This unit adds booking, packing,
// borders, the road and being a tourist.
// `boeken` (to book) is spelled like de boeken, the plural of het boek (u20):
// two lexemes, one string — the hint says so.
// `de kaart` (map) is the base noun; het kaartje (ticket, u19) is its
// lexicalised diminutive and a separate card (rule 1).
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT23 = {
  id: "nl-u23",
  lang: "nl",
  title: "Op reis",
  order: 23,
  stage: "a2",
  lessons: [
    {
      id: "nl-u23l1",
      unit: 23,
      lesson: 1,
      title: "Booking a place to stay",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Book a room or a pitch and check in: Ik wil graag een kamer reserveren. Waar is de receptie?",
      items: [
        { id: "nl-u23l1-boeken", type: "vocab", front: "boeken", reading: "boeken", meaning: "to book (a trip)", example: { jp: "Ik boek een hotel in Rotterdam voor drie nachten.", en: "I'm booking a hotel in Rotterdam for three nights." }, accept: ["book", "make a booking", "reserve (a trip)"], drill: { jp: "Wij willen een reis boeken.", en: "We want to book a trip." }, hint: "BOO-ken. Weak: boekte, heeft geboekt. Spelled exactly like de boeken (the books, plural of het boek, u20) — one is a verb, one a noun. Online boeken = to book online." },
        { id: "nl-u23l1-reserveren", type: "vocab", front: "reserveren", reading: "reserveren", meaning: "to reserve (a table or room)", example: { jp: "Ik wil graag een tafel voor vier reserveren.", en: "I'd like to reserve a table for four." }, accept: ["reserve", "book (a table)", "make a reservation"], drill: { jp: "Moet ik een kamer reserveren", en: "Do I have to reserve a room?" }, hint: "ray-ser-VAY-ren, stress on vee. Weak: reserveerde, heeft gereserveerd. De reservering = the reservation. A whole trip you boeken; a table you reserveren." },
        { id: "nl-u23l1-receptie", type: "vocab", front: "de receptie", reading: "dereceptie", meaning: "reception (desk)", example: { jp: "Bij de receptie krijg je de sleutel van de kamer.", en: "At reception you get the key to the room." }, accept: ["front desk", "reception desk", "hotel reception"], drill: { jp: "Waar is de receptie", en: "Where is reception?" }, hint: "ray-SEP-sie: -tie says 'see'. Plural: recepties. Also a reception, the party: een receptie na de bruiloft." },
        { id: "nl-u23l1-sleutel", type: "vocab", front: "de sleutel", reading: "desleutel", meaning: "key", example: { jp: "Ik kan de sleutel van mijn huis niet vinden.", en: "I can't find my house key." }, accept: ["keys", "door key", "room key"], drill: { jp: "De sleutel ligt op tafel.", en: "The key is on the table." }, hint: "SLEU-tel, eu as in leuk. Plural: sleutels. De sleutelbos = bunch of keys. Something flat lies: de sleutel ligt op tafel (liggen, u16)." },
        { id: "nl-u23l1-camping", type: "vocab", front: "de camping", reading: "decamping", meaning: "campsite", example: { jp: "In de zomer gaan we met de tent naar een camping in Frankrijk.", en: "In summer we take the tent to a campsite in France." }, accept: ["campground", "camping site", "caravan park"], drill: { jp: "De camping is vol.", en: "The campsite is full." }, hint: "KEM-ping, said the English way — but it means the PLACE, not the activity: Ik ga naar de camping. Plural: campings. Kamperen = to camp." },
        { id: "nl-u23l1-tent", type: "vocab", front: "de tent", reading: "detent", meaning: "tent", example: { jp: "Het regent en de tent is helemaal nat.", en: "It's raining and the tent is completely wet." }, accept: ["tents", "small tent", "camping tent"], drill: { jp: "Wij slapen in de tent.", en: "We sleep in the tent." }, hint: "TENT, as in English. Plural: tenten. Een tent opzetten = to put up a tent. Informally de tent is also 'the place' — a café or a club." },
      ],
    },
    {
      id: "nl-u23l2",
      unit: 23,
      lesson: 2,
      title: "Packing and crossing borders",
      cefr: "A2",
      dominantMode: "produce",
      canDo: "Pack for a trip and get through customs: Ik pak mijn koffer in. Bij de douane laat ik mijn paspoort zien.",
      items: [
        { id: "nl-u23l2-inpakken", type: "vocab", front: "inpakken", reading: "inpakken", meaning: "to pack (a bag)", example: { jp: "Morgen gaan we op vakantie, dus vandaag pak ik de koffer in.", en: "Tomorrow we go on holiday, so today I'm packing the suitcase." }, accept: ["pack", "pack up", "wrap up", "wrap (a present)"], drill: { jp: "Ik moet nog inpakken.", en: "I still have to pack." }, hint: "IN-pak-ken. Separable: ik pak de koffer in — perfect heeft ingepakt. Also to gift-wrap: een cadeau inpakken. Opposite: uitpakken (unpack)." },
        { id: "nl-u23l2-bagage", type: "vocab", front: "de bagage", reading: "debagage", meaning: "luggage", example: { jp: "Mijn bagage is nog niet op het vliegveld.", en: "My luggage isn't at the airport yet." }, accept: ["baggage", "bags (luggage)", "suitcases"], drill: { jp: "Wij zoeken de bagage nog.", en: "We are still looking for the luggage." }, hint: "baa-KHAA-zhe: the first g is the Dutch throat g, the second is French, like the s in 'pleasure'. Uncountable, no plural. Handbagage = hand luggage." },
        { id: "nl-u23l2-rugzak", type: "vocab", front: "de rugzak", reading: "derugzak", meaning: "backpack", example: { jp: "Ik neem een rugzak mee, geen koffer.", en: "I'm taking a backpack, not a suitcase." }, accept: ["rucksack", "daypack", "knapsack"], drill: { jp: "Wat zit in de rugzak", en: "What's in the backpack?" }, hint: "RUKH-zak: de rug (back, u11) + de zak (sack); the g of rug says kh. Plural: rugzakken." },
        { id: "nl-u23l2-grens", type: "vocab", front: "de grens", reading: "degrens", meaning: "border", example: { jp: "Wij wonen dichtbij de grens met België.", en: "We live near the border with Belgium." }, accept: ["frontier", "boundary", "limit"], drill: { jp: "De grens is niet ver.", en: "The border isn't far." }, hint: "KHRENS, throat g. Plural: grenzen. Inside the EU you usually cross de grens without stopping. Also a limit: Er is een grens! = There are limits!" },
        { id: "nl-u23l2-douane", type: "vocab", front: "de douane", reading: "dedouane", meaning: "customs", example: { jp: "Bij de douane kijken ze in mijn koffer.", en: "At customs they look in my suitcase." }, accept: ["customs officers", "customs check", "border control"], drill: { jp: "De douane wil het paspoort zien.", en: "Customs want to see the passport." }, hint: "doo-AA-ne — French spelling, ou says oo. No plural. De douanier = the customs officer." },
        { id: "nl-u23l2-buitenland", type: "vocab", front: "het buitenland", reading: "hetbuitenland", meaning: "abroad (foreign countries)", example: { jp: "Wij gaan dit jaar niet naar het buitenland, maar blijven thuis.", en: "This year we aren't going abroad; we're staying at home." }, accept: ["foreign countries", "overseas", "other countries"], drill: { jp: "Sanne werkt nu in het buitenland.", en: "Sanne works abroad now." }, hint: "BUI-ten-lant: buiten (outside) + het land (u3). A het-word with no plural. Naar het buitenland = (to go) abroad; in het buitenland = abroad. De buitenlander = foreigner." },
      ],
    },
    {
      id: "nl-u23l3",
      unit: 23,
      lesson: 3,
      title: "On the road",
      cefr: "A2",
      dominantMode: "recognize",
      canDo: "Follow travel talk about flights, taxis, boats and traffic: Onze vlucht heeft vertraging. Ik sta in de file.",
      items: [
        { id: "nl-u23l3-vlucht", type: "vocab", front: "de vlucht", reading: "devlucht", meaning: "flight", example: { jp: "Onze vlucht naar Rome heeft twee uur vertraging.", en: "Our flight to Rome is two hours late." }, accept: ["flights", "plane journey", "air trip"], drill: { jp: "De vlucht vertrekt om acht uur.", en: "The flight leaves at eight." }, hint: "VLUKHT, throat ch. Plural: vluchten. From vliegen (u19). Also an escape: op de vlucht = on the run." },
        { id: "nl-u23l3-taxi", type: "vocab", front: "de taxi", reading: "detaxi", meaning: "taxi", example: { jp: "Het is laat, dus we nemen een taxi naar het hotel.", en: "It's late, so we take a taxi to the hotel." }, accept: ["cab", "taxicab", "taxis"], drill: { jp: "De taxi staat voor het huis.", en: "The taxi is waiting in front of the house." }, hint: "TAK-sie. Plural: taxi's (apostrophe-s after a final vowel). Een taxi nemen = to take a taxi. They are expensive here, so most people take the train." },
        { id: "nl-u23l3-boot", type: "vocab", front: "de boot", reading: "deboot", meaning: "boat", example: { jp: "In Amsterdam gaan veel toeristen met de boot over de gracht.", en: "In Amsterdam a lot of tourists take a boat along the canals." }, accept: ["boats", "ferry (boat)", "ship (small)"], drill: { jp: "Wij nemen de boot naar Engeland.", en: "We are taking the boat to England." }, hint: "BOOT, long oo — not English 'boot'. Plural: boten. Met de boot = by boat. Varen = to sail, go by boat; het schip is a big ship." },
        { id: "nl-u23l3-weg", type: "vocab", front: "de weg", reading: "deweg", meaning: "road (way)", example: { jp: "Weet u de weg naar het station?", en: "Do you know the way to the station?" }, accept: ["way", "route", "path"], drill: { jp: "De weg is nat en druk.", en: "The road is wet and busy." }, hint: "WEKH, final g says kh. Plural: wegen. Both the road and the way: de weg vragen = to ask the way. Weg without an article means 'away, gone': mijn fiets is weg!" },
        { id: "nl-u23l3-file", type: "vocab", front: "de file", reading: "defile", meaning: "traffic jam", example: { jp: "Ik ben laat, want ik sta al een uur in de file.", en: "I'm late, because I've been stuck in a traffic jam for an hour." }, accept: ["tailback", "jam (traffic)", "queue of traffic"], drill: { jp: "De file is heel lang.", en: "The traffic jam is very long." }, hint: "FIE-le — not English 'file'! Plural: files. In de file staan = to be stuck in traffic. The radio reads out the files every morning." },
        { id: "nl-u23l3-richting", type: "vocab", front: "de richting", reading: "derichting", meaning: "direction", example: { jp: "Deze trein gaat in de richting van Utrecht.", en: "This train goes in the direction of Utrecht." }, accept: ["way (direction)", "heading", "course (direction)"], drill: { jp: "Wij rijden in de richting van Rotterdam.", en: "We are driving towards Rotterdam." }, hint: "RIKH-ting. Plural: richtingen. In de richting van = towards. Ik heb geen gevoel voor richting = I have no sense of direction." },
      ],
    },
    {
      id: "nl-u23l4",
      unit: 23,
      lesson: 4,
      title: "Being a tourist",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Find your way as a tourist: Op de kaart zie je waar het museum is. Ik verdwaal altijd.",
      items: [
        { id: "nl-u23l4-toerist", type: "vocab", front: "de toerist", reading: "detoerist", meaning: "tourist", example: { jp: "In de zomer zijn er heel veel toeristen in Amsterdam.", en: "In summer there are a great many tourists in Amsterdam." }, accept: ["tourists", "holidaymaker", "visitor (tourist)"], drill: { jp: "De toerist zoekt het museum.", en: "The tourist is looking for the museum." }, hint: "toe-RIST, oe says oo, stress on rist. Plural: toeristen. Toeristisch = touristy. De VVV is the Dutch tourist office." },
        { id: "nl-u23l4-kaart", type: "vocab", front: "de kaart", reading: "dekaart", meaning: "map", example: { jp: "Op de kaart zie je waar het museum is.", en: "On the map you can see where the museum is." }, accept: ["city map", "chart", "card"], drill: { jp: "Mag ik de kaart zien", en: "May I see the map?" }, hint: "KAART, long aa. Plural: kaarten. A map, but also a card (een verjaardagskaart) and in a café the menu. Het kaartje (u19), the little card, is a ticket." },
        { id: "nl-u23l4-verdwalen", type: "vocab", front: "verdwalen", reading: "verdwalen", meaning: "to get lost", example: { jp: "In een vreemde stad verdwaal ik altijd.", en: "In a strange city I always get lost." }, accept: ["lose your way", "go astray", "be lost"], drill: { jp: "Je kunt hier niet verdwalen.", en: "You can't get lost here." }, hint: "ver-DWAA-len, stress on dwaa. Weak, with zijn: ik ben verdwaald = I'm lost. Only for people; a lost THING is kwijt." },
        { id: "nl-u23l4-gids", type: "vocab", front: "de gids", reading: "degids", meaning: "guide (person or book)", example: { jp: "De gids spreekt Engels en Nederlands.", en: "The guide speaks English and Dutch." }, accept: ["tour guide", "guidebook", "travel guide"], drill: { jp: "Ik vind de gids heel aardig.", en: "I think the guide is very kind." }, hint: "KHITS: throat g, and the final -ds says ts. Plural: gidsen. Both the person and the guidebook. Een rondleiding met een gids = a guided tour." },
        { id: "nl-u23l4-uitzicht", type: "vocab", front: "het uitzicht", reading: "hetuitzicht", meaning: "view", example: { jp: "Onze kamer heeft een mooi uitzicht op de gracht.", en: "Our room has a lovely view of the canal." }, accept: ["panorama", "outlook (view)", "sight (view)"], drill: { jp: "Het uitzicht is heel mooi.", en: "The view is very beautiful." }, hint: "UIT-zikht: uit + het zicht (sight). Plural: uitzichten. Uitzicht op = view of. Only a view you look at — a view meaning an opinion is een mening." },
        { id: "nl-u23l4-foto", type: "vocab", front: "de foto", reading: "defoto", meaning: "photo", example: { jp: "Toeristen maken veel foto's van de grachten.", en: "Tourists take a lot of photos of the canals." }, accept: ["photograph", "picture (photo)", "snapshot"], drill: { jp: "Ik vind de foto leuk.", en: "I like the photo." }, hint: "FOO-too. Plural: foto's (apostrophe-s after a vowel). Een foto maken = to take a photo — maken, not nemen." },
      ],
    },
  ],
};
