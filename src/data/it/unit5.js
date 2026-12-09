// IT Unit 5 — I numeri e l'ora (slot: numbers-time) — A1
// Count 1–10, 12, 20, 100, 1000; ask how much something costs; tell the time.
// Digits are free in any sentence, but every number card's drill carries the
// number WORD. Relies on u2 formulas and the u3/u4 verbs and people.
// SWAP: the plan's `costare` became the formula `quanto costa` — no A1 frame
// keeps "costare" whole in a drill (voglio/mi piace + costare is nonsense, and
// potere/dovere are u13). The formula teaches costa / costano directly.
// Time is told with "Sono le tre" — the answer half of `che ore sono` (essere
// itself is u12); "È l'una" is in the hint only.
export const IT_UNIT5 = {
  id: "it-u5",
  lang: "it",
  title: "I numeri e l'ora",
  order: 5,
  stage: "a1",
  lessons: [
    // Lesson 1: one to six.
    {
      id: "it-u5l1",
      unit: 5,
      lesson: 1,
      title: "Da uno a sei",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Count from one to six and ask for small quantities — due gelati, tre persone, per favore.",
      items: [
        { id: "it-u5l1-uno", type: "vocab", front: "uno", reading: "uno", meaning: "one", example: { jp: "Uno e uno fa due.", en: "One and one makes two." }, drill: { jp: "Marco è il numero uno", en: "Marco is number one" }, accept: ["1", "number one", "a single one"], hint: "\"OO-noh\" — the same word as the article: before a noun it becomes un, uno or una (un gelato, una pizza). Counting, it is always uno." },
        { id: "it-u5l1-due", type: "vocab", front: "due", reading: "due", meaning: "two", example: { jp: "Due gelati, per favore!", en: "Two ice creams, please!" }, drill: { jp: "Voglio due pizze", en: "I want two pizzas" }, accept: ["2", "a couple", "a pair", "number two"], hint: "\"DOO-eh\" — two syllables, never \"dew\". After any number above one the noun goes plural: due gelati." },
        { id: "it-u5l1-tre", type: "vocab", front: "tre", reading: "tre", meaning: "three", example: { jp: "Marco studia tre lingue.", en: "Marco studies three languages." }, drill: { jp: "Tre persone per favore", en: "Three people please" }, accept: ["3", "number three", "trio"], hint: "\"TREH\" — no accent on its own, but in a compound the stress moves to the end and it gets one: ventitré (23)." },
        { id: "it-u5l1-quattro", type: "vocab", front: "quattro", reading: "quattro", meaning: "four", example: { jp: "Quattro bambini vogliono un gelato.", en: "Four children want an ice cream." }, drill: { jp: "Voglio quattro bottiglie", en: "I want four bottles" }, accept: ["4", "number four", "quartet"], hint: "\"KWAHT-troh\" — held tt. Pizza quattro formaggi = four-cheese pizza." },
        { id: "it-u5l1-cinque", type: "vocab", front: "cinque", reading: "cinque", meaning: "five", example: { jp: "Il gelato costa cinque euro.", en: "The ice cream costs five euros." }, drill: { jp: "Lo studente parla cinque lingue", en: "The student speaks five languages" }, accept: ["5", "number five", "quintet"], hint: "\"CHEEN-kweh\" — ci is u1's soft ch. Euro never changes in the plural: cinque euro." },
        { id: "it-u5l1-sei", type: "vocab", front: "sei", reading: "sei", meaning: "six", example: { jp: "Sei amici e sei pizze: buon appetito!", en: "Six friends and six pizzas: enjoy your meal!" }, drill: { jp: "La famiglia vuole sei gelati", en: "The family wants six ice creams" }, accept: ["6", "number six", "half a dozen"], hint: "\"SAY\" — also \"you are\" (tu sei, from essere, u12). Context always tells them apart." },
      ],
    },
    // Lesson 2: seven to ten, twenty, a hundred.
    {
      id: "it-u5l2",
      unit: 5,
      lesson: 2,
      title: "Da sette a cento",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Count on from seven to ten, and say twenty and a hundred — enough for prices like venti euro.",
      items: [
        { id: "it-u5l2-sette", type: "vocab", front: "sette", reading: "sette", meaning: "seven", example: { jp: "Sette è un numero magico.", en: "Seven is a magic number." }, drill: { jp: "Sette bambini e un cane", en: "Seven children and a dog" }, accept: ["7", "number seven", "septet"], hint: "\"SET-teh\" — held tt. Seventeen builds on it: diciassette." },
        { id: "it-u5l2-otto", type: "vocab", front: "otto", reading: "otto", meaning: "eight", example: { jp: "Lavoro otto ore.", en: "I work eight hours." }, drill: { jp: "Il figlio studia otto ore", en: "The son studies for eight hours" }, accept: ["8", "number eight", "octet"], hint: "\"OT-toh\" — held tt. 18 is diciotto, 28 is ventotto: the vowel before it drops." },
        { id: "it-u5l2-nove", type: "vocab", front: "nove", reading: "nove", meaning: "nine", example: { jp: "Nove persone? Va bene!", en: "Nine people? All right!" }, drill: { jp: "Nove studenti parlano inglese", en: "Nine students speak English" }, accept: ["9", "number nine", "nonet"], hint: "\"NOH-veh\" — two syllables, the final e fully said. 19 is diciannove, 29 ventinove." },
        { id: "it-u5l2-dieci", type: "vocab", front: "dieci", reading: "dieci", meaning: "ten", example: { jp: "Dieci euro, per favore.", en: "Ten euros, please." }, drill: { jp: "Il gelato costa dieci euro", en: "The ice cream costs ten euros" }, accept: ["10", "number ten", "ten of them"], hint: "\"DYEH-chee\" — ci is the soft ch. The teens grow from it: undici, dodici … diciannove." },
        { id: "it-u5l2-venti", type: "vocab", front: "venti", reading: "venti", meaning: "twenty", example: { jp: "Venti studenti studiano italiano.", en: "Twenty students study Italian." }, drill: { jp: "Il telefono costa venti euro", en: "The phone costs twenty euros" }, accept: ["20", "number twenty", "a score"], hint: "\"VEN-tee\" — 21 is ventuno, 28 ventotto: the final i drops before uno and otto." },
        { id: "it-u5l2-cento", type: "vocab", front: "cento", reading: "cento", meaning: "hundred", example: { jp: "Cento euro? Mi dispiace, è impossibile!", en: "A hundred euros? I'm sorry, that's impossible!" }, drill: { jp: "Cento persone parlano italiano", en: "A hundred people speak Italian" }, accept: ["100", "one hundred", "a hundred"], hint: "\"CHEN-toh\" — ce is soft. No \"one\" in front: cento = a hundred; it never changes: duecento, trecento. Per cento = per cent." },
      ],
    },
    // Lesson 3: prices and counting.
    {
      id: "it-u5l3",
      unit: 5,
      lesson: 3,
      title: "Quanto costa?",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Ask how much something costs and understand the answer, count things out, and say twelve and a thousand.",
      items: [
        { id: "it-u5l3-quanto", type: "vocab", front: "quanto", reading: "quanto", meaning: "how much", example: { jp: "Quanto latte vuoi?", en: "How much milk do you want?" }, drill: { jp: "Quanto gelato vuole il bambino", en: "How much ice cream does the child want" }, accept: ["how many", "what amount", "what quantity"], hint: "\"KWAHN-toh\" — it agrees with what it counts: quanto latte, quanta pizza, quanti euro, quante persone." },
        { id: "it-u5l3-quantocosta", type: "vocab", front: "quanto costa", reading: "quantocosta", meaning: "how much is it", example: { jp: "Scusi, quanto costa la pizza?", en: "Excuse me, how much is the pizza?" }, drill: { jp: "Quanto costa il telefono", en: "How much is the phone" }, accept: ["how much does it cost", "what does it cost", "what's the price"], hint: "\"KWAHN-toh KOS-ta\" — costa is the it-form of costare, to cost. For more than one thing: Quanto costano?" },
        { id: "it-u5l3-mille", type: "vocab", front: "mille", reading: "mille", meaning: "thousand", example: { jp: "Il computer costa mille euro.", en: "The computer costs a thousand euros." }, drill: { jp: "Grazie mille signora", en: "Thanks a lot madam" }, accept: ["1000", "one thousand", "a thousand"], hint: "\"MEEL-leh\" — irregular plural: duemila, tremila. Grazie mille = a thousand thanks, many thanks." },
        { id: "it-u5l3-ilnumero", type: "vocab", front: "il numero", reading: "ilnumero", meaning: "number", example: { jp: "Il telefono? Il numero è 333 4455.", en: "The phone? The number is 333 4455." }, drill: { jp: "Voglio il numero per favore", en: "I want the number please" }, accept: ["numbers", "phone number", "figure", "digit"], hint: "\"NOO-meh-roh\" — stress on the FIRST syllable. Il numero di telefono = phone number." },
        { id: "it-u5l3-contare", type: "vocab", front: "contare", reading: "contare", meaning: "to count", example: { jp: "Il bambino conta: uno, due, tre!", en: "The child counts: one, two, three!" }, drill: { jp: "Voglio contare le persone", en: "I want to count the people" }, accept: ["to count up", "to add up", "to tally", "counting"], hint: "\"kon-TAH-reh\" — regular -are: conto, conti, conta. Also \"to count on\" — and il conto (the bill) comes from it." },
        { id: "it-u5l3-dodici", type: "vocab", front: "dodici", reading: "dodici", meaning: "twelve", example: { jp: "Dodici persone, per favore.", en: "Twelve people, please." }, drill: { jp: "Dodici amici e dodici pizze", en: "Twelve friends and twelve pizzas" }, accept: ["12", "a dozen", "number twelve"], hint: "\"DOH-dee-chee\" — do (two) + dici (ten); 11 is undici, 13 tredici. Una dozzina = a dozen." },
      ],
    },
    // Lesson 4: telling the time.
    {
      id: "it-u5l4",
      unit: 5,
      lesson: 4,
      title: "Che ore sono?",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Ask the time and tell it — sono le tre, le sei e un quarto, le tre e mezzo — and talk about hours and minutes.",
      items: [
        { id: "it-u5l4-cheoresono", type: "vocab", front: "che ore sono", reading: "cheoresono", meaning: "what time is it", example: { jp: "Scusi, che ore sono? — Sono le tre.", en: "Excuse me, what time is it? — It's three o'clock." }, drill: { jp: "Scusi signora che ore sono", en: "Excuse me madam what time is it" }, accept: ["what's the time", "do you have the time", "what hour is it"], hint: "\"keh OH-reh SOH-no\" — literally \"what hours are they\": plural, so the answer is too — Sono le tre. One o'clock alone is singular: È l'una." },
        { id: "it-u5l4-lora", type: "vocab", front: "l'ora", reading: "lora", meaning: "hour", example: { jp: "Lo studente studia un'ora, e Marco studia due ore.", en: "The student studies for an hour, and Marco studies for two hours." }, drill: { jp: "L'ora va bene", en: "The time is fine" }, accept: ["hours", "time of day", "o'clock", "sixty minutes"], hint: "\"LOH-ra\" — feminine: un'ora. Also the time on the clock: Che ora è? means the same as Che ore sono?" },
        { id: "it-u5l4-ilminuto", type: "vocab", front: "il minuto", reading: "ilminuto", meaning: "minute", example: { jp: "Un minuto, per favore!", en: "One minute, please!" }, drill: { jp: "Quanto costa il minuto", en: "How much is it per minute" }, accept: ["minutes", "sixty seconds", "a moment"], hint: "\"mee-NOO-toh\" — stress on NOO. Un attimo! is the quicker \"just a sec\"." },
        { id: "it-u5l4-mezzo", type: "vocab", front: "mezzo", reading: "mezzo", meaning: "half", example: { jp: "Sono le tre e mezzo.", en: "It's half past three." }, drill: { jp: "Il gelato costa mezzo euro", en: "The ice cream costs half a euro" }, accept: ["half a", "halfway", "middle"], hint: "\"MED-dzoh\" — zz is a voiced dz here. It agrees: mezzo euro, mezza pizza; after the hour both e mezzo and e mezza are right." },
        { id: "it-u5l4-ilquarto", type: "vocab", front: "il quarto", reading: "ilquarto", meaning: "quarter", example: { jp: "Sono le sei e un quarto.", en: "It's a quarter past six." }, drill: { jp: "Marco è il quarto", en: "Marco is fourth" }, accept: ["fourth", "quarter of an hour", "fifteen minutes"], hint: "\"KWAR-toh\" — literally \"the fourth\": a quarter is a fourth part. E un quarto = quarter past; meno un quarto = quarter to." },
        { id: "it-u5l4-lorologio", type: "vocab", front: "l'orologio", reading: "lorologio", meaning: "clock", example: { jp: "L'orologio è antico e famoso.", en: "The clock is old and famous." }, drill: { jp: "L'orologio costa cento euro", en: "The watch costs a hundred euros" }, accept: ["watch", "clocks", "wristwatch", "timepiece"], hint: "\"loh-roh-LOH-joh\" — masculine: un orologio. One word for a wall clock AND a wristwatch; gio is \"jo\"." },
      ],
    },
  ],
};
