// IT Unit 26 — Natura e animali (slot: nature) — A2
// Animals (house, farm, wild), trees and plants, and the landscape around them.
// A1 left only il cane plus the u18 landscape set (il mare, la montagna, il lago,
// il fiume, la campagna); this unit fills in what lives there.
// Relies on: u13 prepositions (nel bosco, sulla foglia), u14 passato prossimo
// (è entrata, è caduto), u15 house (giardino, divano), u22 la paura.
// FREE: Abruzzo
export const IT_UNIT26 = {
  id: "it-u26",
  lang: "it",
  title: "Natura e animali",
  order: 26,
  stage: "a2",
  lessons: [
    {
      id: "it-u26l1",
      unit: 26,
      lesson: 1,
      title: "Animali di casa e di fattoria",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Name the animals you meet at home and on a farm — cat, horse, cow, bird, mouse — and say what they are doing.",
      items: [
        { id: "it-u26l1-ilgatto", type: "vocab", front: "il gatto", reading: "ilgatto", meaning: "cat", example: { jp: "Il gatto dorme sul divano tutto il pomeriggio.", en: "The cat sleeps on the sofa all afternoon." }, drill: { jp: "Il gatto mangia il pesce", en: "The cat is eating the fish" }, accept: ["cats", "kitty", "pussycat"], hint: "\"GAHT-toh\" — hold the tt. A female cat is la gatta; kittens are i gattini." },
        { id: "it-u26l1-lanimale", type: "vocab", front: "l'animale", reading: "lanimale", meaning: "animal", example: { jp: "Mio figlio ama gli animali e vuole un cane.", en: "My son loves animals and wants a dog." }, drill: { jp: "L'animale è nel giardino", en: "The animal is in the garden" }, accept: ["animals", "creature", "beast"], hint: "\"ah-nee-MAH-leh\" — stress on MA. Masculine: un animale, plural gli animali. Pets are animali domestici." },
        { id: "it-u26l1-ilcavallo", type: "vocab", front: "il cavallo", reading: "ilcavallo", meaning: "horse", example: { jp: "In campagna mio nonno ha due cavalli bianchi.", en: "In the country my grandfather has two white horses." }, drill: { jp: "Il cavallo è molto veloce", en: "The horse is very fast" }, accept: ["horses", "steed", "stallion"], hint: "\"ka-VAHL-loh\" — hold the ll. A cavallo = on horseback." },
        { id: "it-u26l1-lamucca", type: "vocab", front: "la mucca", reading: "lamucca", meaning: "cow", example: { jp: "Le mucche mangiano l'erba vicino al fiume.", en: "The cows eat the grass near the river." }, drill: { jp: "La mucca è bianca e nera", en: "The cow is black and white" }, accept: ["cows", "dairy cow", "cattle"], hint: "\"MOOK-ka\" — hold the cc. The plural adds an h to keep the k sound: le mucche." },
        { id: "it-u26l1-luccello", type: "vocab", front: "l'uccello", reading: "luccello", meaning: "bird", example: { jp: "La mattina sento gli uccelli in giardino.", en: "In the morning I hear the birds in the garden." }, drill: { jp: "L'uccello canta ogni mattina", en: "The bird sings every morning" }, accept: ["birds", "songbird", "little bird"], hint: "\"oo-CHEL-loh\" — cc before e is a held ch. Masculine: un uccello; plural gli uccelli." },
        { id: "it-u26l1-iltopo", type: "vocab", front: "il topo", reading: "iltopo", meaning: "mouse", example: { jp: "Il gatto cerca il topo sotto il tavolo.", en: "The cat is looking for the mouse under the table." }, drill: { jp: "Il topo è sotto la sedia", en: "The mouse is under the chair" }, accept: ["mice", "rodent", "little mouse"], hint: "\"TOH-poh\" — single p, short and crisp. Mickey Mouse is Topolino, \"little mouse\"." },
      ],
    },
    {
      id: "it-u26l2",
      unit: 26,
      lesson: 2,
      title: "Animali selvatici",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Talk about wild animals and creepy-crawlies — wolves, bears, foxes, snakes, insects, butterflies — and say which ones scare you.",
      items: [
        { id: "it-u26l2-illupo", type: "vocab", front: "il lupo", reading: "illupo", meaning: "wolf", example: { jp: "Sulle montagne vicino a Roma ci sono ancora i lupi.", en: "In the mountains near Rome there are still wolves." }, drill: { jp: "Il lupo cerca qualcosa da mangiare", en: "The wolf is looking for something to eat" }, accept: ["wolves", "she-wolf", "grey wolf", "gray wolf"], hint: "\"LOO-poh\" — Rome's symbol is la lupa, the she-wolf. In bocca al lupo! (into the wolf's mouth) is how Italians say good luck." },
        { id: "it-u26l2-lorso", type: "vocab", front: "l'orso", reading: "lorso", meaning: "bear", example: { jp: "In Abruzzo c'è un parco famoso per gli orsi.", en: "In Abruzzo there's a park famous for its bears." }, drill: { jp: "L'orso dorme tutto l'inverno", en: "The bear sleeps all winter" }, accept: ["bears", "brown bear", "grizzly"], hint: "\"OR-soh\" — open o, rolled r. Masculine: un orso. A teddy bear is un orsacchiotto." },
        { id: "it-u26l2-lavolpe", type: "vocab", front: "la volpe", reading: "lavolpe", meaning: "fox", example: { jp: "Di notte una volpe è entrata nel nostro giardino.", en: "During the night a fox got into our garden." }, drill: { jp: "La volpe corre nella neve", en: "The fox runs in the snow" }, accept: ["foxes", "vixen", "red fox"], hint: "\"VOL-peh\" — feminine whatever the animal's sex: la volpe, le volpi." },
        { id: "it-u26l2-ilserpente", type: "vocab", front: "il serpente", reading: "ilserpente", meaning: "snake", example: { jp: "Ho paura dei serpenti, anche di quelli piccoli.", en: "I'm afraid of snakes, even small ones." }, drill: { jp: "Il serpente è nell'erba", en: "The snake is in the grass" }, accept: ["snakes", "serpent", "viper"], hint: "\"ser-PEN-teh\" — masculine despite the -e: il serpente, i serpenti. From serpere, to creep." },
        { id: "it-u26l2-linsetto", type: "vocab", front: "l'insetto", reading: "linsetto", meaning: "insect", example: { jp: "D'estate ci sono molti insetti in campagna.", en: "In summer there are lots of insects in the countryside." }, drill: { jp: "L'insetto è sulla foglia", en: "The insect is on the leaf" }, accept: ["insects", "bug", "creepy-crawly"], hint: "\"een-SET-toh\" — hold the tt. Masculine: un insetto." },
        { id: "it-u26l2-lafarfalla", type: "vocab", front: "la farfalla", reading: "lafarfalla", meaning: "butterfly", example: { jp: "Nel giardino di mia nonna ci sono farfalle di tutti i colori.", en: "In my grandmother's garden there are butterflies of every colour." }, drill: { jp: "La farfalla è gialla e nera", en: "The butterfly is yellow and black" }, accept: ["butterflies", "bow-tie pasta", "winged insect"], hint: "\"far-FAHL-la\" — hold the ll. The bow-tie pasta farfalle is literally \"butterflies\"." },
      ],
    },
    {
      id: "it-u26l3",
      unit: 26,
      lesson: 3,
      title: "Nel bosco",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Describe a walk in the woods or a garden — trees, flowers, grass, leaves, plants — and what they look like in each season.",
      items: [
        { id: "it-u26l3-lalbero", type: "vocab", front: "l'albero", reading: "lalbero", meaning: "tree", example: { jp: "Nel nostro giardino c'è un albero molto vecchio.", en: "In our garden there's a very old tree." }, drill: { jp: "L'albero è alto e verde", en: "The tree is tall and green" }, accept: ["trees", "sapling", "big tree"], hint: "\"AHL-beh-roh\" — stress on the FIRST syllable. Masculine: un albero. A Christmas tree is l'albero di Natale." },
        { id: "it-u26l3-ilfiore", type: "vocab", front: "il fiore", reading: "ilfiore", meaning: "flower", example: { jp: "Ho comprato dei fiori per mia madre.", en: "I bought some flowers for my mother." }, drill: { jp: "Il fiore rosso è bello", en: "The red flower is beautiful" }, accept: ["flowers", "blossom", "bloom"], hint: "\"FYOH-reh\" — masculine despite the -e: il fiore, i fiori. Firenze is named after it." },
        { id: "it-u26l3-lerba", type: "vocab", front: "l'erba", reading: "lerba", meaning: "grass", example: { jp: "Dopo la pioggia l'erba del parco è verde e alta.", en: "After the rain the grass in the park is green and long." }, drill: { jp: "Il cavallo mangia l'erba", en: "The horse is eating the grass" }, accept: ["lawn", "grasses", "herb"], hint: "\"EHR-ba\" — roll the r. Feminine: un'erba. In the plural, le erbe are also herbs for cooking." },
        { id: "it-u26l3-ilbosco", type: "vocab", front: "il bosco", reading: "ilbosco", meaning: "forest", example: { jp: "La domenica camminiamo nel bosco con il cane.", en: "On Sundays we walk in the woods with the dog." }, drill: { jp: "Il bosco è pieno di uccelli", en: "The forest is full of birds" }, accept: ["woods", "woodland", "wood"], hint: "\"BOS-koh\" — sc before o is a hard sk; the plural keeps it with an h: i boschi." },
        { id: "it-u26l3-lafoglia", type: "vocab", front: "la foglia", reading: "lafoglia", meaning: "leaf", example: { jp: "In autunno le foglie cadono dagli alberi.", en: "In autumn the leaves fall from the trees." }, drill: { jp: "Guardo la foglia verde", en: "I'm looking at the green leaf" }, accept: ["leaves", "foliage", "green leaf"], hint: "\"FOH-lya\" — gli is the soft lly. Not il foglio, which is a sheet of paper." },
        { id: "it-u26l3-lapianta", type: "vocab", front: "la pianta", reading: "lapianta", meaning: "plant", example: { jp: "Questa pianta ha bisogno di molto sole.", en: "This plant needs a lot of sun." }, drill: { jp: "Metto la pianta vicino alla finestra", en: "I'm putting the plant near the window" }, accept: ["plants", "houseplant", "floor plan"], hint: "\"PYAHN-ta\" — feminine. It is also a map or floor plan: la pianta della città." },
      ],
    },
    {
      id: "it-u26l4",
      unit: 26,
      lesson: 4,
      title: "Il paesaggio",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Describe a landscape — hills, a valley, the sky, the ground, an island, stone — and say where you can see it from.",
      items: [
        { id: "it-u26l4-lacollina", type: "vocab", front: "la collina", reading: "lacollina", meaning: "hill", example: { jp: "Dalla nostra finestra vediamo le colline e il lago.", en: "From our window we can see the hills and the lake." }, drill: { jp: "La collina è verde in primavera", en: "The hill is green in spring" }, accept: ["hills", "hillside", "mound"], hint: "\"kol-LEE-na\" — hold the ll. Tuscany is famous for its colline." },
        { id: "it-u26l4-lavalle", type: "vocab", front: "la valle", reading: "lavalle", meaning: "valley", example: { jp: "Il fiume attraversa tutta la valle.", en: "The river runs through the whole valley." }, drill: { jp: "Vedo la valle dalla montagna", en: "I can see the valley from the mountain" }, accept: ["valleys", "vale", "dale"], hint: "\"VAHL-leh\" — feminine despite the -e: la valle, le valli. A whole region is named for one: Valle d'Aosta." },
        { id: "it-u26l4-ilcielo", type: "vocab", front: "il cielo", reading: "ilcielo", meaning: "sky", example: { jp: "Oggi il cielo è azzurro e c'è il sole.", en: "Today the sky is blue and the sun is out." }, drill: { jp: "Guardo il cielo di notte", en: "I look at the sky at night" }, accept: ["skies", "heaven", "heavens"], hint: "\"CHEH-loh\" — the i only softens the c. It also means heaven." },
        { id: "it-u26l4-laterra", type: "vocab", front: "la terra", reading: "laterra", meaning: "ground", example: { jp: "Il bambino è caduto per terra ma sta bene.", en: "The child fell on the ground but he's fine." }, drill: { jp: "La terra del giardino è buona", en: "The soil in the garden is good" }, accept: ["earth", "soil", "land"], hint: "\"TEHR-ra\" — roll the double rr. With a capital it is the planet, la Terra. Per terra = on the ground, on the floor." },
        { id: "it-u26l4-lisola", type: "vocab", front: "l'isola", reading: "lisola", meaning: "island", example: { jp: "D'estate andiamo in vacanza su un'isola vicino a Napoli.", en: "In summer we go on holiday to an island near Naples." }, drill: { jp: "L'isola è piccola e bella", en: "The island is small and beautiful" }, accept: ["islands", "isle", "islet"], hint: "\"EE-zo-la\" — stress on the FIRST syllable; s between vowels sounds like z. Feminine: un'isola." },
        { id: "it-u26l4-lapietra", type: "vocab", front: "la pietra", reading: "lapietra", meaning: "stone", example: { jp: "Questa casa è vecchia e fatta di pietra.", en: "This house is old and made of stone." }, drill: { jp: "Prendo la pietra dal fiume", en: "I take the stone from the river" }, accept: ["stones", "rock", "pebble"], hint: "\"PYEH-tra\" — feminine. Fatto di pietra = made of stone. The name Pietro (Peter) is the same rock." },
      ],
    },
  ],
};
