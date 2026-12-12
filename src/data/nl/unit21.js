// NL Unit 21 — Activiteiten en routine ("Activities and routine") — A2
// Slot u21, first A2 unit. Theme fixed by the A2 allocation: free time, chores
// and the words that say how often you do them. Conventions: nl/unit1.js.
//
// Deviations from the allocation, all forced by A1:
// • koken and uitgaan are A1 cards (u17, u13) — used in examples, not carded.
// • `elke` is the -e form of `elk` (u14) — one lexeme, so NOT carded. `iedere`
//   is carded in its base form `ieder` (rule 3), -e form in the hint.
// • Lesson 4 owns the small prepositions A1 never carded: van, bij, aan — plus
//   na, tot and tijdens. Later A2 units (u45) own the spatial ones.
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT21 = {
  id: "nl-u21",
  lang: "nl",
  title: "Activiteiten en routine",
  order: 21,
  stage: "a2",
  lessons: [
    {
      id: "nl-u21l1",
      unit: 21,
      lesson: 1,
      title: "Sport and free time",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Say what you do in your free time: Ik zwem graag, en mijn hobby is tekenen.",
      items: [
        { id: "nl-u21l1-zwemmen", type: "vocab", front: "zwemmen", reading: "zwemmen", meaning: "to swim", example: { jp: "In de zomer zwem ik elke ochtend in het zwembad.", en: "In summer I swim in the pool every morning." }, accept: ["swim", "go swimming", "have a swim", "bathe (swim)"], drill: { jp: "Kun jij goed zwemmen", en: "Can you swim well" }, hint: "ZWEM-men, short e. Strong: zwom/zwommen, perfect heeft gezwommen (is gezwommen with a direction). Gaan zwemmen = to go swimming. With this much water, nearly every Dutch child earns a swimming diploma." },
        { id: "nl-u21l1-wandelen", type: "vocab", front: "wandelen", reading: "wandelen", meaning: "to walk (for pleasure)", example: { jp: "Op zondag wandelen we graag met de hele familie.", en: "On Sundays we like to go for a walk with the whole family." }, accept: ["go for a walk", "take a walk", "stroll", "hike"], drill: { jp: "Wij gaan morgen wandelen", en: "We are going for a walk tomorrow" }, hint: "WAN-de-len. Weak: wandelde, heeft/is gewandeld. Lopen (u7) is walking as a way of getting somewhere; wandelen is walking for its own sake — in the woods, along the beach. Een wandeling maken = to take a walk." },
        { id: "nl-u21l1-sporten", type: "vocab", front: "sporten", reading: "sporten", meaning: "to do sport (exercise)", example: { jp: "Ik sport drie keer in de week, meestal in de avond.", en: "I exercise three times a week, usually in the evening." }, accept: ["exercise", "work out", "play sports", "do sports"], drill: { jp: "Ik ga morgen sporten", en: "I'm going to exercise tomorrow" }, hint: "SPOR-ten. Weak: sportte, heeft gesport. Dutch uses one verb for any exercise — the gym, running, a club: Ik ga sporten. De sport is the sport itself (plural sporten). Hoe vaak sport je? = How often do you exercise?" },
        { id: "nl-u21l1-zwembad", type: "vocab", front: "het zwembad", reading: "hetzwembad", meaning: "swimming pool", example: { jp: "Het zwembad is op zaterdag heel druk.", en: "The swimming pool is very busy on Saturday." }, accept: ["pool", "swimming baths", "public pool", "baths"], drill: { jp: "Het zwembad is dichtbij", en: "The swimming pool is nearby" }, hint: "ZWEM-bat: zwem (swim) + bad (bath); the final d says t. A het-word because het bad is; plural zwembaden. Het buitenbad = the outdoor pool, open in summer only." },
        { id: "nl-u21l1-hobby", type: "vocab", front: "de hobby", reading: "dehobby", meaning: "hobby", example: { jp: "Mijn hobby is tekenen, maar ik heb niet veel tijd.", en: "My hobby is drawing, but I don't have much time." }, accept: ["pastime", "hobbies", "interest (pastime)"], drill: { jp: "Is de hobby duur", en: "Is the hobby expensive" }, hint: "HOB-bie — said almost the English way. Plural: hobby's (apostrophe-s after a final vowel). Wat zijn je hobby's? is the standard small-talk question." },
        { id: "nl-u21l1-tekenen", type: "vocab", front: "tekenen", reading: "tekenen", meaning: "to draw (a picture)", example: { jp: "Het kind tekent een huis met een grote zon.", en: "The child draws a house with a big sun." }, accept: ["draw", "sketch", "make a drawing", "do drawing"], drill: { jp: "Ik wil graag leren tekenen", en: "I would like to learn to draw" }, hint: "TAY-ke-nen. Weak: tekende, heeft getekend. With a pencil or pen; with paint it is schilderen. De tekening = the drawing. It also means 'to sign': een contract tekenen." },
        { id: "nl-u21l1-sport", type: "vocab", front: "de sport", reading: "desport", meaning: "sport", example: { jp: "Welke sport doe jij?", en: "Which sport do you do?" }, accept: ["sport", "sports", "athletics", "physical exercise"], drill: { jp: "Ik kijk naar de sport op televisie", en: "I watch the sport on television" }, hint: "SPORT, with a Dutch r. A de-word; plural sporten. Aan sport doen = to do sport; sporten (this lesson) is the verb." },
        { id: "nl-u21l1-club", type: "vocab", front: "de club", reading: "declub", meaning: "club", example: { jp: "Mijn zoon zit bij een club.", en: "My son is in a club." }, accept: ["club", "association", "sports club"], drill: { jp: "Ik zwem bij de club", en: "I swim at the club" }, hint: "KLUP — short u like 'uh', final b sounds like p. A de-word; plural clubs. Bij een club zitten = to be a member of a club." },
      ],
    },
    {
      id: "nl-u21l2",
      unit: 21,
      lesson: 2,
      title: "Chores, errands, rest and games",
      cefr: "A2",
      dominantMode: "produce",
      canDo: "Say what jobs fill your week and how you rest and have fun: Op zaterdag maak ik het huis schoon, op zondag doen we een spel.",
      items: [
        { id: "nl-u21l2-schoonmaken", type: "vocab", front: "schoonmaken", reading: "schoonmaken", meaning: "to clean (a place)", example: { jp: "Op zaterdag maak ik het hele huis schoon.", en: "On Saturday I clean the whole house." }, accept: ["clean", "clean up", "do the cleaning"], drill: { jp: "Ik moet de keuken schoonmaken", en: "I have to clean the kitchen" }, hint: "SKHOON-maa-ken: schoon (clean, u16) + maken. Separable: ik maak de keuken schoon — perfect heeft schoongemaakt. In a main clause it splits; after a modal it stays whole." },
        { id: "nl-u21l2-boodschappendoen", type: "vocab", front: "boodschappen doen", reading: "boodschappendoen", meaning: "to do the shopping (groceries)", example: { jp: "Ik doe op vrijdag boodschappen in de supermarkt.", en: "On Friday I do the shopping at the supermarket." }, accept: ["go grocery shopping", "buy groceries", "get the shopping", "shop for food"], drill: { jp: "Wij moeten nog boodschappen doen", en: "We still have to do the shopping" }, hint: "BOOT-skhap-pen doon. De boodschap is an errand or a message; in the plural it means the groceries. Ik doe boodschappen — in a main clause doen moves to second place. Winkelen is shopping for fun (clothes, browsing)." },
        { id: "nl-u21l2-bezoeken", type: "vocab", front: "bezoeken", reading: "bezoeken", meaning: "to visit", example: { jp: "In het weekend bezoek ik mijn oma in Utrecht.", en: "At the weekend I visit my grandma in Utrecht." }, accept: ["go and see", "pay a visit", "call on", "see (visit)"], drill: { jp: "Wij willen het museum bezoeken", en: "We want to visit the museum" }, hint: "be-ZOO-ken, stress on zoe. Inseparable: ik bezoek, jij bezoekt — past bezocht, perfect heeft bezocht. For people Dutch often says op bezoek gaan: ik ga bij oma op bezoek. Het bezoek = the visit (and the visitors)." },
        { id: "nl-u21l2-uitrusten", type: "vocab", front: "uitrusten", reading: "uitrusten", meaning: "to rest (get your strength back)", example: { jp: "Ik ben moe, dus ik ga eerst uitrusten.", en: "I'm tired, so I'm going to rest first." }, accept: ["rest", "take a rest", "have a rest", "recover (rest)"], drill: { jp: "Je moet nu goed uitrusten", en: "You must rest properly now" }, hint: "UYT-rus-ten. Separable: ik rust uit — perfect heeft uitgerust. Uitgerust is also an adjective: Ben je uitgerust? = Are you rested? Rusten alone means the same, a little more formal." },
        { id: "nl-u21l2-ontspannen", type: "vocab", front: "ontspannen", reading: "ontspannen", meaning: "to relax", example: { jp: "'s Avonds kijk ik televisie om te ontspannen.", en: "In the evening I watch television to relax." }, accept: ["unwind", "chill out", "take it easy", "relax yourself"], drill: { jp: "Ik kan hier goed ontspannen", en: "I can relax well here" }, hint: "ont-SPAN-nen, stress on span. Inseparable (ont- never splits): ik ontspan, perfect heeft ontspannen. Often reflexive: ik ontspan me. The same word is the adjective 'relaxed': een ontspannen avond." },
        { id: "nl-u21l2-bibliotheek", type: "vocab", front: "de bibliotheek", reading: "debibliotheek", meaning: "library", example: { jp: "Ik ga elke week naar de bibliotheek, want boeken zijn duur.", en: "I go to the library every week, because books are expensive." }, accept: ["public library", "libraries", "local library"], drill: { jp: "Waar is de bibliotheek", en: "Where is the library" }, hint: "bie-blie-oo-TAYK, stress at the end; th says t. Plural: bibliotheken. Everyday: de bieb. Not a bookshop — that is de boekhandel." },
        { id: "nl-u21l2-plezier", type: "vocab", front: "het plezier", reading: "hetplezier", meaning: "fun (enjoyment)", example: { jp: "Veel plezier in Amsterdam!", en: "Have fun in Amsterdam!" }, accept: ["fun", "pleasure", "enjoyment", "a good time"], drill: { jp: "Het plezier is voorbij", en: "The fun is over" }, hint: "pluh-ZEER — stress at the end. A het-word. Veel plezier! = have fun! Met plezier = with pleasure, gladly. From French plaisir." },
        { id: "nl-u21l2-spel", type: "vocab", front: "het spel", reading: "hetspel", meaning: "game (to play)", example: { jp: "Op zondag doen wij een spel met de kinderen.", en: "On Sunday we play a game with the children." }, accept: ["games", "board game", "card game"], drill: { jp: "Het spel is leuk", en: "The game is fun" }, hint: "SPEL, short e. A het-word; plural spellen. Een spel doen = play a game; little games are spelletjes. Het computerspel = video game. The verb spelen comes in unit 38." },
      ],
    },
    {
      id: "nl-u21l3",
      unit: 21,
      lesson: 3,
      title: "Habits and how often",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Say how often you do something: Ik sport twee keer in de week en ik oefen dagelijks.",
      items: [
        { id: "nl-u21l3-gewoonte", type: "vocab", front: "de gewoonte", reading: "degewoonte", meaning: "habit", example: { jp: "Koffie drinken in de ochtend is een goede gewoonte.", en: "Drinking coffee in the morning is a good habit." }, accept: ["custom", "routine (habit)", "habits", "practice (habit)"], drill: { jp: "Ik heb de gewoonte om te wandelen", en: "I'm in the habit of walking" }, hint: "khuh-WOON-te, throat g. Plural: gewoontes (or gewoonten). From gewoon (u17). Uit gewoonte = out of habit. Een slechte gewoonte = a bad habit." },
        { id: "nl-u21l3-ieder", type: "vocab", front: "ieder", reading: "ieder", meaning: "each (every single)", example: { jp: "Iedere zaterdag zwemmen de kinderen in het zwembad.", en: "Every Saturday the children swim in the pool." }, accept: ["every", "each one", "every single", "any (each)"], drill: { jp: "Hij geeft ieder kind een boek", en: "He gives each child a book" }, hint: "IE-der. The same meaning as elk (u14), a touch more emphatic: iedere dag, ieder kind — -e before de-words and plurals, none before a singular het-word. Iedereen = everyone. In speech elke is more common." },
        { id: "nl-u21l3-keer", type: "vocab", front: "de keer", reading: "dekeer", meaning: "time (occasion)", example: { jp: "Ik sport twee keer in de week.", en: "I exercise twice a week." }, accept: ["occasion", "instance", "time (as in three times)"], drill: { jp: "De keer daarna was het makkelijk", en: "The time after that it was easy" }, hint: "KAYR, long ee. Plural: keren — but after a number it stays keer: drie keer. Een keer = once, twee keer = twice, nog een keer = once more. De tijd (u17) is time on the clock; keer counts occasions." },
        { id: "nl-u21l3-dagelijks", type: "vocab", front: "dagelijks", reading: "dagelijks", meaning: "daily", example: { jp: "Ik lees dagelijks het nieuws op de computer.", en: "I read the news daily on the computer." }, accept: ["every day", "each day", "day-to-day"], drill: { jp: "Ik oefen dagelijks Nederlands", en: "I practise Dutch daily" }, hint: "DAA-khe-luks, throat g; the -lijks ending says 'luks'. From de dag. -e form before a noun: mijn dagelijkse koffie." },
        { id: "nl-u21l3-wekelijks", type: "vocab", front: "wekelijks", reading: "wekelijks", meaning: "weekly", example: { jp: "Ik bel mijn moeder wekelijks op.", en: "I phone my mother weekly." }, accept: ["every week", "once a week", "each week"], drill: { jp: "De les is wekelijks op dinsdag", en: "The lesson is weekly on Tuesday" }, hint: "WAY-ke-luks. From de week (plural weken). Same pattern: maandelijks (monthly), jaarlijks (yearly). -e form before a noun: een wekelijkse les." },
        { id: "nl-u21l3-regelmatig", type: "vocab", front: "regelmatig", reading: "regelmatig", meaning: "regularly", example: { jp: "Als je regelmatig oefent, leer je snel Nederlands.", en: "If you practise regularly, you learn Dutch quickly." }, accept: ["regular", "on a regular basis", "frequently (regularly)"], drill: { jp: "Ik zwem regelmatig in de zomer", en: "I swim regularly in summer" }, hint: "ray-khul-MAA-tukh, stress on maa. Both adverb and adjective: regelmatig sporten, een regelmatig leven; -e form regelmatige. From de regel (rule)." },
      ],
    },
    {
      id: "nl-u21l4",
      unit: 21,
      lesson: 4,
      title: "Small prepositions: van, bij, aan",
      cefr: "A2",
      dominantMode: "recognize",
      canDo: "Use the small prepositions of everyday life: de fiets van Daan, bij oma, aan tafel, na het werk, tot vijf uur.",
      items: [
        { id: "nl-u21l4-van", type: "vocab", front: "van", reading: "van", meaning: "of (belonging to)", example: { jp: "Dit is de fiets van mijn broer.", en: "This is my brother's bike." }, accept: ["from", "belonging to", "owned by", "off"], drill: { jp: "Ik krijg een boek van Sanne", en: "I get a book from Sanne" }, hint: "VAN. Possession (de fiets van Daan = Daan's bike), 'from' a person or a starting point (van Amsterdam naar Utrecht), and 'of'. Houden van = to love. Daans fiets exists in writing, but van is what people say." },
        { id: "nl-u21l4-bij", type: "vocab", front: "bij", reading: "bij", meaning: "at (someone's place)", example: { jp: "Op zondag eten we bij mijn ouders.", en: "On Sunday we eat at my parents' place." }, accept: ["at the home of", "near", "by", "with (at the house of)"], drill: { jp: "Sanne werkt bij een grote supermarkt", en: "Sanne works at a big supermarket" }, hint: "BAY, ij ≈ ay. At someone's place (bij oma = at grandma's), at a company (ik werk bij…), and near (bij het station). French chez is the closest match. Dichtbij (u7) = close by." },
        { id: "nl-u21l4-aan", type: "vocab", front: "aan", reading: "aan", meaning: "on (attached to)", example: { jp: "We zitten aan tafel en eten soep.", en: "We are sitting at the table eating soup." }, accept: ["attached to", "at (beside)", "onto", "on (hung on)"], drill: { jp: "Ik geef het boek aan Bram", en: "I give the book to Bram" }, hint: "AAN, long aa. Contact with a side (aan de muur = on the wall), sitting at a table (aan tafel), giving to someone (aan Bram). Also 'switched on': de televisie is aan. Separable verbs love it: aankleden, aantrekken." },
        { id: "nl-u21l4-na", type: "vocab", front: "na", reading: "na", meaning: "after", example: { jp: "Na het werk ga ik zwemmen.", en: "After work I go swimming." }, accept: ["following", "later than", "once (after)"], drill: { jp: "Kom je na de les", en: "Are you coming after the lesson" }, hint: "NAA, long aa. A preposition: na het werk, na de les. Fronted, it pushes the verb second: Na het eten ga ik wandelen. Daarna (u17) = after that, the adverb." },
        { id: "nl-u21l4-tot", type: "vocab", front: "tot", reading: "tot", meaning: "until (up to a time)", example: { jp: "Ik werk van negen tot vijf uur.", en: "I work from nine till five." }, accept: ["till", "up to", "up until", "as far as"], drill: { jp: "Ik blijf tot zondag in Utrecht", en: "I'm staying in Utrecht until Sunday" }, hint: "TOT, short o. Until a time (tot vijf uur), as far as a place (tot het station). You know it from tot ziens and tot straks (u2) — 'until we see each other'. Van … tot = from … to." },
        { id: "nl-u21l4-tijdens", type: "vocab", front: "tijdens", reading: "tijdens", meaning: "during", example: { jp: "Tijdens de les mag je geen koffie drinken.", en: "During the lesson you may not drink coffee." }, accept: ["in the course of", "throughout", "while (during)"], drill: { jp: "Hij leest tijdens het eten", en: "He reads during the meal" }, hint: "TAY-dens. Takes a noun, never a clause: tijdens de vakantie, tijdens het eten. For 'while' plus a clause Dutch uses terwijl (a later unit)." },
      ],
    },
  ],
};
