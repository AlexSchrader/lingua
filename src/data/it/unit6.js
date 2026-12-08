// IT Unit 6 — Mangiare e bere (slot: food) — A1
// Eating and drinking, the three meals, hunger and thirst, the staple foods, and
// ordering at a table up to asking for the bill. Relies on u2 courtesy formulas
// (per favore, grazie, scusi, buon appetito), u3 frames (voglio / mi piace +
// infinitive), u4 people and u5 numbers and prices.
// `ho fame` / `ho sete` are formulas (avere itself is u12). DEFERRED: di/a/con
// (u13), so "a glass of wine", "for breakfast" and "with cheese" are not written.
// FREE: la pasta
export const IT_UNIT6 = {
  id: "it-u6",
  lang: "it",
  title: "Mangiare e bere",
  order: 6,
  stage: "a1",
  lessons: [
    // Lesson 1: eat, drink, and the four things always on the table.
    {
      id: "it-u6l1",
      unit: 6,
      lesson: 1,
      title: "Mangio e bevo",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Say what you eat and drink — mangio il pesce, bevo l'acqua — and order coffee, water, bread or wine.",
      items: [
        { id: "it-u6l1-mangiare", type: "vocab", front: "mangiare", reading: "mangiare", meaning: "to eat", example: { jp: "Mangio il pesce, e Marco mangia la pizza.", en: "I eat fish, and Marco eats pizza." }, drill: { jp: "Mi piace mangiare il pesce", en: "I like eating fish" }, accept: ["to have a meal", "to dine", "to eat up", "eating"], hint: "\"mahn-JAH-reh\" — gi is soft, and the i vanishes before another i: mangio, mangi, mangia, mangiamo." },
        { id: "it-u6l1-bere", type: "vocab", front: "bere", reading: "bere", meaning: "to drink", example: { jp: "Bevo il latte, e il nonno beve il vino.", en: "I drink milk, and Grandad drinks wine." }, drill: { jp: "Voglio bere il latte", en: "I want to drink the milk" }, accept: ["to have a drink", "to sip", "to swallow", "drinking"], hint: "\"BEH-reh\" — irregular, built on an old stem bev-: bevo, bevi, beve, beviamo, bevete, bevono." },
        { id: "it-u6l1-ilcaffe", type: "vocab", front: "il caffè", reading: "ilcaffe", meaning: "coffee", example: { jp: "Il caffè è perfetto!", en: "The coffee is perfect!" }, drill: { jp: "Il caffè è delizioso", en: "The coffee is delicious" }, accept: ["espresso", "coffees", "cup of coffee", "café"], hint: "\"kahf-FEH\" — held ff, open è at the end. Ask for un caffè and you get an espresso; it is also the café itself." },
        { id: "it-u6l1-lacqua", type: "vocab", front: "l'acqua", reading: "lacqua", meaning: "water", example: { jp: "Voglio l'acqua naturale, per favore.", en: "I want still water, please." }, drill: { jp: "Il bambino beve l'acqua", en: "The child drinks the water" }, accept: ["waters", "drinking water", "mineral water"], hint: "\"LAHK-kwa\" — feminine: un'acqua. At the table: naturale (still) or frizzante (sparkling)." },
        { id: "it-u6l1-ilpane", type: "vocab", front: "il pane", reading: "ilpane", meaning: "bread", example: { jp: "Il pane e il latte, per favore.", en: "The bread and the milk, please." }, drill: { jp: "Voglio il pane per favore", en: "I want the bread please" }, accept: ["loaf", "breads", "loaf of bread", "bread roll"], hint: "\"PAH-neh\" — masculine, though it ends in -e. Always on an Italian table, and never with butter." },
        { id: "it-u6l1-ilvino", type: "vocab", front: "il vino", reading: "ilvino", meaning: "wine", example: { jp: "Il vino è italiano, e il pesce è delizioso.", en: "The wine is Italian, and the fish is delicious." }, drill: { jp: "Il nonno beve il vino", en: "Grandad drinks the wine" }, accept: ["wines", "glass of wine", "red wine", "white wine"], hint: "\"VEE-noh\" — vino rosso is red, vino bianco is white. Plural vini." },
      ],
    },
    // Lesson 2: meals, hunger and thirst, prendere.
    {
      id: "it-u6l2",
      unit: 6,
      lesson: 2,
      title: "Colazione, pranzo e cena",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Name the three meals, say you are hungry or thirsty, and order with prendo — prendo un caffè.",
      items: [
        { id: "it-u6l2-lacolazione", type: "vocab", front: "la colazione", reading: "lacolazione", meaning: "breakfast", example: { jp: "Mi piace la colazione: il caffè e il pane.", en: "I like breakfast: coffee and bread." }, drill: { jp: "La colazione è importante", en: "Breakfast is important" }, accept: ["morning meal", "breakfasts", "brekkie"], hint: "\"koh-laht-TSYOH-neh\" — -zione is tsyoh-neh. Fare colazione = to have breakfast." },
        { id: "it-u6l2-ilpranzo", type: "vocab", front: "il pranzo", reading: "ilpranzo", meaning: "lunch", example: { jp: "Il pranzo? Pasta e pesce!", en: "Lunch? Pasta and fish!" }, drill: { jp: "Il pranzo è delizioso", en: "Lunch is delicious" }, accept: ["midday meal", "lunches", "luncheon"], hint: "\"PRAHN-dzoh\" — z is a voiced dz here. Italians eat it around one o'clock, and it is often the big meal." },
        { id: "it-u6l2-lacena", type: "vocab", front: "la cena", reading: "lacena", meaning: "dinner", example: { jp: "Pane, pesce e vino: la cena è perfetta.", en: "Bread, fish and wine: dinner is perfect." }, drill: { jp: "La cena è romantica", en: "The dinner is romantic" }, accept: ["supper", "evening meal", "dinners"], hint: "\"CHEH-na\" — ce is the soft ch. The evening meal, usually late; cenare = to have dinner." },
        { id: "it-u6l2-hofame", type: "vocab", front: "ho fame", reading: "hofame", meaning: "I'm hungry", example: { jp: "Ho fame! Voglio mangiare.", en: "I'm hungry! I want to eat." }, drill: { jp: "Mamma ho fame", en: "Mum I'm hungry" }, accept: ["I am hungry", "hungry", "I'm starving"], hint: "\"oh FAH-meh\" — literally \"I have hunger\": Italian HAS hunger rather than being hungry. The h is silent: ho = \"oh\"." },
        { id: "it-u6l2-hosete", type: "vocab", front: "ho sete", reading: "hosete", meaning: "I'm thirsty", example: { jp: "Ho sete: un'acqua, per favore.", en: "I'm thirsty: a water, please." }, drill: { jp: "Ho sete e voglio bere", en: "I'm thirsty and I want to drink" }, accept: ["I am thirsty", "thirsty", "I need a drink"], hint: "\"oh SEH-teh\" — the same shape as ho fame: I have thirst. La sete is feminine." },
        { id: "it-u6l2-prendere", type: "vocab", front: "prendere", reading: "prendere", meaning: "to take", example: { jp: "Prendo un caffè, e Anna prende un tè.", en: "I'll have a coffee, and Anna will have a tea." }, drill: { jp: "Voglio prendere un caffè", en: "I want to have a coffee" }, accept: ["to have (food or drink)", "to get", "to grab", "to order"], hint: "\"PREN-deh-reh\" — stress on PREN. At a bar it means \"to have\": Prendo un caffè. Regular -ere: prendo, prendi, prende." },
      ],
    },
    // Lesson 3: the food groups.
    {
      id: "it-u6l3",
      unit: 6,
      lesson: 3,
      title: "Carne e verdura",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Name meat, chicken, cheese, eggs, fruit and vegetables, and say which you eat or like.",
      items: [
        { id: "it-u6l3-lacarne", type: "vocab", front: "la carne", reading: "lacarne", meaning: "meat", example: { jp: "La carne è deliziosa, e il vino è perfetto.", en: "The meat is delicious, and the wine is perfect." }, drill: { jp: "Mi piace la carne", en: "I like meat" }, accept: ["meats", "flesh", "red meat"], hint: "\"KAR-neh\" — feminine, though it ends in -e. Chili con carne = chilli with meat." },
        { id: "it-u6l3-ilpollo", type: "vocab", front: "il pollo", reading: "ilpollo", meaning: "chicken", example: { jp: "Il pollo è delizioso.", en: "The chicken is delicious." }, drill: { jp: "Voglio il pollo per favore", en: "I want the chicken please" }, accept: ["chickens", "poultry", "roast chicken", "hen"], hint: "\"POL-loh\" — hold the ll. With one l, polo is the sport." },
        { id: "it-u6l3-ilformaggio", type: "vocab", front: "il formaggio", reading: "ilformaggio", meaning: "cheese", example: { jp: "Mangio il pane e il formaggio.", en: "I eat bread and cheese." }, drill: { jp: "Il formaggio è italiano", en: "The cheese is Italian" }, accept: ["cheeses", "parmesan", "piece of cheese"], hint: "\"for-MAHD-joh\" — held gg, soft gi. Parmigiano and mozzarella are both formaggi." },
        { id: "it-u6l3-luovo", type: "vocab", front: "l'uovo", reading: "luovo", meaning: "egg", example: { jp: "Il bambino mangia un uovo.", en: "The child eats an egg." }, drill: { jp: "L'uovo è perfetto", en: "The egg is perfect" }, accept: ["eggs", "boiled egg", "fried egg", "hen's egg"], hint: "\"LWOH-voh\" — masculine: un uovo. But the plural flips to feminine: le uova." },
        { id: "it-u6l3-lafrutta", type: "vocab", front: "la frutta", reading: "lafrutta", meaning: "fruit", example: { jp: "La frutta è deliziosa e naturale.", en: "Fruit is delicious and natural." }, drill: { jp: "Il bambino mangia la frutta", en: "The child eats fruit" }, accept: ["fruits", "fresh fruit", "piece of fruit"], hint: "\"FROOT-ta\" — held tt. A mass noun: la frutta is fruit in general; one piece is un frutto." },
        { id: "it-u6l3-laverdura", type: "vocab", front: "la verdura", reading: "laverdura", meaning: "vegetables", example: { jp: "La verdura è importante, e la frutta è perfetta.", en: "Vegetables are important, and fruit is perfect." }, drill: { jp: "Mangio la verdura e il pane", en: "I eat vegetables and bread" }, accept: ["veg", "greens", "veggies", "vegetable"], hint: "\"ver-DOO-ra\" — singular in Italian, plural in English: la verdura = vegetables. From verde, green." },
      ],
    },
    // Lesson 4: at the table.
    {
      id: "it-u6l4",
      unit: 6,
      lesson: 4,
      title: "Il conto, per favore",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Order from a waiter, name the fruit and veg on the table, say whether the food is good, and ask for the bill — Il conto, per favore.",
      items: [
        { id: "it-u6l4-lamela", type: "vocab", front: "la mela", reading: "lamela", meaning: "apple", example: { jp: "Il bambino mangia una mela.", en: "The child eats an apple." }, drill: { jp: "La mela è deliziosa", en: "The apple is delicious" }, accept: ["apples", "red apple", "green apple", "eating apple"], hint: "\"MEH-la\" — one l. Feminine, plural le mele." },
        { id: "it-u6l4-ilpomodoro", type: "vocab", front: "il pomodoro", reading: "ilpomodoro", meaning: "tomato", example: { jp: "La pizza? Pomodoro e formaggio!", en: "Pizza? Tomato and cheese!" }, drill: { jp: "Mangio il pomodoro e il pane", en: "I eat the tomato and the bread" }, accept: ["tomatoes", "cherry tomato", "red tomato"], hint: "\"poh-moh-DOH-roh\" — pomo d'oro, \"golden apple\": the first tomatoes in Italy were yellow." },
        { id: "it-u6l4-ilte", type: "vocab", front: "il tè", reading: "ilte", meaning: "tea", example: { jp: "Il tè è inglese, e il caffè è italiano.", en: "Tea is English, and coffee is Italian." }, drill: { jp: "La nonna beve il tè", en: "Grandma drinks tea" }, accept: ["teas", "cup of tea", "cuppa", "black tea"], hint: "\"TEH\" — with the accent; te without it means \"you\" (per te). Shared reading: the accent tells them apart." },
        { id: "it-u6l4-ilconto", type: "vocab", front: "il conto", reading: "ilconto", meaning: "bill", example: { jp: "Scusi! Il conto, per favore.", en: "Excuse me! The bill, please." }, drill: { jp: "Il conto è enorme", en: "The bill is enormous" }, accept: ["check", "tab", "invoice", "restaurant bill"], hint: "\"KON-toh\" — from contare, to count. Also a bank account: il conto in banca." },
        { id: "it-u6l4-ilcameriere", type: "vocab", front: "il cameriere", reading: "ilcameriere", meaning: "waiter", example: { jp: "Il cameriere saluta: Buonasera, prego!", en: "The waiter greets us: Good evening, come in!" }, drill: { jp: "Il cameriere parla inglese", en: "The waiter speaks English" }, accept: ["server", "waiters", "waitstaff", "steward"], hint: "\"kah-meh-RYEH-reh\" — a waitress is la cameriera. Call either with Scusi!, never by snapping your fingers." },
        { id: "it-u6l4-buono", type: "vocab", front: "buono", reading: "buono", meaning: "good", example: { jp: "La pizza è buona, e il vino è buono.", en: "The pizza is good, and the wine is good." }, drill: { jp: "Il pane è buono", en: "The bread is good" }, accept: ["tasty", "nice", "fine", "kind"], hint: "\"BWOH-noh\" — it agrees: buona pizza, buoni amici. Before a masculine noun it shortens to buon: buon appetito, buongiorno." },
      ],
    },
  ],
};
