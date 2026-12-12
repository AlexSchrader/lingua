// NL Unit 27 — Winkelen en bestellen ("Shops, ordering and money") — A2
// Slot u27, theme: shopping. A1 (u18) already owns the till, the price, de klant,
// de aanbieding, de maat, de verkoper and goedkoop, so this unit takes the NEXT
// layer: the specialist shops and opening hours, the queue and the discount,
// ordering online, and money you save, spend and borrow.
// Allocated words carded: de korting, ruilen, bestellen, bezorgen, het pakketje,
// de webwinkel, uitverkocht. The rest of the allocation is A1's (see the A2
// allocation, "reconciled after A1"); refilled within the theme.
// Conventions are declared in nl/unit1.js. lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT27 = {
  id: "nl-u27",
  lang: "nl",
  title: "Winkelen en bestellen",
  order: 27,
  stage: "a2",
  lessons: [
    {
      id: "nl-u27l1",
      unit: 27,
      lesson: 1,
      title: "Specialist shops and opening hours",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Say which shop you need — de bakker, de slager, de drogist — and when it opens and closes: De winkel doet om negen uur open.",
      items: [
        { id: "nl-u27l1-bakker", type: "vocab", front: "de bakker", reading: "debakker", meaning: "baker (bakery)", example: { jp: "Ik koop elke ochtend brood bij de bakker.", en: "I buy bread at the baker's every morning." }, accept: ["bakery", "baker's", "baker's shop"], drill: { jp: "De bakker heeft lekker brood", en: "The baker has tasty bread" }, hint: "BAK-ker. Plural: bakkers. The person and the shop are one word: bij de bakker = at the baker's, naar de bakker = to the baker's. Same pattern for de slager." },
        { id: "nl-u27l1-slager", type: "vocab", front: "de slager", reading: "deslager", meaning: "butcher", example: { jp: "Bij de slager koop ik vlees voor het avondeten.", en: "At the butcher's I buy meat for dinner." }, accept: ["butcher's", "butcher shop", "meat shop"], drill: { jp: "De slager verkoopt lekker vlees", en: "The butcher sells good meat" }, hint: "SLAA-kher, the g in the throat. Plural: slagers. Fronting bij de slager pushes the verb before the subject: Bij de slager KOOP ik… Most meat is bought in the supermarket; de slager is for quality and advice." },
        { id: "nl-u27l1-drogist", type: "vocab", front: "de drogist", reading: "dedrogist", meaning: "drugstore", example: { jp: "Ik ga naar de drogist, want ik ben verkouden.", en: "I'm going to the drugstore because I have a cold." }, accept: ["chemist's", "drug store", "toiletries shop"], drill: { jp: "Is de drogist hier dichtbij", en: "Is the drugstore near here" }, hint: "dro-KHIST, stress on the end, g in the throat. Plural: drogisten. Kruidvat and Etos are drogisten: shampoo, soap, paracetamol. Medicine on prescription comes from de apotheek." },
        { id: "nl-u27l1-winkelcentrum", type: "vocab", front: "het winkelcentrum", reading: "hetwinkelcentrum", meaning: "shopping centre", example: { jp: "In het winkelcentrum zijn veel winkels en een supermarkt.", en: "There are lots of shops and a supermarket in the shopping centre." }, accept: ["mall", "shopping mall", "shopping center"], drill: { jp: "Wij gaan naar het winkelcentrum", en: "We are going to the shopping centre" }, hint: "WIN-kel-sen-trum. A het-word because het centrum is. Plural: winkelcentra or winkelcentrums. Built on de winkel (shop), like winkelen = to go shopping." },
        { id: "nl-u27l1-dicht", type: "vocab", front: "dicht", reading: "dicht", meaning: "closed (shut)", example: { jp: "Het is zondag en de bakker is dicht.", en: "It's Sunday and the baker's is closed." }, accept: ["shut", "closed", "not open"], drill: { jp: "De slager is vandaag dicht", en: "The butcher's is closed today" }, hint: "DIKHT, ch in the throat. The everyday word: de winkel is dicht. The sign on the door says gesloten (from sluiten). Doe de deur dicht = shut the door. Also the dicht in dichtbij (close by)." },
        { id: "nl-u27l1-sluiten", type: "vocab", front: "sluiten", reading: "sluiten", meaning: "to close", example: { jp: "De supermarkt sluit vandaag om acht uur.", en: "The supermarket closes at eight today." }, accept: ["shut", "close down", "lock up"], drill: { jp: "De winkels sluiten om zes uur", en: "The shops close at six" }, hint: "SLUY-ten, with the ui of huis. Strong verb: sloot/sloten, perfect heeft gesloten — and gesloten is what the shop door says. Many shops close at six; koopavond (late shopping night) is once a week." },
        { id: "nl-u27l1-opendoen", type: "vocab", front: "opendoen", reading: "opendoen", meaning: "to open (everyday)", example: { jp: "De winkel doet om negen uur open.", en: "The shop opens at nine." }, accept: ["open up", "open the door", "let in (open the door)"], drill: { jp: "Kun je de deur opendoen", en: "Can you open the door" }, hint: "OH-puh-doo-uh. Separable: de winkel doet open, perfect heeft opengedaan. The everyday verb for doors, windows and shops; openen is a bit more formal. Doe open! = open up!" },
        { id: "nl-u27l1-dichtdoen", type: "vocab", front: "dichtdoen", reading: "dichtdoen", meaning: "to shut (everyday)", example: { jp: "Het is koud. Doe het raam dicht, alsjeblieft.", en: "It's cold. Shut the window, please." }, accept: ["close up", "shut the door", "pull shut"], drill: { jp: "Ik wil de deur dichtdoen", en: "I want to shut the door" }, hint: "DIKHT-doo-uh. Separable: ik doe de deur dicht, perfect heeft dichtgedaan. From dicht (closed, this lesson). The everyday partner of opendoen; sluiten (this lesson) is more formal." },
      ],
    },
    {
      id: "nl-u27l2",
      unit: 27,
      lesson: 2,
      title: "The queue, brands and discounts",
      cefr: "A2",
      dominantMode: "recognize",
      canDo: "Stand in the queue, answer Wie is er aan de beurt?, and ask about a discount or a sold-out item.",
      items: [
        { id: "nl-u27l2-rij", type: "vocab", front: "de rij", reading: "derij", meaning: "queue (line)", example: { jp: "Bij de kassa staat een lange rij.", en: "There's a long queue at the checkout." }, accept: ["line", "queue", "row"], drill: { jp: "Ik sta in de rij", en: "I am standing in the queue" }, hint: "RAY (ij). Plural: rijen. In de rij staan = to queue. Also a row: de eerste rij = the front row." },
        { id: "nl-u27l2-beurt", type: "vocab", front: "de beurt", reading: "debeurt", meaning: "turn (in a queue)", example: { jp: "Wie is er aan de beurt? — Ik, denk ik.", en: "Whose turn is it? — Mine, I think." }, accept: ["turn", "go", "my turn"], drill: { jp: "Nu is Sanne aan de beurt", en: "Now it's Sanne's turn" }, hint: "BEURT, eu as in leuk. Aan de beurt zijn = to be next: Wie is er aan de beurt? is what the baker or the market stall calls out. Plural: beurten." },
        { id: "nl-u27l2-mand", type: "vocab", front: "de mand", reading: "demand", meaning: "basket", example: { jp: "Ik neem een mand, want ik koop niet veel.", en: "I'll take a basket, because I'm not buying much." }, accept: ["shopping basket", "hamper", "wicker basket"], drill: { jp: "De mand is vol", en: "The basket is full" }, hint: "MANT, final d = t. Plural: manden. In the supermarket you hear het mandje (the little basket, same word) — or you take a trolley, het winkelwagentje." },
        { id: "nl-u27l2-merk", type: "vocab", front: "het merk", reading: "hetmerk", meaning: "brand", example: { jp: "Welk merk koffie drink jij?", en: "Which brand of coffee do you drink?" }, accept: ["make", "brand name", "label (brand)"], drill: { jp: "Ik ken het merk niet", en: "I don't know the brand" }, hint: "MERK, short e. A het-word; plural: merken. No 'of' after it: welk merk koffie = which brand of coffee. Het huismerk = the supermarket's own brand, usually the cheap one." },
        { id: "nl-u27l2-korting", type: "vocab", front: "de korting", reading: "dekorting", meaning: "discount", example: { jp: "Op deze jas krijg je twintig euro korting.", en: "You get twenty euros off this coat." }, accept: ["reduction", "price cut", "money off"], drill: { jp: "Hoeveel is de korting", en: "How much is the discount" }, hint: "KOR-ting, from kort (short). Plural: kortingen. Korting krijgen = to get a discount, and the preposition is op: korting op de jas. 50% korting = vijftig procent korting." },
        { id: "nl-u27l2-uitverkocht", type: "vocab", front: "uitverkocht", reading: "uitverkocht", meaning: "sold out", example: { jp: "Sorry, die schoenen zijn uitverkocht in jouw maat.", en: "Sorry, those shoes are sold out in your size." }, accept: ["out of stock", "none left", "all sold"], drill: { jp: "Het brood is al uitverkocht", en: "The bread is already sold out" }, hint: "UYT-ver-kokht: uit + verkocht, the participle of verkopen (u18). Used like an adjective: de jas is uitverkocht. Different from de uitverkoop = the sale (clearance)." },
      ],
    },
    {
      id: "nl-u27l3",
      unit: 27,
      lesson: 3,
      title: "Ordering online",
      cefr: "A2",
      dominantMode: "produce",
      canDo: "Order something from a web shop, give your address, and exchange it when it doesn't fit.",
      items: [
        { id: "nl-u27l3-webwinkel", type: "vocab", front: "de webwinkel", reading: "dewebwinkel", meaning: "online shop", example: { jp: "Ik koop mijn kleding vaak in een webwinkel.", en: "I often buy my clothes in an online shop." }, accept: ["webshop", "web shop", "online store"], drill: { jp: "De webwinkel heeft een aanbieding", en: "The online shop has a special offer" }, hint: "WEP-win-kel. Plural: webwinkels. De webshop means the same and is just as common. Online kopen = to buy online." },
        { id: "nl-u27l3-bestellen", type: "vocab", front: "bestellen", reading: "bestellen", meaning: "to order", example: { jp: "Ik heb gisteren een nieuwe jas besteld.", en: "I ordered a new coat yesterday." }, accept: ["order", "place an order", "order online"], drill: { jp: "Ik wil een broodje bestellen", en: "I want to order a roll" }, hint: "be-STEL-len. Inseparable, so no ge-: ik heb besteld. Also in a café: Mag ik bestellen? = Can I order? De bestelling = the order." },
        { id: "nl-u27l3-bezorgen", type: "vocab", front: "bezorgen", reading: "bezorgen", meaning: "to deliver", example: { jp: "De webwinkel bezorgt de schoenen morgen.", en: "The online shop is delivering the shoes tomorrow." }, accept: ["deliver", "drop off", "bring to the door"], drill: { jp: "Kunnen jullie op zaterdag bezorgen", en: "Can you deliver on Saturday" }, hint: "be-ZOR-khen, g in the throat. Inseparable: heeft bezorgd. De bezorger = the delivery driver; thuisbezorgd = delivered to your home (also the name of the food app)." },
        { id: "nl-u27l3-pakketje", type: "vocab", front: "het pakketje", reading: "hetpakketje", meaning: "parcel", example: { jp: "Er ligt een pakketje voor jou bij de deur.", en: "There's a parcel for you by the door." }, accept: ["package", "small parcel", "delivery (parcel)"], drill: { jp: "Het pakketje is er nog niet", en: "The parcel isn't here yet" }, hint: "pak-KET-yuh. A diminutive that has become the normal word, so het: het pakket is the formal word, but a parcel in the post is het pakketje. Plural: pakketjes." },
        { id: "nl-u27l3-adres", type: "vocab", front: "het adres", reading: "hetadres", meaning: "address", example: { jp: "Wat is jouw adres? — Kerkstraat 12, in Utrecht.", en: "What's your address? — Kerkstraat 12, in Utrecht." }, accept: ["home address", "street address", "postal address"], drill: { jp: "Het adres is niet goed", en: "The address is wrong" }, hint: "a-DRES, stress on the end. A het-word; plural: adressen. Dutch addresses put the number AFTER the street (Kerkstraat 12), then the postcode (1234 AB) and the town." },
        { id: "nl-u27l3-ruilen", type: "vocab", front: "ruilen", reading: "ruilen", meaning: "to exchange (swap)", example: { jp: "Mag ik de trui ruilen? Hij is te klein.", en: "Can I exchange the jumper? It's too small." }, accept: ["swap", "exchange", "trade"], drill: { jp: "Ik wil de schoenen ruilen", en: "I want to exchange the shoes" }, hint: "RUY-len, the ui of huis. Ruilen = swap one thing for another; money back is je geld terugkrijgen. Keep het bonnetje — without it many shops won't let you ruilen. Perfect: heeft geruild." },
      ],
    },
    {
      id: "nl-u27l4",
      unit: 27,
      lesson: 4,
      title: "Saving, spending and borrowing",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Talk about money you save, spend and borrow, and pay with a note: Kan ik met een briefje van twintig betalen?",
      items: [
        { id: "nl-u27l4-sparen", type: "vocab", front: "sparen", reading: "sparen", meaning: "to save (money)", example: { jp: "Ik spaar voor een nieuwe fiets.", en: "I'm saving up for a new bike." }, accept: ["save", "save up", "put money aside"], drill: { jp: "Wij sparen voor de vakantie", en: "We are saving for the holiday" }, hint: "SPAA-ren, long aa. Sparen voor = save up for. Only money (and points or stamps): saving a file or a life uses other verbs. Perfect: heeft gespaard. De spaarrekening = savings account." },
        { id: "nl-u27l4-uitgeven", type: "vocab", front: "uitgeven", reading: "uitgeven", meaning: "to spend (money)", example: { jp: "Hoeveel geld geef jij elke week uit aan eten?", en: "How much money do you spend on food every week?" }, accept: ["spend", "pay out", "splash out"], drill: { jp: "Ik wil niet te veel uitgeven", en: "I don't want to spend too much" }, hint: "UYT-khay-ven. Separable: ik geef uit — past gaf uit, perfect heeft uitgegeven. Geld uitgeven AAN = spend money on (aan, not op). Spending time is something else: tijd doorbrengen." },
        { id: "nl-u27l4-lenen", type: "vocab", front: "lenen", reading: "lenen", meaning: "to borrow / lend", example: { jp: "Kun je me tien euro lenen? Ik heb mijn pinpas niet bij me.", en: "Can you lend me ten euros? I don't have my bank card on me." }, accept: ["borrow", "lend", "loan"], drill: { jp: "Mag ik jouw fiets lenen", en: "May I borrow your bike" }, hint: "LAY-nen, long ee. ONE verb for both directions: ik leen het van Daan = I borrow it from Daan, ik leen het aan Daan = I lend it to Daan. Perfect: heeft geleend." },
        { id: "nl-u27l4-portemonnee", type: "vocab", front: "de portemonnee", reading: "deportemonnee", meaning: "wallet (purse)", example: { jp: "Ik kan mijn portemonnee niet vinden.", en: "I can't find my wallet." }, accept: ["wallet", "purse", "coin purse"], drill: { jp: "De portemonnee is in mijn tas", en: "The wallet is in my bag" }, hint: "por-tuh-mo-NAY, from French — final ee = ay. Plural: portemonnees. The older spelling portemonnaie is still seen. Many people now pay with their phone and carry no portemonnee at all." },
        { id: "nl-u27l4-bedrag", type: "vocab", front: "het bedrag", reading: "hetbedrag", meaning: "amount (of money)", example: { jp: "Ik betaal het bedrag met mijn pinpas.", en: "I pay the amount with my bank card." }, accept: ["sum", "sum of money", "total amount"], drill: { jp: "Het bedrag is te hoog", en: "The amount is too high" }, hint: "be-DRAKH, the final g is the throat rasp. A het-word; plural: bedragen. Only for money — an amount of anything else is de hoeveelheid. Het totale bedrag = the total." },
        { id: "nl-u27l4-briefje", type: "vocab", front: "het briefje", reading: "hetbriefje", meaning: "banknote", example: { jp: "Kan ik met een briefje van twintig betalen?", en: "Can I pay with a twenty-euro note?" }, accept: ["bill (money)", "note", "paper money"], drill: { jp: "Het briefje ligt op tafel", en: "The note is on the table" }, hint: "BREEF-yuh. A diminutive of de brief (letter) that is a word of its own, so het; plural: briefjes. Een briefje van twintig = a twenty. Also a short written note: ik schrijf een briefje. Some shops refuse notes over 50." },
      ],
    },
  ],
};
