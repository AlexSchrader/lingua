// NL Unit 113 — Het lichaam, verdieping ("the body, in depth") — B2
// Slot u113, coverage: the inside of the body and the parts u11 (A1 body) left out —
// organs, blood and nerves, bones and joints, and the everyday parts no unit had
// carded (de knie, de schouder, de nek, de vinger, de borst, de tong). Builds on u11
// and on the health-care words of u102. de spier (u44), de huid (u43) and ademen (u85)
// were already carded: used, not re-taught. Allocation note: het bloed, het hart,
// de maag and het gewricht turned out never to have been carded — all four are here.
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
      canDo: "Name the main organs — heart, lungs, stomach, kidneys, liver — and say what is wrong with one of them.",
      items: [
        { id: "nl-u113l1-hart", type: "vocab", front: "het hart", reading: "hethart", meaning: "heart", example: { jp: "Zijn hart klopte zo snel dat hij naar de huisarts ging, maar het bleek alleen stress te zijn.", en: "His heart was beating so fast that he went to the GP, but it turned out to be just stress." }, accept: ["heart (organ)", "ticker", "cardiac muscle"], drill: { jp: "Het hart is een sterke spier", en: "The heart is a strong muscle" }, hint: "HART. Plural harten. Also the emotional heart: met heel mijn hart = with all my heart. Het hart klopt = the heart beats (kloppen, u38)." },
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
      canDo: "Talk about blood, veins and nerves, the brain, your pulse and your blood pressure at a check-up.",
      items: [
        { id: "nl-u113l2-bloed", type: "vocab", front: "het bloed", reading: "hetbloed", meaning: "blood", example: { jp: "Voordat je bloed mag geven, vragen ze of je gezond bent en of je onlangs op reis bent geweest.", en: "Before you may give blood, they ask whether you're healthy and whether you've recently been travelling." }, accept: ["gore", "lifeblood", "blood (fluid)"], drill: { jp: "Het bloed van de patiënt wordt onderzocht", en: "The patient's blood is being tested" }, hint: "BLOOT: oe = oo, final d = t. Uncountable. bloeden (u25) = to bleed; bloed geven = to give blood, in the Netherlands at Sanquin. Dat zit in het bloed = it runs in the family." },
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
      title: "Bones and joints",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Explain an injury to a bone or a joint — a broken bone, a bad knee, a dislocated shoulder, a stiff neck.",
      items: [
        { id: "nl-u113l3-bot", type: "vocab", front: "het bot", reading: "hetbot", meaning: "bone", example: { jp: "Ze viel van de trap en brak een bot in haar arm, dus ze mag zes weken niet sporten.", en: "She fell down the stairs and broke a bone in her arm, so she can't do sport for six weeks." }, accept: ["bones", "skeleton bone", "bone (body)"], drill: { jp: "Het bot is op twee plekken gebroken", en: "The bone is broken in two places" }, hint: "BOT, short o. Plural botten. A dog's bone is also een bot. The same letters make an adjective — blunt, or rudely direct: een bot antwoord." },
        { id: "nl-u113l3-skelet", type: "vocab", front: "het skelet", reading: "hetskelet", meaning: "skeleton", example: { jp: "In het museum staat het skelet van een paard, en de kinderen kijken er altijd lang naar.", en: "In the museum there's the skeleton of a horse, and the children always look at it for a long time." }, accept: ["skeletal system", "frame (body)", "bone structure"], drill: { jp: "Het skelet bestaat uit veel botten", en: "The skeleton consists of many bones" }, hint: "ske-LET, stress at the end. Plural skeletten. An adult skeleton has about 206 bones. Also a framework: het skelet van een gebouw." },
        { id: "nl-u113l3-gewricht", type: "vocab", front: "het gewricht", reading: "hetgewricht", meaning: "joint (body)", example: { jp: "Als het koud is, doen de gewrichten van mijn oma pijn, vooral haar knieën.", en: "When it's cold my grandma's joints hurt, especially her knees." }, accept: ["joint", "joints", "articulation (joint)"], drill: { jp: "Het gewricht in mijn knie doet pijn", en: "The joint in my knee hurts" }, hint: "khe-VRIKHT, throaty g. Plural gewrichten. Where two bones meet: knee, elbow, hip. Rheumatism, de reuma, is a disease of the joints." },
        { id: "nl-u113l3-knie", type: "vocab", front: "de knie", reading: "deknie", meaning: "knee", example: { jp: "Na jaren voetballen heeft hij problemen met zijn knieën, en de trap op lopen doet pijn.", en: "After years of football he has problems with his knees, and walking up the stairs hurts." }, accept: ["knees", "knee joint", "kneecap area"], drill: { jp: "De knie van de speler doet pijn", en: "The player's knee hurts" }, hint: "K-NEE — the k IS pronounced, unlike English. Plural knieën, with a trema. op je knieën = on your knees; iets onder de knie hebben = to have mastered something." },
        { id: "nl-u113l3-schouder", type: "vocab", front: "de schouder", reading: "deschouder", meaning: "shoulder", example: { jp: "Hij draagt zijn rugzak altijd op één schouder, en nu heeft hij pijn in zijn rug.", en: "He always carries his rucksack on one shoulder, and now he has a pain in his back." }, accept: ["shoulders", "shoulder joint", "upper arm joint"], drill: { jp: "De schouder is uit de kom", en: "The shoulder is dislocated" }, hint: "SKHOU-der. Plural schouders. Uit de kom = dislocated (de kom here is the socket). Met de schouders ophalen = to shrug; schouder aan schouder = side by side." },
        { id: "nl-u113l3-nek", type: "vocab", front: "de nek", reading: "denek", meaning: "neck (back of)", example: { jp: "Na een dag achter de computer heb ik altijd pijn in mijn nek, dus ik probeer elk uur even te bewegen.", en: "After a day at the computer my neck always hurts, so I try to move around for a bit every hour." }, accept: ["neck", "nape", "back of the neck"], drill: { jp: "De nek van het paard is sterk", en: "The horse's neck is strong" }, hint: "NEK, short e. Plural nekken. The neck as a whole, especially the back of it; the inside, the throat, is de keel (u11). Je nek uitsteken = to stick your neck out." },
      ],
    },
    {
      id: "nl-u113l4",
      unit: 113,
      lesson: 4,
      title: "Fingers, chest, breathing and swallowing",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Describe a cut finger, chest pain, trouble breathing or swallowing, and a problem with your bowels.",
      items: [
        { id: "nl-u113l4-vinger", type: "vocab", front: "de vinger", reading: "devinger", meaning: "finger", example: { jp: "Ze sneed in haar vinger tijdens het koken, en het bloedde zo erg dat ze naar de huisarts moest.", en: "She cut her finger while cooking, and it bled so badly that she had to go to the GP." }, accept: ["fingers", "digit", "finger (hand)"], drill: { jp: "De vinger van de baby is heel klein", en: "The baby's finger is very small" }, hint: "VING-er, ng as in singer. Plural vingers. de duim = thumb, de wijsvinger = index finger (wijzen = to point). Iets door de vingers zien = to turn a blind eye." },
        { id: "nl-u113l4-borst", type: "vocab", front: "de borst", reading: "deborst", meaning: "chest (breast)", example: { jp: "Bij pijn op de borst moet je niet afwachten maar meteen een ambulance laten komen, want het kan om je hart gaan.", en: "With chest pain you shouldn't wait and see but call an ambulance straight away, because it may be your heart." }, accept: ["chest", "breast", "bosom"], drill: { jp: "Hij heeft pijn in de borst", en: "He has a pain in his chest" }, hint: "BORST. Plural borsten. The chest, and also a woman's breast; de borstvoeding = breastfeeding. Uit volle borst zingen = to sing at the top of your voice." },
        { id: "nl-u113l4-tong", type: "vocab", front: "de tong", reading: "detong", meaning: "tongue", example: { jp: "Ik brandde mijn tong aan de soep, en daarna proefde ik de hele avond bijna niets meer.", en: "I burned my tongue on the soup, and after that I could hardly taste anything all evening." }, accept: ["tongues", "taste organ", "tongue (mouth)"], drill: { jp: "De tong van de hond is roze", en: "The dog's tongue is pink" }, hint: "TONG, ng as in song. Plural tongen. Also the fish sole: een gebakken tong. Het ligt op het puntje van mijn tong = it's on the tip of my tongue. de tongval (u109) is built on it." },
        { id: "nl-u113l4-darm", type: "vocab", front: "de darm", reading: "dedarm", meaning: "intestine (bowel)", example: { jp: "Groente, fruit en bruin brood zijn goed voor je darmen, en dat merk je ook aan je energie.", en: "Vegetables, fruit and brown bread are good for your gut, and you notice it in your energy too." }, accept: ["bowel", "bowels", "intestines", "gut"], drill: { jp: "De dokter onderzoekt de darm", en: "The doctor examines the bowel" }, hint: "DARM. Plural darmen — mostly plural. de dunne darm / de dikke darm = small / large intestine; de darmflora = gut flora." },
        { id: "nl-u113l4-ademhaling", type: "vocab", front: "de ademhaling", reading: "deademhaling", meaning: "breathing (respiration)", example: { jp: "Als ik zenuwachtig ben, wordt mijn ademhaling snel, dus dan adem ik heel rustig in en weer uit.", en: "When I'm nervous my breathing gets fast, so then I breathe in and out again very calmly." }, accept: ["breathing", "respiration", "breath"], drill: { jp: "De ademhaling van de patiënt is normaal", en: "The patient's breathing is normal" }, hint: "AA-dem-haa-ling (de adem = breath + halen = to fetch). No plural. ademen (u85) is the verb. de ademhalingsoefening = breathing exercise." },
        { id: "nl-u113l4-slikken", type: "vocab", front: "slikken", reading: "slikken", meaning: "to swallow", example: { jp: "Na de operatie aan zijn keel kon hij een week lang bijna niets slikken, dus hij leefde op soep en yoghurt.", en: "After the operation on his throat he could hardly swallow anything for a week, so he lived on soup and yoghurt." }, accept: ["swallow", "gulp", "gulp down", "get down (swallow)"], drill: { jp: "Die pil is moeilijk te slikken", en: "That pill is hard to swallow" }, hint: "SLIK-ken: slikte, heeft geslikt. To swallow food or a pill — pillen slikken = to take pills — and figuratively to accept something unpleasant: dat moest ik even slikken." },
      ],
    },
  ],
};
