// NL Unit 31 — Karakter ("Character") — A2
// Slot u31, theme: personality adjectives. A1 already owns aardig, so the
// allocation's gezellig, eerlijk, lui, slim, dom, verlegen, grappig, streng,
// geduldig, vriendelijk and het karakter are carded, plus refills in the theme.
// Feelings and moods (blij, boos, trots, jaloers…) are u22's — this unit is
// about what someone IS like, not how they feel today.
// Adjectives are base-form fronts; every hint gives the -e form, and every drill
// is predicative so it contains the base form (unit1.js rule 3).
// False friends flagged in hints: slim (= clever), brutaal (= cheeky).
// Conventions are declared in nl/unit1.js. lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT31 = {
  id: "nl-u31",
  lang: "nl",
  title: "Karakter",
  order: 31,
  stage: "a2",
  lessons: [
    {
      id: "nl-u31l1",
      unit: 31,
      lesson: 1,
      title: "Kind, honest and patient",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Describe someone's good side — vriendelijk, eerlijk, geduldig, behulpzaam — and call an evening gezellig.",
      items: [
        { id: "nl-u31l1-vriendelijk", type: "vocab", front: "vriendelijk", reading: "vriendelijk", meaning: "friendly", example: { jp: "De verkoper was heel vriendelijk en hielp me snel.", en: "The shop assistant was very friendly and helped me quickly." }, accept: ["kind", "amiable", "pleasant (to people)"], drill: { jp: "Onze buren zijn heel vriendelijk", en: "Our neighbours are very friendly" }, hint: "VREEN-duh-luk, from de vriend. -e form: een vriendelijke man. Vriendelijk bedankt = thank you kindly. Close to aardig: vriendelijk is a little more polite, aardig a little warmer." },
        { id: "nl-u31l1-gezellig", type: "vocab", front: "gezellig", reading: "gezellig", meaning: "cosy (convivial)", example: { jp: "Het was een gezellige avond met mijn vrienden.", en: "It was a lovely, cosy evening with my friends." }, accept: ["cozy", "snug", "fun (company)", "cozy (convivial)"], drill: { jp: "Het is hier heel gezellig", en: "It's really cosy here" }, hint: "khuh-ZEL-lukh. The Dutch word with no English equivalent: warm, sociable, relaxed fun — a café, an evening or a person can be gezellig. -e form: een gezellige avond. Gezellig! on its own = how nice!" },
        { id: "nl-u31l1-eerlijk", type: "vocab", front: "eerlijk", reading: "eerlijk", meaning: "honest", example: { jp: "Eerlijk gezegd vind ik die jas niet mooi.", en: "To be honest, I don't like that coat." }, accept: ["fair", "sincere", "truthful"], drill: { jp: "Mijn vader is altijd eerlijk", en: "My father is always honest" }, hint: "AYR-luk. Both honest and fair: dat is niet eerlijk! = that's not fair! Eerlijk gezegd = to be honest. -e form: een eerlijke man." },
        { id: "nl-u31l1-geduldig", type: "vocab", front: "geduldig", reading: "geduldig", meaning: "patient (adj)", example: { jp: "Een leraar moet geduldig zijn met de kinderen.", en: "A teacher has to be patient with the children." }, accept: ["patient", "tolerant", "forbearing"], drill: { jp: "Je moet geduldig zijn", en: "You have to be patient" }, hint: "khuh-DUL-dukh, from het geduld (patience). -e form: een geduldige leraar. Opposite: ongeduldig. A hospital patient is something else: de patiënt." },
        { id: "nl-u31l1-behulpzaam", type: "vocab", front: "behulpzaam", reading: "behulpzaam", meaning: "helpful", example: { jp: "Mijn collega is heel behulpzaam: ze helpt me altijd.", en: "My colleague is very helpful: she always helps me." }, accept: ["obliging", "willing to help", "supportive"], drill: { jp: "De verkoper was heel behulpzaam", en: "The shop assistant was very helpful" }, hint: "be-HULP-zaam: de hulp (help) + -zaam, like English -some. From helpen. -e form drops one a: een behulpzame buurman." },
        { id: "nl-u31l1-beleefd", type: "vocab", front: "beleefd", reading: "beleefd", meaning: "polite", example: { jp: "Een beleefd kind zegt altijd dank je wel.", en: "A polite child always says thank you." }, accept: ["courteous", "well-mannered", "civil"], drill: { jp: "Wij moeten beleefd zijn", en: "We have to be polite" }, hint: "be-LAYFT, final d = t. -e form: een beleefde vraag — but een beleefd kind (een + het-word, no -e). Opposite: onbeleefd. With strangers, u is the beleefd form." },
      ],
    },
    {
      id: "nl-u31l2",
      unit: 31,
      lesson: 2,
      title: "Clever, silly, funny, serious, crazy",
      cefr: "A2",
      dominantMode: "recognize",
      canDo: "Say whether someone is clever or silly, funny or serious, cheerful, curious or a bit crazy.",
      items: [
        { id: "nl-u31l2-slim", type: "vocab", front: "slim", reading: "slim", meaning: "clever", example: { jp: "Emma is heel slim, ze leert snel.", en: "Emma is very clever, she learns fast." }, accept: ["smart", "bright", "intelligent"], drill: { jp: "Jouw zus is heel slim", en: "Your sister is very clever" }, hint: "SLIM — a false friend: it means clever, NOT thin (thin is dun). The -e form doubles the m: een slimme vrouw." },
        { id: "nl-u31l2-dom", type: "vocab", front: "dom", reading: "dom", meaning: "stupid", example: { jp: "Wat dom van me! Mijn pinpas ligt nog thuis.", en: "How stupid of me! My bank card is still at home." }, accept: ["dumb", "silly", "foolish"], drill: { jp: "Dat was heel dom", en: "That was very stupid" }, hint: "DOM. Common and not very rude: wat dom! = how silly! The -e form doubles the m: een domme vraag." },
        { id: "nl-u31l2-grappig", type: "vocab", front: "grappig", reading: "grappig", meaning: "funny", example: { jp: "Ik vind die kat heel grappig.", en: "I think that cat is really funny." }, accept: ["amusing", "comical", "hilarious"], drill: { jp: "Dat is heel grappig", en: "That is very funny" }, hint: "KHRAP-pukh: de grap (joke) + -ig. -e form: een grappige man. Funny in the sense of strange is raar or vreemd." },
        { id: "nl-u31l2-nieuwsgierig", type: "vocab", front: "nieuwsgierig", reading: "nieuwsgierig", meaning: "curious", example: { jp: "Ik ben nieuwsgierig: wat zit er in het pakketje?", en: "I'm curious: what's in the parcel?" }, accept: ["nosy", "inquisitive", "prying"], drill: { jp: "Kinderen zijn altijd nieuwsgierig", en: "Children are always curious" }, hint: "NIEUWS-khee-rukh: nieuws + gierig (greedy) — greedy for news. Both curious (good) and nosy (less good). -e form: de nieuwsgierige buren." },
        { id: "nl-u31l2-vrolijk", type: "vocab", front: "vrolijk", reading: "vrolijk", meaning: "cheerful", example: { jp: "Noor is altijd vrolijk, ook op maandag.", en: "Noor is always cheerful, even on Mondays." }, accept: ["merry", "jolly", "upbeat"], drill: { jp: "Mijn moeder is altijd vrolijk", en: "My mother is always cheerful" }, hint: "VROH-luk. A trait or a mood: cheerful, merry. Vrolijk kerstfeest = merry Christmas. -e form: een vrolijke vrouw." },
        { id: "nl-u31l2-serieus", type: "vocab", front: "serieus", reading: "serieus", meaning: "serious", example: { jp: "Bram is een serieuze student, hij studeert elke avond.", en: "Bram is a serious student, he studies every evening." }, accept: ["earnest", "grave", "solemn"], drill: { jp: "Ik ben heel serieus", en: "I am very serious" }, hint: "say-ree-EUS, eu as in leuk. -e form: serieuze (s becomes z). Meen je dat? — Ja, serieus! = Do you mean it? — Yes, seriously!" },
        { id: "nl-u31l2-gek", type: "vocab", front: "gek", reading: "gek", meaning: "crazy (mad)", example: { jp: "Ben jij gek? Het is veel te koud om te zwemmen!", en: "Are you crazy? It's much too cold to swim!" }, accept: ["mad", "nuts", "insane"], drill: { jp: "Mijn broer is een beetje gek", en: "My brother is a bit crazy" }, hint: "KHEK, throat g. -e form: gekke (double k). Gek op = crazy about: ik ben gek op chocola. Ben je gek? = are you mad? Also 'funny-strange': wat gek! = how odd!" },
      ],
    },
    {
      id: "nl-u31l3",
      unit: 31,
      lesson: 3,
      title: "Lazy, strict, stubborn, cheeky",
      cefr: "A2",
      dominantMode: "produce",
      canDo: "Name someone's less pleasant side — lui, streng, koppig, brutaal, gierig, egoïstisch — without sounding harsher than you mean.",
      items: [
        { id: "nl-u31l3-lui", type: "vocab", front: "lui", reading: "lui", meaning: "lazy", example: { jp: "Op zondag ben ik lui: ik blijf de hele dag in bed.", en: "On Sundays I'm lazy: I stay in bed all day." }, accept: ["idle", "slothful", "work-shy"], drill: { jp: "Mijn broer is heel lui", en: "My brother is very lazy" }, hint: "LUY — the ui of huis, said on its own. -e form: een luie kat. Lekker lui = pleasantly lazy, as on a lazy Sunday." },
        { id: "nl-u31l3-streng", type: "vocab", front: "streng", reading: "streng", meaning: "strict", example: { jp: "Onze leraar is streng, maar wel eerlijk.", en: "Our teacher is strict, but fair." }, accept: ["stern", "severe", "harsh"], drill: { jp: "Mijn ouders zijn niet streng", en: "My parents are not strict" }, hint: "STRENG, final ng as in sing. -e form: een strenge leraar. Also of weather: een strenge winter = a harsh winter." },
        { id: "nl-u31l3-koppig", type: "vocab", front: "koppig", reading: "koppig", meaning: "stubborn", example: { jp: "Mijn zus is koppig, ze wil nooit sorry zeggen.", en: "My sister is stubborn, she never wants to say sorry." }, accept: ["obstinate", "pig-headed", "headstrong"], drill: { jp: "Jij bent heel koppig", en: "You are very stubborn" }, hint: "KOP-pukh, from de kop (head) — like 'headstrong'. -e form: een koppig kind, de koppige ezel." },
        { id: "nl-u31l3-brutaal", type: "vocab", front: "brutaal", reading: "brutaal", meaning: "cheeky", example: { jp: "Het is brutaal om zonder te vragen een broodje te nemen.", en: "It's cheeky to take a roll without asking." }, accept: ["impertinent", "insolent", "rude (cheeky)"], drill: { jp: "Dat kind is brutaal", en: "That child is cheeky" }, hint: "bru-TAAL. A false friend: NOT brutal (that is wreed). Brutaal is cheeky, bold, impertinent — sometimes almost admiring. -e form: een brutale vraag." },
        { id: "nl-u31l3-gierig", type: "vocab", front: "gierig", reading: "gierig", meaning: "stingy", example: { jp: "Daan is gierig: hij betaalt nooit de koffie.", en: "Daan is stingy: he never pays for the coffee." }, accept: ["mean (with money)", "miserly", "tight-fisted"], drill: { jp: "Hij is echt gierig", en: "He is really stingy" }, hint: "KHEE-rukh. Stingy with money — the trait the Dutch joke about in themselves. -e form: een gierige man. The kind word for it is zuinig (thrifty)." },
        { id: "nl-u31l3-egoistisch", type: "vocab", front: "egoïstisch", reading: "egoistisch", meaning: "selfish", example: { jp: "Hij is egoïstisch, hij denkt nooit aan zijn vrienden.", en: "He's selfish, he never thinks about his friends." }, accept: ["self-centred", "self-centered", "egoistic"], drill: { jp: "Jij bent soms egoïstisch", en: "You are sometimes selfish" }, hint: "ay-khoh-IS-tees: the trema on ï starts a new syllable (o-ï), and -isch is said 'ees'. -e form: een egoïstische man. The person: de egoïst." },
      ],
    },
    {
      id: "nl-u31l4",
      unit: 31,
      lesson: 4,
      title: "Shy, spontaneous, independent — what someone is like",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Describe a person's character as a whole: Hij is verlegen maar heeft veel humor.",
      items: [
        { id: "nl-u31l4-verlegen", type: "vocab", front: "verlegen", reading: "verlegen", meaning: "shy", example: { jp: "Mijn zoon is verlegen, hij zegt niet veel.", en: "My son is shy, he doesn't say much." }, accept: ["timid", "bashful", "reserved"], drill: { jp: "Ik was vroeger heel verlegen", en: "I used to be very shy" }, hint: "ver-LAY-khen. Already ends in -en, so it never adds -e: een verlegen kind, de verlegen jongen. Verlegen zitten om = to be stuck for (something)." },
        { id: "nl-u31l4-spontaan", type: "vocab", front: "spontaan", reading: "spontaan", meaning: "spontaneous", example: { jp: "Sanne is heel spontaan: ze belt, en vijf minuten later staat ze voor de deur.", en: "Sanne is very spontaneous: she calls, and five minutes later she's at the door." }, accept: ["impulsive", "natural (spontaneous)", "unplanned"], drill: { jp: "Wij gingen spontaan naar Amsterdam", en: "We went to Amsterdam on the spur of the moment" }, hint: "spon-TAAN. -e form drops one a: spontane. Very positive in Dutch: open, natural, up for anything." },
        { id: "nl-u31l4-zelfstandig", type: "vocab", front: "zelfstandig", reading: "zelfstandig", meaning: "independent", example: { jp: "Emma is pas tien, maar al heel zelfstandig.", en: "Emma is only ten, but already very independent." }, accept: ["self-reliant", "self-sufficient", "autonomous"], drill: { jp: "Mijn kinderen zijn heel zelfstandig", en: "My children are very independent" }, hint: "zelf-STAN-dukh: zelf (self) + standig. -e form: een zelfstandige vrouw. Also self-employed: een zelfstandige, or zzp'er." },
        { id: "nl-u31l4-sportief", type: "vocab", front: "sportief", reading: "sportief", meaning: "sporty", example: { jp: "Mijn vader is sportief: hij zwemt en fietst veel.", en: "My father is sporty: he swims and cycles a lot." }, accept: ["athletic", "sporting", "fit (sporty)"], drill: { jp: "Mijn zus is heel sportief", en: "My sister is very sporty" }, hint: "spor-TEEF. -e form: sportieve (f becomes v). Also 'a good sport', fair: dat is sportief van je." },
        { id: "nl-u31l4-karakter", type: "vocab", front: "het karakter", reading: "hetkarakter", meaning: "character (personality)", example: { jp: "Mijn broer en ik hebben een heel ander karakter.", en: "My brother and I have very different characters." }, accept: ["personality", "nature (character)", "temperament"], drill: { jp: "Ik vind het karakter belangrijk", en: "I think character is important" }, hint: "ka-RAK-ter, stress on rak. A het-word; plural: karakters. Also a written character or symbol: Chinese karakters. Een sterk karakter = a strong personality." },
        { id: "nl-u31l4-humor", type: "vocab", front: "de humor", reading: "dehumor", meaning: "sense of humour", example: { jp: "Joost heeft veel humor, we lachen altijd samen.", en: "Joost has a great sense of humour, we always laugh together." }, accept: ["humour", "humor", "wit", "sense of humor"], drill: { jp: "De humor van Daan is droog", en: "Daan's humour is dry" }, hint: "HUU-mor, stress on the first syllable, Dutch uu. A de-word, no plural. Gevoel voor humor = sense of humour; veel humor hebben = be very funny. Droge humor = dry humour, much admired." },
      ],
    },
  ],
};
