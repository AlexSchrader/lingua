// FR Unit 16 — Les vêtements ("Clothes") — A1
// Clothing, plus the words to describe and buy it. Colours (Unit 8) finally get
// something to attach to — and French puts them AFTER the noun: une robe rouge.
// Conventions: see fr/unit1.js.
export const FR_UNIT17 = {
  id: "fr-u17",
  lang: "fr",
  title: "Les vêtements",
  order: 17,
  stage: "a1",
  lessons: [
    {
      id: "fr-u17l1",
      unit: 17,
      lesson: 1,
      title: "Getting dressed",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Say what you wear and name clothes: je porte, la chemise, le pantalon, la robe, la jupe, le manteau, les chaussures.",
      items: [
        { id: "fr-u17l1-jeporte", type: "vocab", front: "je porte", reading: "jeporte", meaning: "I wear", example: { jp: "Je porte une chemise bleue.", en: "I'm wearing a blue shirt." }, drill: { jp: "Je porte une chemise blanche", en: "I'm wearing a white shirt" }, accept: ["i'm wearing", "i carry", "i am wearing"], hint: "Also \"I carry\" — je porte le sac. It leads this unit because every other item uses it." },
        { id: "fr-u17l1-levetement", type: "vocab", front: "le vêtement", reading: "levetement", meaning: "piece of clothing", example: { jp: "Ce vêtement est trop grand.", en: "This piece of clothing is too big." }, drill: { jp: "Le vêtement est dans le sac", en: "The garment is in the bag" }, accept: ["the clothing", "garment", "clothes", "item of clothing", "article of clothing"], hint: "\"vet-MON\" — the ê is open, the middle e vanishes, and -ent is nasal with the t silent. Masculine: le vêtement; les vêtements is clothes in general." },
        { id: "fr-u17l1-lachemise", type: "vocab", front: "la chemise", reading: "lachemise", meaning: "shirt", example: { jp: "La chemise blanche est jolie.", en: "The white shirt is pretty." }, drill: { jp: "La chemise est très propre", en: "The shirt is very clean" }, accept: ["the shirt", "shirt", "a shirt", "a buttoned top worn on the upper body", "shirts"], hint: "Colours go AFTER the noun in French: une chemise blanche, not \"une blanche chemise\"." },
        { id: "fr-u17l1-lepantalon", type: "vocab", front: "le pantalon", reading: "lepantalon", meaning: "trousers", example: { jp: "Le pantalon noir est trop grand.", en: "The black trousers are too big." }, drill: { jp: "Le pantalon est trop long", en: "The trousers are too long" }, accept: ["the trousers", "pants", "a pair of trousers"], hint: "Singular in French — un pantalon, one pair." },
        { id: "fr-u17l1-larobe", type: "vocab", front: "la robe", reading: "larobe", meaning: "dress", example: { jp: "Je porte une robe bleue.", en: "I'm wearing a blue dress." }, drill: { jp: "La robe est bleue et longue", en: "The dress is blue and long" }, accept: ["the dress", "dress", "a dress", "a one-piece garment that hangs from the shoulders", "dresses"], hint: "\"rob\" — the r scrapes at the back and the final e is silent. Feminine: la robe. It is a dress, never a bathrobe; that is un peignoir." },
        { id: "fr-u17l1-lajupe", type: "vocab", front: "la jupe", reading: "lajupe", meaning: "skirt", example: { jp: "La jupe est courte.", en: "The skirt is short." }, drill: { jp: "La jupe est trop courte", en: "The skirt is too short" }, accept: ["the skirt", "skirt", "a skirt", "a garment that hangs from the waist down", "skirts"], hint: "\"zhewp\" — soft zh and the tight French u. Feminine: la jupe. Une mini-jupe is exactly what it looks like." },
        { id: "fr-u17l1-lemanteau", type: "vocab", front: "le manteau", reading: "lemanteau", meaning: "coat", example: { jp: "En hiver, je porte un manteau.", en: "In winter, I wear a coat." }, drill: { jp: "Le manteau est pour l'hiver", en: "The coat is for winter" }, accept: ["the coat", "overcoat", "a coat", "the warm outer garment"], hint: "\"mon-TOH\" — a nasal first syllable and eau as \"oh\". Masculine: le manteau, and the plural takes an x: manteaux." },
        { id: "fr-u17l1-leschaussures", type: "vocab", front: "les chaussures", reading: "leschaussures", meaning: "shoes", example: { jp: "J'aime les chaussures noires.", en: "I like black shoes." }, drill: { jp: "Les chaussures sont sales", en: "The shoes are dirty" }, accept: ["the shoes", "shoe", "a pair of shoes"], hint: "Always plural — une paire de chaussures is a pair." },
      ],
    },
    {
      id: "fr-u17l2",
      unit: 17,
      lesson: 2,
      title: "More to wear",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Name the rest: le chapeau, les lunettes, la veste, le pull, la chaussette, le sac.",
      items: [
        { id: "fr-u17l2-lechapeau", type: "vocab", front: "le chapeau", reading: "lechapeau", meaning: "hat", example: { jp: "En été, je porte un chapeau.", en: "In summer, I wear a hat." }, drill: { jp: "Le chapeau est pour le soleil", en: "The hat is for the sun" }, accept: ["the hat", "hat", "a hat", "something you wear on your head", "hats"], hint: "\"sha-POH\" — ch is sh and eau is \"oh\". Masculine; plural chapeaux. Chapeau ! on its own means nicely done." },
        { id: "fr-u17l2-leslunettes", type: "vocab", front: "les lunettes", reading: "leslunettes", meaning: "glasses", example: { jp: "J'ai les lunettes de mon père.", en: "I have my father's glasses." }, drill: { jp: "Les lunettes sont sur la table", en: "The glasses are on the table" }, accept: ["the glasses", "spectacles", "eyeglasses"], hint: "\"lew-NET\" — the tight French u and a clean -ette ending. Always plural, like English glasses, and built on la lune: the lenses are moon-round." },
        { id: "fr-u17l2-laveste", type: "vocab", front: "la veste", reading: "laveste", meaning: "jacket", example: { jp: "La veste est trop petite.", en: "The jacket is too small." }, drill: { jp: "La veste est trop grande", en: "The jacket is too big" }, accept: ["the jacket", "jacket", "a jacket", "a short coat worn over other clothes", "jackets"], hint: "\"vest\" — the final e makes the st sound. Feminine: la veste. It is a suit jacket, not a waistcoat, despite the look of the word." },
        { id: "fr-u17l2-lepull", type: "vocab", front: "le pull", reading: "lepull", meaning: "sweater", example: { jp: "Il fait froid : je porte un pull.", en: "It's cold: I'm wearing a sweater." }, drill: { jp: "Le pull est chaud et propre", en: "The sweater is warm and clean" }, accept: ["the sweater", "jumper", "pullover"], hint: "\"pewl\" — borrowed from English pullover, cut short, and the u is the tight French u, not \"oo\". Masculine: le pull." },
        { id: "fr-u17l2-lachaussette", type: "vocab", front: "la chaussette", reading: "lachaussette", meaning: "sock", example: { jp: "Où est ma chaussette bleue ?", en: "Where's my blue sock?" }, drill: { jp: "La chaussette est dans le sac", en: "The sock is in the bag" }, accept: ["the sock", "socks", "a sock", "what you wear inside a shoe"], hint: "\"show-SET\" — ch is sh, au is \"oh\", -ette a clean \"et\". Feminine: la chaussette, built on chausser, to put footwear on." },
        { id: "fr-u17l2-lesac", type: "vocab", front: "le sac", reading: "lesac", meaning: "bag", example: { jp: "Mon sac est dans la maison.", en: "My bag is in the house." }, drill: { jp: "Le sac est près de la porte", en: "The bag is near the door" }, accept: ["the bag", "handbag", "a bag", "what you carry things in"], hint: "dans = in (inside something) — dans le sac, dans la maison." },
        { id: "fr-u17l2-dans", type: "vocab", front: "dans", reading: "dans", meaning: "in (inside)", example: { jp: "L'argent est dans le sac.", en: "The money is in the bag." }, drill: { jp: "Le livre est dans le sac", en: "The book is in the bag" }, accept: ["inside", "into", "within"], hint: "dans = physically inside. en (Unit 14) is for months and seasons." },
      ],
    },
    {
      id: "fr-u17l3",
      unit: 17,
      lesson: 3,
      title: "Trying it on",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Shop for clothes: la taille, la couleur — court, long, propre, sale.",
      items: [
        { id: "fr-u17l3-lataille", type: "vocab", front: "la taille", reading: "lataille", meaning: "size", example: { jp: "Quelle taille ? Petite, s'il vous plaît.", en: "What size? Small, please." }, drill: { jp: "La taille est trop grande", en: "The size is too big" }, accept: ["the size", "waist", "height"], hint: "\"tye\" — ill is the \"ee-y\" glide, so it rhymes with travaille. Feminine: la taille, and it covers clothing size, a person's height and the waist." },
        { id: "fr-u17l3-lacouleur", type: "vocab", front: "la couleur", reading: "lacouleur", meaning: "colour", example: { jp: "Quelle couleur ? Rouge ou vert ?", en: "What colour? Red or green?" }, drill: { jp: "La couleur de la robe est bleue", en: "The colour of the dress is blue" }, accept: ["the color", "the colour", "color", "hue"], hint: "ou = or (no accent). où with the accent is where — Unit 2." },
        { id: "fr-u17l3-court", type: "vocab", front: "court", reading: "court", meaning: "short", example: { jp: "En décembre, le jour est court.", en: "In December, the day is short." }, drill: { jp: "Le pantalon est trop court", en: "The trousers are too short" }, accept: ["brief", "short (masculine)", "not long"], hint: "\"koor\" — the t is silent. The feminine courte wakes it: \"koort\". Its opposite is long." },
        { id: "fr-u17l3-long", type: "vocab", front: "long", reading: "long", meaning: "long", example: { jp: "L'hiver est long ici.", en: "Winter is long here." }, drill: { jp: "Le manteau est très long", en: "The coat is very long" }, accept: ["lengthy", "long (masculine)", "not short"], hint: "\"lon\" — nasal, with the g completely silent. The feminine is longue, \"long\", where the g finally sounds." },
        { id: "fr-u17l3-propre", type: "vocab", front: "propre", reading: "propre", meaning: "clean", example: { jp: "Ma chemise est propre.", en: "My shirt is clean." }, drill: { jp: "Le pull est propre aujourd'hui", en: "The sweater is clean today" }, accept: ["tidy", "clean (adjective)", "spotless"], hint: "\"PROPR\" — one syllable, with the -re a breath. Its position changes the meaning: ma propre chambre is my own room, ma chambre propre is my clean one." },
        { id: "fr-u17l3-sale", type: "vocab", front: "sale", reading: "sale", meaning: "dirty", example: { jp: "Mon pantalon est sale !", en: "My trousers are dirty!" }, drill: { jp: "Le chapeau est très sale", en: "The hat is very dirty" }, accept: ["filthy", "unclean", "grubby"], hint: "Nothing to do with a shop sale — that's les soldes." },
        { id: "fr-u17l3-ou2", type: "vocab", front: "ou", reading: "ou", meaning: "or", example: { jp: "Le thé ou le café ?", en: "Tea or coffee?" }, drill: { jp: "Le pull ou la veste", en: "The sweater or the jacket" }, accept: ["either", "or else", "alternatively"], hint: "ou = or. où (with the accent) = where. One accent, two words." },
      ],
    },
  ],
};
