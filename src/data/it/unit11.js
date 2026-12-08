// IT Unit 11 — Il corpo e la salute (slot: body-health) — A1
// The body and the face, saying something hurts (mi fa male la testa), being ill,
// the doctor and the pharmacy, and feeling better: sleep and rest.
// Relies on u1–u10: mi piace / mi dispiace (so mi is known), fare + bene / male,
// volere, the adjectives of u10 (forte, grande, piccolo, lungo) and the colours.
// Irregular body plurals (le mani, le braccia, le orecchie) are named in hints only;
// every drill keeps the singular front. -si verbs sit after "è importante / è
// difficile", the one frame that keeps the infinitive whole. Body-part possession
// (mi lavo le mani) and the reflexive past are deferred to u14+.
// lang/unit/lesson are stamped in src/data/index.js.
export const IT_UNIT11 = {
  id: "it-u11",
  lang: "it",
  title: "Il corpo e la salute",
  order: 11,
  stage: "a1",
  lessons: [
    {
      id: "it-u11l1",
      unit: 11,
      lesson: 1,
      title: "Testa, mani, piedi",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Name the main parts of the body and say which one hurts: mi fa male la gamba.",
      items: [
        { id: "it-u11l1-ilcorpo", type: "vocab", front: "il corpo", reading: "ilcorpo", meaning: "body", example: { jp: "Lo sport fa bene e il corpo è forte.", en: "Sport is good for you and the body is strong." }, drill: { jp: "Il corpo è importante", en: "The body is important" }, accept: ["bodies", "physique", "figure"], hint: "\"KOR-po\" — roll the r. Masculine; plural i corpi." },
        { id: "it-u11l1-latesta", type: "vocab", front: "la testa", reading: "latesta", meaning: "head", example: { jp: "Il bambino è malato e la testa è calda.", en: "The child is ill and his head is hot." }, drill: { jp: "Mi fa male la testa", en: "My head hurts" }, accept: ["heads", "skull", "top of the head"], hint: "\"TES-ta\" — feminine. Mi fa male la testa = I have a headache (literally \"the head does me harm\")." },
        { id: "it-u11l1-lamano", type: "vocab", front: "la mano", reading: "lamano", meaning: "hand", example: { jp: "La mano è fredda: fa freddo!", en: "My hand is cold: it's cold out!" }, drill: { jp: "Mi fa male la mano", en: "My hand hurts" }, accept: ["hands", "palm", "fist"], hint: "\"MAH-no\" — FEMININE despite the -o, and the plural is irregular: le mani." },
        { id: "it-u11l1-ilbraccio", type: "vocab", front: "il braccio", reading: "ilbraccio", meaning: "arm", example: { jp: "Il braccio è forte e la mano è grande.", en: "The arm is strong and the hand is big." }, drill: { jp: "Mi fa male il braccio", en: "My arm hurts" }, accept: ["arms", "forearm", "upper arm"], hint: "\"BRAHT-cho\" — held cc + io = a long ch. Masculine, but the plural turns feminine: le braccia." },
        { id: "it-u11l1-lagamba", type: "vocab", front: "la gamba", reading: "lagamba", meaning: "leg", example: { jp: "La gamba è lunga e il piede è piccolo.", en: "The leg is long and the foot is small." }, drill: { jp: "Mi fa male la gamba", en: "My leg hurts" }, accept: ["legs", "limb", "lower leg"], hint: "\"GAHM-ba\" — hard g. In gamba! = smart, on the ball (literally \"in leg\")." },
        { id: "it-u11l1-ilpiede", type: "vocab", front: "il piede", reading: "ilpiede", meaning: "foot", example: { jp: "Il piede è freddo: c'è la neve!", en: "My foot is cold: there's snow!" }, drill: { jp: "Mi fa male il piede", en: "My foot hurts" }, accept: ["feet", "sole of the foot", "tootsie"], hint: "\"PYEH-deh\" — masculine despite the -e. A piedi = on foot." },
      ],
    },
    {
      id: "it-u11l2",
      unit: 11,
      lesson: 2,
      title: "Occhi e orecchie",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Name the parts of the face — eye, ear, mouth, nose, tooth — and describe them.",
      items: [
        { id: "it-u11l2-locchio", type: "vocab", front: "l'occhio", reading: "locchio", meaning: "eye", example: { jp: "L'occhio è rosso e mi fa male.", en: "My eye is red and it hurts." }, drill: { jp: "L'occhio è azzurro", en: "The eye is light blue" }, accept: ["eyes", "eyeball", "sight"], hint: "\"OK-kyo\" — chi is a held k + y. Masculine: un occhio; plural gli occhi. Occhio! = watch out!" },
        { id: "it-u11l2-lorecchio", type: "vocab", front: "l'orecchio", reading: "lorecchio", meaning: "ear", example: { jp: "L'orecchio è piccolo e la bocca è grande.", en: "The ear is small and the mouth is big." }, drill: { jp: "Mi fa male l'orecchio", en: "My ear hurts" }, accept: ["ears", "earlobe", "hearing"], hint: "\"oh-REK-kyo\" — masculine: un orecchio. The plural usually turns feminine: le orecchie." },
        { id: "it-u11l2-labocca", type: "vocab", front: "la bocca", reading: "labocca", meaning: "mouth", example: { jp: "La bocca è grande e il dente è bianco.", en: "The mouth is big and the tooth is white." }, drill: { jp: "La bocca è rossa", en: "The mouth is red" }, accept: ["mouths", "lips", "gob"], hint: "\"BOK-ka\" — hold the cc, a hard k. In bocca al lupo! = good luck (literally \"into the wolf's mouth\")." },
        { id: "it-u11l2-ilnaso", type: "vocab", front: "il naso", reading: "ilnaso", meaning: "nose", example: { jp: "Il naso è rosso: fa freddo!", en: "My nose is red: it's cold!" }, drill: { jp: "Il naso è piccolo", en: "The nose is small" }, accept: ["noses", "snout", "nostrils"], hint: "\"NAH-zo\" — s between vowels sounds like z. Masculine; plural i nasi." },
        { id: "it-u11l2-ildente", type: "vocab", front: "il dente", reading: "ildente", meaning: "tooth", example: { jp: "Il dente è bianco e la bocca è pulita.", en: "The tooth is white and the mouth is clean." }, drill: { jp: "Mi fa male il dente", en: "My tooth hurts" }, accept: ["teeth", "molar", "fang"], hint: "\"DEN-teh\" — masculine despite the -e. Pasta al dente is cooked \"to the tooth\": still firm." },
        { id: "it-u11l2-lafaccia", type: "vocab", front: "la faccia", reading: "lafaccia", meaning: "face", example: { jp: "La faccia è bianca: il bambino è malato.", en: "His face is white: the child is ill." }, drill: { jp: "La faccia è rossa", en: "The face is red" }, accept: ["faces", "visage", "features"], hint: "\"FAHT-cha\" — cci + a is a long ch, the i is silent. Il viso is the more polite word." },
      ],
    },
    {
      id: "it-u11l3",
      unit: 11,
      lesson: 3,
      title: "Dal medico",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Say you are ill, that the pain or fever is bad, and ask for a doctor or a pharmacy.",
      items: [
        { id: "it-u11l3-lasalute", type: "vocab", front: "la salute", reading: "lasalute", meaning: "health", example: { jp: "La salute è importante: lo sport fa bene.", en: "Health is important: sport is good for you." }, drill: { jp: "La salute è perfetta", en: "My health is perfect" }, accept: ["wellbeing", "wellness", "good health"], hint: "\"sa-LOO-teh\" — feminine despite the -e. Salute! is also cheers! — and bless you after a sneeze." },
        { id: "it-u11l3-malato", type: "vocab", front: "malato", reading: "malato", meaning: "ill", example: { jp: "Paolo è malato e vuole dormire.", en: "Paolo is ill and wants to sleep." }, drill: { jp: "Il cane è malato", en: "The dog is ill" }, accept: ["sick", "unwell", "poorly"], hint: "\"ma-LAH-toh\" — it agrees: Giulia è malata. Il malato = the patient." },
        { id: "it-u11l3-ildolore", type: "vocab", front: "il dolore", reading: "ildolore", meaning: "pain", example: { jp: "Il dolore è forte: voglio un medico.", en: "The pain is bad: I want a doctor." }, drill: { jp: "Il dolore è enorme", en: "The pain is enormous" }, accept: ["ache", "hurt", "soreness"], hint: "\"doh-LOH-reh\" — masculine despite the -e. For everyday aches Italians say mal di: mal di testa = headache." },
        { id: "it-u11l3-lafebbre", type: "vocab", front: "la febbre", reading: "lafebbre", meaning: "fever", example: { jp: "La faccia è rossa e calda: è la febbre!", en: "The face is red and hot: it's a fever!" }, drill: { jp: "Oggi la febbre è alta", en: "Today the fever is high" }, accept: ["temperature", "high temperature", "feverishness"], hint: "\"FEB-breh\" — hold the bb; feminine despite the -e. Ho la febbre = I've got a temperature." },
        { id: "it-u11l3-ilmedico", type: "vocab", front: "il medico", reading: "ilmedico", meaning: "doctor", example: { jp: "Il medico è gentile e la farmacia è vicina.", en: "The doctor is kind and the pharmacy is near." }, drill: { jp: "Il medico è giovane", en: "The doctor is young" }, accept: ["physician", "gp", "doc"], hint: "\"MEH-dee-ko\" — stress on the FIRST syllable. Plural i medici. You address one as Dottore or Dottoressa." },
        { id: "it-u11l3-lafarmacia", type: "vocab", front: "la farmacia", reading: "lafarmacia", meaning: "pharmacy", example: { jp: "Scusi, dov'è la farmacia?", en: "Excuse me, where is the pharmacy?" }, drill: { jp: "La farmacia è a destra", en: "The pharmacy is on the right" }, accept: ["chemist's", "chemist", "drugstore"], hint: "\"far-ma-CHEE-a\" — stress on CI. Look for the green cross; one is always open at night (di turno)." },
      ],
    },
    {
      id: "it-u11l4",
      unit: 11,
      lesson: 4,
      title: "Mi sento meglio",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Say how you feel — mi sento bene, mi sento male — where it hurts (heart, back, neck), and that you need to sleep and rest.",
      items: [
        { id: "it-u11l4-ilcuore", type: "vocab", front: "il cuore", reading: "ilcuore", meaning: "heart", example: { jp: "Il cuore è forte e la salute è buona.", en: "The heart is strong and the health is good." }, drill: { jp: "Il cuore è giovane", en: "The heart is young" }, accept: ["hearts", "core", "heart muscle"], hint: "\"KWOH-reh\" — masculine despite the -e. Also the centre: il cuore della città." },
        { id: "it-u11l4-laschiena", type: "vocab", front: "la schiena", reading: "laschiena", meaning: "back", example: { jp: "Mi fa male la schiena: il letto è vecchio.", en: "My back hurts: the bed is old." }, drill: { jp: "La schiena è forte", en: "The back is strong" }, accept: ["spine", "lower back", "backbone"], hint: "\"SKYEH-na\" — sch is sk, never sh. Feminine. Mal di schiena = backache." },
        { id: "it-u11l4-ilcollo", type: "vocab", front: "il collo", reading: "ilcollo", meaning: "neck", example: { jp: "Il collo è lungo e la testa è piccola.", en: "The neck is long and the head is small." }, drill: { jp: "Mi fa male il collo", en: "My neck hurts" }, accept: ["necks", "nape", "back of the neck"], hint: "\"KOL-lo\" — hold the ll. Masculine; plural i colli." },
        { id: "it-u11l4-dormire", type: "vocab", front: "dormire", reading: "dormire", meaning: "to sleep", example: { jp: "Il letto è grande e il bambino dorme bene.", en: "The bed is big and the child sleeps well." }, drill: { jp: "Mi piace dormire", en: "I like sleeping" }, accept: ["sleep", "be asleep", "get some sleep"], hint: "\"dor-MEE-reh\" — an -ire verb: dormo, dormi, dorme. Dormi bene! = sleep well!" },
        { id: "it-u11l4-sentirsi", type: "vocab", front: "sentirsi", reading: "sentirsi", meaning: "to feel", example: { jp: "Mi sento male: voglio un medico.", en: "I feel ill: I want a doctor." }, drill: { jp: "È importante sentirsi bene", en: "It's important to feel well" }, accept: ["feel", "be feeling", "feel oneself"], hint: "\"sen-TEER-see\" — reflexive: mi sento bene, mi sento male. Without -si, sentire means to hear." },
        { id: "it-u11l4-riposarsi", type: "vocab", front: "riposarsi", reading: "riposarsi", meaning: "to rest", example: { jp: "Domenica mi riposo e dormo.", en: "On Sunday I rest and sleep." }, drill: { jp: "È importante riposarsi", en: "It's important to rest" }, accept: ["rest", "take a rest", "relax"], hint: "\"ree-po-ZAR-see\" — reflexive: mi riposo, ti riposi. Il riposo = rest; buon riposo! = have a good rest." },
      ],
    },
  ],
};
