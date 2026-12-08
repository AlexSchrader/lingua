// IT Unit 23 — In viaggio: stazioni e aeroporti (slot: travel) — A2
// Deepens u18 (il treno, l'aereo, il biglietto, la valigia, prenotare): reading
// the departures board, the airport, the hotel and the return ticket, and boats.
// Station/airport nouns mostly come from the u14 motion verbs (partire → la
// partenza, arrivare → l'arrivo, uscire → l'uscita, tornare → il ritorno) — the
// hints say so. hotel stays FREE (u1); l'albergo is the Italian word for it.
// FREE: Rossi
export const IT_UNIT23 = {
  id: "it-u23",
  lang: "it",
  title: "In viaggio: stazioni e aeroporti",
  order: 23,
  stage: "a2",
  lessons: [
    {
      id: "it-u23l1",
      unit: 23,
      lesson: 1,
      title: "In stazione",
      cefr: "A2",
      dominantMode: "recognize",
      canDo: "Read a departures board — platform, timetable, delay, departure, arrival, connection — and find your train.",
      items: [
        { id: "it-u23l1-ilbinario", type: "vocab", front: "il binario", reading: "ilbinario", meaning: "platform", example: { jp: "Il treno per Roma parte dal binario tre.", en: "The train to Rome leaves from platform three." }, drill: { jp: "Il binario sette è lontano.", en: "Platform seven is far away." }, accept: ["track", "railway platform", "rail track"], hint: "\"bee-NA-ryo\" — literally the track (two rails, hence binary), but on the board it is your platform: binario 3. Masculine." },
        { id: "it-u23l1-lorario", type: "vocab", front: "l'orario", reading: "lorario", meaning: "timetable", example: { jp: "Guardo l'orario dei treni sul telefono.", en: "I check the train timetable on my phone." }, drill: { jp: "L'orario è sulla porta.", en: "The opening hours are on the door." }, accept: ["schedule", "opening hours", "times"], hint: "\"o-RA-ryo\" — from ora, hour. Also opening hours: l'orario del negozio. Masculine: un orario." },
        { id: "it-u23l1-ilritardo", type: "vocab", front: "il ritardo", reading: "ilritardo", meaning: "delay", example: { jp: "Il treno ha venti minuti di ritardo.", en: "The train is twenty minutes late." }, drill: { jp: "Il ritardo è di dieci minuti.", en: "The delay is ten minutes." }, accept: ["lateness", "hold-up", "being late"], hint: "\"ree-TAR-do\" — essere in ritardo = to be late: sono in ritardo! Masculine." },
        { id: "it-u23l1-lapartenza", type: "vocab", front: "la partenza", reading: "lapartenza", meaning: "departure", example: { jp: "La partenza è alle otto, ma devo essere in stazione alle sette e mezza.", en: "Departure is at eight, but I have to be at the station at half past seven." }, drill: { jp: "La partenza è domani mattina.", en: "Departure is tomorrow morning." }, accept: ["leaving", "setting off", "departure time"], hint: "\"par-TEN-tsa\" — from partire. On the board: PARTENZE = departures. Feminine." },
        { id: "it-u23l1-larrivo", type: "vocab", front: "l'arrivo", reading: "larrivo", meaning: "arrival", example: { jp: "L'arrivo a Milano è alle dieci e un quarto.", en: "Arrival in Milan is at a quarter past ten." }, drill: { jp: "Aspetto l'arrivo del treno.", en: "I'm waiting for the train to arrive." }, accept: ["arrivals", "coming", "arrival time"], hint: "\"ar-REE-vo\" — from arrivare. On the board: ARRIVI = arrivals. Masculine: un arrivo." },
        { id: "it-u23l1-lacoincidenza", type: "vocab", front: "la coincidenza", reading: "lacoincidenza", meaning: "connecting train", example: { jp: "A Bologna ho la coincidenza per Firenze.", en: "In Bologna I have my connection to Florence." }, drill: { jp: "La coincidenza parte dal binario due.", en: "The connecting train leaves from platform two." }, accept: ["connection", "coincidence", "transfer"], hint: "\"ko-een-chee-DEN-tsa\" — a coincidence AND, when travelling, the connection you change to. Feminine." },
      ],
    },
    {
      id: "it-u23l2",
      unit: 23,
      lesson: 2,
      title: "In aeroporto",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Get through an airport — your flight, passport, luggage and gate — and say when the plane takes off and lands.",
      items: [
        { id: "it-u23l2-ilvolo", type: "vocab", front: "il volo", reading: "ilvolo", meaning: "flight", example: { jp: "Il mio volo è in ritardo di un'ora.", en: "My flight is an hour late." }, drill: { jp: "Il volo per Parigi è pieno.", en: "The flight to Paris is full." }, accept: ["plane trip", "air trip", "flying"], hint: "\"VO-lo\" — from volare, to fly. Masculine." },
        { id: "it-u23l2-ilpassaporto", type: "vocab", front: "il passaporto", reading: "ilpassaporto", meaning: "passport", example: { jp: "Non trovo più il passaporto!", en: "I can't find my passport anywhere!" }, drill: { jp: "Il passaporto è nella borsa.", en: "The passport is in the bag." }, accept: ["passports", "travel document", "travel ID"], hint: "\"pas-sa-POR-to\" — hold the ss. Literally \"pass the port\". Masculine." },
        { id: "it-u23l2-ilbagaglio", type: "vocab", front: "il bagaglio", reading: "ilbagaglio", meaning: "luggage", example: { jp: "Ho solo il bagaglio a mano.", en: "I've only got hand luggage." }, drill: { jp: "Il bagaglio è troppo grande.", en: "The bag is too big." }, accept: ["baggage", "bags", "suitcases"], hint: "\"ba-GAL-lyo\" — gli is lly. Countable, unlike English: un bagaglio = one bag, i bagagli = the luggage. Bagaglio a mano = hand luggage." },
        { id: "it-u23l2-luscita", type: "vocab", front: "l'uscita", reading: "luscita", meaning: "exit", example: { jp: "Il volo per Londra parte dall'uscita dodici.", en: "The flight to London leaves from gate twelve." }, drill: { jp: "Non trovo l'uscita.", en: "I can't find the way out." }, accept: ["way out", "gate", "departure gate"], hint: "\"oo-SHEE-ta\" — sci is sh. From uscire. In a station it is the way out; in an airport, the gate. Feminine: un'uscita." },
        { id: "it-u23l2-atterrare", type: "vocab", front: "atterrare", reading: "atterrare", meaning: "to land", example: { jp: "L'aereo atterra a Roma alle nove e mezza.", en: "The plane lands in Rome at half past nine." }, drill: { jp: "L'aereo deve atterrare a Napoli.", en: "The plane has to land in Naples." }, accept: ["to touch down", "to come down", "to land a plane"], hint: "\"at-ter-RA-reh\" — a + terra: to come to earth. Hold tt and rr. Past with essere: siamo atterrati." },
        { id: "it-u23l2-decollare", type: "vocab", front: "decollare", reading: "decollare", meaning: "to take off", example: { jp: "Siamo decollati con un'ora di ritardo.", en: "We took off an hour late." }, drill: { jp: "L'aereo non può decollare con la neve.", en: "The plane can't take off in the snow." }, accept: ["to lift off", "to leave the ground", "to get airborne"], hint: "\"deh-kol-LA-reh\" — hold the ll. Past with essere: l'aereo è decollato. Il decollo = take-off." },
      ],
    },
    {
      id: "it-u23l3",
      unit: 23,
      lesson: 3,
      title: "In albergo",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Check into a hotel with a booking, buy a return ticket, and talk about tourists and guides.",
      items: [
        { id: "it-u23l3-lalbergo", type: "vocab", front: "l'albergo", reading: "lalbergo", meaning: "hotel", example: { jp: "L'albergo è vicino alla stazione e costa poco.", en: "The hotel is near the station and it's cheap." }, drill: { jp: "Abbiamo prenotato l'albergo a Firenze.", en: "We've booked the hotel in Florence." }, accept: ["inn", "guesthouse", "lodging"], hint: "\"al-BEHR-go\" — the Italian word for a hotel; hotel is used too. Masculine: un albergo." },
        { id: "it-u23l3-laprenotazione", type: "vocab", front: "la prenotazione", reading: "laprenotazione", meaning: "booking", example: { jp: "Buonasera, ho una prenotazione a nome Rossi.", en: "Good evening, I have a booking in the name of Rossi." }, drill: { jp: "La prenotazione è per due notti.", en: "The booking is for two nights." }, accept: ["reservation", "advance booking", "booking reference"], hint: "\"preh-no-tat-TSYO-neh\" — from prenotare. Every -zione noun is feminine: la stazione, la colazione." },
        { id: "it-u23l3-landata", type: "vocab", front: "l'andata", reading: "landata", meaning: "outward journey", example: { jp: "Un biglietto di andata e ritorno per Roma, per favore.", en: "A return ticket to Rome, please." }, drill: { jp: "L'andata è in treno.", en: "The way there is by train." }, accept: ["one way", "the way there", "outbound trip"], hint: "\"an-DA-ta\" — from andare. Solo andata = one way; andata e ritorno = a return ticket. Feminine: un'andata." },
        { id: "it-u23l3-ilritorno", type: "vocab", front: "il ritorno", reading: "ilritorno", meaning: "return trip", example: { jp: "Il ritorno è stato lungo: sei ore di treno.", en: "The trip back was long: six hours on the train." }, drill: { jp: "Il ritorno è domenica sera.", en: "The return trip is on Sunday evening." }, accept: ["return journey", "the way back", "coming back"], hint: "\"ree-TOR-no\" — from tornare. Bentornato! = welcome back. Masculine." },
        { id: "it-u23l3-ilturista", type: "vocab", front: "il turista", reading: "ilturista", meaning: "tourist", example: { jp: "In agosto Venezia è piena di turisti.", en: "In August Venice is full of tourists." }, drill: { jp: "Il turista cerca l'albergo.", en: "The tourist is looking for the hotel." }, accept: ["visitor", "sightseer", "tourists"], hint: "\"too-REE-sta\" — masculine but ending in -a: il turista, i turisti. A woman is la turista, le turiste." },
        { id: "it-u23l3-laguida", type: "vocab", front: "la guida", reading: "laguida", meaning: "guide", example: { jp: "La guida parla italiano e inglese.", en: "The guide speaks Italian and English." }, drill: { jp: "Compro la guida di Roma.", en: "I'm buying the guidebook to Rome." }, accept: ["tour guide", "guidebook", "driving"], hint: "\"GWEE-da\" — the person AND the book, and feminine even for a man. From guidare, so also driving: la guida a destra." },
      ],
    },
    {
      id: "it-u23l4",
      unit: 23,
      lesson: 4,
      title: "Per mare",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Get around by ship, ferry, coach or motorbike, and say you are crossing a sea, a street or a bridge.",
      items: [
        { id: "it-u23l4-lanave", type: "vocab", front: "la nave", reading: "lanave", meaning: "ship", example: { jp: "La nave per la Sicilia parte da Napoli la sera.", en: "The ship to Sicily leaves Naples in the evening." }, drill: { jp: "La nave è molto grande.", en: "The ship is very big." }, accept: ["boat", "vessel", "liner"], hint: "\"NA-veh\" — feminine despite the -e: la nave, le navi." },
        { id: "it-u23l4-iltraghetto", type: "vocab", front: "il traghetto", reading: "iltraghetto", meaning: "ferry", example: { jp: "Il traghetto arriva in Sicilia dopo dieci ore.", en: "The ferry gets to Sicily after ten hours." }, drill: { jp: "Prendiamo il traghetto domani.", en: "We're taking the ferry tomorrow." }, accept: ["ferryboat", "car ferry", "passenger ferry"], hint: "\"tra-GET-to\" — gh keeps the g hard, tt is held. From traghettare, to carry across. Masculine." },
        { id: "it-u23l4-ilporto", type: "vocab", front: "il porto", reading: "ilporto", meaning: "harbour", example: { jp: "Il porto di Napoli è pieno di navi.", en: "The port of Naples is full of ships." }, drill: { jp: "Il porto è vicino alla stazione.", en: "The harbour is near the station." }, accept: ["port", "harbor", "dock"], hint: "\"POR-to\" — open o. Don't mix it up with la porta (door) or porto, I carry (portare)." },
        { id: "it-u23l4-lamoto", type: "vocab", front: "la moto", reading: "lamoto", meaning: "motorbike", example: { jp: "Mio fratello va al lavoro in moto.", en: "My brother goes to work by motorbike." }, drill: { jp: "La moto di Luca è rossa.", en: "Luca's motorbike is red." }, accept: ["motorcycle", "motorbikes", "motor bike"], hint: "\"MO-to\" — short for la motocicletta, so it is feminine, ends in -o and never changes in the plural: le moto (like la foto)." },
        { id: "it-u23l4-ilpullman", type: "vocab", front: "il pullman", reading: "ilpullman", meaning: "coach", example: { jp: "Il pullman per l'aeroporto parte ogni venti minuti.", en: "The coach to the airport leaves every twenty minutes." }, drill: { jp: "Il pullman è pieno di turisti.", en: "The coach is full of tourists." }, accept: ["tour bus", "long-distance bus", "intercity bus"], hint: "\"POOL-man\" — an English loan said the Italian way. A coach between cities or for a tour; l'autobus runs inside the city. Masculine." },
        { id: "it-u23l4-attraversare", type: "vocab", front: "attraversare", reading: "attraversare", meaning: "to cross", example: { jp: "Per andare in Sicilia attraversiamo il mare in traghetto.", en: "To get to Sicily we cross the sea by ferry." }, drill: { jp: "Devi attraversare la strada qui.", en: "You have to cross the road here." }, accept: ["to go across", "to cross over", "to get across"], hint: "\"at-tra-ver-SA-reh\" — attraverso = across, through. You cross a street, a bridge, a sea: attraversare il ponte." },
      ],
    },
  ],
};
