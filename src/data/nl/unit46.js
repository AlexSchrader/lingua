// NL Unit 46 — Klussen en gereedschap ("DIY and tools") — A2
// Slot u46, coverage strand. The Dutch do a lot of their own odd jobs (klussen):
// the bouwmarkt is a weekend fixture. Lesson 1 gives the walls, wood and paint the
// tool cards need for their examples; lesson 2 the toolbox; lesson 3 fixing things
// in place; lesson 4 what is broken and how it gets repaired.
// Verb pairs here are DERIVED lexemes, not inflections, and both are carded:
// de verf / verven, de zaag / zagen.
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT46 = {
  id: "nl-u46",
  lang: "nl",
  title: "Klussen en gereedschap",
  order: 46,
  stage: "a2",
  lessons: [
    {
      id: "nl-u46l1",
      unit: 46,
      lesson: 1,
      title: "Ceilings, floors, wood and paint",
      cefr: "A2",
      dominantMode: "recognize",
      canDo: "Talk about painting a room: the ceiling, the floor, the paint and the ladder you need.",
      items: [
        { id: "nl-u46l1-plafond", type: "vocab", front: "het plafond", reading: "hetplafond", meaning: "ceiling", example: { jp: "De lamp hangt aan het plafond.", en: "The lamp hangs from the ceiling." }, accept: ["ceiling of a room", "upper limit", "top of the room"], drill: { jp: "Het plafond is heel hoog.", en: "The ceiling is very high." }, hint: "plaa-FONT — a French loan, but the d is said as t, Dutch-style. A het-word; plural plafonds. Something hangs AAN het plafond. Also a limit: het plafond is bereikt = the ceiling has been reached." },
        { id: "nl-u46l1-vloer", type: "vocab", front: "de vloer", reading: "devloer", meaning: "floor (surface)", example: { jp: "De kinderen zitten op de vloer.", en: "The children are sitting on the floor." }, accept: ["flooring", "floorboards", "ground (indoors)"], drill: { jp: "De vloer in de badkamer is nat.", en: "The bathroom floor is wet." }, hint: "VLOOR — oe is 'oo', and the v is almost an f. Plural: vloeren. The surface you walk on; a storey of a building is de verdieping (u45)." },
        { id: "nl-u46l1-hout", type: "vocab", front: "het hout", reading: "hethout", meaning: "wood", example: { jp: "De tafel is van hout.", en: "The table is made of wood." }, accept: ["timber", "lumber", "firewood"], drill: { jp: "Het hout is nog nat.", en: "The wood is still wet." }, hint: "HOWT, final t. A het-word with no everyday plural. Van hout = made of wood; the adjective is houten: een houten stoel." },
        { id: "nl-u46l1-verf", type: "vocab", front: "de verf", reading: "deverf", meaning: "paint", example: { jp: "De verf op de deur is nog nat.", en: "The paint on the door is still wet." }, accept: ["wall paint", "house paint", "coat of paint"], drill: { jp: "Waar is de verf voor de keuken", en: "Where is the paint for the kitchen?" }, hint: "VERF, the v close to f. Plural: verven (kinds of paint). The sign Pas op, natte verf! = Careful, wet paint!" },
        { id: "nl-u46l1-verven", type: "vocab", front: "verven", reading: "verven", meaning: "to paint (walls or doors)", example: { jp: "Dit weekend verven we de slaapkamer groen.", en: "This weekend we're painting the bedroom green." }, accept: ["paint", "decorate", "colour", "dye"], drill: { jp: "Ik wil de deur rood verven.", en: "I want to paint the door red." }, hint: "VER-ven. verfde, heeft geverfd. Painting walls and doors — and dyeing hair (haar verven). Painting a picture is schilderen." },
        { id: "nl-u46l1-ladder", type: "vocab", front: "de ladder", reading: "deladder", meaning: "ladder", example: { jp: "Ik heb een ladder nodig voor de lamp.", en: "I need a ladder for the lamp." }, accept: ["stepladder", "steps", "extension ladder"], drill: { jp: "De ladder staat tegen de muur.", en: "The ladder is leaning against the wall." }, hint: "LAD-der, a short a. Plural: ladders. A ladder you lean or open; a fixed staircase is de trap (u45)." },
      ],
    },
    {
      id: "nl-u46l2",
      unit: 46,
      lesson: 2,
      title: "The toolbox",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Ask for the right tool: a hammer and nails, a screwdriver and screws, a saw.",
      items: [
        { id: "nl-u46l2-gereedschap", type: "vocab", front: "het gereedschap", reading: "hetgereedschap", meaning: "tools (toolkit)", example: { jp: "Mijn opa heeft veel gereedschap in de kast.", en: "My grandpa has lots of tools in the cupboard." }, accept: ["tools", "equipment", "toolkit", "gear"], drill: { jp: "Waar ligt het gereedschap", en: "Where are the tools?" }, hint: "khe-REET-skhap. A het-word and a collective: Dutch says het gereedschap where English says 'the tools'. One tool is een stuk gereedschap; the box is de gereedschapskist." },
        { id: "nl-u46l2-hamer", type: "vocab", front: "de hamer", reading: "dehamer", meaning: "hammer", example: { jp: "Ik heb een hamer en een spijker nodig.", en: "I need a hammer and a nail." }, accept: ["mallet", "claw hammer", "sledgehammer"], drill: { jp: "De hamer ligt op de tafel.", en: "The hammer is on the table." }, hint: "HAA-mer, long aa. Plural: hamers. The verb is hameren (to hammer)." },
        { id: "nl-u46l2-spijker", type: "vocab", front: "de spijker", reading: "despijker", meaning: "nail (for wood)", example: { jp: "Het schilderij hangt aan een spijker.", en: "The painting hangs on a nail." }, accept: ["tack", "pin", "metal nail"], drill: { jp: "De spijker zit in het hout.", en: "The nail is in the wood." }, hint: "SPAY-ker, ij = 'ay'. Plural: spijkers. The nail you hammer; a fingernail is de nagel. De spijkerbroek (u15) is literally 'nail trousers', after the rivets." },
        { id: "nl-u46l2-schroef", type: "vocab", front: "de schroef", reading: "deschroef", meaning: "screw", example: { jp: "Deze schroef is te lang voor het hout.", en: "This screw is too long for the wood." }, accept: ["wood screw", "bolt", "fastener"], drill: { jp: "Ik zoek de schroef.", en: "I'm looking for the screw." }, hint: "SKHROOF — sch is s + throat sound, oe is 'oo'. Plural: schroeven (f → v). Hij heeft een schroefje los = he has a screw loose." },
        { id: "nl-u46l2-schroevendraaier", type: "vocab", front: "de schroevendraaier", reading: "deschroevendraaier", meaning: "screwdriver", example: { jp: "Ik heb een kleine schroevendraaier nodig.", en: "I need a small screwdriver." }, accept: ["driver", "screw driver", "Phillips screwdriver"], drill: { jp: "Waar is de schroevendraaier", en: "Where is the screwdriver?" }, hint: "SKHROO-ven-draa-yer: schroeven (screws) + draaien (to turn) + -er, the tool that turns screws. Plural: schroevendraaiers." },
        { id: "nl-u46l2-zaag", type: "vocab", front: "de zaag", reading: "dezaag", meaning: "saw", example: { jp: "Voor het hout heb ik een zaag nodig.", en: "I need a saw for the wood." }, accept: ["handsaw", "hacksaw", "saw blade"], drill: { jp: "De zaag hangt aan de muur.", en: "The saw hangs on the wall." }, hint: "ZAAKH, a buzzing z and a throat g at the end. Plural: zagen. The verb is zagen (lesson 3)." },
      ],
    },
    {
      id: "nl-u46l3",
      unit: 46,
      lesson: 3,
      title: "Drilling, sawing and fixing in place",
      cefr: "A2",
      dominantMode: "produce",
      canDo: "Say what you are doing on a DIY job: drilling, sawing, measuring, gluing and tying things down.",
      items: [
        { id: "nl-u46l3-boren", type: "vocab", front: "boren", reading: "boren", meaning: "to drill", example: { jp: "Mijn buren boren al de hele dag.", en: "My neighbours have been drilling all day." }, accept: ["drill", "bore", "make a hole"], drill: { jp: "Mag ik hier in de muur boren", en: "May I drill into the wall here?" }, hint: "BOH-ren. boorde, heeft geboord. The tool is de boor. Een gat boren = to drill a hole." },
        { id: "nl-u46l3-zagen", type: "vocab", front: "zagen", reading: "zagen", meaning: "to saw", example: { jp: "Bram zaagt het hout in drie stukken.", en: "Bram saws the wood into three pieces." }, accept: ["saw", "cut with a saw", "saw up"], drill: { jp: "Wij gaan het hout zagen.", en: "We're going to saw the wood." }, hint: "ZAA-khen. zaagde, heeft gezaagd. From de zaag (lesson 2). In Flanders zagen also means to nag." },
        { id: "nl-u46l3-vastmaken", type: "vocab", front: "vastmaken", reading: "vastmaken", meaning: "to fasten (fix in place)", example: { jp: "Ik maak de lamp vast aan de muur.", en: "I'm fixing the lamp to the wall." }, accept: ["fasten", "attach", "secure", "tie down"], drill: { jp: "Je moet de ladder goed vastmaken.", en: "You have to fasten the ladder properly." }, hint: "VAST-maa-ken. Separable: ik maak het vast, ik heb het vastgemaakt. vast = fixed, firm. Vastzitten = to be stuck." },
        { id: "nl-u46l3-touw", type: "vocab", front: "het touw", reading: "hettouw", meaning: "rope (string)", example: { jp: "Ik maak de tas vast met een touw.", en: "I tie the bag down with a rope." }, accept: ["rope", "string", "cord", "line"], drill: { jp: "Het touw is te kort.", en: "The rope is too short." }, hint: "TOW, ou = 'ow'. A het-word; plural touwen. Thick rope and thin string alike; touwtjespringen = skipping rope." },
        { id: "nl-u46l3-lijm", type: "vocab", front: "de lijm", reading: "delijm", meaning: "glue", example: { jp: "Met een beetje lijm is de stoel weer goed.", en: "With a bit of glue the chair is fine again." }, accept: ["adhesive", "paste", "superglue"], drill: { jp: "Heb je de lijm gezien", en: "Have you seen the glue?" }, hint: "LAYM, ij = 'ay'. Usually no plural. The verb is lijmen (to glue)." },
        { id: "nl-u46l3-plakken", type: "vocab", front: "plakken", reading: "plakken", meaning: "to stick (glue)", example: { jp: "Ik plak een foto op de deur van mijn kamer.", en: "I'm sticking a photo on the door of my room." }, accept: ["stick", "glue together", "paste"], drill: { jp: "Wij gaan de foto's in een boek plakken.", en: "We're going to stick the photos in a book." }, hint: "PLAK-ken. plakte, heeft geplakt. Het plakband = sticky tape. Plakken is also 'to be sticky': mijn handen plakken." },
      ],
    },
    {
      id: "nl-u46l4",
      unit: 46,
      lesson: 4,
      title: "Broken? Fix it.",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Say that something is broken or leaking and ask whether it can be repaired, or go and buy what you need.",
      items: [
        { id: "nl-u46l4-kapot", type: "vocab", front: "kapot", reading: "kapot", meaning: "broken", example: { jp: "Mijn fiets is kapot, dus ik neem de bus.", en: "My bike is broken, so I'm taking the bus." }, accept: ["broken down", "bust", "out of order", "damaged"], drill: { jp: "De lamp in de keuken is kapot.", en: "The lamp in the kitchen is broken." }, hint: "ka-POT, stress at the end. -e form: een kapotte lamp (the t doubles). Also slang for exhausted: ik ben kapot = I'm shattered." },
        { id: "nl-u46l4-repareren", type: "vocab", front: "repareren", reading: "repareren", meaning: "to repair", example: { jp: "Daan repareert de stoel met lijm.", en: "Daan repairs the chair with glue." }, accept: ["fix", "mend", "repair"], drill: { jp: "Kun jij de lamp repareren", en: "Can you repair the lamp?" }, hint: "ray-paa-REE-ren. repareerde, heeft gerepareerd. In everyday speech maken does the same job: kun je mijn fiets maken? = can you fix my bike?" },
        { id: "nl-u46l4-klus", type: "vocab", front: "de klus", reading: "deklus", meaning: "odd job (task)", example: { jp: "Ik heb dit weekend veel klussen in huis.", en: "I've got lots of jobs to do in the house this weekend." }, accept: ["chore", "task", "DIY job"], drill: { jp: "De klus is morgen klaar.", en: "The job will be done tomorrow." }, hint: "KLUS, short u. Plural: klussen. Klussen is also the verb: to do DIY. A handyman is de klusjesman. A paid job is de baan (u20)." },
        { id: "nl-u46l4-gat", type: "vocab", front: "het gat", reading: "hetgat", meaning: "hole", example: { jp: "Er zit een gat in mijn sok.", en: "There's a hole in my sock." }, accept: ["gap", "opening", "pothole"], drill: { jp: "Het gat in de muur is groot.", en: "The hole in the wall is big." }, hint: "KHAT, throat g. A het-word; plural gaten (one t, long aa). Er zit een gat in = there's a hole in it." },
        { id: "nl-u46l4-lekken", type: "vocab", front: "lekken", reading: "lekken", meaning: "to leak", example: { jp: "Er is een gat en het water lekt op de vloer.", en: "There's a hole and the water is leaking onto the floor." }, accept: ["leak", "drip", "be leaking"], drill: { jp: "De wasmachine begint te lekken.", en: "The washing machine is starting to leak." }, hint: "LEK-ken. lekte, heeft gelekt. The adjective is lek: een lekke band = a flat tyre, the most Dutch repair of all." },
        { id: "nl-u46l4-bouwmarkt", type: "vocab", front: "de bouwmarkt", reading: "debouwmarkt", meaning: "DIY store (hardware store)", example: { jp: "Bij de bouwmarkt koop ik verf en schroeven.", en: "I buy paint and screws at the DIY store." }, accept: ["hardware store", "DIY shop", "home improvement store"], drill: { jp: "De bouwmarkt is ver van hier.", en: "The DIY store is far from here." }, hint: "BOW-markt: bouwen (to build) + de markt. Plural: bouwmarkten. Gamma, Praxis and Karwei are the big chains." },
      ],
    },
  ],
};
