// ES Unit 11 — Body and health (slot: body-health) — A1
// Block 2, last unit. Conventions: see the header of src/data/es/unit7.js.
// Lessons 3 and 4 teach me duele / tengo frío / tengo calor / tengo hambre /
// tengo sed as fixed phrases, not as conjugation — the runbook's "grammar has no
// item type" rule applied honestly: the pattern lives in the example sentences,
// and the verbs themselves (doler, tener) stay Strand C's to teach. A body unit
// that can't say "my head hurts" teaches labels, not language.
// This is the SECOND of the block's two phrase lessons, not the only one — unit 8
// lesson 4 does the same with hace calor / hace frío / hace sol / está nublado /
// llueve. Ten verb-containing phrases across the block; see unit7.js's header,
// which is authoritative and states the full picture.
// Lessons 1-2 stay verb-free — body parts are described with the colors and
// adjectives from units 8 and 10, which is also why this unit sits after them.
// DECLARED BLOCK-1 DEPENDENCIES (slot 5 numbers, slot 6 food & drink): the
// examples for el cuerpo, el dedo and la pierna use agua, cinco and dos. All
// three sit inside any A1 numbers or food unit and all come from units 5-6,
// which precede this one, so the vocab-order rule holds — but block 1 is not
// authored yet, so the merge seat should confirm rather than assume.
export const ES_UNIT11 = {
  id: "es-u11",
  lang: "es",
  title: "El cuerpo y la salud",
  order: 11,
  stage: "a1",
  lessons: [
    {
      id: "es-u11l1",
      unit: 11,
      lesson: 1,
      title: "Head and face",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Name what's on your head: el pelo, la cabeza, la cara, la oreja, la nariz, la boca.",
      items: [
        { id: "es-u11l1-pelo", type: "vocab", front: "el pelo", reading: "elpelo", meaning: "hair", example: { jp: "El pelo de María es negro.", en: "María's hair is black." }, drill: { jp: "El pelo de mi hermana es largo", en: "My sister's hair is long" }, accept: ["the hair", "what grows on your head", "strands on the head"], hint: "Singular in Spanish — el pelo is all of it at once, not \"hairs\"." },
        { id: "es-u11l1-cabeza", type: "vocab", front: "la cabeza", reading: "lacabeza", meaning: "head", example: { jp: "En la cabeza hay mucho pelo.", en: "There's a lot of hair on the head." }, drill: { jp: "Me duele la cabeza hoy", en: "My head hurts today" }, accept: ["the head", "the top of the body", "where the brain is"], hint: "Same root as \"captain\" and \"capital\" — all of them are about the head of something." },
        { id: "es-u11l1-cara", type: "vocab", front: "la cara", reading: "lacara", meaning: "face", example: { jp: "La cara de Carlos está limpia.", en: "Carlos's face is clean." }, drill: { jp: "La cara de mi bebé", en: "My baby's face" }, accept: ["the face", "the front of the head", "someone's features"], hint: "Don't mix it up with caro, expensive — one letter apart." },
        { id: "es-u11l1-oreja", type: "vocab", front: "la oreja", reading: "laoreja", meaning: "ear", example: { jp: "En la cabeza hay dos orejas.", en: "There are two ears on the head." }, drill: { jp: "Me duele la oreja", en: "My ear hurts" }, accept: ["the ear", "what you hear with", "ears"], hint: "La oreja is the ear you can see; el oído is the hearing inside it." },
        { id: "es-u11l1-nariz", type: "vocab", front: "la nariz", reading: "lanariz", meaning: "nose", example: { jp: "La nariz está en la cara.", en: "The nose is on the face." }, drill: { jp: "La nariz de mi perro", en: "My dog's nose" }, accept: ["the nose", "what you smell with", "the middle of the face"], hint: "Same root as \"nasal\"." },
        { id: "es-u11l1-boca", type: "vocab", front: "la boca", reading: "laboca", meaning: "mouth", example: { jp: "En la cara hay una nariz y una boca.", en: "There's a nose and a mouth on the face." }, drill: { jp: "La boca del bebé es pequeña", en: "The baby's mouth is small" }, accept: ["the mouth", "what you speak with", "what you eat with"], hint: "Also the mouth of a river or a street — la boca del metro is the subway entrance." },
      ],
    },
    {
      id: "es-u11l2",
      unit: 11,
      lesson: 2,
      title: "The rest of the body",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Name the body and its limbs: el cuerpo, el brazo, la mano, el dedo, la pierna, el pie.",
      items: [
        { id: "es-u11l2-cuerpo", type: "vocab", front: "el cuerpo", reading: "elcuerpo", meaning: "body", example: { jp: "En el cuerpo hay mucha agua.", en: "There's a lot of water in the body." }, drill: { jp: "El cuerpo humano es perfecto", en: "The human body is perfect" }, accept: ["the body", "a person physically", "the whole of you"], hint: "Same root as \"corporal\" and \"corpse\"." },
        { id: "es-u11l2-brazo", type: "vocab", front: "el brazo", reading: "elbrazo", meaning: "arm", example: { jp: "El brazo es largo.", en: "The arm is long." }, drill: { jp: "Me duele el brazo", en: "My arm hurts" }, accept: ["the arm", "shoulder to hand", "arms"], hint: "English \"embrace\" comes from the same root — what you do with los brazos." },
        { id: "es-u11l2-mano", type: "vocab", front: "la mano", reading: "lamano", meaning: "hand", example: { jp: "En el brazo hay una mano.", en: "There's a hand on the arm." }, drill: { jp: "La mano de mi hijo es pequeña", en: "My son's hand is small" }, accept: ["the hand", "what you hold with", "hands"], hint: "Ends in -o but it's feminine: la mano, las manos. One of the few exceptions worth memorising." },
        { id: "es-u11l2-dedo", type: "vocab", front: "el dedo", reading: "eldedo", meaning: "finger", example: { jp: "En la mano hay cinco dedos.", en: "There are five fingers on the hand." }, drill: { jp: "Me duele el dedo", en: "My finger hurts" }, accept: ["the finger", "one of five on a hand", "fingers"], hint: "Spanish uses one word for both ends — a toe is un dedo del pie, a \"finger of the foot\"." },
        { id: "es-u11l2-pierna", type: "vocab", front: "la pierna", reading: "lapierna", meaning: "leg", example: { jp: "En el cuerpo hay dos piernas.", en: "There are two legs on the body." }, drill: { jp: "Me duele la pierna hoy", en: "My leg hurts today" }, accept: ["the leg", "what you walk on", "legs"], hint: "Feminine: la pierna, las piernas. The whole leg from hip to foot — el pie is just the foot on the end of it." },
        { id: "es-u11l2-pie", type: "vocab", front: "el pie", reading: "elpie", meaning: "foot", example: { jp: "En la pierna hay un pie.", en: "There's a foot on the leg." }, drill: { jp: "El pie de mi hermano es enorme", en: "My brother's foot is enormous" }, accept: ["the foot", "the end of the leg", "feet"], hint: "Same root as \"pedal\" and \"pedestrian\". A pie means \"on foot\"." },
      ],
    },
    {
      id: "es-u11l3",
      unit: 11,
      lesson: 3,
      title: "Saying it hurts",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Say what hurts and where to go about it: me duele, la espalda, enfermo, el hospital, el médico, la medicina.",
      items: [
        { id: "es-u11l3-meduele", type: "vocab", front: "me duele", reading: "meduele", meaning: "it hurts", example: { jp: "Me duele la cabeza.", en: "My head hurts." }, drill: { jp: "Me duele la espalda", en: "My back hurts" }, accept: ["it aches", "i have a pain", "hurts", "it hurts me"], hint: "Literally \"it pains me\", so the body part is the subject: me duele la cabeza. Two of them and it becomes me duelen: me duelen los pies." },
        { id: "es-u11l3-espalda", type: "vocab", front: "la espalda", reading: "laespalda", meaning: "back", example: { jp: "Me duele la espalda.", en: "My back hurts." }, drill: { jp: "La espalda de mi padre", en: "My father's back" }, accept: ["the back", "upper back", "behind the shoulders"], hint: "The back of a body only — the back of a room is el fondo." },
        { id: "es-u11l3-enfermo", type: "vocab", front: "enfermo", reading: "enfermo", meaning: "sick", example: { jp: "Carlos está enfermo hoy.", en: "Carlos is sick today." }, drill: { jp: "Mi hermano está enfermo hoy", en: "My brother is sick today" }, accept: ["ill", "unwell", "not well"], hint: "Always with estar — está enfermo means ill right now, which is the point." },
        { id: "es-u11l3-hospital", type: "vocab", front: "el hospital", reading: "elhospital", meaning: "hospital", example: { jp: "Hay un hospital en el centro de la ciudad.", en: "There's a hospital in the city centre." }, drill: { jp: "El hospital está cerca", en: "The hospital is nearby" }, accept: ["the hospital", "where doctors treat people", "a medical centre", "a medical center"], hint: "Silent h again: os-pi-TAL, with the stress on the end." },
        { id: "es-u11l3-medico", type: "vocab", front: "el médico", reading: "elmedico", meaning: "doctor", example: { jp: "El médico está en el hospital.", en: "The doctor is at the hospital." }, drill: { jp: "El médico es de Madrid", en: "The doctor is from Madrid" }, accept: ["the doctor", "physician", "gp"], hint: "La médica for a woman. El doctor / la doctora works too." },
        { id: "es-u11l3-medicina", type: "vocab", front: "la medicina", reading: "lamedicina", meaning: "medicine", example: { jp: "La medicina está en la farmacia.", en: "The medicine is at the pharmacy." }, drill: { jp: "La medicina es buena", en: "The medicine is good" }, accept: ["the medicine", "medication", "drug"], hint: "Feminine: la medicina. Both the substance and the subject: estudia medicina, and tomar la medicina = to take it." },
      ],
    },
    {
      id: "es-u11l4",
      unit: 11,
      lesson: 4,
      title: "How you feel",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Say how you're doing: tengo frío, tengo calor, tengo hambre, tengo sed, cansado, la salud.",
      items: [
        { id: "es-u11l4-tengofrio", type: "vocab", front: "tengo frío", reading: "tengofrio", meaning: "I'm cold", example: { jp: "Hoy hace frío y tengo frío.", en: "It's cold today and I'm cold." }, drill: { jp: "Hoy tengo frío", en: "I'm cold today" }, accept: ["i am cold", "i feel cold", "the cold is getting to me"], hint: "Spanish HAS cold rather than being it: tengo frío. Compare hace frío, which is the weather, not you." },
        { id: "es-u11l4-tengocalor", type: "vocab", front: "tengo calor", reading: "tengocalor", meaning: "I'm hot", example: { jp: "En agosto tengo calor.", en: "In August I'm hot." }, drill: { jp: "Tengo calor en agosto", en: "I'm hot in August" }, accept: ["i am hot", "i feel hot", "the heat is getting to me"], hint: "Same pattern as tengo frío — and the weather version is still hace calor." },
        { id: "es-u11l4-tengohambre", type: "vocab", front: "tengo hambre", reading: "tengohambre", meaning: "I'm hungry", example: { jp: "Hoy tengo mucha hambre.", en: "I'm very hungry today." }, drill: { jp: "Tengo hambre ahora", en: "I'm hungry now" }, accept: ["i am hungry", "i feel hungry", "i could eat"], hint: "Mucha, not muy — because hambre is a noun. Literally \"I have much hunger\"." },
        { id: "es-u11l4-tengosed", type: "vocab", front: "tengo sed", reading: "tengosed", meaning: "I'm thirsty", example: { jp: "Hace calor y tengo sed.", en: "It's hot and I'm thirsty." }, drill: { jp: "Tengo sed y bebo agua", en: "I'm thirsty and I drink water" }, accept: ["i am thirsty", "i feel thirsty", "i need a drink"], hint: "Thirst is something you HAVE in Spanish: tengo sed, never soy sed or estoy sed. The same pattern as tengo hambre." },
        { id: "es-u11l4-cansado", type: "vocab", front: "cansado", reading: "cansado", meaning: "tired", example: { jp: "Carlos está cansado.", en: "Carlos is tired." }, drill: { jp: "Estoy cansado esta tarde", en: "I'm tired this afternoon" }, accept: ["worn out", "sleepy", "exhausted"], hint: "A state, so estar: está cansado. Cansada for a woman." },
        { id: "es-u11l4-salud", type: "vocab", front: "la salud", reading: "lasalud", meaning: "health", example: { jp: "La salud es muy importante.", en: "Health is very important." }, drill: { jp: "La salud es muy importante", en: "Health is very important" }, accept: ["the health", "wellbeing", "how well the body is"], hint: "¡Salud! is also the toast you raise a glass with — and what you say when someone sneezes." },
      ],
    },
  ],
};
