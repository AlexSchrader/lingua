// NL Unit 52 — Oorzaak en gevolg ("Cause and consequence") — B1
// Slot u52: naming causes, saying what follows, influence and chance.
// daardoor, doordat, dankzij (u29) and de reden (u36) are already carded — used freely.
// Refills: de aanleiding, aangezien, de factor, de achtergrond, hierdoor, opleveren,
// uiteindelijk, beïnvloeden, het verband, afhangen, de gebeurtenis, toevallig, expres,
// bijdragen, logisch. hierdoor is the hier- twin of daardoor; the er/daar/waar +
// preposition set itself is u69's.
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT52 = {
  id: "nl-u52",
  lang: "nl",
  title: "Oorzaak en gevolg",
  order: 52,
  stage: "b1",
  lessons: [
    {
      id: "nl-u52l1",
      unit: 52,
      lesson: 1,
      title: "Naming the cause",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Say what caused something and what set it off: De oorzaak was een ongeluk. Aangezien het regent, blijven we thuis.",
      items: [
        { id: "nl-u52l1-oorzaak", type: "vocab", front: "de oorzaak", reading: "deoorzaak", meaning: "cause", example: { jp: "De oorzaak van de file was een ongeluk, waardoor de weg twee uur dicht was.", en: "The cause of the traffic jam was an accident, which meant the road was closed for two hours." }, accept: ["root", "origin", "cause", "root cause"], drill: { jp: "De dokter zoekt de oorzaak van de pijn", en: "The doctor is looking for the cause of the pain" }, hint: "OHR-zaak. Plural: oorzaken. De oorzaak van iets = the cause of something. Do not confuse with de zaak (business, matter)." },
        { id: "nl-u52l1-veroorzaken", type: "vocab", front: "veroorzaken", reading: "veroorzaken", meaning: "to cause", example: { jp: "De zware regen veroorzaakte een overstroming, omdat de rivier al heel vol was.", en: "The heavy rain caused a flood, because the river was already very full." }, accept: ["bring about", "create", "result in"], drill: { jp: "Dat kan problemen veroorzaken", en: "That can cause problems" }, hint: "ver-OHR-zaa-ken. veroorzaakte, heeft veroorzaakt — not separable. Made from de oorzaak. Mostly for bad things: problemen, schade." },
        { id: "nl-u52l1-aanleiding", type: "vocab", front: "de aanleiding", reading: "deaanleiding", meaning: "trigger (occasion)", example: { jp: "De aanleiding voor het feest was de verjaardag van oma, maar eigenlijk wilde iedereen gewoon samen zijn.", en: "The occasion for the party was Grandma's birthday, but really everyone just wanted to be together." }, accept: ["occasion", "immediate cause", "prompt"], drill: { jp: "Wat was de aanleiding voor het gesprek", en: "What prompted the conversation" }, hint: "AAN-lay-ding. Plural: aanleidingen. The thing that set it off, not the deep cause: de oorzaak is diep, de aanleiding is het moment. Naar aanleiding van = with reference to (formal letters)." },
        { id: "nl-u52l1-aangezien", type: "vocab", front: "aangezien", reading: "aangezien", meaning: "since (seeing that)", example: { jp: "Aangezien het morgen regent, gaan we niet naar het strand maar naar het museum.", en: "Since it's raining tomorrow, we're not going to the beach but to the museum." }, accept: ["seeing that", "given that", "as (because)"], drill: { jp: "Aangezien ik ziek ben blijf ik thuis", en: "Since I'm ill I'm staying home" }, hint: "AAN-khe-zeen. A subordinating conjunction: the verb goes to the end (aangezien ik ziek ben). More formal than omdat, and usually at the START of the sentence, like English 'since'." },
        { id: "nl-u52l1-factor", type: "vocab", front: "de factor", reading: "defactor", meaning: "factor", example: { jp: "Het weer is een belangrijke factor, want bij regen fietsen veel minder mensen naar hun werk.", en: "The weather is an important factor, because when it rains far fewer people cycle to work." }, accept: ["element", "aspect", "contributing cause"], drill: { jp: "De factor tijd is heel belangrijk", en: "The time factor is very important" }, hint: "FAK-tor. Plural: factoren (fak-TOH-ren — the stress moves). The same word as English, but with de." },
        { id: "nl-u52l1-achtergrond", type: "vocab", front: "de achtergrond", reading: "deachtergrond", meaning: "background", example: { jp: "Als je de achtergrond van het probleem kent, begrijp je beter waarom mensen boos zijn.", en: "If you know the background to the problem, you understand better why people are angry." }, accept: ["backdrop", "context", "history (background)"], drill: { jp: "Ik ken de achtergrond van het verhaal", en: "I know the background of the story" }, hint: "AKH-ter-khront — two throat sounds, and the final d is said t. Plural: achtergronden. Also the background of a photo or a screen. Op de achtergrond = in the background." },
      ],
    },
    {
      id: "nl-u52l2",
      unit: 52,
      lesson: 2,
      title: "Saying what follows",
      cefr: "B1",
      dominantMode: "produce",
      canDo: "Say what something led to and how it turned out: …, waardoor ik moest wachten. Uiteindelijk was iedereen tevreden.",
      items: [
        { id: "nl-u52l2-gevolg", type: "vocab", front: "het gevolg", reading: "hetgevolg", meaning: "consequence", example: { jp: "Als je te weinig slaapt, voel je de gevolgen de volgende dag.", en: "If you sleep too little, you feel the consequences the next day." }, accept: ["outcome", "aftermath", "upshot"], drill: { jp: "Het gevolg was een lange file", en: "The consequence was a long traffic jam" }, hint: "khe-VOLKH. A het-word; plural gevolgen. Tot gevolg hebben = to result in. Als gevolg van = as a result of." },
        { id: "nl-u52l2-leidentot", type: "vocab", front: "leiden tot", reading: "leidentot", meaning: "to lead to", example: { jp: "Te weinig slapen kan tot fouten leiden, omdat je dan sneller dingen vergeet.", en: "Too little sleep can lead to mistakes, because you forget things more quickly." }, accept: ["result in", "end in", "give rise to"], drill: { jp: "Dat kan leiden tot problemen", en: "That can lead to problems" }, hint: "LAY-den tot. leidde, heeft geleid. Tot comes with it: dat leidt tot problemen. On its own leiden = to lead (a team) — and Leiden is also a city." },
        { id: "nl-u52l2-waardoor", type: "vocab", front: "waardoor", reading: "waardoor", meaning: "as a result of which", example: { jp: "Ik was mijn sleutel vergeten, waardoor ik een uur buiten moest wachten.", en: "I'd forgotten my key, which meant I had to wait outside for an hour." }, accept: ["which meant that", "because of which", "which caused"], drill: { jp: "Het regende waardoor we binnen bleven", en: "It rained, so we stayed inside" }, hint: "waar-DOHR. Joins a result to a whole clause and sends the verb to the end: …, waardoor ik moest wachten. Compare daardoor (u29), which starts a NEW main clause: Daardoor moest ik wachten." },
        { id: "nl-u52l2-hierdoor", type: "vocab", front: "hierdoor", reading: "hierdoor", meaning: "because of this", example: { jp: "De school begint nu om negen uur. Hierdoor kunnen de kinderen langer slapen.", en: "School now starts at nine. Because of this the children can sleep longer." }, accept: ["as a result of this", "due to this", "this is why"], drill: { jp: "Hierdoor kwam ik te laat", en: "Because of this I was late" }, hint: "HEER-dohr. Like daardoor (u29), but pointing at something closer — what you have just said. It starts a main clause, so the verb comes next: Hierdoor ben ik moe." },
        { id: "nl-u52l2-opleveren", type: "vocab", front: "opleveren", reading: "opleveren", meaning: "to yield (bring in)", example: { jp: "Thuis werken levert veel tijd op, omdat je niet meer in de trein zit.", en: "Working from home saves a lot of time, because you're no longer sitting on the train." }, accept: ["bring in", "produce (a result)", "pay off"], drill: { jp: "Dat kan veel geld opleveren", en: "That can bring in a lot of money" }, hint: "OP-lay-ve-ren. Separable: het levert veel op, leverde op, heeft opgeleverd. What something gives you as a result — money, time, problems. Wat levert het op? = What's in it for us?" },
        { id: "nl-u52l2-uiteindelijk", type: "vocab", front: "uiteindelijk", reading: "uiteindelijk", meaning: "in the end (eventually)", example: { jp: "We hebben lang gezocht, maar uiteindelijk hebben we toch een huis gevonden.", en: "We searched for a long time, but in the end we did find a house." }, accept: ["eventually", "ultimately", "finally"], drill: { jp: "Uiteindelijk was iedereen tevreden", en: "In the end everyone was satisfied" }, hint: "uyt-AYN-de-luk. Literally 'out-end-ly'. Uiteindelijk = in the end, after a while; eindelijk = at last (with relief)." },
      ],
    },
    {
      id: "nl-u52l3",
      unit: 52,
      lesson: 3,
      title: "Influence and connection",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Say what influences what, whether two things are connected, and what something depends on: Het hangt af van het weer.",
      items: [
        { id: "nl-u52l3-invloed", type: "vocab", front: "de invloed", reading: "deinvloed", meaning: "influence", example: { jp: "Het weer heeft veel invloed op hoe ik me voel, zeker in de winter.", en: "The weather has a lot of influence on how I feel, especially in winter." }, accept: ["impact", "sway", "effect (influence)"], drill: { jp: "De invloed van internet is groot", en: "The influence of the internet is big" }, hint: "IN-vloot — the final d is said t. Plural: invloeden. Invloed op iets = influence on something (op!). Onder invloed = drunk, under the influence." },
        { id: "nl-u52l3-beinvloeden", type: "vocab", front: "beïnvloeden", reading: "beinvloeden", meaning: "to influence", example: { jp: "Vrienden beïnvloeden wat je koopt, ook als je denkt dat je zelf kiest.", en: "Friends influence what you buy, even when you think you're choosing yourself." }, accept: ["affect", "sway", "have an effect on"], drill: { jp: "Niemand kan mijn keuze beïnvloeden", en: "No one can influence my choice" }, hint: "be-IN-vloo-den — the trema on ï (u1) marks a new syllable: be-in. beïnvloedde, heeft beïnvloed. Not separable. Made from de invloed." },
        { id: "nl-u52l3-effect", type: "vocab", front: "het effect", reading: "heteffect", meaning: "effect", example: { jp: "Het medicijn had weinig effect, dus de dokter gaf me een ander.", en: "The medicine had little effect, so the doctor gave me a different one." }, accept: ["impact", "result", "consequence (effect)"], drill: { jp: "Het effect was heel klein", en: "The effect was very small" }, hint: "ef-FEKT, stress at the end. A het-word; plural effecten. Effect hebben op = to have an effect on." },
        { id: "nl-u52l3-verband", type: "vocab", front: "het verband", reading: "hetverband", meaning: "connection (link)", example: { jp: "Onderzoekers zien een verband tussen weinig slapen en slechte cijfers, maar ze weten nog niet precies hoe het werkt.", en: "Researchers see a link between little sleep and bad marks, but they don't yet know exactly how it works." }, accept: ["link", "relation", "correlation"], drill: { jp: "Ik zie het verband niet", en: "I don't see the connection" }, hint: "ver-BANT. A het-word; plural verbanden. In verband met = in connection with, because of (formal). The same word is a bandage — at the doctor's." },
        { id: "nl-u52l3-afhangen", type: "vocab", front: "afhangen", reading: "afhangen", meaning: "to depend", example: { jp: "Of we morgen gaan wandelen, hangt af van het weer.", en: "Whether we go walking tomorrow depends on the weather." }, accept: ["depend on", "be up to", "hinge on"], drill: { jp: "Dat zal van de prijs afhangen", en: "That will depend on the price" }, hint: "AF-hang-en. Separable: het hangt af van…, hing af, heeft afgehangen. Always with van. Dat hangt ervan af = it depends." },
        { id: "nl-u52l3-zorgenvoor", type: "vocab", front: "zorgen voor", reading: "zorgenvoor", meaning: "to take care of (bring about)", example: { jp: "De nieuwe trein zorgt voor minder vertraging, zodat mensen weer op tijd op hun werk komen.", en: "The new train means fewer delays, so people get to work on time again." }, accept: ["look after", "care for", "make sure of"], drill: { jp: "Ik zal zorgen voor de drankjes", en: "I'll take care of the drinks" }, hint: "ZOR-khen vohr. Two senses: to take care of (voor de kinderen zorgen) and to cause or provide (dat zorgt voor problemen). Ervoor zorgen dat… = to make sure that…" },
      ],
    },
    {
      id: "nl-u52l4",
      unit: 52,
      lesson: 4,
      title: "By chance or on purpose",
      cefr: "B1",
      dominantMode: "recognize",
      canDo: "Explain how something came about — by chance, on purpose, or because many people helped: Ik deed het niet expres.",
      items: [
        { id: "nl-u52l4-ontstaan", type: "vocab", front: "ontstaan", reading: "ontstaan", meaning: "to arise (come about)", example: { jp: "Het probleem is ontstaan toen twee collega's dezelfde taak kregen.", en: "The problem arose when two colleagues were given the same task." }, accept: ["come about", "emerge", "originate"], drill: { jp: "Zo is het idee ontstaan", en: "That's how the idea came about" }, hint: "ont-STAAN. Not separable: het ontstaat, ontstond, is ontstaan — with zijn, and the participle has no ge-. How something comes into being: een idee, een probleem, een stad." },
        { id: "nl-u52l4-gebeurtenis", type: "vocab", front: "de gebeurtenis", reading: "degebeurtenis", meaning: "event", example: { jp: "Die gebeurtenis heeft alles veranderd, omdat ik daarna een andere opleiding koos.", en: "That event changed everything, because afterwards I chose a different course." }, accept: ["occurrence", "happening", "incident"], drill: { jp: "De gebeurtenis staat in de krant", en: "The event is in the newspaper" }, hint: "khe-BEUR-te-nis. Plural: gebeurtenissen. From gebeuren (u14) = to happen. Een evenement is a planned event (a festival); een gebeurtenis is anything that happens." },
        { id: "nl-u52l4-toevallig", type: "vocab", front: "toevallig", reading: "toevallig", meaning: "by chance", example: { jp: "Ik zag toevallig Daan in de supermarkt, terwijl hij eigenlijk in Spanje zou zijn.", en: "I happened to see Daan in the supermarket, although he was supposed to be in Spain." }, accept: ["coincidentally", "accidentally", "by coincidence"], drill: { jp: "Ken jij toevallig een goede kapper", en: "Do you happen to know a good hairdresser" }, hint: "TOO-val-luk. From het toeval = chance. In a question it softens: weet jij toevallig… = do you happen to know…" },
        { id: "nl-u52l4-expres", type: "vocab", front: "expres", reading: "expres", meaning: "on purpose", example: { jp: "Ik deed het niet expres, maar het glas viel toch van de tafel.", en: "I didn't do it on purpose, but the glass still fell off the table." }, accept: ["deliberately", "intentionally", "purposely"], drill: { jp: "Hij doet het expres", en: "He's doing it on purpose" }, hint: "eks-PRES, stress at the end. A spoken word; in writing opzettelijk or met opzet. Niet expres! = I didn't mean to!" },
        { id: "nl-u52l4-bijdragen", type: "vocab", front: "bijdragen", reading: "bijdragen", meaning: "to contribute", example: { jp: "Iedereen kan bijdragen aan een schonere buurt, bijvoorbeeld door zijn afval niet op straat te laten liggen.", en: "Everyone can contribute to a cleaner neighbourhood, for example by not leaving their rubbish in the street." }, accept: ["add to", "chip in", "help out (contribute)"], drill: { jp: "Wil jij iets bijdragen", en: "Do you want to contribute something" }, hint: "BAY-draa-khen. Separable: ik draag bij, droeg bij, heeft bijgedragen. Bijdragen aan iets = to contribute to something. De bijdrage = the contribution (also a fee)." },
        { id: "nl-u52l4-logisch", type: "vocab", front: "logisch", reading: "logisch", meaning: "logical (makes sense)", example: { jp: "Het is logisch dat je moe bent, want je hebt de hele week veel gewerkt.", en: "It makes sense that you're tired, because you've worked a lot all week." }, accept: ["logical", "sensible", "obvious"], drill: { jp: "Dat klinkt heel logisch", en: "That sounds very logical" }, hint: "LOH-khees — throat g, and -isch is said -ees. -e form: een logische vraag. Logisch! on its own = Of course! / Makes sense!" },
      ],
    },
  ],
};
