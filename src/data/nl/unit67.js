// NL Unit 67 — Gezondheid en welzijn ("Health and wellbeing") — B1
// Slot u67, theme: stress and burnout, sleep and food, mind and body, treatment.
// ontspannen (u21), bewegen (u39), het gewicht (u43) and de ziekte (u25) were carded in
// A1/A2, as were gezond, ziek, moe, de huisarts and het medicijn: used freely, none
// re-carded. de gezondheid is u71's and de klacht u60's: kept out of the examples.
// Refills stay in theme: de burn-out, overspannen, de rust, het dieet, afvallen,
// de vitamine, ongezond, de therapie, mentaal, lichamelijk, somber, mediteren,
// de verwijzing, de wachtlijst, roken, de verslaving.
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT67 = {
  id: "nl-u67",
  lang: "nl",
  title: "Gezondheid en welzijn",
  order: 67,
  stage: "b1",
  lessons: [
    {
      id: "nl-u67l1",
      unit: 67,
      lesson: 1,
      title: "Stress and burnout",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Say how you are really doing: stressed, overworked, exhausted, or badly in need of rest.",
      items: [
        { id: "nl-u67l1-welzijn", type: "vocab", front: "het welzijn", reading: "hetwelzijn", meaning: "wellbeing", example: { jp: "Sporten is goed voor je welzijn, ook als je niet wilt afvallen.", en: "Exercise is good for your wellbeing, even if you don't want to lose weight." }, accept: ["welfare", "health and happiness", "quality of life"], drill: { jp: "Het welzijn van dieren is belangrijk", en: "Animal welfare is important" }, hint: "WEL-zayn — ij of u1. A het-word (like het zijn, being), no plural. Also social welfare: het welzijnswerk." },
        { id: "nl-u67l1-stress", type: "vocab", front: "de stress", reading: "destress", meaning: "stress", example: { jp: "Door de stress op mijn werk slaap ik slecht, en daardoor ben ik de hele dag moe.", en: "Because of the stress at work I sleep badly, and so I'm tired all day." }, accept: ["pressure", "tension", "strain"], drill: { jp: "De stress van examens is groot", en: "The stress of exams is huge" }, hint: "STRES — the English word, said short. Uncountable. Stress hebben = be stressed; gestrest = stressed (adjective)." },
        { id: "nl-u67l1-burnout", type: "vocab", front: "de burn-out", reading: "deburnout", meaning: "burnout", example: { jp: "Na een jaar met veel te veel werk kreeg hij een burn-out, en nu zit hij al drie maanden thuis.", en: "After a year with far too much work he burnt out, and he's been at home for three months now." }, accept: ["work exhaustion", "breakdown from stress", "being burnt out"], drill: { jp: "Ze herstelt van de burn-out", en: "She is recovering from burnout" }, hint: "burn-OWT — English, said the Dutch way, written with a hyphen. Plural: burn-outs. Very common in NL: thuiszitten met een burn-out = be off work with burnout." },
        { id: "nl-u67l1-overspannen", type: "vocab", front: "overspannen", reading: "overspannen", meaning: "overworked (overstrained)", example: { jp: "Mijn collega is overspannen, omdat ze maanden elke avond en elk weekend heeft gewerkt.", en: "My colleague is overstrained, because for months she worked every evening and every weekend." }, accept: ["overstressed", "overwrought", "run down"], drill: { jp: "Hij is al weken overspannen", en: "He has been overworked for weeks" }, hint: "oh-ver-SPAN-nen. Ends in -en, so no extra -e: een overspannen collega. Dutch doctors grade it: overspannen (weeks) comes before a burn-out (months). Literally 'over-stretched'." },
        { id: "nl-u67l1-uitgeput", type: "vocab", front: "uitgeput", reading: "uitgeput", meaning: "exhausted", example: { jp: "Na een lange dag werken was ik zo uitgeput dat ik meteen in slaap viel.", en: "After a long day's work I was so exhausted that I fell asleep straight away." }, accept: ["worn out", "drained", "shattered"], drill: { jp: "Ik ben echt helemaal uitgeput", en: "I'm completely exhausted" }, hint: "UYT-khuh-put — ui of u1, throat g, short u. -e form: een uitgeputte moeder. Much stronger than moe (u11)." },
        { id: "nl-u67l1-rust", type: "vocab", front: "de rust", reading: "derust", meaning: "rest (calm)", example: { jp: "Ik heb echt rust nodig, want ik heb de laatste weken bijna niet geslapen.", en: "I really need rest, because I've hardly slept these past weeks." }, accept: ["peace and quiet", "calm", "quiet"], drill: { jp: "Ik zoek de rust van het platteland", en: "I'm looking for the calm of the countryside" }, hint: "RUST, short u. Uncountable. From rusten (u38). Met rust laten = leave alone; Rust! = Quiet! Also rust on metal." },
      ],
    },
    {
      id: "nl-u67l2",
      unit: 67,
      lesson: 2,
      title: "Sleep and food",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Talk about how you sleep and eat, and what you would like to change about it.",
      items: [
        { id: "nl-u67l2-slaap", type: "vocab", front: "de slaap", reading: "deslaap", meaning: "sleep", example: { jp: "Ik heb veel slaap nodig, anders ben ik de volgende dag heel moe.", en: "I need a lot of sleep, otherwise I'm very tired the next day." }, accept: ["slumber", "night's sleep", "shut-eye"], drill: { jp: "De slaap wil maar niet komen", en: "Sleep just won't come" }, hint: "SLAAP, long aa. Uncountable. From slapen (u16). In slaap vallen = fall asleep; slaap hebben = be sleepy." },
        { id: "nl-u67l2-voeding", type: "vocab", front: "de voeding", reading: "devoeding", meaning: "nutrition (food)", example: { jp: "Goede voeding is belangrijk voor kinderen, omdat ze nog groeien.", en: "Good nutrition is important for children, because they're still growing." }, accept: ["nourishment", "food (nutrition)", "what you eat"], drill: { jp: "De voeding in het ziekenhuis is slecht", en: "The food in the hospital is bad" }, hint: "VOO-ding — oe = 'oo'. Uncountable. From voeden = to feed. Gezonde voeding = healthy food; babyvoeding = baby food." },
        { id: "nl-u67l2-dieet", type: "vocab", front: "het dieet", reading: "hetdieet", meaning: "diet (to lose weight)", example: { jp: "Ik ben op dieet, dus ik eet geen koekjes meer, hoewel ik ze heel lekker vind.", en: "I'm on a diet, so I don't eat biscuits any more, although I really like them." }, accept: ["slimming diet", "eating plan", "weight-loss plan"], drill: { jp: "Het dieet werkt niet", en: "The diet isn't working" }, hint: "dee-AYT — two syllables, stress at the end. A het-word; plural diëten (trema, u1). Op dieet zijn / gaan = be / go on a diet." },
        { id: "nl-u67l2-afvallen", type: "vocab", front: "afvallen", reading: "afvallen", meaning: "to lose weight", example: { jp: "Sinds ik elke dag fiets, ben ik vijf kilo afgevallen zonder dat ik minder eet.", en: "Since I started cycling every day, I've lost five kilos without eating less." }, accept: ["slim down", "shed weight", "get thinner"], drill: { jp: "Hij wil voor de zomer afvallen", en: "He wants to lose weight before the summer" }, hint: "AF-val-len. Separable, with zijn: ik val af, viel af, ben afgevallen. Literally 'fall off'. The opposite is aankomen (u19), which also means 'put on weight'." },
        { id: "nl-u67l2-vitamine", type: "vocab", front: "de vitamine", reading: "devitamine", meaning: "vitamin", example: { jp: "In de winter neem ik vitamine D, omdat we dan weinig zon zien.", en: "In winter I take vitamin D, because we don't see much sun then." }, accept: ["nutrient", "supplement", "vitamin pill"], drill: { jp: "De vitamine zit in fruit", en: "The vitamin is in fruit" }, hint: "vee-ta-MEE-ne. Plural: vitaminen or vitamines. Dutch doctors advise extra vitamine D in winter, when the sun is low." },
        { id: "nl-u67l2-ongezond", type: "vocab", front: "ongezond", reading: "ongezond", meaning: "unhealthy", example: { jp: "Ik weet dat friet ongezond is, maar op zaterdag eet ik het toch.", en: "I know chips are unhealthy, but on Saturdays I eat them anyway." }, accept: ["bad for your health", "not healthy", "harmful to health"], drill: { jp: "Te veel zitten is ongezond", en: "Sitting too much is unhealthy" }, hint: "ON-khe-zont — on- (un-) + gezond (u11), final d said t. -e form: een ongezonde gewoonte." },
      ],
    },
    {
      id: "nl-u67l3",
      unit: 67,
      lesson: 3,
      title: "Mind and body",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Talk about mental and physical health, feeling low, and getting help from a psychologist.",
      items: [
        { id: "nl-u67l3-psycholoog", type: "vocab", front: "de psycholoog", reading: "depsycholoog", meaning: "psychologist", example: { jp: "Toen ik zo somber was, ben ik naar een psycholoog gegaan, en dat heeft me echt geholpen.", en: "When I was feeling so low, I went to a psychologist, and that really helped me." }, accept: ["shrink", "psych", "clinical psychologist"], drill: { jp: "De psycholoog luistert goed", en: "The psychologist listens well" }, hint: "psee-kho-LOHKH — unlike English, the p is said; ch and final g are throat sounds. Plural: psychologen. Usually through de huisarts (u25), who gives you een verwijzing." },
        { id: "nl-u67l3-therapie", type: "vocab", front: "de therapie", reading: "detherapie", meaning: "therapy", example: { jp: "De therapie duurt een paar maanden, maar ik voel me nu al beter.", en: "The therapy lasts a few months, but I already feel better." }, accept: ["counselling", "therapy sessions", "treatment (therapy)"], drill: { jp: "De therapie helpt haar veel", en: "The therapy helps her a lot" }, hint: "tay-ra-PEE — th said t, stress at the end. Plural: therapieën (trema, u1). In therapie gaan = start therapy. De therapeut = therapist." },
        { id: "nl-u67l3-mentaal", type: "vocab", front: "mentaal", reading: "mentaal", meaning: "mental", example: { jp: "Sporten helpt niet alleen lichamelijk, maar ook mentaal, omdat je hoofd even rust krijgt.", en: "Exercise helps not only physically but mentally too, because your head gets a break." }, accept: ["psychological", "of the mind", "emotional (mental)"], drill: { jp: "Het was mentaal heel zwaar", en: "It was mentally very hard" }, hint: "men-TAAL, stress at the end. -e form: mentale problemen. The native synonym is geestelijk; mentaal is more modern." },
        { id: "nl-u67l3-lichamelijk", type: "vocab", front: "lichamelijk", reading: "lichamelijk", meaning: "physical (bodily)", example: { jp: "Lichamelijk is hij weer gezond, maar hij is nog vaak moe en somber.", en: "Physically he's healthy again, but he's still often tired and low." }, accept: ["bodily", "of the body", "physically"], drill: { jp: "Het werk is lichamelijk zwaar", en: "The work is physically hard" }, hint: "li-KHAA-me-luk — throat ch, -lijk said 'luk'. -e form: lichamelijke klachten. het lichaam (u11) + -elijk." },
        { id: "nl-u67l3-somber", type: "vocab", front: "somber", reading: "somber", meaning: "gloomy (feeling low)", example: { jp: "In de winter voel ik me vaak somber, omdat het zo vroeg donker is.", en: "In winter I often feel low, because it gets dark so early." }, accept: ["down", "in low spirits", "depressed (low)"], drill: { jp: "Hij is al weken somber", en: "He has been feeling low for weeks" }, hint: "SOM-ber. -e form: sombere gedachten. Of people (low, down) and of weather: somber weer = grey, gloomy weather." },
        { id: "nl-u67l3-mediteren", type: "vocab", front: "mediteren", reading: "mediteren", meaning: "to meditate", example: { jp: "Elke ochtend mediteer ik tien minuten, zodat ik rustig aan de dag begin.", en: "Every morning I meditate for ten minutes, so that I start the day calmly." }, accept: ["do meditation", "practise mindfulness", "sit in meditation", "practice mindfulness"], drill: { jp: "Ik probeer elke dag te mediteren", en: "I try to meditate every day" }, hint: "may-dee-TAY-ren. Regular: mediteerde, heeft gemediteerd. De meditatie = meditation." },
      ],
    },
    {
      id: "nl-u67l4",
      unit: 67,
      lesson: 4,
      title: "Treatment and recovery",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Talk about treatment, referrals and waiting lists, recovering, and breaking a bad habit.",
      items: [
        { id: "nl-u67l4-behandeling", type: "vocab", front: "de behandeling", reading: "debehandeling", meaning: "treatment (medical)", example: { jp: "De behandeling werkt goed, dus de dokter verwacht dat ik snel weer kan werken.", en: "The treatment is working well, so the doctor expects I'll be able to work again soon." }, accept: ["medical care", "course of treatment", "care (treatment)"], drill: { jp: "De behandeling duurt zes weken", en: "The treatment lasts six weeks" }, hint: "be-HAN-de-ling. Plural: behandelingen. From behandelen = to treat (also: to deal with a topic). Onder behandeling zijn = be under treatment." },
        { id: "nl-u67l4-herstellen", type: "vocab", front: "herstellen", reading: "herstellen", meaning: "to recover (get well)", example: { jp: "Hij herstelt snel van de griep, omdat hij goed eet en veel rust.", en: "He's recovering quickly from the flu, because he eats well and rests a lot." }, accept: ["recuperate", "heal", "get well"], drill: { jp: "Ze moet nog drie weken herstellen", en: "She needs three more weeks to recover" }, hint: "her-STEL-len. Inseparable: herstelde, is hersteld. Herstellen VAN = recover from. In formal Dutch also 'to repair': de weg herstellen." },
        { id: "nl-u67l4-verwijzing", type: "vocab", front: "de verwijzing", reading: "deverwijzing", meaning: "referral (to a specialist)", example: { jp: "Zonder verwijzing van de huisarts kun je in Nederland niet naar het ziekenhuis, dus ik maak eerst een afspraak.", en: "Without a referral from your GP you can't go to the hospital in the Netherlands, so I'm making an appointment first." }, accept: ["doctor's referral", "referral letter", "medical referral"], drill: { jp: "Ik heb de verwijzing nog niet", en: "I don't have the referral yet" }, hint: "ver-WAY-zing — ij of u1. Plural: verwijzingen. From verwijzen = to refer. The Dutch system: huisarts first, then een verwijzing." },
        { id: "nl-u67l4-wachtlijst", type: "vocab", front: "de wachtlijst", reading: "dewachtlijst", meaning: "waiting list", example: { jp: "Ik sta al drie maanden op de wachtlijst voor een psycholoog, omdat er te weinig zijn.", en: "I've been on the waiting list for a psychologist for three months, because there are too few of them." }, accept: ["wait list", "queue (waiting list)", "list of people waiting"], drill: { jp: "De wachtlijst is heel lang", en: "The waiting list is very long" }, hint: "WAKHT-layst — throat ch, ij of u1. Plural: wachtlijsten. wachten (u38) + de lijst. Op de wachtlijst staan = be on the waiting list." },
        { id: "nl-u67l4-roken", type: "vocab", front: "roken", reading: "roken", meaning: "to smoke (tobacco)", example: { jp: "Mijn vader is gestopt met roken, omdat hij zich steeds zo moe voelde.", en: "My father has stopped smoking, because he kept feeling so tired." }, accept: ["smoke cigarettes", "have a cigarette", "light up"], drill: { jp: "Je mag hier niet roken", en: "You're not allowed to smoke here" }, hint: "ROH-ken — long oo. Regular: rookte, heeft gerookt. Stoppen met roken = quit smoking. De roker = smoker; Niet roken = no smoking." },
        { id: "nl-u67l4-verslaving", type: "vocab", front: "de verslaving", reading: "deverslaving", meaning: "addiction", example: { jp: "Een verslaving aan je telefoon is moeilijk te stoppen, omdat je de telefoon de hele dag bij je hebt.", en: "An addiction to your phone is hard to break, because you have your phone with you all day." }, accept: ["dependency", "compulsion", "habit (addiction)"], drill: { jp: "De verslaving kostte haar alles", en: "The addiction cost her everything" }, hint: "ver-SLAA-ving. Plural: verslavingen. Verslaafd (aan) = addicted (to). Een verslaving aan alcohol, aan gokken, aan je telefoon." },
      ],
    },
  ],
};
