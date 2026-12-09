// NL Unit 16 — Thuis ("At home") — A1
// Slot u16, coverage strand ("Vocabulary 2"). Theme fixed by the A1 allocation:
// the home. Conventions are declared in nl/unit1.js and bind every unit.
//
// `de bank` is carded here as SOFA, the allocation's call (the commoner home
// sense); the money bank lives in its hint. Lesson 3 carries the place words
// op / onder / naast / achter, which no earlier slot owns, and lesson 4 the
// positional verbs zitten / liggen / staan: Dutch chooses the verb by the thing's
// shape (shoes and bikes STAND, glasses and books LIE), and an English speaker
// will otherwise say "is" for all three.
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT16 = {
  id: "nl-u16",
  lang: "nl",
  title: "Thuis",
  order: 16,
  stage: "a1",
  lessons: [
    {
      id: "nl-u16l1",
      unit: 16,
      lesson: 1,
      title: "Rooms",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Name the rooms of a house — and find the wc — and say who is where: Mijn moeder is in de keuken, ik ben thuis.",
      items: [
        { id: "nl-u16l1-kamer", type: "vocab", front: "de kamer", reading: "dekamer", meaning: "room", example: { jp: "Mijn kamer is klein, maar ik woon er graag.", en: "My room is small, but I like living there." }, accept: ["rooms", "chamber", "rented room"], drill: { jp: "De kamer is klein maar mooi", en: "The room is small but nice" }, hint: "KAA-mer, long aa. Plural: kamers. Any room — and a student's rented room is also just een kamer. Every room in this lesson is a compound of it." },
        { id: "nl-u16l1-keuken", type: "vocab", front: "de keuken", reading: "dekeuken", meaning: "kitchen", example: { jp: "Mijn vader maakt soep in de keuken.", en: "My father is making soup in the kitchen." }, accept: ["kitchens", "cuisine", "kitchen area"], drill: { jp: "De keuken is groot en nieuw", en: "The kitchen is big and new" }, hint: "KEU-ken: eu has no English twin — round your lips as for 'oo' and say 'ay'. Plural: keukens. Also 'cuisine': de Nederlandse keuken." },
        { id: "nl-u16l1-woonkamer", type: "vocab", front: "de woonkamer", reading: "dewoonkamer", meaning: "living room", example: { jp: "We drinken koffie in de woonkamer.", en: "We drink coffee in the living room." }, accept: ["lounge", "sitting room", "front room"], drill: { jp: "Is de woonkamer groot", en: "Is the living room big" }, hint: "WOHN-kaa-mer: woon (from wonen, u3) + kamer — the room you live in. Plural: woonkamers. Dutch living rooms are known for big windows and open curtains." },
        { id: "nl-u16l1-slaapkamer", type: "vocab", front: "de slaapkamer", reading: "deslaapkamer", meaning: "bedroom", example: { jp: "Het huis heeft drie slaapkamers.", en: "The house has three bedrooms." }, accept: ["bedrooms", "sleeping room", "bedchamber"], drill: { jp: "De slaapkamer is koud", en: "The bedroom is cold" }, hint: "SLAAP-kaa-mer: slaap (from slapen, lesson 4) + kamer. Plural: slaapkamers. Een huis met twee slaapkamers is how a home's size is usually given." },
        { id: "nl-u16l1-badkamer", type: "vocab", front: "de badkamer", reading: "debadkamer", meaning: "bathroom", example: { jp: "Onze badkamer is klein maar nieuw.", en: "Our bathroom is small but new." }, accept: ["bathrooms", "washroom", "shower room"], drill: { jp: "Waar is de badkamer", en: "Where is the bathroom" }, hint: "BAT-kaa-mer — the d says t. bad = bath. In a Dutch home the toilet is usually a separate little room: de wc (way-SAY). Looking for the loo, ask Waar is de wc?" },
        { id: "nl-u16l1-thuis", type: "vocab", front: "thuis", reading: "thuis", meaning: "at home", example: { jp: "Vandaag werk ik thuis.", en: "Today I am working from home." }, accept: ["home (at home)", "in the house", "at my place"], drill: { jp: "Is Sanne nu thuis", en: "Is Sanne home now" }, hint: "TUYS — ui again, and the h is silent-ish. thuis is WHERE you are: ik ben thuis. Going home is naar huis: ik ga naar huis. Ben je thuis? is the classic text message." },
        { id: "nl-u16l1-dak", type: "vocab", front: "het dak", reading: "hetdak", meaning: "roof", example: { jp: "Het huis heeft een rood dak.", en: "The house has a red roof." }, accept: ["roof", "rooftop", "roofing"], drill: { jp: "Er is sneeuw op het dak", en: "There is snow on the roof" }, hint: "Short a: dak. A het-word; plural daken. Onder dak = under a roof, with a place to stay." },
        { id: "nl-u16l1-wc", type: "vocab", front: "de wc", reading: "dewc", meaning: "toilet", example: { jp: "Waar is de wc? — Naast de badkamer.", en: "Where is the toilet? — Next to the bathroom." }, accept: ["loo", "restroom", "lavatory", "WC"], drill: { jp: "Is de wc hier", en: "Is the toilet here" }, hint: "way-SAY — the letters W and C said the Dutch way. A de-word; plural wc's. In a Dutch house it is its own little room, not in the badkamer. Politer in a restaurant: het toilet." },
      ],
    },
    {
      id: "nl-u16l2",
      unit: 16,
      lesson: 2,
      title: "Furniture and lights",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Name the furniture in a room, say what it is like — De bank is oud, maar de tafel is nieuw — and turn a lamp on or off.",
      items: [
        { id: "nl-u16l2-tafel", type: "vocab", front: "de tafel", reading: "detafel", meaning: "table", example: { jp: "We eten in de keuken, want de tafel is groot.", en: "We eat in the kitchen, because the table is big." }, accept: ["tables", "kitchen table", "dining table"], drill: { jp: "Het brood ligt op de tafel", en: "The bread is on the table" }, hint: "TAA-fel, long aa. Plural: tafels. Aan tafel! = Dinner is ready, come to the table." },
        { id: "nl-u16l2-stoel", type: "vocab", front: "de stoel", reading: "destoel", meaning: "chair", example: { jp: "We hebben vier stoelen en een tafel.", en: "We have four chairs and a table." }, accept: ["chairs", "seat", "dining chair"], drill: { jp: "De stoel is oud en lelijk", en: "The chair is old and ugly" }, hint: "STOOL — oe is 'oo', so it SOUNDS like English stool, but it means chair. Plural: stoelen. A stool is een kruk." },
        { id: "nl-u16l2-bed", type: "vocab", front: "het bed", reading: "hetbed", meaning: "bed", example: { jp: "Het kind gaat vroeg naar bed.", en: "The child goes to bed early." }, accept: ["beds", "double bed", "single bed"], drill: { jp: "Het bed is heel oud", en: "The bed is very old" }, hint: "BET — the final d says t. A het-word, plural bedden. Naar bed gaan = to go to bed; in bed liggen = to lie in bed — no article in either." },
        { id: "nl-u16l2-bank", type: "vocab", front: "de bank", reading: "debank", meaning: "sofa", example: { jp: "Mijn opa slaapt op de bank.", en: "My grandad is sleeping on the sofa." }, accept: ["couch", "settee", "lounge sofa"], drill: { jp: "De bank in de woonkamer is blauw", en: "The sofa in the living room is blue" }, hint: "BANK, as in English — but at home it is the SOFA. The money bank is the same word, spelled and said the same; context tells them apart. Plural: banken." },
        { id: "nl-u16l2-kast", type: "vocab", front: "de kast", reading: "dekast", meaning: "cupboard", example: { jp: "Mijn kleding ligt in de kast.", en: "My clothes are in the wardrobe." }, accept: ["closet", "wardrobe", "cabinet"], drill: { jp: "Wij willen de kast kopen", en: "We want to buy the cupboard" }, hint: "KAST, short a. Plural: kasten. Any cupboard: de kledingkast (wardrobe), de boekenkast (bookcase), de keukenkast." },
        { id: "nl-u16l2-lamp", type: "vocab", front: "de lamp", reading: "delamp", meaning: "lamp", example: { jp: "De lamp naast het bed is nieuw.", en: "The lamp next to the bed is new." }, accept: ["light bulb", "reading lamp", "lamp", "light"], drill: { jp: "De lamp is rood en mooi", en: "The lamp is red and pretty" }, hint: "LAMP, as in English. Plural: lampen. Also a light bulb. Doe de lamp aan = switch the light on; doe de lamp uit = switch it off." },
        { id: "nl-u16l2-aandoen", type: "vocab", front: "aandoen", reading: "aandoen", meaning: "to turn on (a light; everyday)", example: { jp: "Doe de lamp aan, alsjeblieft.", en: "Turn the lamp on, please." }, accept: ["turn on", "turn the light on", "put the light on"], drill: { jp: "Mag ik de lamp aandoen", en: "May I turn the lamp on" }, hint: "AAN-doo-uh. Separable: ik doe de lamp aan, perfect heeft aangedaan. Everyday Dutch for a light or the TV; aanzetten (coming in unit 30) works for any machine. Doe je jas aan = put your coat on." },
        { id: "nl-u16l2-uitdoen", type: "vocab", front: "uitdoen", reading: "uitdoen", meaning: "to turn off (a light; everyday)", example: { jp: "Ik ga slapen. Doe de lamp uit!", en: "I'm going to sleep. Turn the lamp off!" }, accept: ["turn off", "turn the light off", "put the light out"], drill: { jp: "Je moet de lamp uitdoen", en: "You have to turn the lamp off" }, hint: "UYT-doo-uh. Separable: ik doe de lamp uit, perfect heeft uitgedaan. The partner of aandoen; uitzetten (coming in unit 30) works for any machine. Doe je schoenen uit = take your shoes off." },
      ],
    },
    {
      id: "nl-u16l3",
      unit: 16,
      lesson: 3,
      title: "Where is it?",
      cefr: "A1",
      dominantMode: "produce",
      canDo: "Say where something is in the house — Mijn bril ligt op de tafel, de fiets staat achter het huis — and whether a door or window is open.",
      items: [
        { id: "nl-u16l3-op", type: "vocab", front: "op", reading: "op", meaning: "on (on top of)", example: { jp: "Mijn bril ligt op de tafel.", en: "My glasses are on the table." }, accept: ["on top of", "onto", "upon"], drill: { jp: "Wij zitten graag op de bank", en: "We like sitting on the sofa" }, hint: "OP, short o. The everyday 'on': op de tafel. It also does jobs English gives to 'at': op school, op het station, op kantoor. And it is the particle of separable verbs: opstaan, opbellen." },
        { id: "nl-u16l3-onder", type: "vocab", front: "onder", reading: "onder", meaning: "under", example: { jp: "Mijn sokken liggen onder het bed.", en: "My socks are under the bed." }, accept: ["underneath", "below", "beneath"], drill: { jp: "Het kind zit onder de tafel", en: "The child is sitting under the table" }, hint: "ON-der. The mirror of op: onder het bed, onder de tafel. Also 'among': onder vrienden." },
        { id: "nl-u16l3-naast", type: "vocab", front: "naast", reading: "naast", meaning: "next to", example: { jp: "De badkamer is naast de slaapkamer.", en: "The bathroom is next to the bedroom." }, accept: ["beside", "by", "alongside"], drill: { jp: "Sanne zit naast haar broer", en: "Sanne is sitting next to her brother" }, hint: "NAAST, long aa. Naast het bed, naast de deur. It also means 'besides, in addition to'." },
        { id: "nl-u16l3-achter", type: "vocab", front: "achter", reading: "achter", meaning: "behind", example: { jp: "De fiets staat achter het huis.", en: "The bike is behind the house." }, accept: ["at the back of", "in back of", "to the rear of"], drill: { jp: "Mijn jas ligt achter de bank", en: "My coat is behind the sofa" }, hint: "AKH-ter: ch is the throat sound of Scottish 'loch'. The opposite is voor (in front of). The back garden is de achtertuin." },
        { id: "nl-u16l3-deur", type: "vocab", front: "de deur", reading: "dedeur", meaning: "door", example: { jp: "Er staat een man voor de deur.", en: "There is a man at the door." }, accept: ["doors", "front door", "doorway"], drill: { jp: "De deur is groen en oud", en: "The door is green and old" }, hint: "DEUR — eu again (lips round, say 'ay'), and the r may roll or fade. Plural: deuren. De voordeur = the front door. Voor de deur = at the door, literally 'before the door'." },
        { id: "nl-u16l3-raam", type: "vocab", front: "het raam", reading: "hetraam", meaning: "window", example: { jp: "In de woonkamer is het raam heel groot.", en: "In the living room the window is very big." }, accept: ["windows", "windowpane", "window frame"], drill: { jp: "Het raam is niet schoon", en: "The window is not clean" }, hint: "RAAM, long aa. A het-word, plural ramen (one a: the syllable is open). Het venster exists but is formal — say raam." },
        { id: "nl-u16l3-grond", type: "vocab", front: "de grond", reading: "degrond", meaning: "ground (floor, soil)", example: { jp: "De jas ligt op de grond.", en: "The coat is lying on the floor." }, accept: ["ground", "floor", "soil", "earth"], drill: { jp: "Ik zit op de grond", en: "I am sitting on the ground" }, hint: "Throaty g, rolled r, final d = t: khront. A de-word. Op de grond = on the floor, even indoors. Also soil: de grond is nat." },
        { id: "nl-u74l2-open", type: "vocab", front: "open", reading: "open", meaning: "open (not closed)", example: { jp: "De deur is open. Is het raam ook open?", en: "The door is open. Is the window open too?" }, accept: ["opened", "not shut", "not closed"], drill: { jp: "Het raam staat open", en: "The window is open" }, hint: "OH-puh. The opposite of dicht (closed, coming in unit 27): de deur staat open. It never takes an -e: een open deur. The verbs are opendoen and openen." },
      ],
    },
    {
      id: "nl-u16l4",
      unit: 16,
      lesson: 4,
      title: "Sitting, lying, sleeping, washing — soft and loud",
      cefr: "A1",
      dominantMode: "produce",
      canDo: "Say where things sit, lie and stand — Dutch picks the verb by shape — talk about sleeping and washing, and say a bed is soft or a sound is in the house.",
      items: [
        { id: "nl-u16l4-zitten", type: "vocab", front: "zitten", reading: "zitten", meaning: "to sit", example: { jp: "Opa zit in de woonkamer.", en: "Grandad is sitting in the living room." }, accept: ["be seated", "be sitting", "sit down"], drill: { jp: "Wij willen hier zitten", en: "We want to sit here" }, hint: "ZIT-ten. ik zit, jij zit, hij zit — past zat, zaten — perfect heeft gezeten. Also 'to be inside something': mijn pinpas zit in mijn tas." },
        { id: "nl-u16l4-liggen", type: "vocab", front: "liggen", reading: "liggen", meaning: "to lie (lie down)", example: { jp: "Ik lig in bed, want ik ben ziek.", en: "I am lying in bed, because I am ill." }, accept: ["be lying", "lie down", "lie flat"], drill: { jp: "Het kind wil op de bank liggen", en: "The child wants to lie on the sofa" }, hint: "LIKH-en, throat g. Past lag, lagen — perfect heeft gelegen. Flat things LIE: mijn bril ligt op de tafel. Not 'to tell a lie' — that is liegen." },
        { id: "nl-u16l4-staan", type: "vocab", front: "staan", reading: "staan", meaning: "to stand", example: { jp: "Waarom sta jij? Hier is een stoel.", en: "Why are you standing? Here is a chair." }, accept: ["be standing", "be upright", "be placed upright"], drill: { jp: "De schoenen staan onder het bed", en: "The shoes are under the bed" }, hint: "STAAN. Irregular: ik sta, jij staat — but Sta jij? — past stond, stonden — perfect heeft gestaan. Upright things STAND: de fiets staat achter het huis. Opstaan (u13) is to get up." },
        { id: "nl-u16l4-slapen", type: "vocab", front: "slapen", reading: "slapen", meaning: "to sleep", example: { jp: "Het kind slaapt nog.", en: "The child is still asleep." }, accept: ["be asleep", "doze", "get some sleep"], drill: { jp: "Ik wil vandaag lang slapen", en: "I want to sleep in today" }, hint: "SLAA-pen. ik slaap — aa doubles in the closed syllable; slapen has one a because sla- is open. Past sliep, sliepen — perfect heeft geslapen. Slaap lekker! = Sleep well. De slaapkamer is built on it." },
        { id: "nl-u16l4-wassen", type: "vocab", front: "wassen", reading: "wassen", meaning: "to wash", example: { jp: "Ik was mijn handen in de badkamer.", en: "I wash my hands in the bathroom." }, accept: ["do the laundry", "rinse", "clean with water"], drill: { jp: "Je moet je handen wassen", en: "You have to wash your hands" }, hint: "WAS-sen. Watch out: ik was = I wash, and ALSO ik was = I was (zijn). Past waste — perfect heeft gewassen. De was doen = to do the laundry." },
        { id: "nl-u16l4-schoon", type: "vocab", front: "schoon", reading: "schoon", meaning: "clean", example: { jp: "De keuken is nu schoon.", en: "The kitchen is clean now." }, accept: ["tidy", "spotless", "washed"], drill: { jp: "Mijn kamer is niet schoon", en: "My room is not clean" }, hint: "SKHOHN — sch = s + throat g. -e form: een schone broek. Schoonmaken = to clean (a room). The opposite is vies, dirty." },
        { id: "nl-u16l4-geluid", type: "vocab", front: "het geluid", reading: "hetgeluid", meaning: "sound (noise)", example: { jp: "Wat is dat geluid? Ik wil slapen!", en: "What is that noise? I want to sleep!" }, accept: ["sound", "noise", "audio"], drill: { jp: "Het geluid komt uit de keuken", en: "The sound comes from the kitchen" }, hint: "khuh-LUYT — ui as in huis, final d = t. A het-word; plural geluiden. Any sound: geluid maken = make a noise." },
        { id: "nl-u74l3-zacht", type: "vocab", front: "zacht", reading: "zacht", meaning: "soft (quiet, gentle)", example: { jp: "Het bed is lekker zacht, en ik slaap goed.", en: "The bed is nice and soft, and I sleep well." }, accept: ["soft", "quiet", "gentle", "mild"], drill: { jp: "Spreek zacht alsjeblieft", en: "Speak softly please" }, hint: "ZAKHT, ch = the throat sound. The opposite of hard in every sense: zacht praten = speak quietly; een zachte winter = a mild winter. -e form: zachte." },
      ],
    },
  ],
};
