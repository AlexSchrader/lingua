// NL Unit 4 — De familie ("The family") — A1
// Slot: family. Parents and children, siblings and grandparents, partners and
// friends, and the possessives that go with them. Conventions: nl/unit1.js header.
//
// hebben arrives here: "Ik heb een broer", "Heb jij een zus?" (verb-first jij, no -t).
// de man / de vrouw are taught with BOTH senses (man/husband, woman/wife) — one
// word each in Dutch, so one card each.
// ons vs onze: ONE lexeme — onze is only the de-word/plural form of ons ("our"),
// so it lives in the ons hint, never on a card. That slot holds `de oom`.
// One front beyond the allocation fills the slot: `het meisje` (girl) — a
// lexicalised diminutive, which header rule 1 says gets its own card.
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT4 = {
  id: "nl-u4",
  lang: "nl",
  title: "De familie",
  order: 4,
  stage: "a1",
  lessons: [
    {
      id: "nl-u4l1",
      unit: 4,
      lesson: 1,
      title: "Parents and children",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Name your parents and children and say where they live and what they do.",
      items: [
        { id: "nl-u4l1-moeder", type: "vocab", front: "de moeder", reading: "demoeder", meaning: "mother", accept: ["mum", "mom", "mama"], example: { jp: "Mijn moeder heet Anja en zij werkt in Utrecht.", en: "My mother is called Anja and she works in Utrecht." }, drill: { jp: "De moeder woont in Utrecht", en: "The mother lives in Utrecht" }, hint: "MOO-der (oe = oo). Plural: moeders. Children say mama or mam. A de-word, like most words for people." },
        { id: "nl-u4l1-vader", type: "vocab", front: "de vader", reading: "devader", meaning: "father", accept: ["dad", "daddy", "papa"], example: { jp: "Mijn vader komt uit België.", en: "My father is from Belgium." }, drill: { jp: "De vader werkt in Rotterdam", en: "The father works in Rotterdam" }, hint: "VAA-der — the v is close to an f. Plural: vaders. Children say papa or pap." },
        { id: "nl-u4l1-ouders", type: "vocab", front: "de ouders", reading: "deouders", meaning: "parents", accept: ["mum and dad", "mother and father", "folks", "mom and dad"], example: { jp: "Mijn ouders wonen in Amsterdam.", en: "My parents live in Amsterdam." }, drill: { jp: "De ouders spreken Engels", en: "The parents speak English" }, hint: "OW-ders. Plural only in everyday use, so it is carded as a plural. Related to oud: the \"older ones\"." },
        { id: "nl-u4l1-kind", type: "vocab", front: "het kind", reading: "hetkind", meaning: "child", accept: ["kid", "youngster", "little one"], example: { jp: "Het kind spreekt Nederlands en Engels.", en: "The child speaks Dutch and English." }, drill: { jp: "Het kind heet Emma", en: "The child is called Emma" }, hint: "KINT (final d = t). A het-word — but the plural kinderen takes de, like every plural: de kinderen." },
        { id: "nl-u4l1-zoon", type: "vocab", front: "de zoon", reading: "dezoon", meaning: "son", accept: ["male child", "sons", "one's son"], example: { jp: "Mijn zoon heet Daan en hij studeert in Leiden.", en: "My son is called Daan and he studies in Leiden." }, drill: { jp: "De zoon spreekt een beetje Engels", en: "The son speaks a little English" }, hint: "ZOHN, long oo, and the z buzzes. Plural: zonen." },
        { id: "nl-u4l1-dochter", type: "vocab", front: "de dochter", reading: "dedochter", meaning: "daughter", accept: ["female child", "daughters", "one's daughter"], example: { jp: "Mijn dochter is student.", en: "My daughter is a student." }, drill: { jp: "De dochter leert Nederlands", en: "The daughter is learning Dutch" }, hint: "DOKH-ter, with the throat ch. Plural: dochters." },
      ],
    },
    {
      id: "nl-u4l2",
      unit: 4,
      lesson: 2,
      title: "Brothers, sisters, grandparents — and having",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Say which brothers, sisters and grandparents you have, whether a child is a boy or a girl, and ask someone else with heb jij…?",
      items: [
        { id: "nl-u4l2-hebben", type: "vocab", front: "hebben", reading: "hebben", meaning: "to have", accept: ["have", "own", "have got", "possess"], example: { jp: "Ik heb een broer en een zus.", en: "I have a brother and a sister." }, drill: { jp: "Wij hebben een oud huis", en: "We have an old house" }, hint: "HEB-buh. Irregular: ik heb, jij hebt, hij heeft, wij hebben — past had/hadden, perfect heeft gehad. Had + participle is the past perfect: ik had al gegeten = I had already eaten. Heb jij…? drops the -t." },
        { id: "nl-u4l2-broer", type: "vocab", front: "de broer", reading: "debroer", meaning: "brother", accept: ["bro", "sibling", "older brother"], example: { jp: "Mijn broer heet Joost.", en: "My brother is called Joost." }, drill: { jp: "De broer is getrouwd", en: "The brother is married" }, hint: "BROOR (oe = oo). Plural: broers. Broers en zussen = brothers and sisters." },
        { id: "nl-u4l2-zus", type: "vocab", front: "de zus", reading: "dezus", meaning: "sister", accept: ["sis", "female sibling", "older sister"], example: { jp: "Heb jij een zus? — Ja, zij heet Lotte.", en: "Do you have a sister? — Yes, she's called Lotte." }, drill: { jp: "De zus woont in België", en: "The sister lives in Belgium" }, hint: "ZUS — the short Dutch u, like the u of \"fur\" said short. Plural: zussen. The older word de zuster now mostly means a nurse." },
        { id: "nl-u4l2-opa", type: "vocab", front: "de opa", reading: "deopa", meaning: "grandpa", accept: ["grandfather", "granddad", "grandad"], example: { jp: "Opa en oma wonen in Utrecht.", en: "Grandpa and Grandma live in Utrecht." }, drill: { jp: "De opa heet Kees", en: "The grandpa is called Kees" }, hint: "OH-pah. The everyday word; formal is de grootvader. Plural: opa's — the apostrophe keeps the a long. Said to him, it's just Opa, like a name." },
        { id: "nl-u4l2-oma", type: "vocab", front: "de oma", reading: "deoma", meaning: "grandma", accept: ["grandmother", "granny", "nan"], example: { jp: "Mijn oma spreekt een beetje Engels.", en: "My grandma speaks a little English." }, drill: { jp: "De oma heeft een huis", en: "The grandma has a house" }, hint: "OH-mah. Formal: de grootmoeder. Plural: oma's. Opa en oma = grandpa and grandma, said as a pair." },
        { id: "nl-u4l2-meisje", type: "vocab", front: "het meisje", reading: "hetmeisje", meaning: "girl", accept: ["young girl", "little girl", "lass"], example: { jp: "Hebben jullie een zoon? — Nee, een meisje.", en: "Do you have a son? — No, a girl." }, drill: { jp: "Het meisje spreekt Engels", en: "The girl speaks English" }, hint: "MAY-shuh — sj is a sh sound. A frozen diminutive, so het, like every -je word. Plural: meisjes. Its opposite is de jongen, boy." },
        { id: "nl-u4l2-jongen", type: "vocab", front: "de jongen", reading: "dejongen", meaning: "boy", example: { jp: "Mijn zus heeft een jongen en een meisje.", en: "My sister has a boy and a girl." }, accept: ["lad", "young man", "boys"], drill: { jp: "De jongen heet Daan", en: "The boy is called Daan" }, hint: "YONG-uh — j = y, the final n usually dropped. A de-word; plural jongens. Hé jongens! = hey guys, said to any group of friends. The girl is het meisje (this lesson)." },
      ],
    },
    {
      id: "nl-u4l3",
      unit: 4,
      lesson: 3,
      title: "Husband, wife, friends — me and you",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Say who you are married to or live with, introduce a friend, and say who is with whom: met mij, met jou.",
      items: [
        { id: "nl-u4l3-man", type: "vocab", front: "de man", reading: "deman", meaning: "man; husband", accept: ["husband", "gentleman", "guy"], example: { jp: "Mijn man heet Joost en hij werkt in Rotterdam.", en: "My husband is called Joost and he works in Rotterdam." }, drill: { jp: "De man heeft een zoon", en: "The man has a son" }, hint: "MAN, short a. Two senses: a man, and someone's husband — mijn man = my husband. Plural: mannen." },
        { id: "nl-u4l3-vrouw", type: "vocab", front: "de vrouw", reading: "devrouw", meaning: "woman; wife", accept: ["wife", "female", "woman"], example: { jp: "Zijn vrouw komt uit Engeland.", en: "His wife is from England." }, drill: { jp: "De vrouw spreekt Nederlands", en: "The woman speaks Dutch" }, hint: "VROW (ou = ow). Woman AND wife: mijn vrouw = my wife. Plural: vrouwen. Mevrouw is built on it." },
        { id: "nl-u4l3-getrouwd", type: "vocab", front: "getrouwd", reading: "getrouwd", meaning: "married", accept: ["wed", "hitched", "spoken for"], example: { jp: "Ik ben getrouwd met Joost.", en: "I'm married to Joost." }, drill: { jp: "Zijn jullie getrouwd", en: "Are you married" }, hint: "khuh-TROWT — throat g, ou = ow, final d = t. Getrouwd MET someone (never \"aan\"). It is the participle of trouwen, to marry." },
        { id: "nl-u4l3-vriend", type: "vocab", front: "de vriend", reading: "devriend", meaning: "friend (male); boyfriend", accept: ["boyfriend", "buddy", "pal", "mate"], example: { jp: "Mijn vriend Daan woont in Amsterdam.", en: "My friend Daan lives in Amsterdam." }, drill: { jp: "De vriend heet Ahmed", en: "The friend is called Ahmed" }, hint: "VREENT (ie = ee; final d = t). A male friend — and mijn vriend often means my boyfriend; context tells. Plural: vrienden, also for a mixed group." },
        { id: "nl-u4l3-vriendin", type: "vocab", front: "de vriendin", reading: "devriendin", meaning: "friend (female); girlfriend", accept: ["girlfriend", "female friend", "gal pal"], example: { jp: "Sanne is mijn vriendin.", en: "Sanne is my friend." }, drill: { jp: "De vriendin komt uit België", en: "The friend is from Belgium" }, hint: "vreen-DIN, stress on the end. A female friend, or a girlfriend. Plural: vriendinnen. Een vriendin van mij = a friend of mine — clearly \"just a friend\"." },
        { id: "nl-u4l3-met", type: "vocab", front: "met", reading: "met", meaning: "with", accept: ["together with", "along with", "accompanied by"], example: { jp: "Ik woon met mijn vriendin in Utrecht.", en: "I live in Utrecht with my girlfriend." }, drill: { jp: "Hoe is het met jou", en: "How are you" }, hint: "MET. With: met mijn broer. On the phone, Met Sanne = Sanne speaking. Hoe is het met jou? = how are you doing?" },
        { id: "nl-u74l1-mij", type: "vocab", front: "mij", reading: "mij", meaning: "me (object)", example: { jp: "Daan woont met mij in Utrecht.", en: "Daan lives with me in Utrecht." }, accept: ["me", "for me", "with me"], drill: { jp: "Zie jij mij", en: "Do you see me" }, hint: "MAY — the same sound as mei (May). The object form of ik: Sanne ziet mij. Unstressed it is me (muh): ze ziet me. After met or voor: met mij, voor mij." },
        { id: "nl-u74l1-jou", type: "vocab", front: "jou", reading: "jou", meaning: "you (object, informal)", example: { jp: "Ik zie jou en je vriendin, Daan!", en: "I see you and your girlfriend, Daan!" }, accept: ["you", "for you", "with you"], drill: { jp: "Mijn moeder ziet jou", en: "My mother sees you" }, hint: "YOW — ou = ow. The stressed object form of jij: ik zie jou, niet Daan. Unstressed it is je: ik zie je. Not jouw (your) — same sound, different job." },
      ],
    },
    {
      id: "nl-u4l4",
      unit: 4,
      lesson: 4,
      title: "Her, their, our — him and them",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Talk about her family, their house and our parents, say him and them, and tell the household from the wider family.",
      items: [
        { id: "nl-u4l4-haar", type: "vocab", front: "haar", reading: "haar", meaning: "her", accept: ["hers", "of her", "her own"], example: { jp: "Sanne en haar broer wonen in Utrecht.", en: "Sanne and her brother live in Utrecht." }, drill: { jp: "Ik zie haar moeder", en: "I see her mother" }, hint: "HAAR, long aa. Both \"her house\" and \"I see her\": haar huis, ik zie haar. In speech often d'r. Same spelling as het haar, hair." },
        { id: "nl-u4l4-hun", type: "vocab", front: "hun", reading: "hun", meaning: "their", accept: ["of them", "them (indirect)", "belonging to them"], example: { jp: "Hun dochter heet Fleur.", en: "Their daughter is called Fleur." }, drill: { jp: "Hun huis is oud", en: "Their house is old" }, hint: "HUN, short u. hun huis, hun kinderen. Also 'them' as the indirect object: ik geef hun het boek; the direct object is hen (this lesson). Many speakers also say hun for \"they\" (hun hebben…) — you will hear it, but school teaches it as wrong." },
        { id: "nl-u4l4-ons", type: "vocab", front: "ons", reading: "ons", meaning: "our (het-words); us", accept: ["our", "us", "ours"], example: { jp: "Ons huis is oud.", en: "Our house is old." }, drill: { jp: "Ons kind heet Emma", en: "Our child is called Emma" }, hint: "ONS. Two jobs: \"our\" before a het-word (ons huis, ons kind) and \"us\" (zie jij ons?). Before a de-word or a plural, our becomes onze (ON-zuh): onze moeder, onze ouders — the same word, not a new one." },
        { id: "nl-u4l4-oom", type: "vocab", front: "de oom", reading: "deoom", meaning: "uncle", accept: ["uncles", "father's brother", "mother's brother"], example: { jp: "Mijn oom woont met zijn gezin in België.", en: "My uncle lives in Belgium with his family." }, drill: { jp: "De oom woont in Rotterdam", en: "The uncle lives in Rotterdam" }, hint: "OHM — a long oo, like \"home\" without the h. Plural: ooms. Your father's or mother's brother, and also your aunt's husband (aunt = de tante). Uncles belong to de familie, not het gezin." },
        { id: "nl-u4l4-gezin", type: "vocab", front: "het gezin", reading: "hetgezin", meaning: "family (household)", accept: ["household", "nuclear family", "immediate family"], example: { jp: "Het gezin woont in een oud huis.", en: "The family lives in an old house." }, drill: { jp: "Hoe is het met het gezin", en: "How is the family" }, hint: "khuh-ZIN. Parents and their children under one roof. Cousins, aunts and grandparents are de familie. Plural: gezinnen." },
        { id: "nl-u4l4-familie", type: "vocab", front: "de familie", reading: "defamilie", meaning: "family (relatives)", accept: ["relatives", "relations", "extended family", "kin"], example: { jp: "Ik heb familie in België.", en: "I have relatives in Belgium." }, drill: { jp: "De familie woont in België", en: "The family lives in Belgium" }, hint: "fah-MEE-lee. The wider family — grandparents, uncles, cousins — often without an article: ik heb familie in…. Your own household is het gezin." },
        { id: "nl-u74l1-hem", type: "vocab", front: "hem", reading: "hem", meaning: "him", example: { jp: "Bram is mijn oom. Zie jij hem?", en: "Bram is my uncle. Do you see him?" }, accept: ["for him", "with him", "it (a de-word)"], drill: { jp: "Mijn oma ziet hem", en: "My grandma sees him" }, hint: "HEM, short e. The object form of hij: ik zie hem. It is also 'it' for a de-word: de fiets? Ik zie hem. In speech often just 'm." },
        { id: "nl-u74l1-hen", type: "vocab", front: "hen", reading: "hen", meaning: "them (object)", example: { jp: "Daan en Lotte zijn mijn vrienden, en ik woon met hen in Utrecht.", en: "Daan and Lotte are my friends, and I live with them in Utrecht." }, accept: ["them", "for them", "with them"], drill: { jp: "Ik zie hen en hun kind", en: "I see them and their child" }, hint: "HEN, short e. 'Them' for people, after a verb or after met, voor: ik zie hen, met hen. As the indirect object — to them — it is hun: ik geef hun het boek = I give them the book. In everyday speech most people just say ze." },
      ],
    },
  ],
};
