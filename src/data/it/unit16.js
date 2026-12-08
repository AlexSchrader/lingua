// IT Unit 16 — Vestiti e soldi (slot: coverage-2) — A1
// Clothes, what you wear and carry, money and paying, and a shop exchange —
// the A1 shopping core that no theme unit carries (only costare/comprare/caro).
// Relies on: u6 il conto, u10 adjectives + colours (u8), u13 potere/dovere and
// the prepositions (so al/sul/della are free), u14 passato prossimo.
// mettersi is a -si front: its drill uses the impersonal frame "è importante
// mettersi …", because after a modal the clitic changes (devo mettermi).
// Deliberately deferred: i soldi (plural-only colloquial "money") — named in the
// il denaro hint; the possessives (mio/tuo) are u20, so clothes take the article.
export const IT_UNIT16 = {
  id: "it-u16",
  lang: "it",
  title: "Vestiti e soldi",
  order: 16,
  stage: "a1",
  lessons: [
    {
      id: "it-u16l1",
      unit: 16,
      lesson: 1,
      title: "I vestiti",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Name everyday clothes — a dress, a shirt, a skirt, a jacket, shoes, a T-shirt — and say what colour they are.",
      items: [
        { id: "it-u16l1-ilvestito", type: "vocab", front: "il vestito", reading: "ilvestito", meaning: "dress", example: { jp: "Il vestito rosso è molto elegante.", en: "The red dress is very elegant." }, drill: { jp: "Compro il vestito nero", en: "I'm buying the black dress" }, accept: ["frock", "gown", "suit", "clothes"], hint: "\"veh-STEE-toh\" — a dress, or a man's suit. In the plural, i vestiti simply means clothes." },
        { id: "it-u16l1-lacamicia", type: "vocab", front: "la camicia", reading: "lacamicia", meaning: "shirt", example: { jp: "La camicia bianca è pulita.", en: "The white shirt is clean." }, drill: { jp: "Oggi lavo la camicia", en: "Today I'm washing the shirt" }, accept: ["blouse", "dress shirt", "button-up shirt", "shirts"], hint: "\"ka-MEE-cha\" — the i only softens the c, so cia is \"cha\". Plural: le camicie." },
        { id: "it-u16l1-lagonna", type: "vocab", front: "la gonna", reading: "lagonna", meaning: "skirt", example: { jp: "La gonna di Giulia è lunga e blu.", en: "Giulia's skirt is long and blue." }, drill: { jp: "Anna porta la gonna verde", en: "Anna is wearing the green skirt" }, accept: ["skirts", "miniskirt", "long skirt"], hint: "\"GON-na\" — hold the nn. Feminine, like most clothes ending in -a." },
        { id: "it-u16l1-lagiacca", type: "vocab", front: "la giacca", reading: "lagiacca", meaning: "jacket", example: { jp: "Metto la giacca perché fa freddo.", en: "I'm putting on my jacket because it's cold." }, drill: { jp: "La giacca nera è nuova", en: "The black jacket is new" }, accept: ["blazer", "jackets", "sports coat"], hint: "\"JAHK-ka\" — gia is \"ja\", and the cc is a held hard k. A light jacket; the heavy winter coat is il cappotto." },
        { id: "it-u16l1-lascarpa", type: "vocab", front: "la scarpa", reading: "lascarpa", meaning: "shoe", example: { jp: "Le scarpe di Marco sono nere e molto belle.", en: "Marco's shoes are black and very nice." }, drill: { jp: "Non trovo la scarpa nera", en: "I can't find the black shoe" }, accept: ["shoes", "sneaker", "footwear"], hint: "\"SKAR-pa\" — sca is a hard sk. Plural: le scarpe." },
        { id: "it-u16l1-lamaglietta", type: "vocab", front: "la maglietta", reading: "lamaglietta", meaning: "T-shirt", example: { jp: "In estate metto una maglietta bianca.", en: "In summer I wear a white T-shirt." }, drill: { jp: "La maglietta gialla costa dieci euro", en: "The yellow T-shirt costs ten euros" }, accept: ["tee shirt", "tee", "top", "short-sleeved shirt"], hint: "\"ma-LYET-ta\" — gli is a soft lly. It is la maglia (a jumper) + -etta, \"little\"." },
      ],
    },
    {
      id: "it-u16l2",
      unit: 16,
      lesson: 2,
      title: "Cosa ti metti?",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Say what you are putting on and wearing — a hat, a coat, a bag — and ask a shop for your size.",
      items: [
        { id: "it-u16l2-ilcappello", type: "vocab", front: "il cappello", reading: "ilcappello", meaning: "hat", example: { jp: "Con il sole metto il cappello.", en: "When it's sunny I put on a hat." }, drill: { jp: "Il cappello di Paolo è grigio", en: "Paolo's hat is grey" }, accept: ["cap", "hats", "sun hat"], hint: "\"kap-PEL-lo\" — two held doubles, pp and ll. Don't mix it up with i capelli, hair." },
        { id: "it-u16l2-ilcappotto", type: "vocab", front: "il cappotto", reading: "ilcappotto", meaning: "coat", example: { jp: "In inverno porto il cappotto nero.", en: "In winter I wear the black coat." }, drill: { jp: "Il cappotto è molto caro", en: "The coat is very expensive" }, accept: ["overcoat", "winter coat", "greatcoat"], hint: "\"kap-POT-toh\" — held pp and tt. The heavy winter coat; a lighter one is la giacca." },
        { id: "it-u16l2-laborsa", type: "vocab", front: "la borsa", reading: "laborsa", meaning: "bag", example: { jp: "La borsa è piena di vestiti.", en: "The bag is full of clothes." }, drill: { jp: "Compro la borsa rossa", en: "I'm buying the red bag" }, accept: ["handbag", "purse", "shopping bag"], hint: "\"BOR-sa\" — a bag or a handbag. La Borsa, with a capital, is the stock exchange." },
        { id: "it-u16l2-lataglia", type: "vocab", front: "la taglia", reading: "lataglia", meaning: "size", example: { jp: "Questa giacca è bella, ma la taglia è piccola.", en: "This jacket is nice, but the size is small." }, drill: { jp: "Prendo la taglia grande", en: "I'll take the large size" }, accept: ["clothing size", "dress size", "sizes"], hint: "\"TAH-lya\" — gli is a soft lly. For clothes only: a shoe size is il numero." },
        { id: "it-u16l2-mettersi", type: "vocab", front: "mettersi", reading: "mettersi", meaning: "to put on", example: { jp: "Fa freddo, mi metto la giacca.", en: "It's cold, I'm putting on my jacket." }, drill: { jp: "Oggi è importante mettersi il cappotto", en: "Today it's important to put on a coat" }, accept: ["put on clothes", "wear", "get into", "don"], hint: "\"MET-ter-see\" — mettere (to put) + si: mi metto, ti metti. Italian says \"I put on THE jacket\", not \"my\" jacket." },
        { id: "it-u16l2-portare", type: "vocab", front: "portare", reading: "portare", meaning: "to wear", example: { jp: "Oggi porto la camicia bianca e la giacca blu.", en: "Today I'm wearing the white shirt and the blue jacket." }, drill: { jp: "Voglio portare il vestito rosso", en: "I want to wear the red dress" }, accept: ["carry", "bring", "have on"], hint: "\"por-TAH-reh\" — to wear, AND to carry or bring: porto il vino = I'll bring the wine." },
      ],
    },
    {
      id: "it-u16l3",
      unit: 16,
      lesson: 3,
      title: "Pagare",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Talk about money and prices — ask to pay by card, spot a discount, say what a shop sells.",
      items: [
        { id: "it-u16l3-ildenaro", type: "vocab", front: "il denaro", reading: "ildenaro", meaning: "money", example: { jp: "Non ho denaro, ma posso pagare con la carta.", en: "I have no money, but I can pay by card." }, drill: { jp: "Il denaro è in banca", en: "The money is in the bank" }, accept: ["funds", "currency", "money in general"], hint: "\"deh-NAH-roh\" — stress on NA. In everyday talk Italians say i soldi; il denaro is the word of forms and the news." },
        { id: "it-u16l3-ilprezzo", type: "vocab", front: "il prezzo", reading: "ilprezzo", meaning: "price", example: { jp: "Il prezzo della giacca è alto.", en: "The price of the jacket is high." }, drill: { jp: "Il prezzo è molto basso", en: "The price is very low" }, accept: ["prices", "price tag", "charge"], hint: "\"PRET-tso\" — zz is a held ts. A price is alto or basso (high or low); the thing itself is caro." },
        { id: "it-u16l3-lacarta", type: "vocab", front: "la carta", reading: "lacarta", meaning: "paper", example: { jp: "Posso pagare con la carta?", en: "Can I pay by card?" }, drill: { jp: "La carta è sul tavolo", en: "The paper is on the table" }, accept: ["card", "sheet of paper", "bank card", "credit card"], hint: "\"KAR-ta\" — paper, and also a card: la carta di credito. Con la carta = by card." },
        { id: "it-u16l3-pagare", type: "vocab", front: "pagare", reading: "pagare", meaning: "to pay", example: { jp: "Ieri ho pagato il conto al ristorante.", en: "Yesterday I paid the bill at the restaurant." }, drill: { jp: "Devo pagare cento euro", en: "I have to pay a hundred euros" }, accept: ["pay for", "settle", "foot the bill"], hint: "\"pa-GAH-reh\" — the g stays hard, so tu paghi gains an h. Pago io! = It's on me!" },
        { id: "it-u16l3-losconto", type: "vocab", front: "lo sconto", reading: "losconto", meaning: "discount", example: { jp: "Oggi c'è uno sconto sulle scarpe.", en: "Today there's a discount on shoes." }, drill: { jp: "Lo sconto è di venti euro", en: "The discount is twenty euros" }, accept: ["reduction", "markdown", "price cut"], hint: "\"SKON-toh\" — lo and uno, because s + consonant. The seasonal sales are i saldi." },
        { id: "it-u16l3-vendere", type: "vocab", front: "vendere", reading: "vendere", meaning: "to sell", example: { jp: "Il negozio vende vestiti e scarpe.", en: "The shop sells clothes and shoes." }, drill: { jp: "Voglio vendere il divano", en: "I want to sell the sofa" }, accept: ["sell off", "flog", "put up for sale"], hint: "\"VEN-deh-reh\" — stress on the FIRST syllable. Vendesi on a sign means \"for sale\"." },
        { id: "it-u16l3-isoldi", type: "vocab", front: "i soldi", reading: "isoldi", meaning: "everyday money", example: { jp: "Non ho soldi: pago con la carta.", en: "I have no cash: I'll pay by card." }, drill: { jp: "I soldi sono sul tavolo", en: "The money is on the table" }, accept: ["cash","dough","funds"], hint: "\"SOL-dee\" — always plural: i soldi. The everyday word; il denaro is more formal." },
      ],
    },
    {
      id: "it-u16l4",
      unit: 16,
      lesson: 4,
      title: "In negozio",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Handle a shop exchange — try something on, pay, take the receipt and the change, buy a present.",
      items: [
        { id: "it-u16l4-ilcliente", type: "vocab", front: "il cliente", reading: "ilcliente", meaning: "customer", example: { jp: "Il cliente paga con la carta.", en: "The customer pays by card." }, drill: { jp: "Il cliente vuole una borsa", en: "The customer wants a bag" }, accept: ["client", "shopper", "buyer"], hint: "\"klee-EN-teh\" — stress on EN. A woman is la cliente: only the article changes." },
        { id: "it-u16l4-ilcommesso", type: "vocab", front: "il commesso", reading: "ilcommesso", meaning: "shop assistant", example: { jp: "Il commesso è molto gentile.", en: "The shop assistant is very kind." }, drill: { jp: "Il commesso apre il negozio", en: "The shop assistant opens the shop" }, accept: ["sales assistant", "salesperson", "shop clerk", "clerk"], hint: "\"kom-MES-so\" — held mm and ss. A woman is la commessa." },
        { id: "it-u16l4-loscontrino", type: "vocab", front: "lo scontrino", reading: "loscontrino", meaning: "receipt", example: { jp: "Il commesso porta lo scontrino al cliente.", en: "The shop assistant brings the receipt to the customer." }, drill: { jp: "Non trovo lo scontrino", en: "I can't find the receipt" }, accept: ["till receipt", "sales slip", "proof of purchase"], hint: "\"skon-TREE-no\" — lo, because s + consonant. In Italy you are expected to take it with you." },
        { id: "it-u16l4-ilresto", type: "vocab", front: "il resto", reading: "ilresto", meaning: "change", example: { jp: "Il cameriere porta il resto: cinque euro.", en: "The waiter brings the change: five euros." }, drill: { jp: "Il resto è di due euro", en: "The change is two euros" }, accept: ["the rest", "remainder", "small change"], hint: "\"RES-toh\" — the change you get back. It is also \"the rest\": il resto della settimana." },
        { id: "it-u16l4-ilregalo", type: "vocab", front: "il regalo", reading: "ilregalo", meaning: "gift", example: { jp: "Compro un regalo per la mamma.", en: "I'm buying a present for Mum." }, drill: { jp: "Il regalo è per Anna", en: "The gift is for Anna" }, accept: ["present", "presents", "gifts"], hint: "\"reh-GAH-loh\" — stress on GA. Fare un regalo = to give a present." },
        { id: "it-u16l4-provare", type: "vocab", front: "provare", reading: "provare", meaning: "to try", example: { jp: "Posso provare questa giacca?", en: "Can I try on this jacket?" }, drill: { jp: "Voglio provare il cappotto", en: "I want to try on the coat" }, accept: ["try on", "attempt", "test"], hint: "\"pro-VAH-reh\" — to try, and in a shop to try ON. Provo a parlare = I try to speak." },
      ],
    },
  ],
};
