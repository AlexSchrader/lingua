// FR Unit 85 — Les sens ("The senses") — B1
// Strand D, coverage unit 5 of 14 (block 3). Slot: coverage-b1-5 (generic
// "Vocabulary 5 (B1)"); given a real theme so the lessons cohere — slot number kept.
// Perception: sight, light, sound, and the taste/smell/touch words A1 skipped.
// See unit84.js for the block-3 strategy and the front-checking rule.
export const FR_UNIT85 = {
  id: "fr-u85",
  lang: "fr",
  title: "Les sens",
  order: 85,
  stage: "b1",
  lessons: [
    {
      id: "fr-u85l1",
      unit: 85,
      lesson: 1,
      title: "Catching sight of things",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Be precise about seeing: catch sight of, watch closely, stare, tell two things apart, say what shines — and name the shade.",
      items: [
        { id: "fr-u85l1-apercevoir", type: "vocab", front: "apercevoir", reading: "apercevoir", meaning: "to catch sight of", example: { jp: "Je viens d'apercevoir le train.", en: "I've just caught sight of the train." }, drill: { jp: "On peut apercevoir la mer", en: "You can catch sight of the sea" }, accept: ["glimpse", "spot", "make out"], hint: "voir is simply to see; apercevoir is to catch a brief glimpse of." },
        { id: "fr-u85l1-observer", type: "vocab", front: "observer", reading: "observer", meaning: "to watch closely", example: { jp: "J'aime observer les oiseaux.", en: "I like watching birds closely." }, drill: { jp: "Elle aime observer les étoiles", en: "She likes watching the stars" }, accept: ["observe", "study", "watch"], hint: "To watch closely, and also to observe a rule — observer le silence. Un observateur is an observer." },
        { id: "fr-u85l1-fixer", type: "vocab", front: "fixer", reading: "fixer", meaning: "to stare at", example: { jp: "Il ne faut pas fixer son voisin.", en: "You mustn't stare at your neighbour." }, drill: { jp: "Arrête de fixer ton voisin", en: "Stop staring at your neighbour" }, accept: ["gaze at", "stare", "fix on"], hint: "Also \"to set\": fixer une date, fixer un prix." },
        { id: "fr-u85l1-distinguer", type: "vocab", front: "distinguer", reading: "distinguer", meaning: "to tell apart", example: { jp: "Je ne peux pas distinguer les deux couleurs.", en: "I can't tell the two colours apart." }, drill: { jp: "Je peux distinguer les deux voix", en: "I can tell the two voices apart" }, accept: ["distinguish", "make out", "tell the difference"], hint: "To tell two things apart, and to make something out at a distance — distinguer A de B. From distinct." },
        { id: "fr-u85l1-lombre", type: "vocab", front: "l'ombre", reading: "lombre", meaning: "shade", example: { jp: "Je préfère rester à l'ombre.", en: "I prefer to stay in the shade." }, drill: { jp: "L'ombre de l'arbre est grande", en: "The shade of the tree is big" }, accept: ["shadow", "the shade", "a shadow", "the dark shape cast by something"], hint: "Feminine — une ombre. Covers both the shade you sit in and the shadow you cast." },
        { id: "fr-u85l1-briller", type: "vocab", front: "briller", reading: "briller", meaning: "to shine", example: { jp: "Le soleil brille aujourd'hui.", en: "The sun is shining today." }, drill: { jp: "Le soleil va briller demain", en: "The sun is going to shine tomorrow" }, accept: ["gleam", "sparkle", "shine out"], hint: "To shine — ill is the \"ee-y\" glide, so it is \"bree-YAY\". It works for people too: briller en maths." },
      ],
    },
    {
      id: "fr-u85l2",
      unit: 85,
      lesson: 2,
      title: "Light and dark",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Describe how bright a place is: a glow, a reflection, light it up — and call it bright, dark or pale.",
      items: [
        { id: "fr-u85l2-lalueur", type: "vocab", front: "la lueur", reading: "lalueur", meaning: "glow", example: { jp: "Il y a une lueur à la fenêtre.", en: "There's a glow at the window." }, drill: { jp: "La lueur est à la fenêtre", en: "The glow is at the window" }, accept: ["gleam", "glimmer", "faint light"], hint: "A faint light, weaker than la lumière. Une lueur d'espoir is a glimmer of hope." },
        { id: "fr-u85l2-lereflet", type: "vocab", front: "le reflet", reading: "lereflet", meaning: "reflection (an image in a mirror)", example: { jp: "Je vois mon reflet dans le miroir.", en: "I see my reflection in the mirror." }, drill: { jp: "Le reflet est très clair", en: "The reflection is very clear" }, accept: ["the reflection", "image", "a reflection", "what a mirror shows back"], hint: "A reflection in a mirror or on water — the final t is silent. From refléter; un reflet is also a highlight in hair." },
        { id: "fr-u85l2-eclairer", type: "vocab", front: "éclairer", reading: "eclairer", meaning: "to light up", example: { jp: "Cette lampe éclaire bien la pièce.", en: "This lamp lights the room well." }, drill: { jp: "Cette lampe va éclairer la pièce", en: "This lamp is going to light up the room" }, accept: ["illuminate", "brighten", "shine on"], hint: "To light something up, from clair. Also to clarify: éclairer une question. Un éclair is a flash of lightning — and the pastry." },
        { id: "fr-u85l2-lumineux", type: "vocab", front: "lumineux", reading: "lumineux", meaning: "bright", example: { jp: "L'appartement est très lumineux.", en: "The flat is very bright." }, drill: { jp: "Le salon est très lumineux", en: "The living room is very bright" }, accept: ["light", "well-lit", "luminous"], hint: "Of a room or a place full of daylight — the estate-agent word for a flat with big windows." },
        { id: "fr-u85l2-sombre", type: "vocab", front: "sombre", reading: "sombre", meaning: "dark", example: { jp: "Le couloir est un peu sombre.", en: "The corridor is a little dark." }, drill: { jp: "Le ciel est trop sombre", en: "The sky is too dark" }, accept: ["gloomy", "dim", "dingy"], hint: "Dark or gloomy, of a room or of a mood — one form for both genders. Noir is the colour; sombre is the absence of light." },
        { id: "fr-u85l2-pale", type: "vocab", front: "pâle", reading: "pale", meaning: "washed out", example: { jp: "Tu es pâle, tu es malade ?", en: "You're pale, are you ill?" }, drill: { jp: "Ton frère est très pâle", en: "Your brother is very pale" }, accept: ["pale", "pallid", "light"], hint: "Of a face, or of a colour: un bleu pâle. The â is long and open." },
      ],
    },
    {
      id: "fr-u85l3",
      unit: 85,
      lesson: 3,
      title: "Sound and silence",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Talk about what you can hear: an echo, silence, a voice you recognize — a sound that carries, and whether someone is deaf or a noise is shrill.",
      items: [
        { id: "fr-u85l3-lecho", type: "vocab", front: "l'écho", reading: "lecho", meaning: "echo", example: { jp: "Il y a de l'écho dans cette pièce.", en: "There's an echo in this room." }, drill: { jp: "L'écho est très fort ici", en: "The echo is very strong here" }, accept: ["the echo", "echo", "an echo", "a sound that bounces back", "echoes"], hint: "Masculine — un écho. The ch says /k/, as in English." },
        { id: "fr-u85l3-resonner", type: "vocab", front: "résonner", reading: "resonner", meaning: "to reverberate", example: { jp: "Sa voix résonne dans l'escalier.", en: "Their voice echoes in the stairwell." }, drill: { jp: "Sa voix peut résonner loin", en: "His voice can carry a long way" }, accept: ["echo", "resound", "ring out"], hint: "To reverberate or ring out — note the double n, where English resonate has one. Keep it apart from raisonner, to reason." },
        { id: "fr-u85l3-sourd", type: "vocab", front: "sourd", reading: "sourd", meaning: "deaf", example: { jp: "Mon grand-père est un peu sourd.", en: "My grandfather is a little deaf." }, drill: { jp: "Mon voisin est un peu sourd", en: "My neighbour is a bit deaf" }, accept: ["hard of hearing", "muffled", "dull"], hint: "Also of a sound: un bruit sourd is a dull, muffled thud." },
        { id: "fr-u85l3-aigu", type: "vocab", front: "aigu", reading: "aigu", meaning: "shrill", example: { jp: "Ce bruit est trop aigu.", en: "This noise is too shrill." }, drill: { jp: "Ce son est vraiment aigu", en: "This sound is really shrill" }, accept: ["high-pitched", "sharp", "piercing"], hint: "The same word as in l'accent aigu — sharp, whether it's a sound or a line." },
        { id: "fr-u85l3-lavoix", type: "vocab", front: "la voix", reading: "lavoix", meaning: "voice", example: { jp: "Je reconnais sa voix.", en: "I recognize their voice." }, drill: { jp: "La voix de ma mère est douce", en: "My mother's voice is soft" }, accept: ["the voice", "voice", "a voice", "the sound a person speaks with", "voices"], hint: "The x is silent, and it's the same in the singular and plural: une voix, des voix." },
        { id: "fr-u85l3-levacarme", type: "vocab", front: "le vacarme", reading: "levacarme", meaning: "the din / racket", example: { jp: "Impossible de dormir avec ce vacarme.", en: "Impossible to sleep with that racket." }, drill: { jp: "Le vacarme dure toute la nuit", en: "The racket lasts all night" }, accept: ["the din", "the racket", "the uproar"], hint: "Far stronger than le bruit — a noise that fills the whole room. Faire du vacarme." },
      ],
    },
    {
      id: "fr-u85l4",
      unit: 85,
      lesson: 4,
      title: "Taste, smell, touch",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Use the other three senses: a smell, a taste, smell something, taste it, touch it — and say it's bitter.",
      items: [
        { id: "fr-u85l4-lodeur", type: "vocab", front: "l'odeur", reading: "lodeur", meaning: "smell", example: { jp: "J'aime l'odeur du pain chaud.", en: "I love the smell of warm bread." }, drill: { jp: "L'odeur du café est bonne", en: "The smell of coffee is good" }, accept: ["the smell", "scent", "odour", "odor"], hint: "Feminine — une bonne odeur." },
        { id: "fr-u85l4-legout", type: "vocab", front: "le goût", reading: "legout", meaning: "taste", example: { jp: "Ce fromage a un goût fort.", en: "This cheese has a strong taste." }, drill: { jp: "Le goût est un peu amer", en: "The taste is a bit bitter" }, accept: ["the taste", "flavour", "flavor"], hint: "Also taste in the sense of style: elle a bon goût." },
        { id: "fr-u85l4-sentir", type: "vocab", front: "sentir", reading: "sentir", meaning: "to smell of", example: { jp: "Ça sent très bon ici.", en: "It smells very good here." }, drill: { jp: "Je veux sentir cette fleur", en: "I want to smell this flower" }, accept: ["smell", "feel", "smell of", "sense"], hint: "Does both jobs: sentir une odeur (to smell something) and « ça sent bon » (it smells good)." },
        { id: "fr-u85l4-gouter", type: "vocab", front: "goûter", reading: "gouter", meaning: "to sample", example: { jp: "Tu veux goûter le gâteau ?", en: "Do you want to taste the cake?" }, drill: { jp: "Tu peux goûter cette soupe", en: "You can taste this soup" }, accept: ["taste", "try", "have a taste"], hint: "To taste or try — goûter un plat. As a noun, le goûter is the afternoon snack French children have after school." },
        { id: "fr-u85l4-toucher", type: "vocab", front: "toucher", reading: "toucher", meaning: "to touch", example: { jp: "Il ne faut pas toucher les tableaux.", en: "You mustn't touch the paintings." }, drill: { jp: "On ne doit pas toucher ça", en: "We must not touch that" }, accept: ["feel", "handle", "touch on"], hint: "To touch, and also to affect — ça me touche. As a noun, le toucher is the sense of touch itself." },
        { id: "fr-u85l4-amer", type: "vocab", front: "amer", reading: "amer", meaning: "bitter", example: { jp: "Ce café est trop amer.", en: "This coffee is too bitter." }, drill: { jp: "Ce fruit est trop amer", en: "This fruit is too bitter" }, accept: ["sharp", "acrid", "bitter-tasting"], hint: "Bitter in taste, and of a person embittered — the final r sounds. The feminine takes an accent: amère." },
      ],
    },
  ],
};
