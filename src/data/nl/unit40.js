// NL Unit 40 — Feesten ("Celebrations") — A2
// Slot: coverage-a2-1, themed on celebrations. A Dutch birthday is a ritual of its
// own (you congratulate the whole family, the jarige brings the treats, everyone sits
// in a circle), so lesson 1 teaches that, not just the nouns. Lesson 3 is the Dutch
// year: Kerst, oud en nieuw, Pasen; Sinterklaas lives in hints only (allocation).
// de verjaardag is A1 (u9) and used freely. de uitnodiging belongs to u48 — this
// unit cards the verb uitnodigen. Examples lean on u39's strong verbs in the past.
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT40 = {
  id: "nl-u40",
  lang: "nl",
  title: "Feesten",
  order: 40,
  stage: "a2",
  lessons: [
    {
      id: "nl-u40l1",
      unit: 40,
      lesson: 1,
      title: "A Dutch birthday",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Congratulate someone on a birthday the Dutch way — Opa wordt tachtig! — and talk about the cake, the candles and the presents.",
      items: [
        { id: "nl-u40l1-jarig", type: "vocab", front: "jarig", reading: "jarig", meaning: "having a birthday (today)", example: { jp: "Mijn zus is morgen jarig.", en: "It's my sister's birthday tomorrow." }, accept: ["birthday (it's my)", "be having a birthday", "celebrating a birthday"], drill: { jp: "Wie is er vandaag jarig", en: "Whose birthday is it today" }, hint: "YAA-rukh, j = y, throaty g. An adjective, so you say Ik BEN jarig — English has no single word for it. de jarige = the birthday girl or boy. de verjaardag (unit 9) is the day itself." },
        { id: "nl-u40l1-feliciteren", type: "vocab", front: "feliciteren", reading: "feliciteren", meaning: "to congratulate", example: { jp: "Wij hebben mijn moeder gisteren gefeliciteerd.", en: "We congratulated my mother yesterday." }, accept: ["wish happy birthday", "offer congratulations", "say congratulations"], drill: { jp: "Ik wil je graag feliciteren", en: "I'd like to congratulate you" }, hint: "fay-lee-see-TAY-ruh. Weak: feliciteerde, heeft gefeliciteerd. Gefeliciteerd! = congratulations, happy birthday. At a Dutch birthday you congratulate EVERYONE — parents, partner, grandparents: Gefeliciteerd met je zoon!" },
        { id: "nl-u40l1-cadeau", type: "vocab", front: "het cadeau", reading: "hetcadeau", meaning: "present (gift)", example: { jp: "Ik kreeg een mooi cadeau van mijn oma.", en: "I got a lovely present from my grandma." }, accept: ["gift", "present", "birthday present"], drill: { jp: "Het cadeau is voor jou", en: "The present is for you" }, hint: "ka-DOH — French spelling, Dutch sound. A het-word; plural cadeaus. Shops also spell it kado. een cadeau geven = to give a present; uitpakken = to unwrap it." },
        { id: "nl-u40l1-uitpakken", type: "vocab", front: "uitpakken", reading: "uitpakken", meaning: "to unwrap", example: { jp: "De kinderen pakten meteen hun cadeaus uit.", en: "The children unwrapped their presents straight away." }, accept: ["unpack", "open (a present)", "unwrap a present"], drill: { jp: "Mag ik het cadeau nu uitpakken", en: "May I unwrap the present now" }, hint: "UYT-pak-kuh, rounded ui. Separable: ik pak het uit, past pakte uit, perfect heeft uitgepakt. Also to unpack a suitcase. The Dutch unwrap a present on the spot, while the giver watches." },
        { id: "nl-u40l1-taart", type: "vocab", front: "de taart", reading: "detaart", meaning: "cake", example: { jp: "Opa heeft een grote taart gekocht.", en: "Grandpa bought a big cake." }, accept: ["tart", "gateau", "birthday cake"], drill: { jp: "De taart is heel lekker", en: "The cake is very tasty" }, hint: "TAHRT, long aa. A de-word; plural taarten. A cake or tart for a celebration; de cake is a plain loaf cake. Coffee with taart is part of every Dutch birthday." },
        { id: "nl-u40l1-kaars", type: "vocab", front: "de kaars", reading: "dekaars", meaning: "candle", example: { jp: "Er stonden tien kaarsen op de taart.", en: "There were ten candles on the cake." }, accept: ["taper", "candlelight", "birthday candle"], drill: { jp: "Waar is de kaars", en: "Where is the candle" }, hint: "KAHRS, long aa. A de-word; plural kaarsen; de kaarsjes are the little ones on a cake. Dutch homes burn candles all winter long — part of what makes a room gezellig." },
        { id: "nl-u40l1-tachtig", type: "vocab", front: "tachtig", reading: "tachtig", meaning: "eighty", example: { jp: "Opa wordt vandaag tachtig — gefeliciteerd!", en: "Grandpa turns eighty today — congratulations!" }, accept: ["80", "number eighty", "eighty of them"], drill: { jp: "Mijn oma is tachtig", en: "My grandma is eighty" }, hint: "TAKH-tukh — the odd one out: acht gets a t in front, so 80 is tachtig but 18 is achttien. Negentig = 90." },
      ],
    },
    {
      id: "nl-u40l2",
      unit: 40,
      lesson: 2,
      title: "Throwing a party",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Invite people to a party, say what you are celebrating, and talk about the guests and the decorations.",
      items: [
        { id: "nl-u40l2-feest", type: "vocab", front: "het feest", reading: "hetfeest", meaning: "party (celebration)", example: { jp: "Gisteren was er een groot feest bij Sanne thuis.", en: "Yesterday there was a big party at Sanne's house." }, accept: ["celebration", "party", "festivity"], drill: { jp: "Kom jij ook naar het feest", en: "Are you coming to the party too" }, hint: "FAYST. A het-word; plural feesten. een feestje = a (smaller) party — the word you will hear most. Also a religious festival: het Suikerfeest." },
        { id: "nl-u40l2-vieren", type: "vocab", front: "vieren", reading: "vieren", meaning: "to celebrate", example: { jp: "Wij hebben zijn verjaardag thuis gevierd.", en: "We celebrated his birthday at home." }, accept: ["have a party", "mark (an occasion)", "celebrate"], drill: { jp: "Wat gaan jullie vieren", en: "What are you going to celebrate" }, hint: "VEE-ruh, v close to f. Weak: vierde, heeft gevierd. Careful: vier is also four — wij vieren is we celebrate, not we four." },
        { id: "nl-u40l2-uitnodigen", type: "vocab", front: "uitnodigen", reading: "uitnodigen", meaning: "to invite", example: { jp: "Sanne heeft twintig collega's uitgenodigd.", en: "Sanne invited twenty colleagues." }, accept: ["ask (to come)", "invite over", "ask over"], drill: { jp: "Wie wil jij uitnodigen", en: "Who do you want to invite" }, hint: "UYT-noh-duh-khuh. Separable: ik nodig je uit, past nodigde uit, perfect heeft uitgenodigd. Ik nodig je uit voor mijn feest = I'm inviting you to my party. de uitnodiging (coming in unit 48) is the invitation." },
        { id: "nl-u40l2-gast", type: "vocab", front: "de gast", reading: "degast", meaning: "guest", example: { jp: "De gasten kwamen om acht uur.", en: "The guests came at eight o'clock." }, accept: ["visitor", "invitee", "houseguest"], drill: { jp: "De gast krijgt een stuk taart", en: "The guest gets a piece of cake" }, hint: "KHAHST, throaty g. A de-word; plural gasten. The host is de gastheer, the hostess de gastvrouw. At a Dutch birthday the gasten sit in a circle, de kring, and everyone shakes hands on arrival." },
        { id: "nl-u40l2-slingers", type: "vocab", front: "de slingers", reading: "deslingers", meaning: "streamers (bunting)", example: { jp: "De kinderen maakten slingers voor het feest.", en: "The children made streamers for the party." }, accept: ["bunting", "streamers", "paper chains"], drill: { jp: "Zijn de slingers al klaar", en: "Are the streamers ready yet" }, hint: "SLING-urs, ng as in sing. Carded in the plural, the way it is used; one string is de slinger. Paper streamers or flag bunting strung across the room: no Dutch birthday is without them." },
        { id: "nl-u40l2-ballon", type: "vocab", front: "de ballon", reading: "deballon", meaning: "balloon", example: { jp: "Er waren veel ballonnen op het feest.", en: "There were lots of balloons at the party." }, accept: ["balloon", "party balloon", "hot-air balloon"], drill: { jp: "Waar is de ballon van Emma", en: "Where is Emma's balloon" }, hint: "bah-LON, stress at the end. A de-word; plural ballonnen — double n. A hot-air balloon is de luchtballon." },
      ],
    },
    {
      id: "nl-u40l3",
      unit: 40,
      lesson: 3,
      title: "The Dutch holiday year",
      cefr: "A2",
      dominantMode: "recognize",
      canDo: "Name the big Dutch holidays, wish someone a happy new year, and say how you spent Christmas or New Year's Eve.",
      items: [
        { id: "nl-u40l3-kerst", type: "vocab", front: "de kerst", reading: "dekerst", meaning: "Christmas", example: { jp: "Met de kerst waren wij bij mijn ouders.", en: "At Christmas we were at my parents'." }, accept: ["Christmas", "Xmas", "Christmastime"], drill: { jp: "Wat doe jij met de kerst", en: "What are you doing at Christmas" }, hint: "KERST. Usually met de kerst = at Christmas; also Kerstmis. Two public holidays, eerste en tweede kerstdag (25 and 26 December). Traditionally Dutch children get their presents from Sinterklaas on 5 December, not at Christmas." },
        { id: "nl-u40l3-oudennieuw", type: "vocab", front: "oud en nieuw", reading: "oudennieuw", meaning: "New Year's Eve", example: { jp: "Oud en nieuw hebben wij bij vrienden gevierd.", en: "We celebrated New Year's Eve with friends." }, accept: ["New Year's Eve", "New Year", "the 31st of December"], drill: { jp: "Oud en nieuw vieren we thuis", en: "We celebrate New Year's Eve at home" }, hint: "OWT en NEEW — literally old and new: the night between the two years. The formal name is oudejaarsavond. At midnight everyone wishes gelukkig nieuwjaar and the fireworks start." },
        { id: "nl-u40l3-gelukkignieuwjaar", type: "vocab", front: "gelukkig nieuwjaar", reading: "gelukkignieuwjaar", meaning: "happy New Year", example: { jp: "Om twaalf uur zeiden we: gelukkig nieuwjaar!", en: "At twelve o'clock we said: happy New Year!" }, accept: ["happy new year to you", "best wishes for the new year", "have a good new year"], drill: { jp: "Wij wensen jullie een gelukkig nieuwjaar", en: "We wish you a happy New Year" }, hint: "khuh-LUK-kukh NEEW-yahr. gelukkig (unit 22) is happy. You say it from midnight on 31 December until about mid-January, to everyone you see for the first time that year — with three kisses for friends." },
        { id: "nl-u40l3-vuurwerk", type: "vocab", front: "het vuurwerk", reading: "hetvuurwerk", meaning: "fireworks", example: { jp: "Bij ons in de straat was veel vuurwerk.", en: "There were a lot of fireworks in our street." }, accept: ["firework", "fireworks display", "pyrotechnics"], drill: { jp: "De hond is bang voor het vuurwerk", en: "The dog is scared of the fireworks" }, hint: "VUUR-werk — uu has no English match: say ee with rounded lips. A het-word, no plural: het vuur (fire) + het werk. Fireworks belong to New Year's Eve, at midnight." },
        { id: "nl-u40l3-oliebol", type: "vocab", front: "de oliebol", reading: "deoliebol", meaning: "New Year's doughnut", example: { jp: "Met oud en nieuw aten we oliebollen.", en: "On New Year's Eve we ate oliebollen." }, accept: ["Dutch doughnut", "doughnut ball", "fried dough ball"], drill: { jp: "De oliebol is nog warm", en: "The oliebol is still warm" }, hint: "OH-lee-bol. A de-word; plural oliebollen — literally oil balls: deep-fried dough, often with raisins, under a snow of powdered sugar. Sold from street stalls all December." },
        { id: "nl-u40l3-pasen", type: "vocab", front: "Pasen", reading: "pasen", meaning: "Easter", example: { jp: "Met Pasen kregen de kinderen eieren.", en: "At Easter the children got eggs." }, accept: ["Easter", "Eastertime", "Easter weekend"], drill: { jp: "Pasen valt dit jaar vroeg", en: "Easter falls early this year" }, hint: "PAH-suh — no article, like a name. Two public holidays, eerste en tweede paasdag. het paasei = Easter egg. Pinksteren (Whitsun) follows seven weeks later." },
      ],
    },
    {
      id: "nl-u40l4",
      unit: 40,
      lesson: 4,
      title: "Treats, toasts and surprises",
      cefr: "A2",
      dominantMode: "produce",
      canDo: "Treat your colleagues, raise a toast, and talk about a wedding, a visit, a surprise or King's Day.",
      items: [
        { id: "nl-u40l4-trakteren", type: "vocab", front: "trakteren", reading: "trakteren", meaning: "to treat (others)", example: { jp: "Op zijn verjaardag trakteerde Daan op taart.", en: "On his birthday Daan treated everyone to cake." }, accept: ["treat", "stand a round", "pay for everyone"], drill: { jp: "Wie gaat er vandaag trakteren", en: "Who is treating today" }, hint: "trahk-TAY-ruh. Weak: trakteerde, heeft getrakteerd. On your OWN birthday you bring the treats — cake to the office, sweets to school. trakteren op = to treat to: Ik trakteer op koffie." },
        { id: "nl-u40l4-proosten", type: "vocab", front: "proosten", reading: "proosten", meaning: "to toast (with drinks)", example: { jp: "Wij hebben op het nieuwe jaar geproost.", en: "We drank a toast to the new year." }, accept: ["raise a glass", "drink to", "say cheers"], drill: { jp: "Laten we op Emma proosten", en: "Let's drink a toast to Emma" }, hint: "PROHS-tuh. Weak: proostte, heeft geproost. You raise your glass and say Proost! — or Gezondheid!, which is also what you say after a sneeze. proosten op = to toast to." },
        { id: "nl-u40l4-verrassing", type: "vocab", front: "de verrassing", reading: "deverrassing", meaning: "surprise", example: { jp: "Het feest was een grote verrassing voor mijn moeder.", en: "The party was a big surprise for my mother." }, accept: ["surprise", "surprise party", "shock (pleasant)"], drill: { jp: "De verrassing was heel leuk", en: "The surprise was great fun" }, hint: "ver-RAHS-sing. A de-word; plural verrassingen. From verrassen, to surprise. At Sinterklaas a surprise (said sur-PREE-zuh) is a home-made disguised present that comes with a poem." },
        { id: "nl-u40l4-bruiloft", type: "vocab", front: "de bruiloft", reading: "debruiloft", meaning: "wedding", example: { jp: "Vorig jaar waren wij op de bruiloft van mijn broer.", en: "Last year we were at my brother's wedding." }, accept: ["wedding", "marriage ceremony", "wedding party"], drill: { jp: "De bruiloft is volgende maand", en: "The wedding is next month" }, hint: "BRUY-loft, rounded ui. A de-word; plural bruiloften. getrouwd (unit 4) is what you are afterwards. Dutch couples marry at the town hall, het gemeentehuis, often with a church or party afterwards." },
        { id: "nl-u40l4-bezoek", type: "vocab", front: "het bezoek", reading: "hetbezoek", meaning: "visit (visitors)", example: { jp: "Gisteren kregen wij bezoek van mijn oma.", en: "Yesterday we had a visit from my grandma." }, accept: ["visit", "visitors", "company (guests)"], drill: { jp: "Het bezoek komt om drie uur", en: "The visitors are coming at three o'clock" }, hint: "buh-ZOOK — oe = oo. A het-word. Bezoek krijgen = to have visitors; op bezoek gaan = to go visiting. It also means the visitors themselves: Het bezoek is er! From bezoeken (unit 21)." },
        { id: "nl-u40l4-koningsdag", type: "vocab", front: "Koningsdag", reading: "koningsdag", meaning: "King's Day", example: { jp: "Op Koningsdag was de stad helemaal oranje.", en: "On King's Day the city was completely orange." }, accept: ["Kingsday", "the king's birthday", "Dutch national holiday"], drill: { jp: "Op Koningsdag verkopen kinderen hun oude boeken", en: "On King's Day children sell their old books" }, hint: "KOH-nings-dahkh. No article, like a name — 27 April, the king's birthday. The whole country wears oranje and the streets become a vrijmarkt, a free market where anyone may sell. Before 2014 it was Koninginnedag." },
      ],
    },
  ],
};
