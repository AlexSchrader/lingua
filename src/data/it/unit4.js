// IT Unit 4 — La famiglia (slot: family) — A1
// Immediate and extended family, the people words (uomo, donna, ragazzo,
// bambino), mamma/papà, conoscere and the first pet. Relies on u2 formulas and
// the u3 verbs (chiamarsi, parlare, lavorare, studiare, fare, stare, volere).
// DEFERRED: possessives (mio/mia, u20) and di (u13), so "my mother" and "Marco's
// sister" are not written yet — family roles are given with è and si chiama
// (Anna è la madre; il fratello si chiama Luca), which Italian says naturally.
// FREE: Fido
export const IT_UNIT4 = {
  id: "it-u4",
  lang: "it",
  title: "La famiglia",
  order: 4,
  stage: "a1",
  lessons: [
    // Lesson 1: parents, siblings, son.
    {
      id: "it-u4l1",
      unit: 4,
      lesson: 1,
      title: "La famiglia",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Name the people in a family — madre, padre, fratello, sorella, figlio — and say what each one is called.",
      items: [
        { id: "it-u4l1-lafamiglia", type: "vocab", front: "la famiglia", reading: "lafamiglia", meaning: "family", example: { jp: "La famiglia Rossi è italiana.", en: "The Rossi family is Italian." }, drill: { jp: "La famiglia è enorme", en: "The family is enormous" }, accept: ["household", "relatives", "families", "folks"], hint: "\"fah-MEE-lya\" — gli is u1's soft lly. Surname after it: la famiglia Rossi = the Rossi family." },
        { id: "it-u4l1-lamadre", type: "vocab", front: "la madre", reading: "lamadre", meaning: "mother", example: { jp: "Anna è la madre, e Paolo è il padre.", en: "Anna is the mother, and Paolo is the father." }, drill: { jp: "La madre si chiama Anna", en: "The mother is called Anna" }, accept: ["mom", "mothers", "birth mother"], hint: "\"MAH-dreh\" — the neutral word; at home and to her face it is la mamma." },
        { id: "it-u4l1-ilpadre", type: "vocab", front: "il padre", reading: "ilpadre", meaning: "father", example: { jp: "Il padre lavora, e la madre studia.", en: "The father works, and the mother studies." }, drill: { jp: "Il padre parla inglese", en: "The father speaks English" }, accept: ["fathers", "pa", "old man"], hint: "\"PAH-dreh\" — the neutral word; at home he is il papà. Plural padri." },
        { id: "it-u4l1-ilfratello", type: "vocab", front: "il fratello", reading: "ilfratello", meaning: "brother", example: { jp: "Il fratello si chiama Luca e studia inglese.", en: "The brother is called Luca and studies English." }, drill: { jp: "Il fratello è sposato", en: "The brother is married" }, accept: ["bro", "brothers", "male sibling"], hint: "\"frah-TEL-loh\" — held ll. The plural fratelli also means brothers and sisters together: siblings." },
        { id: "it-u4l1-lasorella", type: "vocab", front: "la sorella", reading: "lasorella", meaning: "sister", example: { jp: "La sorella studia, e il fratello lavora.", en: "The sister studies, and the brother works." }, drill: { jp: "La sorella fa l'insegnante", en: "The sister is a teacher" }, accept: ["sis", "sisters", "female sibling"], hint: "\"soh-REL-la\" — held ll, like fratello. Sorellina = little sister." },
        { id: "it-u4l1-ilfiglio", type: "vocab", front: "il figlio", reading: "ilfiglio", meaning: "son", example: { jp: "Paolo è il figlio, e Chiara è la figlia.", en: "Paolo is the son, and Chiara is the daughter." }, drill: { jp: "Il figlio studia italiano", en: "The son studies Italian" }, accept: ["sons", "male child", "boy child"], hint: "\"FEE-lyo\" — gli again. Plural figli = sons, or children of both sexes: due figli = two children." },
      ],
    },
    // Lesson 2: daughter, spouses, parents, grandparents.
    {
      id: "it-u4l2",
      unit: 4,
      lesson: 2,
      title: "Nonni e genitori",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Talk about husbands and wives, parents and grandparents — la moglie fa l'insegnante, il nonno si chiama Giovanni.",
      items: [
        { id: "it-u4l2-lafiglia", type: "vocab", front: "la figlia", reading: "lafiglia", meaning: "daughter", example: { jp: "La figlia si chiama Chiara e parla inglese.", en: "The daughter is called Chiara and speaks English." }, drill: { jp: "La figlia è sposata", en: "The daughter is married" }, accept: ["daughters", "female child", "girl child"], hint: "\"FEE-lya\" — the feminine of figlio, the same soft gli. Plural figlie." },
        { id: "it-u4l2-ilmarito", type: "vocab", front: "il marito", reading: "ilmarito", meaning: "husband", example: { jp: "Anna è sposata: il marito si chiama Paolo.", en: "Anna is married: her husband is called Paolo." }, drill: { jp: "Il marito è americano", en: "The husband is American" }, accept: ["hubby", "husbands", "spouse"], hint: "\"mah-REE-toh\" — stress on REE. Sposato con = married to; the husband of a moglie." },
        { id: "it-u4l2-lamoglie", type: "vocab", front: "la moglie", reading: "lamoglie", meaning: "wife", example: { jp: "La moglie fa l'insegnante, e il marito studia.", en: "The wife is a teacher, and the husband studies." }, drill: { jp: "La moglie parla inglese", en: "The wife speaks English" }, accept: ["wives", "missus", "spouse"], hint: "\"MOH-lyeh\" — gli again. Irregular plural: le mogli." },
        { id: "it-u4l2-ilgenitore", type: "vocab", front: "il genitore", reading: "ilgenitore", meaning: "parent", example: { jp: "Il genitore saluta l'insegnante.", en: "The parent greets the teacher." }, drill: { jp: "Il genitore è importante", en: "The parent is important" }, accept: ["parents", "guardian", "mum and dad"], hint: "\"jeh-nee-TOH-reh\" — mostly plural: i genitori = the parents. False friend: i parenti are your relatives, not your parents." },
        { id: "it-u4l2-ilnonno", type: "vocab", front: "il nonno", reading: "ilnonno", meaning: "grandfather", example: { jp: "Il nonno si chiama Giovanni e parla inglese.", en: "Grandad is called Giovanni and speaks English." }, drill: { jp: "Il nonno è italiano", en: "Grandad is Italian" }, accept: ["grandpa", "granddad", "grandfathers"], hint: "\"NON-noh\" — held nn. I nonni = the grandparents." },
        { id: "it-u4l2-lanonna", type: "vocab", front: "la nonna", reading: "lanonna", meaning: "grandmother", example: { jp: "La nonna fa la pizza!", en: "Grandma is making pizza!" }, drill: { jp: "Voglio salutare la nonna", en: "I want to say hello to grandma" }, accept: ["grandma", "granny", "nan"], hint: "\"NON-na\" — HOLD the nn: with one n, nona means \"ninth\"." },
      ],
    },
    // Lesson 3: the wider family, and young people.
    {
      id: "it-u4l3",
      unit: 4,
      lesson: 3,
      title: "Zii e cugini",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Talk about uncles, aunts and cousins, and about children, boys and girls — lo zio, la zia, il bambino.",
      items: [
        { id: "it-u4l3-lozio", type: "vocab", front: "lo zio", reading: "lozio", meaning: "uncle", example: { jp: "Lo zio Paolo parla italiano e inglese.", en: "Uncle Paolo speaks Italian and English." }, drill: { jp: "Lo zio è americano", en: "The uncle is American" }, accept: ["uncles", "unc", "nunky"], hint: "\"lo TSEE-oh\" — lo, because the word starts with z. Plural gli zii: uncles, or uncles and aunts." },
        { id: "it-u4l3-lazia", type: "vocab", front: "la zia", reading: "lazia", meaning: "aunt", example: { jp: "La zia Chiara fa l'insegnante.", en: "Aunt Chiara is a teacher." }, drill: { jp: "La zia è elegante", en: "The aunt is elegant" }, accept: ["auntie", "aunty", "aunts"], hint: "\"la TSEE-a\" — like lo zio, but feminine takes plain la. Plural le zie." },
        { id: "it-u4l3-ilcugino", type: "vocab", front: "il cugino", reading: "ilcugino", meaning: "cousin", example: { jp: "Il cugino si chiama Matteo e studia inglese.", en: "The cousin is called Matteo and studies English." }, drill: { jp: "Il cugino è inglese", en: "The cousin is English" }, accept: ["cousins", "male cousin", "cuz"], hint: "\"koo-JEE-noh\" — gi is soft. A female cousin is la cugina." },
        { id: "it-u4l3-ilbambino", type: "vocab", front: "il bambino", reading: "ilbambino", meaning: "child", example: { jp: "Il bambino vuole un gelato.", en: "The child wants an ice cream." }, drill: { jp: "Il bambino sta bene", en: "The child is well" }, accept: ["kid", "little boy", "baby", "children"], hint: "\"bahm-BEE-noh\" — a little girl is la bambina; i bambini = children. From babies up to about ten." },
        { id: "it-u4l3-ilragazzo", type: "vocab", front: "il ragazzo", reading: "ilragazzo", meaning: "boy", example: { jp: "Il ragazzo studia, e la ragazza lavora.", en: "The boy studies, and the girl works." }, drill: { jp: "Il ragazzo si chiama Luca", en: "The boy is called Luca" }, accept: ["lad", "guy", "young man", "boyfriend"], hint: "\"rah-GAHT-tso\" — zz is a held ts. From about ten into the twenties, and also \"boyfriend\"." },
        { id: "it-u4l3-laragazza", type: "vocab", front: "la ragazza", reading: "laragazza", meaning: "girl", example: { jp: "La ragazza parla inglese e italiano.", en: "The girl speaks English and Italian." }, drill: { jp: "La ragazza è americana", en: "The girl is American" }, accept: ["young woman", "girlfriend", "lass", "girls"], hint: "\"rah-GAHT-tsa\" — held zz. Also \"girlfriend\": Giulia è la ragazza di Marco." },
      ],
    },
    // Lesson 4: men and women, mum and dad, knowing people, the dog.
    {
      id: "it-u4l4",
      unit: 4,
      lesson: 4,
      title: "Uomini e donne",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Talk about men and women, call your mum and dad, say whom you know — conosco Marco — and name the family dog.",
      items: [
        { id: "it-u4l4-luomo", type: "vocab", front: "l'uomo", reading: "luomo", meaning: "man", example: { jp: "L'uomo si chiama Roberto e fa l'insegnante.", en: "The man is called Roberto and is a teacher." }, drill: { jp: "L'uomo è elegante", en: "The man is elegant" }, accept: ["men", "male", "adult male"], hint: "\"LWOH-moh\" — masculine: un uomo. Irregular plural: gli uomini." },
        { id: "it-u4l4-ladonna", type: "vocab", front: "la donna", reading: "ladonna", meaning: "woman", example: { jp: "La donna saluta il bambino.", en: "The woman greets the child." }, drill: { jp: "La donna è italiana", en: "The woman is Italian" }, accept: ["women", "female", "adult female"], hint: "\"DON-na\" — held nn. Madonna is ma donna, \"my lady\"." },
        { id: "it-u4l4-lamamma", type: "vocab", front: "la mamma", reading: "lamamma", meaning: "mum", example: { jp: "Ciao, mamma! Buonanotte!", en: "Bye, Mum! Good night!" }, drill: { jp: "La mamma lavora e studia", en: "Mum works and studies" }, accept: ["mommy", "mummy", "ma", "mama"], hint: "\"MAHM-ma\" — held mm. No article when you talk TO her: Ciao, mamma! Mamma mia! = good heavens." },
        { id: "it-u4l4-ilpapa", type: "vocab", front: "il papà", reading: "ilpapa", meaning: "dad", example: { jp: "Il papà fa la pizza, e la mamma fa il gelato.", en: "Dad is making pizza, and Mum is making ice cream." }, drill: { jp: "Il papà fa l'insegnante", en: "Dad is a teacher" }, accept: ["daddy", "papa", "pop"], hint: "\"pah-PAH\" — stress on the accented end (u1's à). Il Papa, stressed on the first syllable, is the Pope." },
        { id: "it-u4l4-conoscere", type: "vocab", front: "conoscere", reading: "conoscere", meaning: "to be acquainted with", example: { jp: "Conosci Anna? — Sì, conosco Anna e la sorella.", en: "Do you know Anna? — Yes, I know Anna and her sister." }, drill: { jp: "Voglio conoscere la famiglia", en: "I want to meet the family" }, accept: ["to know", "to meet", "to get to know", "to be familiar with"], hint: "\"koh-NOH-sheh-reh\" — sce is sh, sco is sko: conosco, conosci. For knowing a PERSON or a place; knowing a fact is sapere (coming in u13)." },
        { id: "it-u4l4-ilcane", type: "vocab", front: "il cane", reading: "ilcane", meaning: "dog", example: { jp: "Il cane si chiama Fido.", en: "The dog is called Fido." }, drill: { jp: "Mi piace il cane", en: "I like the dog" }, accept: ["dogs", "puppy", "hound", "doggy"], hint: "\"KAH-neh\" — hard c before a. Plural i cani. Fido is the classic Italian dog's name." },
      ],
    },
  ],
};
