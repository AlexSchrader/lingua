// NL Unit 68 — Relaties ("Relationships") — B1
// Slot u68, theme: partners, arguing and making up, friends and neighbours, support.
// The allocation's "het uitmaken" is carded as the fixed expression it is: het is the
// object inside the idiom (ik maak het uit), not an infinitive-noun. het vertrouwen is
// u58's and het respect went to u58 and omgaan met to u60 first. trouwen and scheiden belong to u76 — kept out
// of the examples. getrouwd, verliefd, houden van, jaloers, eenzaam and zelfstandig were
// carded in A1/A2 and are used freely. Refills stay in theme: het stel, het huwelijk,
// vrijgezel, de ex, goedmaken, vergeven, de vriendschap, opschieten, de band,
// de schoonfamilie, de opvoeding, de liefde, de eenzaamheid.
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT68 = {
  id: "nl-u68",
  lang: "nl",
  title: "Relaties",
  order: 68,
  stage: "b1",
  lessons: [
    {
      id: "nl-u68l1",
      unit: 68,
      lesson: 1,
      title: "Partners and couples",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Talk about relationships and living together: partner, couple, marriage, being single.",
      items: [
        { id: "nl-u68l1-relatie", type: "vocab", front: "de relatie", reading: "derelatie", meaning: "relationship", example: { jp: "Ze hebben al vijf jaar een relatie, maar ze wonen nog niet samen.", en: "They've been in a relationship for five years, but they don't live together yet." }, accept: ["romantic relationship", "relation", "partnership"], drill: { jp: "De relatie duurde maar een jaar", en: "The relationship only lasted a year" }, hint: "ray-LAA-tsee — -tie said 'tsee'. Plural: relaties. Een relatie hebben (met) = be in a relationship (with). Also a business contact." },
        { id: "nl-u68l1-partner", type: "vocab", front: "de partner", reading: "departner", meaning: "partner (in a couple)", example: { jp: "Mijn partner en ik koken om de beurt, zodat niemand alles alleen hoeft te doen.", en: "My partner and I take turns cooking, so that nobody has to do everything alone." }, accept: ["significant other", "other half", "boyfriend or girlfriend"], drill: { jp: "De partner van Sanne heet Daan", en: "Sanne's partner is called Daan" }, hint: "PART-ner — the English word. Plural: partners. Neutral for husband, wife, boyfriend or girlfriend — very common in NL, where many couples never marry." },
        { id: "nl-u68l1-stel", type: "vocab", front: "het stel", reading: "hetstel", meaning: "couple (two partners)", example: { jp: "Het is een leuk stel, hoewel ze heel verschillend zijn.", en: "They're a nice couple, although they're very different." }, accept: ["pair (couple)", "twosome", "two people together"], drill: { jp: "Het stel woont in Utrecht", en: "The couple lives in Utrecht" }, hint: "STEL. A het-word; plural stellen. Een stel = a couple; also 'a bunch': een stel vrienden. Een stelletje = a (young) couple." },
        { id: "nl-u68l1-samenwonen", type: "vocab", front: "samenwonen", reading: "samenwonen", meaning: "to live together", example: { jp: "Ze gaan volgend jaar samenwonen, omdat twee keer huur betalen te duur is.", en: "They're moving in together next year, because paying rent twice is too expensive." }, accept: ["cohabit", "move in together", "share a home"], drill: { jp: "Wanneer gaan jullie samenwonen", en: "When are you moving in together" }, hint: "SAA-men-woh-nen. Separable: we wonen samen, woonden samen, hebben samengewoond. Common in NL; a samenlevingscontract makes it official." },
        { id: "nl-u68l1-huwelijk", type: "vocab", front: "het huwelijk", reading: "hethuwelijk", meaning: "marriage", example: { jp: "Hun huwelijk is na al die jaren nog steeds goed, omdat ze altijd eerlijk tegen elkaar zijn.", en: "Their marriage is still good after all those years, because they're always honest with each other." }, accept: ["matrimony", "married life", "wedlock"], drill: { jp: "Het huwelijk van mijn ouders is sterk", en: "My parents' marriage is strong" }, hint: "HUU-we-luk — uu a long rounded ee, -lijk said 'luk'. A het-word; plural huwelijken. The bond itself; de bruiloft (u40) is the wedding party." },
        { id: "nl-u68l1-vrijgezel", type: "vocab", front: "vrijgezel", reading: "vrijgezel", meaning: "single (unmarried)", example: { jp: "Mijn broer is nog vrijgezel, maar hij zoekt eigenlijk wel een partner.", en: "My brother is still single, but he is actually looking for a partner." }, accept: ["unmarried", "unattached", "bachelor"], drill: { jp: "Ik ben al jaren vrijgezel", en: "I've been single for years" }, hint: "vray-khe-ZEL — ij of u1, throat g. An adjective and a noun: hij is vrijgezel / een vrijgezel. Het vrijgezellenfeest = hen or stag party." },
      ],
    },
    {
      id: "nl-u68l2",
      unit: 68,
      lesson: 2,
      title: "Arguing, breaking up, making up",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Talk about rows, break-ups and putting things right again.",
      items: [
        { id: "nl-u68l2-ruzie", type: "vocab", front: "de ruzie", reading: "deruzie", meaning: "argument (quarrel)", example: { jp: "De ruzie begon om iets kleins, maar na een uur waren ze allebei heel boos.", en: "The argument started over something small, but after an hour they were both very angry." }, accept: ["row", "fight (verbal)", "falling-out"], drill: { jp: "De ruzie duurde de hele avond", en: "The argument lasted all evening" }, hint: "RUU-zee — uu a long rounded ee. Plural: ruzies. Ruzie hebben = be at odds. A calm exchange of views is een discussie." },
        { id: "nl-u68l2-ruziemaken", type: "vocab", front: "ruzie maken", reading: "ruziemaken", meaning: "to argue (have a row)", example: { jp: "Mijn broer en ik maakten vroeger altijd ruzie, maar nu zijn we goede vrienden.", en: "My brother and I always used to argue, but now we're good friends." }, accept: ["quarrel", "bicker", "have a row"], drill: { jp: "Ze willen geen ruzie maken", en: "They don't want to argue" }, hint: "RUU-zee MAA-ken. A fixed verb phrase: ik maak ruzie, maakte ruzie, heb ruzie gemaakt. Ruzie maken OVER geld = argue about money." },
        { id: "nl-u68l2-hetuitmaken", type: "vocab", front: "het uitmaken", reading: "hetuitmaken", meaning: "to break up (end a relationship)", example: { jp: "Ze heeft het uitgemaakt, omdat hij nooit tijd voor haar had.", en: "She broke up with him, because he never had time for her." }, accept: ["split up", "dump someone", "end it"], drill: { jp: "Sanne wil het uitmaken met Bram", en: "Sanne wants to break up with Bram" }, hint: "het UYT-maa-ken — ui of u1. The het belongs to the expression: ik maak het uit, maakte het uit, heb het uitgemaakt (met iemand). Het is uit = it's over between them." },
        { id: "nl-u68l2-ex", type: "vocab", front: "de ex", reading: "deex", meaning: "ex (former partner)", example: { jp: "Ik heb nog steeds contact met mijn ex, omdat we samen een kind hebben.", en: "I'm still in touch with my ex, because we have a child together." }, accept: ["former partner", "ex-boyfriend", "ex-girlfriend"], drill: { jp: "De ex van Daan woont hier", en: "Daan's ex lives here" }, hint: "EKS. Plural: exen. Mijn ex = my ex. As a prefix it works like English: ex-collega, ex-vriendin." },
        { id: "nl-u68l2-goedmaken", type: "vocab", front: "goedmaken", reading: "goedmaken", meaning: "to make up for (put right)", example: { jp: "Het spijt me dat ik zo boos was, en ik wil het graag goedmaken.", en: "I'm sorry I was so angry, and I'd really like to make it up to you." }, accept: ["make amends", "make it up", "put right"], drill: { jp: "Hoe kan ik dit goedmaken", en: "How can I make up for this" }, hint: "KHOOT-maa-ken — throat g, oe = 'oo'. Separable: ik maak het goed, maakte goed, heb goedgemaakt. Het weer goedmaken (met iemand) = make up after a row." },
        { id: "nl-u68l2-vergeven", type: "vocab", front: "vergeven", reading: "vergeven", meaning: "to forgive", example: { jp: "Ze heeft haar zus vergeven, hoewel die tegen haar gelogen had.", en: "She has forgiven her sister, although her sister had lied to her." }, accept: ["pardon", "excuse (forgive)", "let it go"], drill: { jp: "Ik kan haar niet vergeven", en: "I can't forgive her" }, hint: "ver-KHAY-ven — throat g. Strong: vergaf, heeft vergeven. Iemand iets vergeven = forgive someone for something. Vergeef me = forgive me." },
      ],
    },
    {
      id: "nl-u68l3",
      unit: 68,
      lesson: 3,
      title: "Friends, neighbours and in-laws",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Talk about the people around you — acquaintances, neighbours, friends, in-laws — and how you get on with them.",
      items: [
        { id: "nl-u68l3-kennis", type: "vocab", front: "de kennis", reading: "dekennis", meaning: "acquaintance", example: { jp: "Hij is geen echte vriend, maar meer een kennis van het werk.", en: "He's not a real friend, more an acquaintance from work." }, accept: ["someone you know", "contact (person)", "casual friend"], drill: { jp: "Ik zag de kennis gisteren in de stad", en: "I saw the acquaintance in town yesterday" }, hint: "KEN-nis. Plural: kennissen. The same word, uncountable, means 'knowledge': kennis van het Nederlands. From kennen (u13)." },
        { id: "nl-u68l3-buurman", type: "vocab", front: "de buurman", reading: "debuurman", meaning: "neighbour (man)", example: { jp: "Onze buurman helpt altijd als er iets kapot is, dus met kerst krijgt hij van ons een fles wijn.", en: "Our neighbour always helps when something's broken, so at Christmas he gets a bottle of wine from us." }, accept: ["next-door neighbour", "man next door", "male neighbour", "neighbor (man)", "next-door neighbor", "male neighbor"], drill: { jp: "De buurman heeft een nieuwe hond", en: "The neighbour has a new dog" }, hint: "BUUR-man — uu a long rounded ee. Plural: buurmannen (or just de buren, u30). A woman is de buurvrouw." },
        { id: "nl-u68l3-vriendschap", type: "vocab", front: "de vriendschap", reading: "devriendschap", meaning: "friendship", example: { jp: "Onze vriendschap is heel sterk, omdat we elkaar al sinds de basisschool kennen.", en: "Our friendship is very strong, because we've known each other since primary school." }, accept: ["companionship", "bond of friendship", "being friends"], drill: { jp: "De vriendschap is belangrijk voor haar", en: "The friendship is important to her" }, hint: "VREENT-skhap — ie = 'ee', sch = s + throat ch. Plural: vriendschappen. de vriend (u4) + -schap, like English -ship." },
        { id: "nl-u68l3-opschieten", type: "vocab", front: "opschieten", reading: "opschieten", meaning: "to get along (with someone)", example: { jp: "Ik kan goed met mijn nieuwe collega opschieten, hoewel we het niet altijd eens zijn.", en: "I get on well with my new colleague, although we don't always agree." }, accept: ["get on", "get on well", "hit it off"], drill: { jp: "De kinderen kunnen goed met elkaar opschieten", en: "The children get on well with each other" }, hint: "OP-skhee-ten — sch = s + throat ch, ie = 'ee'. Separable and strong: we schieten goed op, schoten op, zijn opgeschoten. Goed met iemand kunnen opschieten = get on well with someone. Second sense: hurry up — Schiet op!" },
        { id: "nl-u68l3-band", type: "vocab", front: "de band", reading: "deband", meaning: "bond (close tie)", example: { jp: "Ik heb een sterke band met mijn zus, omdat we samen veel hebben meegemaakt.", en: "I have a strong bond with my sister, because we've been through a lot together." }, accept: ["close tie", "connection", "attachment"], drill: { jp: "De band met mijn opa is sterk", en: "The bond with my grandpa is strong" }, hint: "BANT, final d said t. Plural: banden. Three meanings: a bond between people, a tyre (een lekke band) and a music band. Een goede band hebben met = be close to." },
        { id: "nl-u68l3-schoonfamilie", type: "vocab", front: "de schoonfamilie", reading: "deschoonfamilie", meaning: "in-laws", example: { jp: "Met kerst gaan we naar mijn schoonfamilie, hoewel ik liever thuis zou blijven.", en: "At Christmas we're going to my in-laws, although I'd rather stay at home." }, accept: ["family-in-law", "partner's family", "relatives by marriage"], drill: { jp: "De schoonfamilie komt zondag eten", en: "The in-laws are coming for dinner on Sunday" }, hint: "SKHOHN-fa-mee-lee — sch = s + throat ch. schoon- = -in-law: de schoonmoeder, de schoonvader, de schoonzus. de familie (u4) is the wider family." },
      ],
    },
    {
      id: "nl-u68l4",
      unit: 68,
      lesson: 4,
      title: "Love, support and dependence",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Say who supports you, how you were raised, and talk about love, dependence and loneliness.",
      items: [
        { id: "nl-u68l4-steunen", type: "vocab", front: "steunen", reading: "steunen", meaning: "to support", example: { jp: "Mijn ouders steunen mijn broer altijd, ook als ze het niet met zijn keuzes eens zijn.", en: "My parents always support my brother, even when they don't agree with his choices." }, accept: ["back", "stand by", "back up"], drill: { jp: "Wij steunen het plan van Fleur", en: "We support Fleur's plan" }, hint: "STEU-nen — eu of u1. Regular: steunde, heeft gesteund. Iemand steunen = support someone, emotionally or politically. Also physically: lean on." },
        { id: "nl-u68l4-steun", type: "vocab", front: "de steun", reading: "desteun", meaning: "support (help)", example: { jp: "Zonder de steun van mijn vrienden was die moeilijke tijd veel zwaarder geweest.", en: "Without my friends' support, that difficult time would have been much harder." }, accept: ["backing", "encouragement", "help (support)"], drill: { jp: "Bedankt voor de steun", en: "Thanks for the support" }, hint: "STEUN — eu of u1. Uncountable. From steunen. Also a physical prop. Steun zoeken bij = look to someone for support." },
        { id: "nl-u68l4-afhankelijk", type: "vocab", front: "afhankelijk", reading: "afhankelijk", meaning: "dependent", example: { jp: "Omdat ze geen eigen inkomen heeft, is ze afhankelijk van haar partner.", en: "Because she has no income of her own, she's dependent on her partner." }, accept: ["reliant", "relying on", "not independent"], drill: { jp: "Kinderen zijn afhankelijk van hun ouders", en: "Children are dependent on their parents" }, hint: "af-HAN-ke-luk — -lijk said 'luk'. Always VAN: afhankelijk van. -e form: een afhankelijke relatie. Dat is afhankelijk van… = that depends on…" },
        { id: "nl-u68l4-opvoeding", type: "vocab", front: "de opvoeding", reading: "deopvoeding", meaning: "upbringing", example: { jp: "Mijn ouders waren streng in mijn opvoeding, maar nu begrijp ik waarom.", en: "My parents were strict in bringing me up, but now I understand why." }, accept: ["parenting", "raising children", "rearing"], drill: { jp: "De opvoeding van kinderen kost tijd", en: "Raising children takes time" }, hint: "OP-voo-ding — oe = 'oo'. Uncountable. From opvoeden = to bring up (children); voeden = to feed. Een goede opvoeding = a good upbringing, and good manners." },
        { id: "nl-u68l4-liefde", type: "vocab", front: "de liefde", reading: "deliefde", meaning: "love", example: { jp: "De liefde voor muziek kreeg ik van mijn vader, want hij zong altijd thuis.", en: "I got my love of music from my father, because he was always singing at home." }, accept: ["affection", "romance", "devotion"], drill: { jp: "De liefde is blind", en: "Love is blind" }, hint: "LEEF-de — ie = 'ee'. Uncountable; the plural liefdes means love affairs. The verb is houden van (u22). Liefde op het eerste gezicht = love at first sight." },
        { id: "nl-u68l4-eenzaamheid", type: "vocab", front: "de eenzaamheid", reading: "deeenzaamheid", meaning: "loneliness", example: { jp: "Eenzaamheid is een groot probleem bij oude mensen, omdat ze vaak alleen wonen.", en: "Loneliness is a big problem among old people, because they often live alone." }, accept: ["isolation", "solitude", "being lonely"], drill: { jp: "De eenzaamheid was soms zwaar", en: "The loneliness was sometimes hard" }, hint: "AYN-zaam-hayt. Uncountable. eenzaam (u22) + -heid. NL holds a yearly Week tegen Eenzaamheid." },
      ],
    },
  ],
};
