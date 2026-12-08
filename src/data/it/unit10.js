// IT Unit 10 — Com'è? (slot: describing) — A1
// Twenty-four core adjectives in opposite pairs: size, beauty, age, height, length,
// strength, difficulty, price, cleanliness, fullness, character and speed.
// Every front is the masculine singular, so every drill describes a masculine
// singular noun; examples show the feminine (-a) and the -e adjectives that do not
// change. Relies on u1–u9 nouns (town, family, food, weather) and è / e.
// Deferred: bel / bell' / buon before a noun and the comparative (più … di) — u13+.
// lang/unit/lesson are stamped in src/data/index.js.
export const IT_UNIT10 = {
  id: "it-u10",
  lang: "it",
  title: "Com'è?",
  order: 10,
  stage: "a1",
  lessons: [
    {
      id: "it-u10l1",
      unit: 10,
      lesson: 1,
      title: "Grande e piccolo",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Say whether something is big or small, beautiful or ugly, new or old.",
      items: [
        { id: "it-u10l1-grande", type: "vocab", front: "grande", reading: "grande", meaning: "big", example: { jp: "La casa è grande e il bagno è piccolo.", en: "The house is big and the bathroom is small." }, drill: { jp: "Il parco è grande", en: "The park is big" }, accept: ["large", "great", "huge"], hint: "\"GRAHN-deh\" — one form for both genders: un museo grande, una casa grande. Before a noun it often means great: un grande amico." },
        { id: "it-u10l1-piccolo", type: "vocab", front: "piccolo", reading: "piccolo", meaning: "small", example: { jp: "Il negozio è piccolo e il caffè è delizioso.", en: "The shop is small and the coffee is delicious." }, drill: { jp: "Il bambino è piccolo", en: "The child is small" }, accept: ["little", "tiny", "petite"], hint: "\"PEEK-ko-lo\" — stress on the FIRST syllable. Feminine piccola; il piccolo = the little one." },
        { id: "it-u10l1-bello", type: "vocab", front: "bello", reading: "bello", meaning: "beautiful", example: { jp: "Firenze è bella e la chiesa è antica.", en: "Florence is beautiful and the church is old." }, drill: { jp: "Il ponte è bello", en: "The bridge is beautiful" }, accept: ["pretty", "handsome", "lovely"], hint: "\"BEL-lo\" — hold the ll. After the noun it is regular (bello, bella); before a noun it changes like the article: un bel parco." },
        { id: "it-u10l1-brutto", type: "vocab", front: "brutto", reading: "brutto", meaning: "ugly", example: { jp: "Il tempo è brutto: pioggia e freddo.", en: "The weather is awful: rain and cold." }, drill: { jp: "Il museo è brutto", en: "The museum is ugly" }, accept: ["hideous", "horrible", "awful"], hint: "\"BROOT-toh\" — hold the tt. It also covers nasty: brutto tempo = bad weather." },
        { id: "it-u10l1-nuovo", type: "vocab", front: "nuovo", reading: "nuovo", meaning: "new", example: { jp: "Il telefono è nuovo e il computer è vecchio.", en: "The phone is new and the computer is old." }, drill: { jp: "Il letto è nuovo", en: "The bed is new" }, accept: ["brand new", "latest", "unused"], hint: "\"NWOH-vo\" — the uo glides: nwo. Feminine nuova: la casa nuova." },
        { id: "it-u10l1-vecchio", type: "vocab", front: "vecchio", reading: "vecchio", meaning: "old", example: { jp: "Il nonno è vecchio e il bambino è piccolo.", en: "Grandpa is old and the child is small." }, drill: { jp: "Il cane è vecchio", en: "The dog is old" }, accept: ["elderly", "aged", "not new"], hint: "\"VEK-kyo\" — cchi is a held k + y. For people and things; an ancient monument is antico." },
      ],
    },
    {
      id: "it-u10l2",
      unit: 10,
      lesson: 2,
      title: "Alto e basso",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Describe height, length and strength, and say whether something is easy or difficult.",
      items: [
        { id: "it-u10l2-alto", type: "vocab", front: "alto", reading: "alto", meaning: "tall", example: { jp: "Il papà è alto e la mamma è bassa.", en: "Dad is tall and Mum is short." }, drill: { jp: "Il signore è alto", en: "The gentleman is tall" }, accept: ["high", "lofty", "towering"], hint: "\"AHL-toh\" — tall for people, high for things and sounds. La febbre è alta = the fever is high." },
        { id: "it-u10l2-basso", type: "vocab", front: "basso", reading: "basso", meaning: "low", example: { jp: "Il ponte è basso e il museo è alto.", en: "The bridge is low and the museum is tall." }, drill: { jp: "Il cugino è basso", en: "The cousin is short" }, accept: ["short", "short (height)", "not tall"], hint: "\"BAHS-so\" — hold the ss. Short for people, low for things. Il basso is also the bass guitar." },
        { id: "it-u10l2-lungo", type: "vocab", front: "lungo", reading: "lungo", meaning: "long", example: { jp: "La notte è lunga e fredda.", en: "The night is long and cold." }, drill: { jp: "Il ponte è lungo", en: "The bridge is long" }, accept: ["lengthy", "long-lasting", "extended"], hint: "\"LOON-go\" — plural lunghi: the h keeps the g hard. Feminine lunga." },
        { id: "it-u10l2-forte", type: "vocab", front: "forte", reading: "forte", meaning: "strong", example: { jp: "Il caffè è forte e il sole è caldo.", en: "The coffee is strong and the sun is hot." }, drill: { jp: "Il papà è forte", en: "Dad is strong" }, accept: ["powerful", "tough", "loud"], hint: "\"FOR-teh\" — one form for both genders. Also loud: parla forte = speak up. Forte! on its own = great!" },
        { id: "it-u10l2-facile", type: "vocab", front: "facile", reading: "facile", meaning: "easy", example: { jp: "Parlare italiano è facile!", en: "Speaking Italian is easy!" }, drill: { jp: "Il lavoro è facile", en: "The job is easy" }, accept: ["simple", "effortless", "not hard"], hint: "\"FAH-chee-leh\" — stress on the FIRST syllable, not fa-CHEE-leh. One form for both genders." },
        { id: "it-u10l2-difficile", type: "vocab", front: "difficile", reading: "difficile", meaning: "difficult", example: { jp: "Studiare l'inglese è difficile.", en: "Studying English is difficult." }, drill: { jp: "Il cognome è difficile", en: "The surname is difficult" }, accept: ["hard", "tricky", "tough"], hint: "\"deef-FEE-chee-leh\" — stress on FI. È difficile + an infinitive: è difficile parlare inglese." },
      ],
    },
    {
      id: "it-u10l3",
      unit: 10,
      lesson: 3,
      title: "Caro o economico?",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Say whether something is expensive or cheap, clean or dirty, full or empty.",
      items: [
        { id: "it-u10l3-caro", type: "vocab", front: "caro", reading: "caro", meaning: "expensive", example: { jp: "Quanto costa? Cento euro? È caro!", en: "How much is it? A hundred euros? It's expensive!" }, drill: { jp: "Il museo è caro", en: "The museum is expensive" }, accept: ["dear", "costly", "pricey"], hint: "\"KAH-ro\" — one r. It also means dear: Caro Marco opens a letter. Feminine cara." },
        { id: "it-u10l3-economico", type: "vocab", front: "economico", reading: "economico", meaning: "cheap", example: { jp: "Il mercato è economico e il supermercato è caro.", en: "The market is cheap and the supermarket is expensive." }, drill: { jp: "Il ristorante è economico", en: "The restaurant is cheap" }, accept: ["inexpensive", "affordable", "low-cost"], hint: "\"eh-ko-NOH-mee-ko\" — stress on NO. Plural economici. It also means economic." },
        { id: "it-u10l3-pulito", type: "vocab", front: "pulito", reading: "pulito", meaning: "clean", example: { jp: "Il bagno è pulito e moderno.", en: "The bathroom is clean and modern." }, drill: { jp: "Il letto è pulito", en: "The bed is clean" }, accept: ["spotless", "washed", "cleaned"], hint: "\"poo-LEE-toh\" — from pulire, to clean. Feminine pulita." },
        { id: "it-u10l3-sporco", type: "vocab", front: "sporco", reading: "sporco", meaning: "dirty", example: { jp: "Il cane è sporco e il letto è pulito!", en: "The dog is dirty and the bed is clean!" }, drill: { jp: "Il bagno è sporco", en: "The bathroom is dirty" }, accept: ["filthy", "grubby", "unclean"], hint: "\"SPOR-ko\" — plural sporchi: the h keeps the k. Feminine sporca." },
        { id: "it-u10l3-pieno", type: "vocab", front: "pieno", reading: "pieno", meaning: "full", example: { jp: "Il ristorante è pieno e il bar è vuoto.", en: "The restaurant is full and the bar is empty." }, drill: { jp: "Il supermercato è pieno", en: "The supermarket is full" }, accept: ["filled", "packed", "crowded"], hint: "\"PYEH-no\" — ie glides: pyeh. Also full up after a meal. Il pieno = a full tank." },
        { id: "it-u10l3-vuoto", type: "vocab", front: "vuoto", reading: "vuoto", meaning: "empty", example: { jp: "La bottiglia è vuota e ho sete!", en: "The bottle is empty and I'm thirsty!" }, drill: { jp: "Il museo è vuoto", en: "The museum is empty" }, accept: ["vacant", "bare", "hollow"], hint: "\"VWOH-toh\" — the uo glides: vwo. The opposite of pieno. Feminine vuota." },
      ],
    },
    {
      id: "it-u10l4",
      unit: 10,
      lesson: 4,
      title: "Simpatico e gentile",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Describe people — nice, kind, young — and things that are bad, fast or slow.",
      items: [
        { id: "it-u10l4-cattivo", type: "vocab", front: "cattivo", reading: "cattivo", meaning: "bad", example: { jp: "Il caffè è cattivo e il pane è vecchio.", en: "The coffee is bad and the bread is old." }, drill: { jp: "Il cane è cattivo", en: "The dog is bad" }, accept: ["naughty", "mean", "nasty"], hint: "\"kat-TEE-vo\" — bad in character or taste: un cane cattivo, un caffè cattivo. The opposite of buono." },
        { id: "it-u10l4-simpatico", type: "vocab", front: "simpatico", reading: "simpatico", meaning: "nice", example: { jp: "Marco è simpatico e la sorella è gentile.", en: "Marco is nice and his sister is kind." }, drill: { jp: "Il ragazzo è simpatico", en: "The boy is nice" }, accept: ["likeable", "friendly", "pleasant"], hint: "\"seem-PAH-tee-ko\" — stress on PA. False friend: not sympathetic, but likeable, fun to be with. Plural simpatici." },
        { id: "it-u10l4-gentile", type: "vocab", front: "gentile", reading: "gentile", meaning: "kind", example: { jp: "La signora è gentile e il cameriere è simpatico.", en: "The lady is kind and the waiter is nice." }, drill: { jp: "Il papà è gentile", en: "Dad is kind" }, accept: ["polite", "courteous", "considerate"], hint: "\"jen-TEE-leh\" — one form for both genders. Gentile signora = Dear Madam in a letter." },
        { id: "it-u10l4-veloce", type: "vocab", front: "veloce", reading: "veloce", meaning: "fast", example: { jp: "Il taxi è veloce e la strada è vuota.", en: "The taxi is fast and the street is empty." }, drill: { jp: "Il cane è veloce", en: "The dog is fast" }, accept: ["quick", "rapid", "speedy"], hint: "\"veh-LOH-cheh\" — ce is cheh. One form for both genders." },
        { id: "it-u10l4-lento", type: "vocab", front: "lento", reading: "lento", meaning: "slow", example: { jp: "Il cameriere è lento e il pranzo è freddo.", en: "The waiter is slow and the lunch is cold." }, drill: { jp: "Il computer è lento", en: "The computer is slow" }, accept: ["sluggish", "unhurried", "leisurely"], hint: "\"LEN-toh\" — the opposite of veloce. Feminine lenta." },
        { id: "it-u10l4-giovane", type: "vocab", front: "giovane", reading: "giovane", meaning: "young", example: { jp: "L'insegnante è giovane e simpatico.", en: "The teacher is young and nice." }, drill: { jp: "Il cameriere è giovane", en: "The waiter is young" }, accept: ["youthful", "junior", "not old"], hint: "\"JOH-va-neh\" — stress on the FIRST syllable. One form for both genders; un giovane = a young man." },
      ],
    },
  ],
};
