// NL Unit 38 — Verleden tijd: zwakke werkwoorden ("Past tense: weak verbs") — A2
// Slot: conjugation-1 (block 2). Dutch has no person-marked conjugation engine yet,
// so the imperfect is taught through 24 NEW weak verbs. Every hint gives the three
// forms — infinitive – imperfect sg/pl – participle — and the reason for -te or -de;
// every example uses the imperfect; every drill keeps the infinitive (after a modal
// or gaan), because the drill must contain the front.
//   l1  't kofschip: a stem ending in t k f s ch p takes -te (wachtte, kuste).
//   l2  Every other stem takes -de (speelde, bouwde, huurde).
//   l3  The traps: v/z stems take -de (leefde, geloofde) because the rule looks at
//       the infinitive; a d- or t-stem doubles (landde, antwoordde, ontmoette).
//   l4  be-/ge-/ver-/her-/ont- verbs: no extra ge- in the participle (verteld).
// Allocated verbs already carded in A1 (fietsen u19, reizen u19, proberen u13,
// oefenen u20) are not re-carded. Conventions: nl/unit1.js header (binding).
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT38 = {
  id: "nl-u38",
  lang: "nl",
  title: "Verleden tijd: zwakke werkwoorden",
  order: 38,
  stage: "a2",
  lessons: [
    {
      id: "nl-u38l1",
      unit: 38,
      lesson: 1,
      title: "'t kofschip: -te after t, k, f, s, ch, p",
      cefr: "A2",
      dominantMode: "produce",
      canDo: "Tell what you did yesterday with weak verbs whose stem ends in a 't kofschip consonant: ik wachtte, ik kuste.",
      items: [
        { id: "nl-u38l1-wachten", type: "vocab", front: "wachten", reading: "wachten", meaning: "to wait", example: { jp: "Gisteren wachtte ik een uur op de bus.", en: "Yesterday I waited an hour for the bus." }, accept: ["to wait for", "to await", "to hang on"], drill: { jp: "Ik moet op de trein wachten", en: "I have to wait for the train" }, hint: "VAKH-tuh. wachten – wachtte/wachtten – gewacht. The stem wacht ends in t, a 't kofschip letter, so -te: you get tt. Wachten op = wait for." },
        { id: "nl-u38l1-gebruiken", type: "vocab", front: "gebruiken", reading: "gebruiken", meaning: "to use", example: { jp: "Vroeger gebruikte ik geen computer.", en: "I didn't use to use a computer." }, accept: ["to make use of", "to employ", "to utilise", "to utilize"], drill: { jp: "Mag ik jouw pen gebruiken", en: "May I use your pen" }, hint: "khuh-BRUY-kuh, ui as in het huis. gebruiken – gebruikte/gebruikten – gebruikt. Stem ends in k → -te. No extra ge- in the participle: it already starts with ge-." },
        { id: "nl-u38l1-kussen", type: "vocab", front: "kussen", reading: "kussen", meaning: "to kiss", example: { jp: "Op het station kuste ze haar oma.", en: "At the station she kissed her grandma." }, accept: ["to give a kiss", "to peck (kiss)", "to smooch"], drill: { jp: "Mag ik je kussen", en: "May I kiss you" }, hint: "KUS-suh, short u. kussen – kuste/kusten – gekust. Stem kus ends in s → -te. De kus = the kiss; the Dutch greet with drie kussen (three kisses) on the cheeks. Het kussen (pillow) is a different word." },
        { id: "nl-u38l1-rusten", type: "vocab", front: "rusten", reading: "rusten", meaning: "to rest", example: { jp: "Opa rustte een uur op de bank.", en: "Grandpa rested on the sofa for an hour." }, accept: ["to take a rest", "to relax (rest)", "to take a break"], drill: { jp: "Je moet nu even rusten", en: "You have to rest for a bit now" }, hint: "RUS-tuh, short u. rusten – rustte/rustten – gerust. Stem rust ends in t → -te, so tt. Different word from rustig (calm, unit 10)." },
        { id: "nl-u38l1-praten", type: "vocab", front: "praten", reading: "praten", meaning: "to talk", example: { jp: "We praatten de hele avond over vroeger.", en: "We talked all evening about the old days." }, accept: ["to chat", "to converse", "to have a talk"], drill: { jp: "Kunnen we even praten", en: "Can we talk for a moment" }, hint: "PRAA-tuh, long aa. praten – praatte/praatten – gepraat. Stem praat ends in t → -te. Praten = talk, chat with someone; spreken (unit 3) = speak a language, or formally." },
        { id: "nl-u38l1-kloppen", type: "vocab", front: "kloppen", reading: "kloppen", meaning: "to knock (also: be right)", example: { jp: "Iemand klopte op de deur.", en: "Someone knocked on the door." }, accept: ["to be correct", "to tap", "to add up"], drill: { jp: "Dat kan niet kloppen", en: "That can't be right" }, hint: "KLOP-puh. kloppen – klopte/klopten – geklopt. Stem klop ends in p → -te. Dat klopt! = That's right! — one of the most used phrases in Dutch." },
      ],
    },
    {
      id: "nl-u38l2",
      unit: 38,
      lesson: 2,
      title: "-de after every other sound",
      cefr: "A2",
      dominantMode: "produce",
      canDo: "Say what you used to do with -de verbs: Als kind speelde ik elke dag met mijn broer.",
      items: [
        { id: "nl-u38l2-spelen", type: "vocab", front: "spelen", reading: "spelen", meaning: "to play", example: { jp: "Als kind speelde ik elke dag met mijn broer.", en: "As a child I played with my brother every day." }, accept: ["to play a game", "to act (a role)", "to play music"], drill: { jp: "Wil jij met mij spelen", en: "Do you want to play with me" }, hint: "SPAY-luh, long e. spelen – speelde/speelden – gespeeld. Stem speel ends in l, not a 't kofschip letter, so -de. Also instruments and sports: gitaar spelen." },
        { id: "nl-u38l2-bouwen", type: "vocab", front: "bouwen", reading: "bouwen", meaning: "to build", example: { jp: "Mijn opa bouwde dit huis in 1960.", en: "My grandpa built this house in 1960." }, accept: ["to construct", "to put up", "to make (build)"], drill: { jp: "Wij willen een huis bouwen", en: "We want to build a house" }, hint: "BOW-uh, ou as in unit 1. bouwen – bouwde/bouwden – gebouwd. Stem bouw ends in w → -de. Het gebouw = the building." },
        { id: "nl-u38l2-huren", type: "vocab", front: "huren", reading: "huren", meaning: "to rent", example: { jp: "In Amsterdam huurden we een fiets voor drie dagen.", en: "In Amsterdam we rented a bike for three days." }, accept: ["to hire", "to lease", "to rent (as tenant)"], drill: { jp: "Wij gaan een auto huren", en: "We are going to rent a car" }, hint: "HUU-ruh, uu as in u. huren – huurde/huurden – gehuurd. Stem huur ends in r → -de. De huur = the rent; verhuren = to rent out." },
        { id: "nl-u38l2-luisteren", type: "vocab", front: "luisteren", reading: "luisteren", meaning: "to listen", example: { jp: "Vroeger luisterde ik elke avond naar muziek.", en: "I used to listen to music every evening." }, accept: ["to listen to", "to hear (listen)", "to pay attention"], drill: { jp: "Je moet beter luisteren", en: "You have to listen better" }, hint: "LUY-stuh-ruh, ui as in het huis. luisteren – luisterde/luisterden – geluisterd. Stem luister ends in r → -de. Luisteren naar = listen to." },
        { id: "nl-u38l2-tellen", type: "vocab", front: "tellen", reading: "tellen", meaning: "to count", example: { jp: "Het kind telde tot honderd.", en: "The child counted to a hundred." }, accept: ["to add up (count)", "to number", "to matter (count)"], drill: { jp: "Kun jij tot tien tellen", en: "Can you count to ten" }, hint: "TEL-luh. tellen – telde/telden – geteld. Stem tel ends in l → -de. Het telt niet = it doesn't count." },
        { id: "nl-u38l2-delen", type: "vocab", front: "delen", reading: "delen", meaning: "to share", example: { jp: "Op school deelden we altijd ons brood.", en: "At school we always shared our bread." }, accept: ["to divide", "to split", "to share out"], drill: { jp: "Wil je het brood delen", en: "Do you want to share the bread" }, hint: "DAY-luh, long e. delen – deelde/deelden – gedeeld. Stem deel ends in l → -de. Also to divide in maths: tien gedeeld door twee." },
      ],
    },
    {
      id: "nl-u38l3",
      unit: 38,
      lesson: 3,
      title: "The traps: v and z stems, and doubled d",
      cefr: "A2",
      dominantMode: "produce",
      canDo: "Get the tricky imperfects right: leefde and geloofde (not -te), landde and antwoordde (double d).",
      items: [
        { id: "nl-u38l3-leven", type: "vocab", front: "leven", reading: "leven", meaning: "to live (be alive)", example: { jp: "Mijn oma leefde lang en gelukkig.", en: "My grandma lived a long and happy life." }, accept: ["to be alive", "to live a life", "live"], drill: { jp: "Wij willen gezond leven", en: "We want to live healthily" }, hint: "LAY-vuh. leven – leefde/leefden – geleefd. THE TRAP: ik leef ends in f, but 't kofschip looks at the infinitive's sound — v — so -de. The same with z: reizen – reisde – gereisd. Wonen = live somewhere; leven = be alive." },
        { id: "nl-u38l3-geloven", type: "vocab", front: "geloven", reading: "geloven", meaning: "to believe", example: { jp: "Eerst geloofde ik het verhaal niet.", en: "At first I didn't believe the story." }, accept: ["to think (believe)", "to have faith", "to trust (believe)"], drill: { jp: "Ik kan het niet geloven", en: "I can't believe it" }, hint: "khuh-LOH-vuh. geloven – geloofde/geloofden – geloofd. Same trap as leven: v in the infinitive, so -de. No extra ge-: it starts with ge-. Geloven in = believe in." },
        { id: "nl-u38l3-landen", type: "vocab", front: "landen", reading: "landen", meaning: "to land", example: { jp: "Het vliegtuig landde om drie uur op Schiphol.", en: "The plane landed at Schiphol at three o'clock." }, accept: ["to touch down", "to come down (plane)", "to make landfall"], drill: { jp: "Wij gaan zo landen", en: "We are about to land" }, hint: "LAN-duh. landen – landde/landden – geland. Stem land ends in d → -de, so you write dd — you hear only one. Zo here = in a moment." },
        { id: "nl-u38l3-antwoorden", type: "vocab", front: "antwoorden", reading: "antwoorden", meaning: "to answer", example: { jp: "Ik stuurde hem een bericht, maar hij antwoordde niet.", en: "I sent him a message, but he didn't answer." }, accept: ["to reply", "to respond", "to answer back"], drill: { jp: "Je moet op de vraag antwoorden", en: "You have to answer the question" }, hint: "ANT-woor-duh. antwoorden – antwoordde/antwoordden – geantwoord. Stem antwoord ends in d → -de, so dd. Antwoorden op = answer (a question). Het antwoord (unit 20) is the noun." },
        { id: "nl-u38l3-branden", type: "vocab", front: "branden", reading: "branden", meaning: "to burn", example: { jp: "Toen ik thuiskwam, brandde er nog licht in de keuken.", en: "When I got home, there was still a light on in the kitchen." }, accept: ["to be on fire", "to be on (a light)", "to blaze"], drill: { jp: "Het licht blijft de hele nacht branden", en: "The light stays on all night" }, hint: "BRAN-duh. branden – brandde/brandden – gebrand. Stem brand ends in d → -de, so dd. Het licht brandt = the light is on. De brand = the fire; Brand! = Fire!" },
        { id: "nl-u38l3-noemen", type: "vocab", front: "noemen", reading: "noemen", meaning: "to name (call)", example: { jp: "Ze noemden hun dochter Emma.", en: "They named their daughter Emma." }, accept: ["to call (name)", "to mention", "to label"], drill: { jp: "Hoe wil je het kind noemen", en: "What do you want to name the child" }, hint: "NOO-muh, oe = 'oo'. noemen – noemde/noemden – genoemd. Stem noem ends in m → -de. Heten (unit 3) = to be called; noemen = to call or name someone." },
      ],
    },
    {
      id: "nl-u38l4",
      unit: 38,
      lesson: 4,
      title: "ver-, her- and ont- verbs: no extra ge-",
      cefr: "A2",
      dominantMode: "produce",
      canDo: "Tell a short story in the past with prefixed verbs: Opa vertelde ons een verhaal; ik ontmoette mijn vrouw.",
      items: [
        { id: "nl-u38l4-vertellen", type: "vocab", front: "vertellen", reading: "vertellen", meaning: "to tell", example: { jp: "Opa vertelde ons een verhaal over vroeger.", en: "Grandpa told us a story about the old days." }, accept: ["to tell (a story)", "to recount", "to narrate"], drill: { jp: "Ik wil je iets vertellen", en: "I want to tell you something" }, hint: "ver-TEL-luh. vertellen – vertelde/vertelden – verteld. Stem vertel → -de; ver- blocks the ge- (never geverteld). Zeggen = say; vertellen = tell (a story, news)." },
        { id: "nl-u38l4-verwachten", type: "vocab", front: "verwachten", reading: "verwachten", meaning: "to expect", example: { jp: "Ik verwachtte veel regen, maar het was de hele week mooi weer.", en: "I expected a lot of rain, but the weather was lovely all week." }, accept: ["to anticipate", "to await (expect)", "to be expecting"], drill: { jp: "Wat kun je verwachten", en: "What can you expect" }, hint: "ver-VAKH-tuh. verwachten – verwachtte/verwachtten – verwacht. Stem verwacht ends in t → -te (tt), and ver- blocks the ge-. Ze verwacht een kind = she is expecting a baby." },
        { id: "nl-u38l4-ontmoeten", type: "vocab", front: "ontmoeten", reading: "ontmoeten", meaning: "to meet", example: { jp: "Ik ontmoette mijn vrouw op een festival.", en: "I met my wife at a festival." }, accept: ["to get to know", "to run into", "to encounter"], drill: { jp: "Ik wil je ouders ontmoeten", en: "I want to meet your parents" }, hint: "ont-MOO-tuh, oe = 'oo'. ontmoeten – ontmoette/ontmoetten – ontmoet. Stem ontmoet ends in t → -te, so tt; ont- blocks the ge-. For meeting someone (new); afspreken (unit 13) = arrange to meet." },
        { id: "nl-u38l4-herhalen", type: "vocab", front: "herhalen", reading: "herhalen", meaning: "to repeat", example: { jp: "De leraar herhaalde de vraag, maar ik begreep het nog steeds niet.", en: "The teacher repeated the question, but I still didn't understand it." }, accept: ["to say again", "to revise (repeat)", "to do again"], drill: { jp: "Kunt u dat herhalen", en: "Could you repeat that" }, hint: "her-HAA-luh. herhalen – herhaalde/herhaalden – herhaald. Stem herhaal → -de; the unstressed her- blocks the ge-. Kunt u dat herhalen? — a lifesaver." },
        { id: "nl-u38l4-vertalen", type: "vocab", front: "vertalen", reading: "vertalen", meaning: "to translate", example: { jp: "Ik vertaalde de brief voor mijn oma.", en: "I translated the letter for my grandma." }, accept: ["to interpret (translate)", "to put into another language", "to render (translate)"], drill: { jp: "Kun jij dit woord vertalen", en: "Can you translate this word" }, hint: "ver-TAA-luh. vertalen – vertaalde/vertaalden – vertaald. Stem vertaal → -de, no ge-. ver- + taal (language, unit 3)." },
        { id: "nl-u38l4-verbeteren", type: "vocab", front: "verbeteren", reading: "verbeteren", meaning: "to improve (correct)", example: { jp: "Mijn Nederlands verbeterde snel in Utrecht.", en: "My Dutch improved quickly in Utrecht." }, accept: ["to correct", "to make better", "to fix (mistakes)"], drill: { jp: "Ik wil mijn Nederlands verbeteren", en: "I want to improve my Dutch" }, hint: "ver-BAY-tuh-ruh. verbeteren – verbeterde/verbeterden – verbeterd. Stem verbeter → -de, no ge-. ver- + beter (unit 37): make better — also to correct homework." },
      ],
    },
  ],
};
