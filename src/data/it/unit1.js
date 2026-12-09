// IT Unit 1 — I suoni (slot: sounds) — A1
// ═════════════════════════════════════════════════════════════════════════════
// AUTHORING CONVENTIONS FOR ITALIAN — the language constitution. Binding on ALL
// it units, every band, every block. Written by the block-1 / crew-lead seat
// 2026-12-08 before any other unit was authored. A later seat that finds a rule
// here wrong fixes it HERE, quoting the dead rule (see §0), never by quietly
// doing something else in its own unit.
//
// §0. HOW THIS HEADER CHANGES. When a rule below turns out wrong, replace it and
//     quote the superseded wording in a "⚠️ SUPERSEDED:" line, so a seat working
//     from an older copy can see what moved. Where a rule does NOT decide a case,
//     it says so — decide by the sense you are teaching and say which in the hint.
//
// §1. NOUN HEADWORD = DEFINITE ARTICLE + SINGULAR NOUN. `il gatto`, `lo zaino`,
//     `la casa`, `l'acqua`, `gli spaghetti` only for a noun that is genuinely
//     plural-only (and none at A1). Gender is learned with the word or not at all,
//     and the definite article is the form a learner meets first.
//       • `l'` HIDES THE GENDER. Every `l'` noun states it in the hint with its
//         indefinite: "Feminine: un'amica." / "Masculine: un albero."
//       • `lo` (before s+consonant, z, gn, ps, y) is the article English speakers
//         forget — keep it in the front: `lo studente`, `lo zucchero`.
//       • Nouns whose gender surprises (la mano, il problema, la foto, il pianeta)
//         say so in the hint.
//       • REJECTED: the indefinite article as headword (un/uno/una/un') — it would
//         carry the same gender information but hides lo/il, the distinction
//         learners actually get wrong.
//
// §2. VERB HEADWORD = THE BARE INFINITIVE. `parlare`, `prendere`, `dormire`,
//     reflexives with -si: `alzarsi`, `chiamarsi`. One card per verb lexeme: the
//     infinitive and its conjugated forms are ONE word (§7). Conjugated forms live
//     in examples and hints.
//       • ONE DELIBERATE EXCEPTION, and only one: `è` ("is") is carded in u1 as the
//         exemplar of the è accent — the commonest accented word in the language —
//         and `essere` is still carded in the grammar strand. Do not add a second
//         pair like it.
//       • Fixed expressions built on a verb are their own lexical items: `c'è`,
//         `ci sono`, `mi piace`, `ho fame` (§7).
//
// §3. THE `reading` FOLD — VERIFIED against src/store/answer.js normalizeReading
//     2026-12-08: à è é ì í ò ó ù ú î all decompose under NFD and fold to their
//     base vowel; spaces and apostrophes are dropped. ITALIAN NEEDS NO HAND FOLDS
//     (unlike ø / ß / æ). So `reading` is mechanical: lowercase the front, strip
//     the accents, delete spaces and apostrophes. `l'acqua` → `lacqua`,
//     `perché` → `perche`, `la città` → `lacitta`, `alzarsi` → `alzarsi`.
//     Shared readings (e / è, te / tè, da / dà, si / sì, la / là, li / lì) are the
//     documented fold class — legal, engine-handled (listen:type is withheld) —
//     and each such front says which is which in its hint.
//
// §4. THE SYNTAX RULES EVERY EXAMPLE MUST OBEY — the ones English word order gets
//     wrong. An example that breaks them teaches them broken.
//       a. ARTICLES + PREPOSITIONS FUSE, ALWAYS: di+il = del, a+la = alla,
//          in+il = nel, da+lo = dallo, su+i = sui. "di il" is never Italian.
//       b. Unstressed object pronouns go BEFORE a finite verb (lo vedo, mi piace,
//          gli scrivo) and ATTACH to an infinitive, gerund or tu/noi/voi
//          imperative (voglio vederlo, guardandolo, dimmi).
//       c. Subject pronouns are normally DROPPED (parlo italiano, not io parlo
//          italiano) — use io/tu/lui only for contrast or emphasis.
//       d. Most adjectives FOLLOW the noun (una casa grande); a short set of common
//          ones may precede (bello, buono, grande, piccolo, vecchio, nuovo).
//       e. Adjectives and past participles AGREE in gender and number.
//       f. Accents are spelling, not decoration: è (is) vs e (and), perché with é,
//          più, già, così, città. Monosyllables qui, qua, su, me, te, fa, va, sto,
//          sta, do, tre take NO accent; dà, là, lì, né, sé, sì, tè do.
//       g. Formal address is Lei (3rd singular, capitalised in teaching text).
//
// §5. FIELD NAMES, AND WHICH CARDS YOUR SENTENCES DECIDE.
//     `example.jp` holds the ITALIAN sentence — the key name is historical ("jp" =
//     target language), it is not a bug, do not rename it. `example.en` = English.
//     `example` TEACHES (may be long, two clauses at B1+); `drill` is a DIFFERENT
//     sentence that `cloze:choice` and `sentence:build` take apart. A drill must be:
//       • 3–8 space-separated words, no punctuation inside it, and no ? or ! even
//         at the end — lint's drill check flags both. Write a question drill
//         without its ? ("Perché la chiesa è famosa"); a final . is fine.
//         ⚠️ SUPERSEDED: "(a final . ? ! is fine)" — wrong, found by the u12 seat.
//       • NOT the example and NOT a clause trimmed off it (teach-quality ratchet);
//       • contain the FRONT VERBATIM AS A WHOLE WORD. This is where Italian bites:
//           ✗ articulated prepositions eat the article: front `il mare`, drill
//             "Vado al mare" — `il mare` is not in it. Use a frame that keeps the
//             article whole: "Il mare è calmo", "Guardo il mare", "con il", "per il".
//           ✗ `l'acqua` inside "dell'acqua" is NOT a whole word (the l is glued to
//             del). Same rule — subject or direct object, or con/per.
//           ✗ an adjective between article and noun ("il bel mare") splits the front.
//           ✗ a singular front in a plural drill ("i gatti" for `il gatto`).
//           ✓ VERBS: the infinitive survives after a modal or a frame — "Voglio
//             parlare italiano", "Mi piace cucinare", "Devo partire domani",
//             "È difficile alzarsi presto" (the only natural home of a -si front).
//           ✓ REFLEXIVE -si FRONTS survive ONLY in an impersonal frame ("È
//             importante lavarsi") or after a 3rd-person modal ("Luca deve
//             prepararsi"). "Voglio prepararmi" changes the front and kills the card.
//           ✓ BEFORE u13 the "È + FREE adjective + infinitive" frame works too:
//             "È importante studiare", "È normale volere un gelato".
//             A frame is only usable once ITS words are taught at or before your
//             unit: `mi piace` and `volere` are u3, `potere`/`dovere` are u13.
//           ✓ ADJECTIVES: the front is masculine singular, so the drill's noun must
//             be masculine singular too ("Il libro è nuovo", not "La casa è nuova").
//     ⚠️ NOTHING WARNS YOU when a drill fails these — the cards just never appear.
//     The it checker (lead's scratchpad itcheck.mjs) and ship-gate check 7 do.
//
// §6. SCOPE — teach before use. Every example and drill uses only words taught at
//     or before its own unit, plus the FREE list. An inflected form of a taught word
//     IS that word (parlo/parla/parlato from `parlare`; bella/belle from `bello`;
//     the plural of a taught noun). The articles il lo la l' i gli le un uno una
//     un' are free because every noun front carries one. Any later unit may add its
//     OWN `// FREE:` line for names/cognates it relies on — never edit this one to
//     do it (scripts/check-lang-scope.mjs reads every unit's FREE line).
//     Cognates that would be FREE-PASS cards (front = English gloss: pizza, bar,
//     sport, film, taxi, hotel, radio, computer, euro) are never carded — they are
//     FREE instead, because an unvoiced free-pass card fails ship-gate check 1c.
// FREE: Marco, Giulia, Luca, Sara, Anna, Paolo, Francesca, Matteo, Chiara, Giovanni, Elena, Roberto, Roma, Milano, Napoli, Venezia, Firenze, Torino, Bologna, Sicilia, Italia, Europa, Londra, Parigi | il, lo, la, l, i, gli, le, un, uno, una | moderno, moderna, elegante, importante, interessante, famoso, famosa, enorme, fantastico, fantastica, perfetto, perfetta, normale, naturale, possibile, impossibile, speciale, popolare, romantico, romantica, delizioso, deliziosa, classico, classica, antico, antica, magico, magica, tipico, tipica, centrale | pizza, sport, bar, film, taxi, hotel, radio, computer, euro, internet, email, ok, no, idea
//
// §7. WHAT COUNTS AS ONE CARD. A fixed formula the learner says whole is one card
//     even when its parts are taught separately: `buongiorno`, `per favore`,
//     `come stai`, `mi piace`, `c'è`, `ho fame`, `a presto`. The test: would a
//     learner who knows the parts still need to be TOLD this? Yes → own card.
//     LEXEMES, NOT STRINGS: an infinitive and its conjugation, an adjective and
//     its feminine/plural, a noun and its plural or other article — ONE word, one
//     card. But a base and a word DERIVED from it are two lexemes and both may be
//     carded (lavorare / il lavoro, la domanda / domandare, felice / la felicità).
//     The test is "would a learner who knows one already know the other?"
//     GLOSSES ARE PROMPTS: no two Italian cards may share a displayed `meaning`
//     (after a/an/the/to are stripped). Give near-synonyms a discriminator —
//     "room (in a house)" vs "room (space)" — and put the plain gloss in `accept`.
//     Every card needs ≥3 DISTINCT accepted answers (meaning + accept, after the
//     same stripping) and a `hint` (pronunciation + one hook).
//
// §8. DELIBERATE SIMPLIFICATIONS, AND THE UNIT THAT OWNS THE REAL THING.
//       • A1 runs on the PRESENT; u14 (Grammar 3) owns the passato prossimo with
//         avere/essere and participle agreement. Before u14, no past in examples.
//       • Imperfetto, futuro semplice: A2 thematic/grammar units (u21+), drilled in
//         the A2 conjugation-drill units. Condizionale: A2 Grammar 5.
//       • Congiuntivo: B1 Grammar 6–7. Passato remoto: B2 Register 4 (written voice).
//       • Formal Lei: introduced in u2 greetings as formulas (Come sta?), contrasted
//         properly in B1 Register 1.
//       • Object pronouns mi ti lo la gli ci: carded in u21 lesson 5 (A2).
//       • ne/ci set phrases (ce l'ho, se n'è andato, andarsene, farcela): B1 u70
//         and the B1/B2 pronominal-verb units. Clitic CLUSTERS (glielo, me ne)
//         are not carded — no cluster is a word of its own; they appear in B1+
//         examples only, hinted where they occur.
//         ⚠️ SUPERSEDED: "Clitic clusters (glielo, me ne) and ne/ci as pronouns:
//         B1 Grammar 7" — the B1 plan gave u70 set phrases, not cluster cards.
//
// §9. THE SHAPE OF THIS UNIT (accent standard, RUNBOOK §4). Lessons 1–3 put every
//     special letter/cluster FIRST as a `glyph` card (hear, say, type it), then a
//     few real words that carry it. Lesson 4 is ordinary vocab. Glyph notes for the
//     hand-back:
//       • `é` is taught as the cluster `ché`, not as a bare letter: a bare `é`
//         glyph would share the produce prompt "e" with `è` (ship-gate 6c), and
//         Italian's closed é lives almost entirely in -ché (perché, poiché, finché).
//       • Front-equals-reading clusters (a copy task on type:produce, Feature
//         backlog): ci, gi, gh, gn, gli, sci.
// ═════════════════════════════════════════════════════════════════════════════
const KB = (ch, alt) => `\nPhone: hold the base letter, then tap ${ch}\nItalian keyboard: it has its own key (é is Shift+è)\nUS-International: \` then the letter (é: ' then e)\nWindows: Alt+${alt}`;

export const IT_UNIT1 = {
  id: "it-u1",
  lang: "it",
  title: "I suoni",
  order: 1,
  stage: "a1",
  lessons: [
    // Lesson 1: the grave accents. Italian marks a stressed FINAL vowel, and
    // nearly always with the grave. Then the two words every learner needs first.
    {
      id: "it-u1l1",
      unit: 1,
      lesson: 1,
      title: "Le vocali accentate",
      cefr: "A1",
      dominantMode: "recognize",
      canDo: "Hear, say and type à, è, ì, ò and ù — and know that the accent marks the stressed last syllable: città, è, così.",
      items: [
        { id: "it-u1l1-agrave", type: "glyph", front: "à", reading: "a", meaning: null, example: null, hint: "An open \"ah\", stressed: città, già, papà. The accent tells you to hit the LAST syllable." + KB("à", "0224") },
        { id: "it-u1l1-egrave", type: "glyph", front: "è", reading: "e", meaning: null, example: null, hint: "An open \"eh\" as in bed: è, caffè, tè. The open e — its closed twin é lives in perché." + KB("è", "0232") },
        { id: "it-u1l1-igrave", type: "glyph", front: "ì", reading: "i", meaning: null, example: null, hint: "\"ee\", stressed at the end: così, lunedì, sì. The accent replaces the dot." + KB("ì", "0236") },
        { id: "it-u1l1-ograve", type: "glyph", front: "ò", reading: "o", meaning: null, example: null, hint: "An open \"oh\", stressed at the end: però, può, farò." + KB("ò", "0242") },
        { id: "it-u1l1-ugrave", type: "glyph", front: "ù", reading: "u", meaning: null, example: null, hint: "\"oo\", stressed at the end: più, giù, virtù." + KB("ù", "0249") },
        { id: "it-u1l1-e", type: "vocab", front: "è", reading: "e", meaning: "is", example: { jp: "Roma è antica e Milano è moderna.", en: "Rome is old and Milan is modern." }, drill: { jp: "Il bagno è enorme", en: "The bathroom is enormous" }, accept: ["it is", "he is", "she is", "it's"], hint: "\"EH\" — open, like bed. Without the accent, e means \"and\": Roma è antica (Rome is old) vs Roma e Milano (Rome and Milan)." },
        { id: "it-u1l1-lacitta", type: "vocab", front: "la città", reading: "lacitta", meaning: "city", example: { jp: "Venezia è una città romantica.", en: "Venice is a romantic city." }, drill: { jp: "La città è enorme", en: "The city is enormous" }, accept: ["the city", "town", "the town", "cities"], hint: "\"cheet-TAH\" — stress on the accented last syllable. Feminine, and it never changes in the plural: le città." },
      ],
    },
    // Lesson 2: c and g go soft before i/e (ci = \"chee\", gi = \"jee\") and stay hard
    // when an h is slipped in (ch = k, gh = g). ché carries the closed é too.
    {
      id: "it-u1l2",
      unit: 1,
      lesson: 2,
      title: "C e G: dure e dolci",
      cefr: "A1",
      dominantMode: "recognize",
      canDo: "Read c and g right before i and e — ciao is \"chow\", chiesa is \"kyeh-za\", gelato starts with a j — and type ché in perché.",
      items: [
        { id: "it-u1l2-ci", type: "glyph", front: "ci", reading: "ci", meaning: null, example: null, hint: "\"chee\" — c before i or e is the ch of church: ciao, cena, cinema." },
        { id: "it-u1l2-che", type: "glyph", front: "ché", reading: "che", meaning: null, example: null, hint: "\"keh\" with a CLOSED e — the h keeps c hard, and é is the closed e, said with the lips tighter than è. Italian writes é almost only here: perché, poiché, finché.\nPhone: hold E, then tap é\nItalian keyboard: Shift+è\nUS-International: ' then e\nWindows: Alt+0233" },
        { id: "it-u1l2-gi", type: "glyph", front: "gi", reading: "gi", meaning: null, example: null, hint: "\"jee\" — g before i or e is the j of jam: giro, gelato, gennaio." },
        { id: "it-u1l2-gh", type: "glyph", front: "gh", reading: "gh", meaning: null, example: null, hint: "Hard g, as in go. The h is silent and only stops the g going soft: spaghetti, laghi." },
        { id: "it-u1l2-ciao", type: "vocab", front: "ciao", reading: "ciao", meaning: "hi", example: { jp: "Ciao, Marco!", en: "Hi, Marco!" }, drill: { jp: "Ciao Anna e ciao Luca", en: "Hi Anna and hi Luca" }, accept: ["hello", "bye", "goodbye", "hiya"], hint: "\"CHOW\" — one syllable, the i only makes the c soft. Informal: friends, family, children. It means both hello AND goodbye." },
        { id: "it-u1l2-lachiesa", type: "vocab", front: "la chiesa", reading: "lachiesa", meaning: "church", example: { jp: "La chiesa è antica e famosa.", en: "The church is old and famous." }, drill: { jp: "Perché la chiesa è famosa", en: "Why is the church famous" }, accept: ["the church", "a church", "churches", "chapel"], hint: "\"KYEH-za\" — ch is always a hard k in Italian, never the ch of church (that sound is spelled ci)." },
        { id: "it-u1l2-perche", type: "vocab", front: "perché", reading: "perche", meaning: "why", example: { jp: "Perché la città è famosa?", en: "Why is the city famous?" }, drill: { jp: "Perché il pesce è enorme", en: "Why is the fish enormous" }, accept: ["because", "why?", "how come", "since"], hint: "\"per-KEH\" — closed é, stress on the end. One word does both jobs: Perché? (why?) … Perché … (because …)." },
        { id: "it-u1l2-ilgelato", type: "vocab", front: "il gelato", reading: "ilgelato", meaning: "ice cream", example: { jp: "Il gelato è delizioso.", en: "The ice cream is delicious." }, drill: { jp: "Il gelato e il latte", en: "The ice cream and the milk" }, accept: ["the ice cream", "gelato", "icecream", "an ice cream"], hint: "\"jeh-LAH-toh\" — ge is soft like gi. From gelare, to freeze: it is literally \"the frozen thing\"." },
      ],
    },
    // Lesson 3: the three clusters that have no English spelling at all.
    {
      id: "it-u1l3",
      unit: 1,
      lesson: 3,
      title: "Gn, gli e sci",
      cefr: "A1",
      dominantMode: "recognize",
      canDo: "Say and type gn, gli and sci — the ny of bagno, the soft lly of bottiglia, the sh of pesce.",
      items: [
        { id: "it-u1l3-gn", type: "glyph", front: "gn", reading: "gn", meaning: null, example: null, hint: "\"ny\", as in canyon or the Spanish ñ: bagno is BAH-nyo. Never a hard g." },
        { id: "it-u1l3-gli", type: "glyph", front: "gli", reading: "gli", meaning: null, example: null, hint: "A soft \"lly\", like million said fast — the g is silent: famiglia, figlio, bottiglia." },
        { id: "it-u1l3-sci", type: "glyph", front: "sci", reading: "sci", meaning: null, example: null, hint: "\"shee\" — sc before i or e is English sh: sci, pesce, uscita. Before a, o, u it is \"sk\": scuola." },
        { id: "it-u1l3-ilbagno", type: "vocab", front: "il bagno", reading: "ilbagno", meaning: "bathroom", example: { jp: "Il bagno è moderno ed elegante.", en: "The bathroom is modern and elegant." }, drill: { jp: "Perché il bagno è enorme", en: "Why is the bathroom enormous" }, accept: ["the bathroom", "toilet", "restroom", "a bath"], hint: "\"BAH-nyo\" — gn is the ny of canyon. Also \"a bath\": fare il bagno = to have a bath, or a swim. (e before a vowel often becomes ed.)" },
        { id: "it-u1l3-labottiglia", type: "vocab", front: "la bottiglia", reading: "labottiglia", meaning: "bottle", example: { jp: "La bottiglia è enorme!", en: "The bottle is enormous!" }, drill: { jp: "Il latte e la bottiglia", en: "The milk and the bottle" }, accept: ["the bottle", "a bottle", "bottles", "flask"], hint: "\"bot-TEE-lya\" — gli is a soft lly and the tt is held. Feminine." },
        { id: "it-u1l3-ilpesce", type: "vocab", front: "il pesce", reading: "ilpesce", meaning: "fish", example: { jp: "Il pesce è delizioso e il gelato è perfetto.", en: "The fish is delicious and the ice cream is perfect." }, drill: { jp: "Il pesce e il gelato", en: "The fish and the ice cream" }, accept: ["the fish", "a fish", "seafood", "fishes"], hint: "\"PEH-sheh\" — sce is sh. Both the animal and the food." },
      ],
    },
    // Lesson 4: double consonants. Italian HOLDS a doubled consonant, and the
    // difference changes the word: anno (year) vs ano, nonna vs nona.
    {
      id: "it-u1l4",
      unit: 1,
      lesson: 4,
      title: "Le doppie",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Hold a double consonant long enough to be understood — latte, notte, letto, anno — and join two things with e.",
      items: [
        { id: "it-u1l4-e", type: "vocab", front: "e", reading: "e", meaning: "and", example: { jp: "Ciao, Marco e Giulia!", en: "Hi, Marco and Giulia!" }, drill: { jp: "Il latte e il pesce", en: "The milk and the fish" }, accept: ["plus", "as well as", "and also"], hint: "\"eh\", no accent. Before a vowel it often becomes ed: Marco ed Elena. With the accent, è means \"is\"." },
        { id: "it-u1l4-illatte", type: "vocab", front: "il latte", reading: "illatte", meaning: "milk", example: { jp: "Il latte è perfetto e il gelato è delizioso.", en: "The milk is perfect and the ice cream is delicious." }, drill: { jp: "Il latte è delizioso", en: "The milk is delicious" }, accept: ["the milk", "some milk", "cow's milk", "dairy milk"], hint: "\"LAHT-teh\" — hold the tt, a small pause before it. Order a latte in Italy and you get a glass of milk." },
        { id: "it-u1l4-lanotte", type: "vocab", front: "la notte", reading: "lanotte", meaning: "night", example: { jp: "La notte è magica e la città è romantica.", en: "The night is magical and the city is romantic." }, drill: { jp: "La notte è romantica", en: "The night is romantic" }, accept: ["the night", "nighttime", "at night", "night time"], hint: "\"NOT-teh\" — held tt. Buona notte = good night." },
        { id: "it-u1l4-illetto", type: "vocab", front: "il letto", reading: "illetto", meaning: "bed", example: { jp: "Il letto è enorme e il bagno è moderno.", en: "The bed is enormous and the bathroom is modern." }, drill: { jp: "Il letto e la bottiglia", en: "The bed and the bottle" }, accept: ["the bed", "a bed", "beds", "bedstead"], hint: "\"LET-toh\" — held tt. Andare a letto = to go to bed." },
        { id: "it-u1l4-lanno", type: "vocab", front: "l'anno", reading: "lanno", meaning: "year", example: { jp: "L'anno 2000 è speciale.", en: "The year 2000 is special." }, drill: { jp: "L'anno è importante", en: "The year is important" }, accept: ["the year", "a year", "years", "twelve months"], hint: "\"LAHN-no\" — HOLD the nn. Say it short and you have said \"anus\". Masculine: un anno." },
        { id: "it-u1l4-lapiazza", type: "vocab", front: "la piazza", reading: "lapiazza", meaning: "square (in a town)", example: { jp: "La piazza è enorme e la chiesa è antica.", en: "The square is enormous and the church is old." }, drill: { jp: "La piazza è famosa", en: "The square is famous" }, accept: ["square", "town square", "plaza", "the square"], hint: "\"PYAHT-tsa\" — zz is a held ts. Every Italian town lives in its piazza." },
      ],
    },
  ],
};
