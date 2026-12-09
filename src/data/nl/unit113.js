// NL Unit 113 — Het lichaam, verdieping ("the body, in depth") — B2
// Slot u113, coverage: the inside of the body at B2 — organs, blood vessels and
// nerves, bones, joints and tendons, digestion and the immune system. Builds on u11
// and on the health-care words of u102. de spier (u44), de huid (u43) and ademen (u85)
// were already carded: used, not re-taught. The everyday parts (het hart, het bloed,
// de knie, de schouder, de nek, de vinger, de borst, de tong) moved to A1/A2 in the
// 2026-12-08 path fix and are used freely here; their slots took de blaas,
// de slagader, de wervelkolom, de pees, de schedel, de spijsvertering,
// het immuunsysteem and de ontsteking. de maag and het gewricht are carded here.
// de hersenen keeps its plural form as the front (convention 1).
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT113 = {
  id: "nl-u113",
  lang: "nl",
  title: "Het lichaam, verdieping",
  order: 113,
  stage: "b2",
  lessons: [
    {
      id: "nl-u113l1",
      unit: 113,
      lesson: 1,
      title: "The organs",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Name the main organs — lungs, stomach, kidneys, liver, bladder — and say what is wrong with one of them.",
      items: [
        { id: "nl-u113l1-blaas", type: "vocab", front: "de blaas", reading: "deblaas", meaning: "bladder", example: { jp: "Mijn opa slaapt slecht, omdat hij door zijn blaas elke nacht drie keer moet opstaan.", en: "My grandad sleeps badly, because his bladder makes him get up three times every night." }, accept: ["bladders", "urinary bladder", "bladder (organ)"], drill: { jp: "De blaas zit onder in de buik", en: "The bladder sits low in the belly" }, hint: "BLAAS, long aa. Plural blazen. Een volle blaas = a full bladder; de blaasontsteking = bladder infection, a very common reason to see the huisarts." },
        { id: "nl-u113l1-long", type: "vocab", front: "de long", reading: "delong", meaning: "lung", example: { jp: "Wie jarenlang rookt, maakt zijn longen kapot, en dat merk je vaak pas als het te laat is.", en: "Anyone who smokes for years ruins their lungs, and you often only notice when it's too late." }, accept: ["lungs", "lung (organ)", "pulmonary organ"], drill: { jp: "De long van een roker is vaak donker", en: "A smoker's lung is often dark" }, hint: "LONG, ng as in song. Plural longen — mostly used in the plural: mijn longen. de longontsteking = pneumonia; de longarts = lung specialist." },
        { id: "nl-u113l1-maag", type: "vocab", front: "de maag", reading: "demaag", meaning: "stomach (organ)", example: { jp: "Als ik stress heb, voel ik dat meteen in mijn maag, en dan kan ik bijna niets eten.", en: "When I'm stressed I feel it in my stomach straight away, and then I can hardly eat anything." }, accept: ["stomach", "tummy", "gut"], drill: { jp: "De maag van een koe heeft vier delen", en: "A cow's stomach has four parts" }, hint: "MAAKH, throaty g at the end. Plural magen. The organ itself; the outside of your belly is de buik (u11). de maagpijn = stomach ache; ergens mee in je maag zitten = to be worried sick about something." },
        { id: "nl-u113l1-nier", type: "vocab", front: "de nier", reading: "denier", meaning: "kidney", example: { jp: "Hij wacht al twee jaar op een nieuwe nier, want zijn eigen nieren werken bijna niet meer.", en: "He has been waiting two years for a new kidney, because his own kidneys hardly work any more." }, accept: ["kidneys", "kidney (organ)", "renal organ"], drill: { jp: "De nier is een belangrijk orgaan", en: "The kidney is an important organ" }, hint: "NEER, ie = ee. Plural nieren. You have two. de niersteen = kidney stone. Who may receive whose organs after death is recorded in the Netherlands in het Donorregister." },
        { id: "nl-u113l1-lever", type: "vocab", front: "de lever", reading: "delever", meaning: "liver", example: { jp: "Elke dag veel wijn drinken is schadelijk voor je lever, ook als je je prima voelt.", en: "Drinking a lot of wine every day is harmful to your liver, even if you feel fine." }, accept: ["livers", "liver (organ)", "hepatic organ"], drill: { jp: "De lever kan zich herstellen", en: "The liver can repair itself" }, hint: "LAY-ver. Plural levers. Your largest internal organ. Also on the menu: de leverworst. Not to be confused with the verb leveren (to deliver)." },
        { id: "nl-u113l1-orgaan", type: "vocab", front: "het orgaan", reading: "hetorgaan", meaning: "organ (body part)", example: { jp: "Na zijn dood werden zijn organen aan andere patiënten gegeven, en zo redde hij vier levens.", en: "After his death his organs were given to other patients, and in that way he saved four lives." }, accept: ["organ", "body organ", "internal organ"], drill: { jp: "Het orgaan moet snel naar het ziekenhuis", en: "The organ has to get to the hospital quickly" }, hint: "or-KHAAN, stress at the end. Plural organen. A body organ, and also an official body (een adviserend orgaan). The musical organ is a different word: het orgel." },
      ],
    },
    {
      id: "nl-u113l2",
      unit: 113,
      lesson: 2,
      title: "Blood, nerves and the brain",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Talk about veins, arteries and nerves, the brain, your pulse and your blood pressure at a check-up.",
      items: [
        { id: "nl-u113l2-slagader", type: "vocab", front: "de slagader", reading: "deslagader", meaning: "artery", example: { jp: "Door roken worden je slagaders smaller, en dan kan er minder bloed door.", en: "Smoking makes your arteries narrower, and then less blood can get through." }, accept: ["arteries", "main artery", "artery (blood vessel)"], drill: { jp: "De slagader brengt bloed van het hart", en: "The artery carries blood from the heart" }, hint: "SLAKH-aa-der (de slag = beat + de ader = vein). Plural slagaders or slagaderen. Arteries carry blood away from the heart; aders bring it back. de halsslagader = carotid artery." },
        { id: "nl-u113l2-ader", type: "vocab", front: "de ader", reading: "deader", meaning: "vein", example: { jp: "De verpleegkundige kon geen goede ader vinden, dus ze moest het drie keer proberen.", en: "The nurse couldn't find a good vein, so she had to try three times." }, accept: ["veins", "blood vessel", "vein (blood)"], drill: { jp: "De ader in zijn arm is dik", en: "The vein in his arm is thick" }, hint: "AA-der. Plural aderen. A vein; an artery is de slagader. Also a vein of ore in rock." },
        { id: "nl-u113l2-zenuw", type: "vocab", front: "de zenuw", reading: "dezenuw", meaning: "nerve", example: { jp: "Na de operatie voelde hij niets meer in zijn hand, omdat er een zenuw was geraakt.", en: "After the operation he couldn't feel anything in his hand, because a nerve had been hit." }, accept: ["nerves", "nerve fiber", "nerve (body)"], drill: { jp: "De zenuw in mijn rug doet pijn", en: "The nerve in my back hurts" }, hint: "ZAY-nuuw. Plural zenuwen. Also nerves in the emotional sense: op iemands zenuwen werken = to get on someone's nerves. zenuwachtig (u22) = nervous." },
        { id: "nl-u113l2-hersenen", type: "vocab", front: "de hersenen", reading: "dehersenen", meaning: "brain", example: { jp: "Tijdens de slaap verwerken je hersenen alles wat je die dag hebt geleerd.", en: "During sleep your brain processes everything you learned that day." }, accept: ["brains", "grey matter", "gray matter"], drill: { jp: "De hersenen gebruiken veel energie", en: "The brain uses a lot of energy" }, hint: "HER-se-nen, plural in form: de hersenen zijn… The popular-science word is het brein. de hersenschudding = concussion." },
        { id: "nl-u113l2-hartslag", type: "vocab", front: "de hartslag", reading: "dehartslag", meaning: "heartbeat (pulse)", example: { jp: "Na tien minuten hardlopen is mijn hartslag bijna twee keer zo hoog als in rust.", en: "After ten minutes of running my heart rate is almost twice as high as at rest." }, accept: ["heartbeat", "pulse", "heart rate"], drill: { jp: "De dokter meet de hartslag", en: "The doctor takes the pulse" }, hint: "HART-slakh (het hart + de slag = beat). Plural hartslagen. de hartslag meten = to take the pulse; a doctor may also just say de pols — literally the wrist." },
        { id: "nl-u113l2-bloeddruk", type: "vocab", front: "de bloeddruk", reading: "debloeddruk", meaning: "blood pressure", example: { jp: "De huisarts meet elk jaar mijn bloeddruk, want hoge bloeddruk zit bij ons in de familie.", en: "The GP measures my blood pressure every year, because high blood pressure runs in our family." }, accept: ["BP", "arterial pressure", "pressure of the blood"], drill: { jp: "De bloeddruk van mijn vader is te hoog", en: "My father's blood pressure is too high" }, hint: "BLOOT-druk (het bloed + de druk = pressure). Rarely plural. een hoge / lage bloeddruk; de bloeddruk meten = to take someone's blood pressure." },
      ],
    },
    {
      id: "nl-u113l3",
      unit: 113,
      lesson: 3,
      title: "Bones, joints and tendons",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Explain an injury to a bone, a joint or a tendon — a broken bone, a back problem, a torn tendon, a blow to the skull.",
      items: [
        { id: "nl-u113l3-bot", type: "vocab", front: "het bot", reading: "hetbot", meaning: "bone", example: { jp: "Ze viel van de trap en brak een bot in haar arm, dus ze mag zes weken niet sporten.", en: "She fell down the stairs and broke a bone in her arm, so she can't do sport for six weeks." }, accept: ["bones", "skeleton bone", "bone (body)"], drill: { jp: "Het bot is op twee plekken gebroken", en: "The bone is broken in two places" }, hint: "BOT, short o. Plural botten. A dog's bone is also een bot. The same letters make an adjective — blunt, or rudely direct: een bot antwoord." },
        { id: "nl-u113l3-skelet", type: "vocab", front: "het skelet", reading: "hetskelet", meaning: "skeleton", example: { jp: "In het museum staat het skelet van een paard, en de kinderen kijken er altijd lang naar.", en: "In the museum there's the skeleton of a horse, and the children always look at it for a long time." }, accept: ["skeletal system", "frame (body)", "bone structure"], drill: { jp: "Het skelet bestaat uit veel botten", en: "The skeleton consists of many bones" }, hint: "ske-LET, stress at the end. Plural skeletten. An adult skeleton has about 206 bones. Also a framework: het skelet van een gebouw." },
        { id: "nl-u113l3-gewricht", type: "vocab", front: "het gewricht", reading: "hetgewricht", meaning: "joint (body)", example: { jp: "Als het koud is, doen de gewrichten van mijn oma pijn, vooral haar knieën.", en: "When it's cold my grandma's joints hurt, especially her knees." }, accept: ["joint", "joints", "articulation (joint)"], drill: { jp: "Het gewricht in mijn knie doet pijn", en: "The joint in my knee hurts" }, hint: "khe-WRIKHT, throaty g. Plural gewrichten. Where two bones meet: knee, elbow, hip. Rheumatism, de reuma, is a disease of the joints." },
        { id: "nl-u113l3-wervelkolom", type: "vocab", front: "de wervelkolom", reading: "dewervelkolom", meaning: "spine (spinal column)", example: { jp: "Door jarenlang slecht te zitten heeft ze problemen met haar wervelkolom, en nu doet haar rug elke dag pijn.", en: "From years of sitting badly she has problems with her spine, and now her back hurts every day." }, accept: ["spine", "backbone", "spinal column", "vertebral column"], drill: { jp: "De wervelkolom is niet helemaal recht", en: "The spine isn't completely straight" }, hint: "WER-vel-koh-lom (de wervel = vertebra + de kolom = column). Plural wervelkolommen. Everyday Dutch also says de ruggengraat, which, like backbone, also means moral strength." },
        { id: "nl-u113l3-pees", type: "vocab", front: "de pees", reading: "depees", meaning: "tendon", example: { jp: "Na te veel trainen deed de pees achter zijn knie zo'n pijn dat hij een maand niet kon voetballen.", en: "After too much training the tendon behind his knee hurt so much that he couldn't play football for a month." }, accept: ["tendons", "sinew", "sinews"], drill: { jp: "De pees zit vast aan het bot", en: "The tendon is attached to the bone" }, hint: "PAYS, ee = ay. Plural pezen. A tendon joins a muscle to a bone: de achillespees = Achilles tendon. Een gescheurde pees = a torn tendon." },
        { id: "nl-u113l3-schedel", type: "vocab", front: "de schedel", reading: "deschedel", meaning: "skull", example: { jp: "Ze viel hard met haar fiets, maar gelukkig was haar schedel niet gebroken.", en: "She came off her bike hard, but luckily her skull wasn't broken." }, accept: ["skulls", "cranium", "head bone"], drill: { jp: "De schedel beschermt de hersenen", en: "The skull protects the brain" }, hint: "SKHAY-del, sch = s + throat kh. Plural schedels. een schedelbreuk = a fractured skull; a lighter blow to the head gives de hersenschudding (concussion)." },
      ],
    },
    {
      id: "nl-u113l4",
      unit: 113,
      lesson: 4,
      title: "Digestion, breathing and the immune system",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Describe a problem with your digestion or bowels, trouble breathing or swallowing, and an inflammation your immune system is fighting.",
      items: [
        { id: "nl-u113l4-spijsvertering", type: "vocab", front: "de spijsvertering", reading: "despijsvertering", meaning: "digestion", example: { jp: "Na het eten even wandelen is goed voor de spijsvertering, maar meteen hard sporten is juist niet goed.", en: "A short walk after eating is good for digestion, but doing hard exercise straight away is actually not good." }, accept: ["digestive system", "digestive process", "the digestion"], drill: { jp: "De spijsvertering kost het lichaam energie", en: "Digestion costs the body energy" }, hint: "SPAYS-ver-tay-ring (de spijs, an old word for food + verteren = to digest). No plural. The verb: dat eten is zwaar te verteren = that food is hard to digest." },
        { id: "nl-u113l4-immuunsysteem", type: "vocab", front: "het immuunsysteem", reading: "hetimmuunsysteem", meaning: "immune system", example: { jp: "Wie te weinig slaapt en veel stress heeft, heeft een zwakker immuunsysteem en wordt sneller ziek.", en: "Anyone who sleeps too little and has a lot of stress has a weaker immune system and gets ill more quickly." }, accept: ["immune defense", "body's defenses", "the body's defense"], drill: { jp: "Het immuunsysteem van oude mensen is zwakker", en: "Old people's immune systems are weaker" }, hint: "im-MUUN-sis-taym, uu as in u1, stress on MUUN. Plural immuunsystemen. Doctors also say de afweer: een goede afweer. immuun = immune: immuun voor kritiek." },
        { id: "nl-u113l4-ontsteking", type: "vocab", front: "de ontsteking", reading: "deontsteking", meaning: "inflammation", example: { jp: "Door een ontsteking in haar keel kon ze een week lang bijna niets slikken.", en: "Because of an inflammation in her throat she could hardly swallow anything for a week." }, accept: ["inflammations", "inflamed spot", "ignition"], drill: { jp: "De ontsteking is bijna weg", en: "The inflammation has almost gone" }, hint: "ont-STAY-king. Plural ontstekingen. Medical Dutch builds on it: de longontsteking (pneumonia), de blaasontsteking. The verb is ontsteken: de wond is ontstoken = the wound is inflamed. In a car, de ontsteking is the ignition." },
        { id: "nl-u113l4-darm", type: "vocab", front: "de darm", reading: "dedarm", meaning: "intestine (bowel)", example: { jp: "Groente, fruit en bruin brood zijn goed voor je darmen, en dat merk je ook aan je energie.", en: "Vegetables, fruit and brown bread are good for your gut, and you notice it in your energy too." }, accept: ["bowel", "bowels", "intestines", "gut"], drill: { jp: "De dokter onderzoekt de darm", en: "The doctor examines the bowel" }, hint: "DARM. Plural darmen — mostly plural. de dunne darm / de dikke darm = small / large intestine; de darmflora = gut flora." },
        { id: "nl-u113l4-ademhaling", type: "vocab", front: "de ademhaling", reading: "deademhaling", meaning: "breathing (respiration)", example: { jp: "Als ik zenuwachtig ben, wordt mijn ademhaling snel, dus dan adem ik heel rustig in en weer uit.", en: "When I'm nervous my breathing gets fast, so then I breathe in and out again very calmly." }, accept: ["breathing", "respiration", "breath"], drill: { jp: "De ademhaling van de patiënt is normaal", en: "The patient's breathing is normal" }, hint: "AA-dem-haa-ling (de adem = breath + halen = to fetch). No plural. ademen (u85) is the verb. de ademhalingsoefening = breathing exercise." },
        { id: "nl-u113l4-slikken", type: "vocab", front: "slikken", reading: "slikken", meaning: "to swallow", example: { jp: "Na de operatie aan zijn keel kon hij een week lang bijna niets slikken, dus hij leefde op soep en yoghurt.", en: "After the operation on his throat he could hardly swallow anything for a week, so he lived on soup and yoghurt." }, accept: ["swallow", "gulp", "gulp down", "get down (swallow)"], drill: { jp: "Die pil is moeilijk te slikken", en: "That pill is hard to swallow" }, hint: "SLIK-ken: slikte, heeft geslikt. To swallow food or a pill — pillen slikken = to take pills — and figuratively to accept something unpleasant: dat moest ik even slikken." },
      ],
    },
  ],
};
