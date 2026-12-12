// IT Unit 18 — In viaggio (slot: coverage-4) — A1
// Transport, tickets and trips, holiday places, and booking/driving/waiting —
// none of which any other A1 unit carries (u7 has only la stazione).
// Relies on: u7 places + directions, u13 prepositions (in treno, al mare),
// u14 passato prossimo (ho prenotato), u16 money, u17 presto/sempre.
// Hints teach the article-less "in + transport" pattern (in treno, in aereo);
// drills keep the article so the front stays whole (§5).
// FREE: Como
export const IT_UNIT18 = {
  id: "it-u18",
  lang: "it",
  title: "In viaggio",
  order: 18,
  stage: "a1",
  lessons: [
    {
      id: "it-u18l1",
      unit: 18,
      lesson: 1,
      title: "Treno, autobus, aereo",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Name the ways of getting around — train, bus, car, bike, plane, metro — and say how you travel.",
      items: [
        { id: "it-u18l1-iltreno", type: "vocab", front: "il treno", reading: "iltreno", meaning: "train", example: { jp: "Vado a Roma in treno.", en: "I'm going to Rome by train." }, drill: { jp: "Il treno parte alle otto", en: "The train leaves at eight" }, accept: ["trains", "rail", "railway train"], hint: "\"TREH-noh\" — by train is in treno, with no article. Same with in macchina, in aereo." },
        { id: "it-u18l1-lautobus", type: "vocab", front: "l'autobus", reading: "lautobus", meaning: "bus", example: { jp: "Prendo l'autobus per andare a scuola.", en: "I take the bus to get to school." }, drill: { jp: "L'autobus arriva tra dieci minuti", en: "The bus arrives in ten minutes" }, accept: ["buses", "city bus", "public bus"], hint: "\"LOW-toh-boos\" — stress on the first syllable, and the plural is the same: gli autobus. Masculine: un autobus." },
        { id: "it-u18l1-lamacchina", type: "vocab", front: "la macchina", reading: "lamacchina", meaning: "car", example: { jp: "La macchina di Paolo è rossa e veloce.", en: "Paolo's car is red and fast." }, drill: { jp: "Compro la macchina nuova", en: "I'm buying the new car" }, accept: ["automobile", "auto", "cars"], hint: "\"MAHK-kee-na\" — stress on the FIRST syllable. It also means machine: la macchina del caffè." },
        { id: "it-u18l1-labicicletta", type: "vocab", front: "la bicicletta", reading: "labicicletta", meaning: "bicycle", example: { jp: "Vado al lavoro in bicicletta.", en: "I go to work by bike." }, drill: { jp: "La bicicletta è vecchia ma buona", en: "The bicycle is old but good" }, accept: ["bike", "cycle", "push bike"], hint: "\"bee-chee-KLET-ta\" — ci is chee. Everyone shortens it to la bici." },
        { id: "it-u18l1-laereo", type: "vocab", front: "l'aereo", reading: "laereo", meaning: "plane", example: { jp: "L'aereo per Londra parte alle sei.", en: "The plane to London leaves at six." }, drill: { jp: "Prendo l'aereo domani", en: "I'm taking the plane tomorrow" }, accept: ["airplane", "aeroplane", "aircraft"], hint: "\"lah-EH-reh-oh\" — four vowels, say every one. Masculine: un aereo. By plane = in aereo." },
        { id: "it-u18l1-lametropolitana", type: "vocab", front: "la metropolitana", reading: "lametropolitana", meaning: "underground", example: { jp: "A Milano prendo sempre la metropolitana.", en: "In Milan I always take the underground." }, drill: { jp: "La metropolitana è molto veloce", en: "The underground is very fast" }, accept: ["subway", "metro", "tube"], hint: "\"meh-troh-poh-lee-TAH-na\" — stress on TA. In speech it is almost always la metro." },
      ],
    },
    {
      id: "it-u18l2",
      unit: 18,
      lesson: 2,
      title: "Il biglietto",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Plan a trip — buy a ticket, get to the airport, pack a suitcase, go on holiday.",
      items: [
        { id: "it-u18l2-ilbiglietto", type: "vocab", front: "il biglietto", reading: "ilbiglietto", meaning: "ticket", example: { jp: "Compro il biglietto alla stazione.", en: "I buy the ticket at the station." }, drill: { jp: "Il biglietto costa venti euro", en: "The ticket costs twenty euros" }, accept: ["tickets", "fare", "pass"], hint: "\"bee-LYET-toh\" — gli is lly. Also a short note or card: un biglietto di auguri." },
        { id: "it-u18l2-ilviaggio", type: "vocab", front: "il viaggio", reading: "ilviaggio", meaning: "journey", example: { jp: "Il viaggio da Roma a Milano è lungo.", en: "The journey from Rome to Milan is long." }, drill: { jp: "Il viaggio comincia domani", en: "The journey starts tomorrow" }, accept: ["trip", "voyage", "journeys"], hint: "\"VYAHD-joh\" — the i is silent, it only softens the gg. Buon viaggio! = Have a good trip!" },
        { id: "it-u18l2-viaggiare", type: "vocab", front: "viaggiare", reading: "viaggiare", meaning: "to travel", example: { jp: "Mi piace viaggiare in treno.", en: "I like travelling by train." }, drill: { jp: "Voglio viaggiare in Italia", en: "I want to travel in Italy" }, accept: ["go travelling", "tour", "make a trip", "go traveling"], hint: "\"vyahd-JAH-reh\" — the verb of il viaggio. Viaggio, viaggi, viaggia: the i never doubles." },
        { id: "it-u18l2-laeroporto", type: "vocab", front: "l'aeroporto", reading: "laeroporto", meaning: "airport", example: { jp: "L'aeroporto è lontano dalla città.", en: "The airport is far from the city." }, drill: { jp: "L'aeroporto di Roma è enorme", en: "Rome's airport is enormous" }, accept: ["airfield", "airports", "air terminal"], hint: "\"lah-eh-roh-POR-toh\" — aereo + porto, the plane's port. Masculine: un aeroporto." },
        { id: "it-u18l2-lavaligia", type: "vocab", front: "la valigia", reading: "lavaligia", meaning: "suitcase", example: { jp: "Domani parto, oggi faccio la valigia.", en: "I leave tomorrow, today I'm packing my suitcase." }, drill: { jp: "La valigia nera è di Sara", en: "The black suitcase is Sara's" }, accept: ["case", "travel bag", "luggage case"], hint: "\"va-LEE-ja\" — gi is j. Fare la valigia = to pack (literally \"to make the suitcase\")." },
        { id: "it-u18l2-lavacanza", type: "vocab", front: "la vacanza", reading: "lavacanza", meaning: "holiday", example: { jp: "In agosto vado in vacanza.", en: "In August I go on holiday." }, drill: { jp: "La vacanza comincia sabato", en: "The holiday starts on Saturday" }, accept: ["vacation", "holidays", "break"], hint: "\"va-KAHN-tsa\" — z is ts. Often plural, le vacanze; in vacanza = on holiday." },
      ],
    },
    {
      id: "it-u18l3",
      unit: 18,
      lesson: 3,
      title: "Mare o montagna?",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Name the places people go on holiday — the sea, the mountains, a lake, a river, the beach, the countryside.",
      items: [
        { id: "it-u18l3-ilmare", type: "vocab", front: "il mare", reading: "ilmare", meaning: "sea", example: { jp: "In estate andiamo al mare.", en: "In summer we go to the seaside." }, drill: { jp: "Oggi il mare è molto bello", en: "Today the sea is very beautiful" }, accept: ["seaside", "open sea", "seas"], hint: "\"MAH-reh\" — masculine. Al mare = at or to the seaside, the classic Italian August." },
        { id: "it-u18l3-lamontagna", type: "vocab", front: "la montagna", reading: "lamontagna", meaning: "mountain", example: { jp: "In inverno andiamo in montagna.", en: "In winter we go to the mountains." }, drill: { jp: "La montagna è alta e bianca", en: "The mountain is high and white" }, accept: ["mountains", "hills", "mount"], hint: "\"mon-TAH-nya\" — gn is ny. In montagna = in or to the mountains." },
        { id: "it-u18l3-illago", type: "vocab", front: "il lago", reading: "illago", meaning: "lake", example: { jp: "Il lago di Como è famoso.", en: "Lake Como is famous." }, drill: { jp: "Il lago è vicino alla casa", en: "The lake is near the house" }, accept: ["lakes", "loch", "freshwater lake"], hint: "\"LAH-goh\" — plural i laghi: the h keeps the g hard." },
        { id: "it-u18l3-ilfiume", type: "vocab", front: "il fiume", reading: "ilfiume", meaning: "river", example: { jp: "A Firenze c'è un fiume molto bello.", en: "In Florence there's a very beautiful river." }, drill: { jp: "Il fiume è molto lungo", en: "The river is very long" }, accept: ["rivers", "waterway", "big river"], hint: "\"FYOO-meh\" — fi + u glide together. Rome's fiume is the Tevere, the Tiber." },
        { id: "it-u18l3-laspiaggia", type: "vocab", front: "la spiaggia", reading: "laspiaggia", meaning: "beach", example: { jp: "La spiaggia è piena di persone.", en: "The beach is full of people." }, drill: { jp: "La spiaggia è vicino all'hotel", en: "The beach is near the hotel" }, accept: ["shore", "seashore", "beaches"], hint: "\"SPYAHD-ja\" — the i only softens the gg. In spiaggia = at the beach." },
        { id: "it-u18l3-lacampagna", type: "vocab", front: "la campagna", reading: "lacampagna", meaning: "countryside", example: { jp: "I nonni abitano in campagna.", en: "The grandparents live in the country." }, drill: { jp: "La campagna è verde in primavera", en: "The countryside is green in spring" }, accept: ["country", "farmland", "rural area"], hint: "\"kam-PAH-nya\" — gn is ny. In campagna = in the country. It also means a campaign." },
      ],
    },
    {
      id: "it-u18l4",
      unit: 18,
      lesson: 4,
      title: "Prenotare",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Book a seat, drive, wait for the bus, read a map and get off at the right stop.",
      items: [
        { id: "it-u18l4-prenotare", type: "vocab", front: "prenotare", reading: "prenotare", meaning: "to reserve", example: { jp: "Ho prenotato un tavolo al ristorante.", en: "I've booked a table at the restaurant." }, drill: { jp: "Devo prenotare il biglietto", en: "I have to book the ticket" }, accept: ["book", "make a reservation", "book ahead"], hint: "\"preh-noh-TAH-reh\" — a table, a room, a ticket. La prenotazione = the booking." },
        { id: "it-u18l4-guidare", type: "vocab", front: "guidare", reading: "guidare", meaning: "to drive", example: { jp: "Paolo guida molto bene.", en: "Paolo drives very well." }, drill: { jp: "Non posso guidare oggi", en: "I can't drive today" }, accept: ["steer", "drive a car", "go by car"], hint: "\"gwee-DAH-reh\" — gu before a vowel is gw. It also means to guide or to lead." },
        { id: "it-u18l4-aspettare", type: "vocab", front: "aspettare", reading: "aspettare", meaning: "to wait", example: { jp: "Aspetto l'autobus da venti minuti.", en: "I've been waiting for the bus for twenty minutes." }, drill: { jp: "Devo aspettare il treno", en: "I have to wait for the train" }, accept: ["wait for", "await", "hang on"], hint: "\"ah-spet-TAH-reh\" — no word for \"for\": aspetto Marco = I'm waiting for Marco." },
        { id: "it-u18l4-lamappa", type: "vocab", front: "la mappa", reading: "lamappa", meaning: "map", example: { jp: "Guardo la mappa della città.", en: "I'm looking at the map of the city." }, drill: { jp: "La mappa è nella borsa", en: "The map is in the bag" }, accept: ["street map", "chart", "maps"], hint: "\"MAHP-pa\" — hold the pp. For a town plan Italians also say la cartina." },
        { id: "it-u18l4-ilposto", type: "vocab", front: "il posto", reading: "ilposto", meaning: "seat", example: { jp: "Ho prenotato due posti sul treno.", en: "I've booked two seats on the train." }, drill: { jp: "Il posto è vicino alla porta", en: "The seat is near the door" }, accept: ["place", "spot", "space"], hint: "\"POS-toh\" — a seat, and also a place: un bel posto = a lovely place." },
        { id: "it-u18l4-lafermata", type: "vocab", front: "la fermata", reading: "lafermata", meaning: "stop", example: { jp: "Scendo alla fermata del museo.", en: "I get off at the museum stop." }, drill: { jp: "La fermata è vicino alla stazione", en: "The stop is near the station" }, accept: ["bus stop", "stops", "tram stop"], hint: "\"fer-MAH-ta\" — the bus or tram stop, from fermare (to stop). A station for trains is la stazione." },
      ],
    },
  ],
};
