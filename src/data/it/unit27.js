// IT Unit 27 — Fare acquisti (slot: shopping) — A2
// Deepens A1 u16 (il denaro, il prezzo, pagare, lo sconto, lo scontrino, il resto):
// ways to pay, finding your way round a shop, deli quantities and deals, and
// exchanges and refunds. i contanti is plural-only (constitution §1 allows it).
// Relies on: u13 prepositions, u14 passato prossimo (ho speso, ho scelto),
// u16 clothes + money. "Mi dà …?" is the deli-counter request (dare, u19).
// FREE: prosciutto
export const IT_UNIT27 = {
  id: "it-u27",
  lang: "it",
  title: "Fare acquisti",
  order: 27,
  stage: "a2",
  lessons: [
    {
      id: "it-u27l1",
      unit: 27,
      lesson: 1,
      title: "Contanti o carta?",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Say how you want to pay — cash, credit card, cash machine — and talk about spending, saving and your wallet.",
      items: [
        { id: "it-u27l1-icontanti", type: "vocab", front: "i contanti", reading: "icontanti", meaning: "cash", example: { jp: "Al mercato pago sempre in contanti.", en: "At the market I always pay cash." }, drill: { jp: "Ho i contanti nella borsa", en: "I have the cash in my bag" }, accept: ["hard cash", "notes and coins", "ready money"], hint: "\"kon-TAHN-tee\" — always plural: i contanti. To pay cash is pagare in contanti, with no article." },
        { id: "it-u27l1-lacartadicredito", type: "vocab", front: "la carta di credito", reading: "lacartadicredito", meaning: "credit card", example: { jp: "Posso pagare con la carta di credito?", en: "Can I pay by credit card?" }, drill: { jp: "Ho dimenticato la carta di credito", en: "I forgot my credit card" }, accept: ["charge card", "bank card", "plastic"], hint: "\"KAR-ta dee KREH-dee-toh\" — stress on KRE. Pagare con la carta = to pay by card." },
        { id: "it-u27l1-ilbancomat", type: "vocab", front: "il bancomat", reading: "ilbancomat", meaning: "cash machine", example: { jp: "Devo andare al bancomat perché non ho contanti.", en: "I have to go to the cash machine because I haven't got any cash." }, drill: { jp: "Il bancomat è vicino alla banca", en: "The cash machine is near the bank" }, accept: ["cashpoint", "ATM", "debit card"], hint: "\"BAHN-koh-maht\" — stress on the first syllable. A brand name turned noun: the machine AND the debit card. Masculine, same in the plural." },
        { id: "it-u27l1-spendere", type: "vocab", front: "spendere", reading: "spendere", meaning: "to spend", example: { jp: "Questo mese ho speso troppo per i vestiti.", en: "This month I've spent too much on clothes." }, drill: { jp: "Non voglio spendere molto", en: "I don't want to spend much" }, accept: ["spend money", "pay out", "fork out"], hint: "\"SPEN-deh-reh\" — stress on the FIRST syllable. Irregular past: ho speso." },
        { id: "it-u27l1-risparmiare", type: "vocab", front: "risparmiare", reading: "risparmiare", meaning: "to save money", example: { jp: "Vado al lavoro in bicicletta per risparmiare.", en: "I go to work by bike to save money." }, drill: { jp: "Voglio risparmiare per la vacanza", en: "I want to save for the holiday" }, accept: ["save", "save up", "economise"], hint: "\"ree-spar-MYAH-reh\" — stress on MYA. Money, time or energy only — saving a file or a life is salvare." },
        { id: "it-u27l1-ilportafoglio", type: "vocab", front: "il portafoglio", reading: "ilportafoglio", meaning: "wallet", example: { jp: "Ho lasciato il portafoglio a casa e non posso pagare.", en: "I've left my wallet at home and I can't pay." }, drill: { jp: "Il portafoglio è nella borsa", en: "The wallet is in the bag" }, accept: ["purse", "billfold", "wallets"], hint: "\"por-ta-FOH-lyo\" — porta (carries) + foglio (sheet): the thing that carries your notes. Masculine." },
      ],
    },
    {
      id: "it-u27l2",
      unit: 27,
      lesson: 2,
      title: "Nel negozio",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Find your way round a shop or supermarket — the till, the shelves, the window, the departments, a trolley, the queue.",
      items: [
        { id: "it-u27l2-lacassa", type: "vocab", front: "la cassa", reading: "lacassa", meaning: "till", example: { jp: "Prendo il pane e poi pago alla cassa.", en: "I get the bread and then pay at the till." }, drill: { jp: "La cassa è vicino alla porta", en: "The till is near the door" }, accept: ["checkout", "cash desk", "cash register"], hint: "\"KAHS-sa\" — hold the ss. The person at it is il cassiere / la cassiera. Also a crate: una cassa di vino." },
        { id: "it-u27l2-loscaffale", type: "vocab", front: "lo scaffale", reading: "loscaffale", meaning: "shelf", example: { jp: "Il latte è sullo scaffale in alto.", en: "The milk is on the top shelf." }, drill: { jp: "Lo scaffale è pieno di libri", en: "The shelf is full of books" }, accept: ["shelves", "shelving", "bookshelf"], hint: "\"skaf-FAH-leh\" — lo, not il, before s + consonant. Masculine despite the -e: gli scaffali." },
        { id: "it-u27l2-lavetrina", type: "vocab", front: "la vetrina", reading: "lavetrina", meaning: "shop window", example: { jp: "Ho visto una bella giacca in vetrina, ma costa troppo.", en: "I saw a nice jacket in the window, but it costs too much." }, drill: { jp: "Guardo la vetrina del negozio", en: "I'm looking in the shop window" }, accept: ["display window", "window display", "showcase"], hint: "\"veh-TREE-na\" — from vetro, glass. Window-shopping is guardare le vetrine." },
        { id: "it-u27l2-ilreparto", type: "vocab", front: "il reparto", reading: "ilreparto", meaning: "department", example: { jp: "Le scarpe sono nel reparto vicino alla cassa.", en: "The shoes are in the department near the tills." }, drill: { jp: "Cerco il reparto dei bambini", en: "I'm looking for the children's department" }, accept: ["section", "aisle", "ward"], hint: "\"reh-PAR-toh\" — masculine. In a hospital it is a ward: il reparto di pediatria." },
        { id: "it-u27l2-ilcarrello", type: "vocab", front: "il carrello", reading: "ilcarrello", meaning: "trolley", example: { jp: "Al supermercato prendo sempre un carrello grande.", en: "At the supermarket I always take a big trolley." }, drill: { jp: "Il carrello è pieno di frutta", en: "The trolley is full of fruit" }, accept: ["shopping cart", "cart", "shopping trolley"], hint: "\"kar-REL-loh\" — roll the rr, hold the ll. The luggage trolley at the airport is a carrello too." },
        { id: "it-u27l2-lacoda", type: "vocab", front: "la coda", reading: "lacoda", meaning: "queue", example: { jp: "C'è sempre una coda lunga alla cassa.", en: "There's always a long queue at the till." }, drill: { jp: "La coda è troppo lunga", en: "The queue is too long" }, accept: ["line", "waiting line", "tail"], hint: "\"KOH-da\" — fare la coda = to queue. It is also an animal's tail: la coda del gatto." },
      ],
    },
    {
      id: "it-u27l3",
      unit: 27,
      lesson: 3,
      title: "Un etto di prosciutto",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Ask for food by weight at the market or deli — a kilo, a hundred grams, a piece, a box — and spot what is free or on offer.",
      items: [
        { id: "it-u27l3-gratis", type: "vocab", front: "gratis", reading: "gratis", meaning: "free of charge", example: { jp: "Oggi i bambini entrano gratis al museo.", en: "Today children get into the museum for free." }, drill: { jp: "Il caffè è gratis oggi", en: "The coffee is free today" }, accept: ["free", "for free", "for nothing"], hint: "\"GRAH-tees\" — stress on the first syllable, and it never changes form. The adjective is gratuito: un biglietto gratuito." },
        { id: "it-u27l3-lofferta", type: "vocab", front: "l'offerta", reading: "lofferta", meaning: "special offer", example: { jp: "Questa settimana le mele sono in offerta.", en: "This week apples are on special offer." }, drill: { jp: "L'offerta finisce domani", en: "The offer ends tomorrow" }, accept: ["offer", "deal", "bargain"], hint: "\"of-FEHR-ta\" — feminine: un'offerta. In offerta = on offer. From offrire, to offer." },
        { id: "it-u27l3-ilchilo", type: "vocab", front: "il chilo", reading: "ilchilo", meaning: "kilo", example: { jp: "Un chilo di pomodori costa due euro.", en: "A kilo of tomatoes costs two euros." }, drill: { jp: "Il pane costa tre euro il chilo", en: "The bread costs three euros a kilo" }, accept: ["kilogram", "kilogramme", "kilos"], hint: "\"KEE-loh\" — ch is a hard k. Short for chilogrammo. Prices go \"per kilo\": tre euro il chilo, or al chilo." },
        { id: "it-u27l3-letto", type: "vocab", front: "l'etto", reading: "letto", meaning: "hundred grams", example: { jp: "Mi dà un etto di prosciutto, per favore?", en: "Could I have a hundred grams of ham, please?" }, drill: { jp: "Il prosciutto costa due euro l'etto", en: "The ham costs two euros per hundred grams" }, accept: ["one hundred grams", "100 grams", "hectogram"], hint: "\"ET-toh\" — hold the tt. Short for ettogrammo; deli counters sell by it: due etti di formaggio. Masculine: un etto. Said fast, l'etto sounds like letto (bed) — the article tells them apart." },
        { id: "it-u27l3-ilpezzo", type: "vocab", front: "il pezzo", reading: "ilpezzo", meaning: "piece", example: { jp: "Ho mangiato solo un pezzo di pizza.", en: "I only ate one piece of pizza." }, drill: { jp: "Il pezzo più grande è mio", en: "The biggest piece is mine" }, accept: ["bit", "slice", "chunk"], hint: "\"PET-tsoh\" — zz is a held ts. Un pezzo di = a piece of. Also a piece of music." },
        { id: "it-u27l3-lascatola", type: "vocab", front: "la scatola", reading: "lascatola", meaning: "box", example: { jp: "Ho messo i regali in una scatola grande.", en: "I put the presents in a big box." }, drill: { jp: "La scatola è piena di scarpe", en: "The box is full of shoes" }, accept: ["boxes", "carton", "case"], hint: "\"SKAH-toh-la\" — stress on the FIRST syllable. A tin of tuna is una scatola di tonno too." },
      ],
    },
    {
      id: "it-u27l4",
      unit: 27,
      lesson: 4,
      title: "Cambiare e restituire",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Choose and order things, and take them back — exchange an item, return it, ask for a refund, check the warranty.",
      items: [
        { id: "it-u27l4-cambiare", type: "vocab", front: "cambiare", reading: "cambiare", meaning: "to exchange", example: { jp: "Queste scarpe sono piccole: posso cambiarle?", en: "These shoes are too small — can I exchange them?" }, drill: { jp: "Voglio cambiare la giacca", en: "I want to exchange the jacket" }, accept: ["change", "swap", "switch"], hint: "\"kahm-BYAH-reh\" — also plain \"to change\": cambiare idea = to change your mind." },
        { id: "it-u27l4-restituire", type: "vocab", front: "restituire", reading: "restituire", meaning: "to give back", example: { jp: "Domani restituisco il libro a Marco.", en: "Tomorrow I'm giving the book back to Marco." }, drill: { jp: "Devo restituire la borsa al negozio", en: "I have to take the bag back to the shop" }, accept: ["return", "hand back", "take back"], hint: "\"reh-stee-too-EE-reh\" — an -isc- verb like capire: restituisco, restituisci, restituisce." },
        { id: "it-u27l4-ilrimborso", type: "vocab", front: "il rimborso", reading: "ilrimborso", meaning: "refund", example: { jp: "La giacca era rotta e ho chiesto il rimborso.", en: "The jacket was torn and I asked for a refund." }, drill: { jp: "Il rimborso arriva tra una settimana", en: "The refund arrives in a week" }, accept: ["reimbursement", "money back", "repayment"], hint: "\"reem-BOR-soh\" — masculine. The verb is rimborsare, to pay back." },
        { id: "it-u27l4-lagaranzia", type: "vocab", front: "la garanzia", reading: "lagaranzia", meaning: "warranty", example: { jp: "Il telefono è nuovo e ha due anni di garanzia.", en: "The phone is new and has a two-year warranty." }, drill: { jp: "La garanzia finisce a dicembre", en: "The warranty runs out in December" }, accept: ["guarantee", "guaranty", "warranty card"], hint: "\"gah-rahn-TSEE-a\" — stress on the i; z is ts. In garanzia = under warranty." },
        { id: "it-u27l4-scegliere", type: "vocab", front: "scegliere", reading: "scegliere", meaning: "to choose", example: { jp: "Non so quale vestito scegliere: sono tutti belli.", en: "I don't know which dress to choose — they're all lovely." }, drill: { jp: "Devi scegliere un regalo per lei", en: "You have to choose a present for her" }, accept: ["pick", "select", "decide on"], hint: "\"SHEH-lyeh-reh\" — stress on the FIRST syllable; sce is sh, gli is lly. Irregular: scelgo, scegli; past ho scelto." },
        { id: "it-u27l4-ordinare", type: "vocab", front: "ordinare", reading: "ordinare", meaning: "to order", example: { jp: "Al ristorante abbiamo ordinato il pesce.", en: "At the restaurant we ordered the fish." }, drill: { jp: "Voglio ordinare una pizza", en: "I want to order a pizza" }, accept: ["place an order", "order food", "command"], hint: "\"or-dee-NAH-reh\" — stress on NA. Also to give an order. Tidying up is riordinare." },
      ],
    },
  ],
};
