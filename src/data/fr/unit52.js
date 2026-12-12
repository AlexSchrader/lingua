// FR Unit 52 — Les choses et les matières ("Things and materials") — A2
// Strand D, coverage unit 6 of 11 (block 3). Slot: coverage-a2-6 (generic
// "Vocabulary 6 (A2)"); given a real theme so the four lessons cohere — the slot
// NUMBER is kept, only the name deviates. See unit48.js for the block-3 rules.
// The generic words for stuff: a thing, an object, what it's made of, what shape it
// is, and what you do to it when it breaks. Deliberately generic — the named
// objects of a room, a kitchen or a device belong to the thematic units.
export const FR_UNIT52 = {
  id: "fr-u52",
  lang: "fr",
  title: "Les choses et les matières",
  order: 52,
  stage: "a2",
  lessons: [
    {
      id: "fr-u52l1",
      unit: 52,
      lesson: 1,
      title: "A thing, an object",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Talk about an object when you don't know its name: a thing, an object, a box, a piece, a hole, a tool.",
      items: [
        { id: "fr-u52l1-letruc", type: "vocab", front: "le truc", reading: "letruc", meaning: "thingy", example: { jp: "C'est quoi ce truc ?", en: "What's this thingy?" }, accept: ["thing", "whatsit", "gadget", "trick"], drill: { jp: "Le truc est dans la boîte", en: "The thingy is in the box" }, hint: "The word you reach for when the real one won't come. Casual, and everywhere in spoken French." },
        { id: "fr-u52l1-lobjet", type: "vocab", front: "l'objet", reading: "lobjet", meaning: "object", example: { jp: "Cet objet est vieux.", en: "This object is old." }, drill: { jp: "L'objet est très vieux", en: "The object is very old" }, accept: ["the object", "item", "article"], hint: "Masculine (cet objet). un objet is physical and solid; une chose can be anything, including an idea." },
        { id: "fr-u52l1-laboite", type: "vocab", front: "la boîte", reading: "laboite", meaning: "box", example: { jp: "Il y a du chocolat dans la boîte.", en: "There's chocolate in the box." }, accept: ["the box", "tin", "can"], drill: { jp: "La boîte est sur l'étagère", en: "The box is on the shelf" }, hint: "\"bwat\" — oi is \"wah\" and the final e makes the t sound; the hat is only historical spelling. Feminine: la boîte. Une boîte de nuit is a nightclub." },
        { id: "fr-u52l1-lebout", type: "vocab", front: "le bout", reading: "lebout", meaning: "bit", example: { jp: "Je vais manger un bout de pain.", en: "I'm going to eat a bit of bread." }, accept: ["piece", "the bit", "tip", "far end"], drill: { jp: "Le bout du chemin est loin", en: "The end of the path is far" }, hint: "Two senses: a bit of something (un bout de pain) and the far end (le bout de la rue). Very close to le morceau, which you already know." },
        { id: "fr-u52l1-letrou", type: "vocab", front: "le trou", reading: "letrou", meaning: "hole", example: { jp: "Il y a un trou dans ma chaussette.", en: "There's a hole in my sock." }, drill: { jp: "Le trou est très petit", en: "The hole is very small" }, accept: ["the hole", "gap", "a hole", "an opening through something"], hint: "\"troo\" — ou is \"oo\" and the r scrapes at the back of the throat. Masculine: le trou." },
        { id: "fr-u52l1-loutil", type: "vocab", front: "l'outil", reading: "loutil", meaning: "tool", example: { jp: "Cet outil est lourd.", en: "This tool is heavy." }, accept: ["the tool", "implement", "a tool", "what you work with by hand"], drill: { jp: "L'outil est dans le garage", en: "The tool is in the garage" }, hint: "The final l is silent: it sounds like « ou-ti »." },
      ],
    },
    {
      id: "fr-u52l2",
      unit: 52,
      lesson: 2,
      title: "What it's made of",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Say what something is made of — en fer, en cuir, en coton — for the six everyday materials.",
      items: [
        { id: "fr-u52l2-lefer", type: "vocab", front: "le fer", reading: "lefer", meaning: "iron", example: { jp: "Cette porte est en fer.", en: "This door is made of iron." }, accept: ["the iron", "iron", "iron metal", "the grey metal that rusts", "the gray metal that rusts"], drill: { jp: "Le fer est un métal lourd", en: "Iron is a heavy metal" }, hint: "en + material is how French says \"made of\": en fer, en cuir, en coton." },
        { id: "fr-u52l2-lecuir", type: "vocab", front: "le cuir", reading: "lecuir", meaning: "leather", example: { jp: "Le sac est en cuir.", en: "The bag is made of leather." }, accept: ["the leather", "leather", "leather hide", "treated animal skin"], drill: { jp: "Le cuir de ce sac est beau", en: "The leather of this bag is beautiful" }, hint: "\"kweer\" — ui is one glide and the final r sounds. Masculine: le cuir. Nothing to do with cuire, to cook, despite the look." },
        { id: "fr-u52l2-lalaine", type: "vocab", front: "la laine", reading: "lalaine", meaning: "wool", example: { jp: "Le pull est en laine.", en: "The sweater is made of wool." }, accept: ["the wool", "wool", "woollen cloth", "the fibre a sheep gives", "woolen cloth", "the fiber a sheep gives"], drill: { jp: "La laine est chaude en hiver", en: "Wool is warm in winter" }, hint: "\"len\" — ai is the open \"eh\" and the final e makes the n sound. Feminine: la laine." },
        { id: "fr-u52l2-lecoton", type: "vocab", front: "le coton", reading: "lecoton", meaning: "cotton", example: { jp: "La chemise est en coton.", en: "The shirt is made of cotton." }, accept: ["the cotton", "cotton", "cotton cloth", "the soft white plant fibre", "the soft white plant fiber"], drill: { jp: "Le coton est léger et doux", en: "Cotton is light and soft" }, hint: "\"ko-TON\" — the final -on is nasal. Masculine: le coton. Un coton-tige is a cotton bud." },
        { id: "fr-u52l2-lor", type: "vocab", front: "l'or", reading: "lor", meaning: "gold", example: { jp: "Cette clé est en or.", en: "This key is made of gold." }, accept: ["the gold", "gold", "gold metal", "the precious yellow metal"], drill: { jp: "L'or est très cher", en: "Gold is very expensive" }, hint: "Masculine — un bracelet en or. Nothing to do with the linking word or (\"now\", \"yet\"), which is spelled the same." },
        { id: "fr-u52l2-letissu", type: "vocab", front: "le tissu", reading: "letissu", meaning: "fabric", example: { jp: "J'aime ce tissu.", en: "I like this fabric." }, accept: ["cloth", "material", "the fabric"], drill: { jp: "Le tissu de la robe est rouge", en: "The fabric of the dress is red" }, hint: "\"tee-SEW\" — the double s is hard and the ending is the tight French u. Masculine: le tissu, from tisser, to weave." },
      ],
    },
    {
      id: "fr-u52l3",
      unit: 52,
      lesson: 3,
      title: "Shapes and lines",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Describe the shape of a thing: a line, a dot, its shape — and whether it's round, flat or thick.",
      items: [
        { id: "fr-u52l3-laligne", type: "vocab", front: "la ligne", reading: "laligne", meaning: "line", example: { jp: "Il y a une ligne bleue sur le papier.", en: "There's a blue line on the paper." }, accept: ["the line", "line", "a line", "a long thin mark", "lines"], drill: { jp: "La ligne est trop longue", en: "The line is too long" }, hint: "Also a bus or metro line: la ligne quatre." },
        { id: "fr-u52l3-lepoint", type: "vocab", front: "le point", reading: "lepoint", meaning: "dot", example: { jp: "Il y a un point noir sur le mur.", en: "There's a black dot on the wall." }, accept: ["the point", "spot", "full stop", "period"], drill: { jp: "Le point est très petit", en: "The dot is very small" }, hint: "\"pwan\" — oi nasalised by the n, so one syllable. Masculine: le point. It serves as the full stop, a dot, and a point in a game." },
        { id: "fr-u52l3-laforme", type: "vocab", front: "la forme", reading: "laforme", meaning: "shape", example: { jp: "J'aime la forme de cette table.", en: "I like the shape of this table." }, accept: ["the shape", "form", "a shape", "the outline of a thing"], drill: { jp: "La forme de cette boîte est ronde", en: "The shape of this box is round" }, hint: "\"form\" — the final e is silent so it ends on the m. Feminine: la forme. You already met it in en forme, in good shape." },
        { id: "fr-u52l3-rond", type: "vocab", front: "rond", reading: "rond", meaning: "round", example: { jp: "Ce fromage est rond.", en: "This cheese is round." }, accept: ["circular", "round (masculine)", "ball-shaped"], drill: { jp: "Le tapis est rond et bleu", en: "The rug is round and blue" }, hint: "\"ron\" — nasal, with the d silent; the feminine ronde sounds it. Un rond-point is a roundabout." },
        { id: "fr-u52l3-plat", type: "vocab", front: "plat", reading: "plat", meaning: "level", example: { jp: "Le pays est très plat.", en: "The country is very flat." }, accept: ["flat", "even", "smooth"], drill: { jp: "Le chemin est plat et large", en: "The path is flat and wide" }, hint: "The adjective for a flat SURFACE. A flat you live in is un appartement — a different word entirely." },
        { id: "fr-u52l3-epais", type: "vocab", front: "épais", reading: "epais", meaning: "thick", example: { jp: "Ce livre est épais.", en: "This book is thick." }, accept: ["dense", "chunky", "thick (masculine)"], drill: { jp: "Ce tissu est très épais", en: "This fabric is very thick" }, hint: "Of a thing, not a person — a heavy-set person is gros, never épais." },
      ],
    },
    {
      id: "fr-u52l4",
      unit: 52,
      lesson: 4,
      title: "Breaking and fixing",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Do things to objects: break, repair, cut, glue, fold — and shake someone's hand.",
      items: [
        { id: "fr-u52l4-casser", type: "vocab", front: "casser", reading: "casser", meaning: "to break", example: { jp: "Je ne veux pas casser le verre.", en: "I don't want to break the glass." }, accept: ["break", "smash", "to break up"], drill: { jp: "Il ne faut pas casser la boîte", en: "You must not break the box" }, hint: "\"ka-SAY\" — the double s stays hard. Un casse-croûte is a snack, literally a crust-breaker, which is a good hook for the stem." },
        { id: "fr-u52l4-reparer", type: "vocab", front: "réparer", reading: "reparer", meaning: "to repair", example: { jp: "Je vais réparer mon vélo.", en: "I'm going to repair my bike." }, accept: ["fix", "mend", "repair"], drill: { jp: "Je dois réparer la porte", en: "I must repair the door" }, hint: "\"ray-pa-RAY\" — the é is \"ay\" and the -er ending is a closed \"ay\" too. Une réparation is a repair." },
        { id: "fr-u52l4-couper", type: "vocab", front: "couper", reading: "couper", meaning: "to cut", example: { jp: "Je vais couper le pain.", en: "I'm going to cut the bread." }, accept: ["cut", "slice", "cut off"], drill: { jp: "Je vais couper le gâteau", en: "I am going to cut the cake" }, hint: "\"koo-PAY\" — ou is \"oo\". Un coup is a blow, so this is to strike through something. Se couper les cheveux is to get a haircut." },
        { id: "fr-u52l4-coller", type: "vocab", front: "coller", reading: "coller", meaning: "to glue", example: { jp: "Je veux coller le papier.", en: "I want to glue the paper." }, accept: ["stick", "paste", "glue"], drill: { jp: "Il faut coller la photo ici", en: "You have to glue the photo here" }, hint: "\"ko-LAY\" — the double l is a single l. La colle is glue, which is the hook, and un collage is made of the stuff." },
        { id: "fr-u52l4-plier", type: "vocab", front: "plier", reading: "plier", meaning: "to fold", example: { jp: "Je vais plier mes vêtements.", en: "I'm going to fold my clothes." }, accept: ["fold", "bend", "fold up"], drill: { jp: "Je peux plier ce papier", en: "I can fold this paper" }, hint: "\"plee-AY\" — the -ier ending is two sounds here, \"ee-ay\". Un pli is a fold or a crease." },
        { id: "fr-u52l4-serrer", type: "vocab", front: "serrer", reading: "serrer", meaning: "to squeeze", example: { jp: "Je vais serrer la main de Marie.", en: "I'm going to shake Marie's hand." }, accept: ["tighten", "grip", "hold tight"], drill: { jp: "Il faut serrer la main du patron", en: "You have to shake the boss's hand" }, hint: "serrer la main = to shake hands. French squeezes the hand where English shakes it." },
      ],
    },
  ],
};
