// NL Unit 36 — Zinnen verbinden ("Linking clauses") — A2
// Slot: grammar-4 (block 2): subordinate and relative clauses, om … te.
// Grammar has no item type, so the cards are the FUNCTION WORDS and the few
// verbs/nouns that govern om … te; the examples carry the pattern and each hint
// states the rule in one line.
//   l1  Time clauses — toen/terwijl/nadat/voordat/totdat/zodra send the finite
//       verb to the END; a clause put first pushes the main verb right after it
//       ("Zodra ik thuis ben, app ik je").
//   l2  Condition, contrast, purpose — sinds, zolang, tenzij, hoewel, zodat, alsof.
//   l3  Relative clauses — iemand die …, iets/alles wat …, waar + preposition
//       for things (waarmee, waarover), de reden waarom ….
//   l4  om … te + infinitive — besluiten, beloven, durven (te without om),
//       weigeren, zin hebben om, de kans om.
// `als`, `om`, `die`, `waar`, `dat`, `omdat`, `of` are A1 (u6–u17) and are used
// freely; `of` = whether is taught in the hint of besluiten.
// Conventions: nl/unit1.js header (binding), rule 5 above all.
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT36 = {
  id: "nl-u36",
  lang: "nl",
  title: "Zinnen verbinden",
  order: 36,
  stage: "a2",
  lessons: [
    {
      id: "nl-u36l1",
      unit: 36,
      lesson: 1,
      title: "When, while, after, before, until, as soon as",
      cefr: "A2",
      dominantMode: "produce",
      canDo: "Join two events in time with toen, terwijl, nadat, voordat, totdat and zodra, sending the verb to the end.",
      items: [
        { id: "nl-u36l1-toen", type: "vocab", front: "toen", reading: "toen", meaning: "when (in the past)", example: { jp: "Toen ik jong was, had ik een hond.", en: "When I was young, I had a dog." }, accept: ["at the time when", "then (at that time)", "back when"], drill: { jp: "Toen was ik nog jong", en: "At that time I was still young" }, hint: "TOON, oe = 'oo'. One past moment: Toen ik jong was… — verb to the end. For the present, the future or 'whenever', use als. As an adverb it means then (at that time) and takes verb-second: Toen was ik nog jong." },
        { id: "nl-u36l1-terwijl", type: "vocab", front: "terwijl", reading: "terwijl", meaning: "while", example: { jp: "Ik lees de krant terwijl ik ontbijt.", en: "I read the paper while I have breakfast." }, accept: ["whilst", "whereas", "during the time that"], drill: { jp: "Sanne zingt terwijl ze kookt", en: "Sanne sings while she cooks" }, hint: "ter-WAYL, ij as in unit 1. Verb to the end: terwijl ik ontbijt. Also contrast (whereas): Ik werk, terwijl hij slaapt!" },
        { id: "nl-u36l1-nadat", type: "vocab", front: "nadat", reading: "nadat", meaning: "after (conjunction)", example: { jp: "Nadat ik gegeten heb, ga ik meestal wandelen.", en: "After I've eaten, I usually go for a walk." }, accept: ["once (after)", "following (the moment)", "after"], drill: { jp: "Ik lees nadat ik gegeten heb", en: "I read after I have eaten" }, hint: "naa-DAT. A conjunction, so the verb goes to the end — usually a perfect: nadat ik gegeten heb. Telling a story in the past, use the past perfect (had + participle): nadat ik gegeten had, ging ik wandelen. Not daarna (after that, unit 17), which keeps verb-second." },
        { id: "nl-u36l1-voordat", type: "vocab", front: "voordat", reading: "voordat", meaning: "before (conjunction)", example: { jp: "Voordat ik naar mijn werk ga, drink ik koffie.", en: "Before I go to work, I drink coffee." }, accept: ["before", "prior to", "ahead of (the time)"], drill: { jp: "Was je handen voordat je eet", en: "Wash your hands before you eat" }, hint: "VOOR-dat. Verb to the end: voordat je eet. Often shortened to voor: voor je eet. Before a noun use voor alone: voor het eten." },
        { id: "nl-u36l1-totdat", type: "vocab", front: "totdat", reading: "totdat", meaning: "until (conjunction)", example: { jp: "Ik blijf hier totdat jij klaar bent.", en: "I'll stay here until you're ready." }, accept: ["till", "up to the time", "until (the moment)"], drill: { jp: "Lees totdat je moe bent", en: "Read until you are tired" }, hint: "TOT-dat. Verb to the end. Often just tot: Ik blijf tot je klaar bent. Before a time or a noun only tot: tot maandag, tot ziens (unit 2)." },
        { id: "nl-u36l1-zodra", type: "vocab", front: "zodra", reading: "zodra", meaning: "as soon as", example: { jp: "Zodra ik thuis ben, app ik je.", en: "As soon as I'm home, I'll text you." }, accept: ["right when", "the minute that", "immediately when"], drill: { jp: "Ik kom zodra ik kan", en: "I'll come as soon as I can" }, hint: "zoh-DRAA, stress on the end. Verb to the end: zodra ik thuis ben. A zodra-clause put first pushes the main verb straight after it: …, app ik je." },
      ],
    },
    {
      id: "nl-u36l2",
      unit: 36,
      lesson: 2,
      title: "Since, as long as, unless, although, so that, as if",
      cefr: "A2",
      dominantMode: "produce",
      canDo: "Add a condition, a contrast or a purpose to a sentence with sinds, zolang, tenzij, hoewel, zodat and alsof.",
      items: [
        { id: "nl-u36l2-sinds", type: "vocab", front: "sinds", reading: "sinds", meaning: "since (time)", example: { jp: "Sinds ik in Utrecht woon, fiets ik elke dag.", en: "Since I've been living in Utrecht, I cycle every day." }, accept: ["ever since", "from (the time)", "as of"], drill: { jp: "Ik woon hier sinds maandag", en: "I've been living here since Monday" }, hint: "SINS, the d is barely heard. Both a conjunction (verb to the end: sinds ik hier woon) and a preposition (sinds maandag). Dutch uses the PRESENT where English says 'have been': Ik woon hier sinds maandag." },
        { id: "nl-u36l2-zolang", type: "vocab", front: "zolang", reading: "zolang", meaning: "as long as", example: { jp: "Zolang het regent, blijf ik thuis.", en: "As long as it's raining, I'm staying at home." }, accept: ["so long as", "provided that", "for as long as"], drill: { jp: "Je mag blijven zolang je wilt", en: "You can stay as long as you like" }, hint: "zoh-LANG: zo (so) + lang (long). Verb to the end. Both time (zolang het regent) and condition (zolang je op tijd bent)." },
        { id: "nl-u36l2-tenzij", type: "vocab", front: "tenzij", reading: "tenzij", meaning: "unless", example: { jp: "Ik kom morgen, tenzij ik ziek ben.", en: "I'll come tomorrow, unless I'm ill." }, accept: ["except if", "if not", "except when"], drill: { jp: "Wij fietsen tenzij het regent", en: "We cycle unless it rains" }, hint: "ten-ZAY, stress on the end, ij as in unit 1. Verb to the end. tenzij = als … niet: tenzij het regent = als het niet regent." },
        { id: "nl-u36l2-hoewel", type: "vocab", front: "hoewel", reading: "hoewel", meaning: "although", example: { jp: "Hoewel het koud is, fietst Daan naar zijn werk.", en: "Although it's cold, Daan cycles to work." }, accept: ["though", "albeit", "despite the fact that"], drill: { jp: "Ik ga hoewel ik moe ben", en: "I'm going although I'm tired" }, hint: "hoo-WEL. Verb to the end. A hoewel-clause put first pushes the main verb right after it: Hoewel het koud is, fietst Daan… Ook al means the same and is more spoken." },
        { id: "nl-u36l2-zodat", type: "vocab", front: "zodat", reading: "zodat", meaning: "so that", example: { jp: "Ik spreek langzaam, zodat jij het begrijpt.", en: "I speak slowly, so that you understand it." }, accept: ["in order that", "with the result that", "such that"], drill: { jp: "Ik kook zodat jij kunt lezen", en: "I'm cooking so that you can read" }, hint: "zoh-DAT. Purpose or result, verb to the end: zodat jij het begrijpt. Not dus (so = therefore, unit 12), which keeps main-clause order." },
        { id: "nl-u36l2-alsof", type: "vocab", front: "alsof", reading: "alsof", meaning: "as if", example: { jp: "Hij doet alsof hij ziek is, maar hij wil gewoon niet werken.", en: "He's acting as if he's ill, but he just doesn't want to work." }, accept: ["as though", "like (as if)", "just as if"], drill: { jp: "Doe alsof je thuis bent", en: "Make yourself at home" }, hint: "als-OF: als + of, one word. Verb to the end. Doen alsof = to pretend. Doe alsof je thuis bent = make yourself at home (literally: act as if you're at home)." },
      ],
    },
    {
      id: "nl-u36l3",
      unit: 36,
      lesson: 3,
      title: "Relative clauses: someone who, something that",
      cefr: "A2",
      dominantMode: "produce",
      canDo: "Describe someone or something with a relative clause: iemand die…, iets wat…, de pen waarmee ik schrijf.",
      items: [
        { id: "nl-u36l3-iemand", type: "vocab", front: "iemand", reading: "iemand", meaning: "someone", example: { jp: "Ik ken iemand die in Rotterdam woont.", en: "I know someone who lives in Rotterdam." }, accept: ["somebody", "anyone", "anybody"], drill: { jp: "Is er iemand thuis", en: "Is anyone home" }, hint: "EE-mant, final d = t. With a relative clause: iemand die… (die for people, verb to the end). Opposite: niemand (unit 12)." },
        { id: "nl-u36l3-iets", type: "vocab", front: "iets", reading: "iets", meaning: "something", example: { jp: "Ik heb iets gezien wat ik niet begrijp.", en: "I've seen something that I don't understand." }, accept: ["anything", "somewhat (iets + adjective)", "something"], drill: { jp: "Wil je iets drinken", en: "Would you like something to drink" }, hint: "EETS, ie = ee. After iets, alles and niets the relative pronoun is usually wat: iets wat ik niet begrijp. Iets also = a bit: iets beter." },
        { id: "nl-u36l3-alles", type: "vocab", front: "alles", reading: "alles", meaning: "everything", example: { jp: "Alles wat je hier ziet, is van mijn oma.", en: "Everything you see here belongs to my grandma." }, accept: ["all", "all of it", "anything at all"], drill: { jp: "Ik heb alles gedaan", en: "I have done everything" }, hint: "AL-lus. Relative: usually alles wat… Alles goed? = everything OK? — a common greeting." },
        { id: "nl-u36l3-waarmee", type: "vocab", front: "waarmee", reading: "waarmee", meaning: "with which (what with)", example: { jp: "Dit is de pen waarmee ik altijd schrijf.", en: "This is the pen I always write with." }, accept: ["what with", "with what", "which with"], drill: { jp: "Waarmee kan ik je helpen", en: "What can I help you with" }, hint: "waar-MAY. For THINGS Dutch never says met wat or met die: met + wat/die becomes waarmee, and the verb goes to the end. Waarmee kan ik u helpen? = How can I help you?" },
        { id: "nl-u36l3-waarover", type: "vocab", front: "waarover", reading: "waarover", meaning: "about which (what about)", example: { jp: "Dit is het probleem waarover wij gisteren gesproken hebben.", en: "This is the problem we talked about yesterday." }, accept: ["what about", "about what", "which about"], drill: { jp: "Waarover gaat het boek", en: "What is the book about" }, hint: "waar-OH-ver. over + wat/die becomes waarover for things. Waarover gaat het? = what is it about? The same pattern: waarop, waarin, waarvan." },
        { id: "nl-u36l3-reden", type: "vocab", front: "de reden", reading: "dereden", meaning: "reason", example: { jp: "De reden waarom ik Nederlands leer, is mijn vriendin.", en: "The reason why I'm learning Dutch is my girlfriend." }, accept: ["reasons", "grounds", "reason"], drill: { jp: "Wat is de reden", en: "What is the reason" }, hint: "RAY-duh, final n barely said. A de-word; plural redenen. De reden waarom… = the reason why… (verb to the end)." },
      ],
    },
    {
      id: "nl-u36l4",
      unit: 36,
      lesson: 4,
      title: "om … te: decide, promise, dare, refuse",
      cefr: "A2",
      dominantMode: "produce",
      canDo: "Say what you decided, promised or feel like doing with om … te + infinitive — Ik heb geen zin om te koken — and who gets to decide: Wie beslist?",
      items: [
        { id: "nl-u36l4-besluiten", type: "vocab", front: "besluiten", reading: "besluiten", meaning: "to decide (resolve to do something)", example: { jp: "Wij hebben besloten om naar Utrecht te verhuizen.", en: "We've decided to move to Utrecht." }, accept: ["to make up your mind", "to choose (decide)", "to conclude"], drill: { jp: "Ik moet nu besluiten", en: "I have to decide now" }, hint: "buh-SLUY-tuh, ui as in het huis. Strong verb: besloot – besloten. Besluiten om … te + infinitive, at the end — you resolve to DO something; settling a question between options is beslissen (this lesson). Of = whether here: Ik heb nog niet besloten of ik ga." },
        { id: "nl-u36l4-beloven", type: "vocab", front: "beloven", reading: "beloven", meaning: "to promise", example: { jp: "Ik heb mijn moeder beloofd om haar elke week op te bellen.", en: "I promised my mother to phone her every week." }, accept: ["to swear", "to vow", "to give your word"], drill: { jp: "Ik kan het niet beloven", en: "I can't promise it" }, hint: "buh-LOH-vuh. Weak verb, no ge-: beloofde – beloofd. Om … te splits a separable verb: om op te bellen. Een belofte = a promise." },
        { id: "nl-u36l4-durven", type: "vocab", front: "durven", reading: "durven", meaning: "to dare", example: { jp: "Fleur durft niet in de gracht te zwemmen.", en: "Fleur doesn't dare to swim in the canal." }, accept: ["to have the courage", "to be brave enough", "to venture"], drill: { jp: "Je moet het gewoon durven", en: "You just have to dare" }, hint: "DUR-vuh, short u. Weak verb: durfde – gedurfd. It takes te WITHOUT om: Ik durf niet te zwemmen." },
        { id: "nl-u36l4-weigeren", type: "vocab", front: "weigeren", reading: "weigeren", meaning: "to refuse", example: { jp: "De kat weigert om in de koffer te gaan.", en: "The cat refuses to go into the suitcase." }, accept: ["to decline", "to say no", "to turn down"], drill: { jp: "Je mag niet weigeren", en: "You may not refuse" }, hint: "WAY-khuh-ruh, ei as in unit 1, throaty g. Weak verb: weigerde – geweigerd. Weigeren om … te: Hij weigert om te betalen." },
        { id: "nl-u36l4-zin", type: "vocab", front: "de zin", reading: "dezin", meaning: "sentence (also: the mood for)", example: { jp: "Ik heb geen zin om vandaag te koken.", en: "I don't feel like cooking today." }, accept: ["sentences", "desire", "mood (for something)"], drill: { jp: "Ik begrijp de zin niet", en: "I don't understand the sentence" }, hint: "ZIN, short i. A de-word; plural zinnen. Two everyday senses: a sentence, and zin hebben om te / in = to feel like: Ik heb zin in koffie. Heb je zin? = do you fancy it?" },
        { id: "nl-u36l4-kans", type: "vocab", front: "de kans", reading: "dekans", meaning: "chance", example: { jp: "Ik heb nu de kans om in Amsterdam te studeren.", en: "Now I have the chance to study in Amsterdam." }, accept: ["opportunity", "odds", "likelihood"], drill: { jp: "De kans is klein", en: "The chance is small" }, hint: "KANS, short a. A de-word; plural kansen. De kans om … te = the chance to; de kans is groot dat… = there's a good chance that… (verb to the end)." },
        { id: "nl-u36l4-beslissen", type: "vocab", front: "beslissen", reading: "beslissen", meaning: "to decide (settle a question)", example: { jp: "Jij mag beslissen: gaan we naar de bioscoop of naar het theater?", en: "You can decide: are we going to the cinema or to the theatre?" }, accept: ["make up your mind", "settle", "make a decision", "make the call"], drill: { jp: "Wie gaat dat beslissen", en: "Who is going to decide that" }, hint: "buh-SLIS-suh: besliste, heeft beslist. Beslissen settles a question or a choice — wie beslist? = who decides?; besluiten (this lesson) is resolving to do something: ik besluit te verhuizen. De beslissing = the decision." },
      ],
    },
  ],
};
