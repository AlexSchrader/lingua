// NL Unit 15 — Kleding ("Clothes") — A1
// Slot u15, coverage strand ("Vocabulary 1"). Theme fixed by the A1 allocation:
// clothing. Conventions are declared in nl/unit1.js and bind every unit.
//
// SEPARABLE VERBS (unit1.js rule 2): aantrekken and uittrekken are headworded as
// the infinitive. The example shows the split main-clause shape (Trek je jas aan!),
// the drill keeps the verb whole after a modal (Ik wil mijn jas aantrekken).
// Pair nouns are SINGULAR in Dutch: de broek, de bril, de pyjama — one item, one
// pair. Said in each hint, because English drives the learner to the plural.
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT15 = {
  id: "nl-u15",
  lang: "nl",
  title: "Kleding",
  order: 15,
  stage: "a1",
  lessons: [
    {
      id: "nl-u15l1",
      unit: 15,
      lesson: 1,
      title: "Everyday clothes",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Name the everyday clothes you are wearing and say what colour they are: Mijn trui is blauw.",
      items: [
        { id: "nl-u15l1-kleding", type: "vocab", front: "de kleding", reading: "dekleding", meaning: "clothing (as a whole, more formal)", example: { jp: "Ik koop mijn kleding in Amsterdam.", en: "I buy my clothes in Amsterdam." }, accept: ["garments", "apparel", "clothing in general"], drill: { jp: "De kleding in deze winkel is duur", en: "The clothing in this shop is expensive" }, hint: "KLAY-ding — long ee, soft d. A collective noun, always singular: de kleding is duur. No plural; one item is het kledingstuk. In everyday speech you also hear de kleren (plural only)." },
        { id: "nl-u15l1-broek", type: "vocab", front: "de broek", reading: "debroek", meaning: "trousers", example: { jp: "Deze broek is te lang.", en: "These trousers are too long." }, accept: ["pants", "a pair of trousers", "slacks"], drill: { jp: "De broek is nieuw en mooi", en: "The trousers are new and nice" }, hint: "Rhymes with 'spook' — oe is the long 'oo' of English 'food', never the short oo of 'book'. ONE broek is one pair, so it is singular: de broek is nieuw. Plural: broeken. Shorts are een korte broek." },
        { id: "nl-u15l1-shirt", type: "vocab", front: "het shirt", reading: "hetshirt", meaning: "shirt (casual)", example: { jp: "Het shirt is wit en de broek is blauw.", en: "The T-shirt is white and the trousers are blue." }, accept: ["T-shirt", "tee", "top"], drill: { jp: "Het shirt is te klein", en: "The T-shirt is too small" }, hint: "Borrowed from English and said the English way, but it is a het-word: het shirt, plural shirts. It means a T-shirt or sports top; a buttoned shirt with a collar is het overhemd (coming in lesson 4)." },
        { id: "nl-u15l1-trui", type: "vocab", front: "de trui", reading: "detrui", meaning: "jumper", example: { jp: "In de winter draag ik een warme trui.", en: "In winter I wear a warm jumper." }, accept: ["sweater", "pullover", "jersey"], drill: { jp: "Waar is de trui nu", en: "Where is the jumper now" }, hint: "TRUY, one syllable: ui has no English twin — start from the 'ow' of 'house' with rounded lips and glide towards 'ee'. Plural: truien. Note the word order: In de winter takes the first slot, so draag comes before ik." },
        { id: "nl-u15l1-jas", type: "vocab", front: "de jas", reading: "dejas", meaning: "coat", example: { jp: "Het is koud vandaag, maar ik heb geen jas.", en: "It is cold today, but I have no coat." }, accept: ["jacket", "overcoat", "outdoor coat"], drill: { jp: "De jas is heel warm", en: "The coat is very warm" }, hint: "YAS — the Dutch j is always an English y. Plural: jassen (the double s keeps the a short). Any coat or jacket you wear outside." },
        { id: "nl-u15l1-sok", type: "vocab", front: "de sok", reading: "desok", meaning: "sock", example: { jp: "Daan draagt een rode en een groene sok.", en: "Daan is wearing a red sock and a green one." }, accept: ["socks", "pair of socks", "ankle sock"], drill: { jp: "Ik zie de sok niet", en: "I do not see the sock" }, hint: "SOK, short o, just like English. Plural: sokken — the k doubles to keep the o short. They come in pairs: een paar sokken." },
        { id: "nl-u15l1-kleren", type: "vocab", front: "de kleren", reading: "dekleren", meaning: "clothes (everyday word)", example: { jp: "Mijn kleren zijn nat.", en: "My clothes are wet." }, accept: ["garments", "things to wear", "clothes to wear"], drill: { jp: "Ik koop de kleren in Utrecht", en: "I buy the clothes in Utrecht" }, hint: "KLAY-ruh — plural only, always de kleren with zijn: mijn kleren zijn… The everyday word; de kleding (this lesson) is clothing as a whole and a little more formal." },
      ],
    },
    {
      id: "nl-u15l2",
      unit: 15,
      lesson: 2,
      title: "Shoes, dresses and winter things",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Say what someone is wearing, from shoes to hat: Sanne draagt een rode jurk en zwarte laarzen.",
      items: [
        { id: "nl-u15l2-schoen", type: "vocab", front: "de schoen", reading: "deschoen", meaning: "shoe", example: { jp: "Ik heb nieuwe schoenen, ze zijn heel mooi.", en: "I have new shoes, they are very nice." }, accept: ["shoes", "footwear", "a pair of shoes"], drill: { jp: "De schoen past niet", en: "The shoe does not fit" }, hint: "SKHOON: sch is s + the throat g — never English 'sh' — and oe is 'oo'. Plural: schoenen. Een paar schoenen = a pair of shoes." },
        { id: "nl-u15l2-jurk", type: "vocab", front: "de jurk", reading: "dejurk", meaning: "dress", example: { jp: "Sanne draagt een lange zwarte jurk.", en: "Sanne is wearing a long black dress." }, accept: ["frock", "gown", "dresses"], drill: { jp: "De jurk is te lang", en: "The dress is too long" }, hint: "YURK — j = y, and the u is the vowel of 'fur' with rounded lips. Plural: jurken. Only the garment: to get dressed is aankleden (coming in unit 17)." },
        { id: "nl-u15l2-rok", type: "vocab", front: "de rok", reading: "derok", meaning: "skirt", example: { jp: "Mijn zus draagt vaak een korte rok.", en: "My sister often wears a short skirt." }, accept: ["skirts", "a short skirt", "a long skirt"], drill: { jp: "De rok is groen en wit", en: "The skirt is green and white" }, hint: "ROK, short o. Plural: rokken. Do not confuse it with de rook (smoke): one o is short, two o's are long." },
        { id: "nl-u15l2-laars", type: "vocab", front: "de laars", reading: "delaars", meaning: "boot", example: { jp: "Het regent en Bram heeft geen laarzen.", en: "It is raining and Bram has no boots." }, accept: ["boots", "rain boot", "wellington"], drill: { jp: "De laars is te groot", en: "The boot is too big" }, hint: "LAARS, long aa. Plural: laarzen — the s turns into z between vowels. Rubber boots are regenlaarzen, and in this country you will want a pair." },
        { id: "nl-u15l2-muts", type: "vocab", front: "de muts", reading: "demuts", meaning: "woolly hat", example: { jp: "Het is heel koud. Waar is mijn muts?", en: "It is very cold. Where is my hat?" }, accept: ["beanie", "knitted hat", "hat (woolly)"], drill: { jp: "Je moet de muts meenemen", en: "You have to take the hat with you" }, hint: "MUTS, the u of 'fur' cut short. Plural: mutsen. A soft knitted hat for the cold; a hat with a brim is de hoed, a peaked cap is de pet (coming in lesson 4)." },
        { id: "nl-u15l2-sjaal", type: "vocab", front: "de sjaal", reading: "desjaal", meaning: "scarf", example: { jp: "Oma maakt een gele sjaal voor de winter.", en: "Grandma is making a yellow scarf for the winter." }, accept: ["scarves", "shawl", "neck scarf"], drill: { jp: "De sjaal is geel en rood", en: "The scarf is yellow and red" }, hint: "SHAAL — sj is the English 'sh', and here it really is. Plural: sjaals. Borrowed from French châle." },
      ],
    },
    {
      id: "nl-u15l3",
      unit: 15,
      lesson: 3,
      title: "Wearing, putting on, trying on",
      cefr: "A1",
      dominantMode: "produce",
      canDo: "Say what you are wearing, put something on or take it off, and ask whether it fits: Past deze broek?",
      items: [
        { id: "nl-u15l3-dragen", type: "vocab", front: "dragen", reading: "dragen", meaning: "to wear", example: { jp: "Wat draag jij vandaag?", en: "What are you wearing today?" }, accept: ["carry", "have on", "be wearing"], drill: { jp: "Ik wil vandaag een jurk dragen", en: "I want to wear a dress today" }, hint: "DRAA-khen, throat g. ik draag, jij draagt — but in a question the t drops: Draag jij…? Past droeg, droegen — perfect heeft gedragen. Two senses: wear (clothes, glasses) and carry (a bag, a child)." },
        { id: "nl-u15l3-aantrekken", type: "vocab", front: "aantrekken", reading: "aantrekken", meaning: "to put on (clothes)", example: { jp: "Het is koud. Trek je jas aan!", en: "It is cold. Put your coat on!" }, accept: ["get dressed in", "slip on", "pull on"], drill: { jp: "Ik wil mijn jas aantrekken", en: "I want to put my coat on" }, hint: "AAN-trek-ken. Separable: in a main clause it splits — ik trek mijn jas aan; after a modal it stays whole at the end — ik wil mijn jas aantrekken. Perfect: heeft aangetrokken. Opposite: uittrekken." },
        { id: "nl-u15l3-uittrekken", type: "vocab", front: "uittrekken", reading: "uittrekken", meaning: "to take off (clothes)", example: { jp: "In het huis trekken we onze schoenen uit.", en: "In the house we take our shoes off." }, accept: ["remove", "pull off", "slip off"], drill: { jp: "Je moet je schoenen uittrekken", en: "You have to take your shoes off" }, hint: "UYT-trek-ken — ui again. Separable like aantrekken: ik trek mijn schoenen uit. Some Dutch homes ask you to do exactly that at the door. Perfect: heeft uitgetrokken." },
        { id: "nl-u15l3-passen", type: "vocab", front: "passen", reading: "passen", meaning: "to fit", example: { jp: "Past deze jas? Nee, hij is te groot.", en: "Does this coat fit? No, it is too big." }, accept: ["try on", "be the right size", "suit"], drill: { jp: "Mag ik deze broek passen", en: "May I try these trousers on" }, hint: "PAS-sen. Two senses: de jas past (it fits) and ik pas de jas (I try it on). A coat is a de-word, so Dutch calls it hij, not het. Perfect: heeft gepast." },
        { id: "nl-u15l3-maat", type: "vocab", front: "de maat", reading: "demaat", meaning: "size (clothes)", example: { jp: "Deze jas is mooi, maar het is niet mijn maat.", en: "This coat is nice, but it is not my size." }, accept: ["clothing size", "shoe size", "measurement"], drill: { jp: "Ik weet de maat niet", en: "I do not know the size" }, hint: "MAAT, long aa. Plural: maten. Welke maat heeft u? = What size are you? In speech mijn maat is also 'my mate'." },
        { id: "nl-u15l3-pyjama", type: "vocab", front: "de pyjama", reading: "depyjama", meaning: "pyjamas", example: { jp: "Het kind wil zijn pyjama niet aantrekken.", en: "The child does not want to put his pyjamas on." }, accept: ["pajamas", "PJs", "nightwear"], drill: { jp: "De pyjama is blauw en wit", en: "The pyjamas are blue and white" }, hint: "pee-YAA-ma. One pyjama is the whole set, so it is singular, like de broek: mijn pyjama is blauw. Plural: pyjama's." },
      ],
    },
    {
      id: "nl-u15l4",
      unit: 15,
      lesson: 4,
      title: "Shirts, caps and the rest",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Describe what someone is wearing from head to toe — cap, glasses, shirt, jeans, belt and gloves.",
      items: [
        { id: "nl-u15l4-overhemd", type: "vocab", front: "het overhemd", reading: "hetoverhemd", meaning: "dress shirt", example: { jp: "Mijn vader draagt altijd een wit overhemd.", en: "My father always wears a white shirt." }, accept: ["button-down shirt", "formal shirt", "collared shirt"], drill: { jp: "Het overhemd is nieuw en duur", en: "The shirt is new and expensive" }, hint: "OH-ver-hemt — the final d says t. A het-word, plural overhemden. The buttoned shirt with a collar; het shirt is the T-shirt. Note een wit overhemd: no -e on the adjective before an indefinite het-word." },
        { id: "nl-u15l4-spijkerbroek", type: "vocab", front: "de spijkerbroek", reading: "despijkerbroek", meaning: "jeans", example: { jp: "Ik draag vaak een oude spijkerbroek.", en: "I often wear old jeans." }, accept: ["denim jeans", "a pair of jeans", "denims"], drill: { jp: "De spijkerbroek past heel goed", en: "The jeans fit very well" }, hint: "SPAY-ker-brook — ij sounds roughly like 'ay'. Literally 'nail trousers', after the rivets. Singular, like de broek. Younger people often just say jeans." },
        { id: "nl-u15l4-pet", type: "vocab", front: "de pet", reading: "depet", meaning: "cap", example: { jp: "Bram draagt een blauwe pet.", en: "Bram is wearing a blue cap." }, accept: ["baseball cap", "peaked cap", "caps"], drill: { jp: "Is de pet nieuw", en: "Is the cap new" }, hint: "PET, short e — not the animal (that is het huisdier). Plural: petten. A cap with a peak; the knitted one is de muts." },
        { id: "nl-u15l4-bril", type: "vocab", front: "de bril", reading: "debril", meaning: "glasses", example: { jp: "Mijn opa draagt een bril.", en: "My grandad wears glasses." }, accept: ["spectacles", "eyeglasses", "a pair of glasses"], drill: { jp: "De bril is niet duur", en: "The glasses are not expensive" }, hint: "BRIL, short i. ONE bril is one pair of glasses, so it is singular: mijn bril is nieuw. Brillen means several pairs. Sunglasses: de zonnebril (zon is u8)." },
        { id: "nl-u15l4-riem", type: "vocab", front: "de riem", reading: "deriem", meaning: "belt", example: { jp: "Hij draagt een zwarte riem en zwarte schoenen.", en: "He is wearing a black belt and black shoes." }, accept: ["waist belt", "strap", "leather belt"], drill: { jp: "De riem is te kort", en: "The belt is too short" }, hint: "REEM — ie is the 'ee' of 'see'. Plural: riemen. Also a strap, or a dog's lead." },
        { id: "nl-u15l4-handschoen", type: "vocab", front: "de handschoen", reading: "dehandschoen", meaning: "glove", example: { jp: "Mijn handen zijn koud. Waar zijn mijn handschoenen?", en: "My hands are cold. Where are my gloves?" }, accept: ["gloves", "mitten", "winter glove"], drill: { jp: "De handschoen is zwart en warm", en: "The glove is black and warm" }, hint: "HANT-skhoon — literally 'hand shoe': de hand (u11) + de schoen. Plural: handschoenen." },
      ],
    },
  ],
};
