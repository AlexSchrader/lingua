// NL Unit 42 — In het restaurant ("At the restaurant") — A2
// Slot: coverage-a2-3, themed on eating out. Getting a table, ordering three courses,
// the cutlery on the table, then tasting, paying and tipping — the order a meal runs.
// het gerecht (u41) is the root of voorgerecht/hoofdgerecht/nagerecht; proeven (u41)
// is the learner trying food, smaken (here) is the food having a taste. bestellen
// (u27) and reserveren (u23) are taught earlier and used freely.
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT42 = {
  id: "nl-u42",
  lang: "nl",
  title: "In het restaurant",
  order: 42,
  stage: "a2",
  lessons: [
    {
      id: "nl-u42l1",
      unit: 42,
      lesson: 1,
      title: "Getting a table",
      cefr: "A2",
      dominantMode: "recognize",
      canDo: "Walk into a restaurant, find a free table inside or on the terrace, and ask the waiter or waitress for the menu.",
      items: [
        { id: "nl-u42l1-restaurant", type: "vocab", front: "het restaurant", reading: "hetrestaurant", meaning: "restaurant", example: { jp: "Gisteren hebben we in een nieuw restaurant gegeten.", en: "Yesterday we ate at a new restaurant." }, accept: ["restaurant", "eatery", "eating place"], drill: { jp: "Het restaurant is heel druk", en: "The restaurant is very busy" }, hint: "res-toh-RAHNT — French spelling, but Dutch says the final t. A het-word; plural restaurants. For coffee and a sandwich you go to het café or de lunchroom." },
        { id: "nl-u42l1-terras", type: "vocab", front: "het terras", reading: "hetterras", meaning: "terrace (outdoor seating)", example: { jp: "In de zomer zaten we elke dag op het terras.", en: "In summer we sat on the terrace every day." }, accept: ["terrace", "patio", "outdoor seating"], drill: { jp: "Het terras is helemaal vol", en: "The terrace is completely full" }, hint: "tuh-RAHS, stress at the end. A het-word; plural terrassen. Op een terrasje zitten — sitting outside a café — is the national pastime on the first sunny day of spring." },
        { id: "nl-u42l1-bezet", type: "vocab", front: "bezet", reading: "bezet", meaning: "taken (occupied)", example: { jp: "Elke tafel was bezet, dus we gingen naar huis.", en: "Every table was taken, so we went home." }, accept: ["occupied", "taken", "engaged (in use)"], drill: { jp: "Is deze stoel bezet", en: "Is this seat taken" }, hint: "buh-ZET. Taken, of a seat, a table, a toilet or a phone line. The opposite is vrij (unit 20): Is deze stoel nog vrij?" },
        { id: "nl-u42l1-ober", type: "vocab", front: "de ober", reading: "deober", meaning: "waiter", example: { jp: "De ober bracht ons de wijn en het water.", en: "The waiter brought us the wine and the water." }, accept: ["waiter", "server", "waitperson"], drill: { jp: "De ober komt zo", en: "The waiter is coming in a moment" }, hint: "OH-bur. A de-word; plural obers. To call one, catch his eye or say Meneer! — never snap your fingers. Many people now just say de bediening, the staff." },
        { id: "nl-u42l1-serveerster", type: "vocab", front: "de serveerster", reading: "deserveerster", meaning: "waitress", example: { jp: "De serveerster vroeg wat we wilden drinken.", en: "The waitress asked what we wanted to drink." }, accept: ["waitress", "server (female)", "waiting staff"], drill: { jp: "De serveerster is heel aardig", en: "The waitress is very kind" }, hint: "ser-VAIR-stur. A de-word; plural serveersters. From serveren (to serve); the -ster ending makes a female noun, like de kapster." },
        { id: "nl-u42l1-menu", type: "vocab", front: "het menu", reading: "hetmenu", meaning: "menu", example: { jp: "Het menu was in het Nederlands en het Engels.", en: "The menu was in Dutch and English." }, accept: ["menu", "bill of fare", "menu card"], drill: { jp: "Mag ik het menu zien", en: "May I see the menu" }, hint: "muh-NUU — uu is ee with rounded lips. A het-word; plural menu's, with an apostrophe. People also say de kaart: Mag ik de kaart? The dagmenu is the set meal of the day." },
      ],
    },
    {
      id: "nl-u42l2",
      unit: 42,
      lesson: 2,
      title: "Ordering a meal",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Order a meal — starter, main course, dessert — with a drink, and say that you are vegetarian.",
      items: [
        { id: "nl-u42l2-voorgerecht", type: "vocab", front: "het voorgerecht", reading: "hetvoorgerecht", meaning: "starter", example: { jp: "Als voorgerecht nam ik de soep.", en: "As a starter I had the soup." }, accept: ["starter", "appetizer", "first course"], drill: { jp: "Het voorgerecht was heel lekker", en: "The starter was very tasty" }, hint: "VOHR-khuh-rekht: voor (before) + gerecht (dish, unit 41). A het-word; plural voorgerechten. Als voorgerecht = as a starter." },
        { id: "nl-u42l2-hoofdgerecht", type: "vocab", front: "het hoofdgerecht", reading: "hethoofdgerecht", meaning: "main course", example: { jp: "Als hoofdgerecht kozen we vis met aardappels.", en: "For the main course we chose fish with potatoes." }, accept: ["main course", "main dish", "entree (main)"], drill: { jp: "Het hoofdgerecht komt over tien minuten", en: "The main course is coming in ten minutes" }, hint: "HOHFT-khuh-rekht: hoofd (head, unit 11) + gerecht — the d of hoofd is said t. A het-word; plural hoofdgerechten." },
        { id: "nl-u42l2-nagerecht", type: "vocab", front: "het nagerecht", reading: "hetnagerecht", meaning: "dessert", example: { jp: "Als nagerecht wilde Noor taart.", en: "For dessert Noor wanted cake." }, accept: ["dessert", "pudding", "sweet (course)"], drill: { jp: "Het nagerecht is vandaag gratis", en: "The dessert is free today" }, hint: "NAH-khuh-rekht: na (after, unit 21) + gerecht. A het-word. At home everyone says het toetje instead: Wat is het toetje?" },
        { id: "nl-u42l2-vegetarisch", type: "vocab", front: "vegetarisch", reading: "vegetarisch", meaning: "vegetarian", example: { jp: "Mijn zus eet vegetarisch, dus ze nam de soep met groente.", en: "My sister is vegetarian, so she had the vegetable soup." }, accept: ["meat-free", "veggie", "without meat"], drill: { jp: "Is dit gerecht vegetarisch", en: "Is this dish vegetarian" }, hint: "vay-khuh-TAH-rees. An adjective: een vegetarisch gerecht, de vegetarische soep. The person is een vegetariër — with a trema. Vegan is veganistisch." },
        { id: "nl-u42l2-drankje", type: "vocab", front: "het drankje", reading: "hetdrankje", meaning: "drink (a drink)", example: { jp: "We bestelden een drankje op het terras.", en: "We ordered a drink on the terrace." }, accept: ["beverage", "quick drink", "something to drink"], drill: { jp: "Het drankje is voor Bram", en: "The drink is for Bram" }, hint: "DRAHNK-yuh. A het-word, a lexicalised diminutive; plural drankjes. een drankje doen = to go for a drink. From drinken (unit 6); de drank alone means alcohol." },
        { id: "nl-u42l2-friet", type: "vocab", front: "de friet", reading: "defriet", meaning: "chips (fries)", example: { jp: "De kinderen kozen friet als hoofdgerecht.", en: "The children chose chips as their main course." }, accept: ["fries", "chips", "French fries"], drill: { jp: "De friet is te zout", en: "The chips are too salty" }, hint: "FREET. A de-word, uncountable: een portie friet. Much of the north and west says patat instead; friet is the south and Flanders. Always with mayonaise." },
      ],
    },
    {
      id: "nl-u42l3",
      unit: 42,
      lesson: 3,
      title: "On the table",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Lay a table — glass, plate, knife, fork, spoon, napkin — and ask for what is missing.",
      items: [
        { id: "nl-u42l3-glas", type: "vocab", front: "het glas", reading: "hetglas", meaning: "glass", example: { jp: "Ik heb een glas wijn gedronken.", en: "I drank a glass of wine." }, accept: ["glass", "drinking glass", "tumbler"], drill: { jp: "Het glas is leeg", en: "The glass is empty" }, hint: "KHLAHS, throaty g. A het-word; plural glazen — the s becomes z. Also the material, as in English." },
        { id: "nl-u42l3-bord", type: "vocab", front: "het bord", reading: "hetbord", meaning: "plate", example: { jp: "Het bord van Daan was al leeg.", en: "Daan's plate was already empty." }, accept: ["plate", "dish (plate)", "board (sign)"], drill: { jp: "Het bord staat op tafel", en: "The plate is on the table" }, hint: "BORT — final d said t. A het-word; plural borden. Also a board or sign: het schoolbord, het verkeersbord." },
        { id: "nl-u42l3-vork", type: "vocab", front: "de vork", reading: "devork", meaning: "fork", example: { jp: "Ik at de friet met een vork.", en: "I ate the chips with a fork." }, accept: ["fork", "dinner fork", "table fork"], drill: { jp: "De vork ligt links", en: "The fork lies on the left" }, hint: "VORK, v close to f. A de-word; plural vorken. On a Dutch table the fork lies links and the knife rechts (unit 7)." },
        { id: "nl-u42l3-mes", type: "vocab", front: "het mes", reading: "hetmes", meaning: "knife", example: { jp: "Mijn vader sneed het vlees met een groot mes.", en: "My father cut the meat with a big knife." }, accept: ["knife", "table knife", "kitchen knife"], drill: { jp: "Het mes ligt rechts", en: "The knife lies on the right" }, hint: "MES, short e. A het-word; plural messen. mes en vork = knife and fork. Het mes snijdt aan twee kanten = it cuts both ways." },
        { id: "nl-u42l3-lepel", type: "vocab", front: "de lepel", reading: "delepel", meaning: "spoon", example: { jp: "Het kind at de soep met een grote lepel.", en: "The child ate the soup with a big spoon." }, accept: ["spoon", "soup spoon", "tablespoon"], drill: { jp: "De lepel is niet schoon", en: "The spoon is not clean" }, hint: "LAY-pul. A de-word; plural lepels. het theelepeltje = teaspoon, de eetlepel = tablespoon — recipes use both." },
        { id: "nl-u42l3-servet", type: "vocab", front: "het servet", reading: "hetservet", meaning: "napkin", example: { jp: "De ober gaf ons een schoon servet.", en: "The waiter gave us a clean napkin." }, accept: ["napkin", "serviette", "paper napkin"], drill: { jp: "Het servet ligt naast het bord", en: "The napkin lies next to the plate" }, hint: "ser-VET, stress at the end. A het-word; plural servetten; paper ones are servetjes. Close to British serviette." },
      ],
    },
    {
      id: "nl-u42l4",
      unit: 42,
      lesson: 4,
      title: "Tasting, paying, tipping",
      cefr: "A2",
      dominantMode: "produce",
      canDo: "Wish people a good meal, say how the food tastes, ask for the bill, pay separately and leave a tip.",
      items: [
        { id: "nl-u42l4-eetsmakelijk", type: "vocab", front: "eet smakelijk", reading: "eetsmakelijk", meaning: "enjoy your meal", example: { jp: "De ober bracht het eten en zei: eet smakelijk!", en: "The waiter brought the food and said: enjoy your meal!" }, accept: ["bon appétit", "enjoy your food", "have a nice meal"], drill: { jp: "Ik zeg altijd eet smakelijk", en: "I always say enjoy your meal" }, hint: "AYT SMAH-kuh-luk. Said by everyone at the table before the first bite, and by the waiter as he serves; you answer Dank je, jij ook! smakelijk alone = tasty." },
        { id: "nl-u42l4-smaken", type: "vocab", front: "smaken", reading: "smaken", meaning: "to taste (have a flavour)", example: { jp: "De soep smaakte naar ui.", en: "The soup tasted of onion." }, accept: ["taste of", "taste like", "have a taste", "to taste (have a flavor)"], drill: { jp: "Hoe smaken de tomaten", en: "How do the tomatoes taste" }, hint: "SMAH-kuh. Weak: smaakte, heeft gesmaakt. The FOOD smaakt: Het smaakt goed = it tastes good. Smaakt het? = are you enjoying it? — the waiter's question. YOU proeven (unit 41) to try it." },
        { id: "nl-u42l4-kok", type: "vocab", front: "de kok", reading: "dekok", meaning: "cook (chef)", example: { jp: "De kok kwam naar onze tafel.", en: "The cook came to our table." }, accept: ["cook", "chef", "kitchen cook"], drill: { jp: "De kok werkt in de keuken", en: "The cook works in the kitchen" }, hint: "KOK, short o. A de-word; plural koks. Any cook, professional or not; de chef-kok runs the kitchen. Related to koken (unit 17)." },
        { id: "nl-u42l4-rekening", type: "vocab", front: "de rekening", reading: "derekening", meaning: "bill (check)", example: { jp: "Om tien uur vroegen we de rekening.", en: "At ten o'clock we asked for the bill." }, accept: ["bill", "check", "account (bank)"], drill: { jp: "Mag ik de rekening", en: "May I have the bill" }, hint: "RAY-kuh-ning. A de-word; plural rekeningen. Also a bank account: mijn rekening. Dutch waiters rarely bring it unasked — you ask: De rekening, alstublieft!" },
        { id: "nl-u42l4-fooi", type: "vocab", front: "de fooi", reading: "defooi", meaning: "tip (money)", example: { jp: "Wij gaven de ober vijf euro fooi.", en: "We gave the waiter a five-euro tip." }, accept: ["tip", "gratuity", "service tip"], drill: { jp: "De fooi is voor de kok", en: "The tip is for the cook" }, hint: "FOY — oo + i. A de-word; plural fooien. Service is included in Dutch prices, so a tip is small: round up, or about five to ten percent." },
        { id: "nl-u42l4-apart", type: "vocab", front: "apart", reading: "apart", meaning: "separately", example: { jp: "Wij hebben apart betaald.", en: "We paid separately." }, accept: ["individually", "each on their own", "one by one"], drill: { jp: "Kunnen wij apart betalen", en: "Can we pay separately" }, hint: "ah-PART. apart betalen = to pay separately — normal among Dutch friends; or one pays and the others send their share by app afterwards. Also means special or odd: een apart type." },
      ],
    },
  ],
};
