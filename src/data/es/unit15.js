// ES Unit 15 — La casa ("The home") — A1 COVERAGE (slot: coverage-1)
// First of the six Strand D units. Strand D thickens the band to its A1 frequency
// target, so the six coverage units deliberately take the domains the thematic
// strand (units 2–11) does NOT hold: the home, clothes and money, travel, work and
// study, the daily routine, and the high-frequency closers.
// Conventions and the assumed block 1–2 vocabulary: see es/unit12.js.
//   FREE: María, Madrid
//   (Only proper names and transparent cognates, per the checker's contract.
//   Conjugated forms of a verb this block teaches — voy, puedo, cuesta — are
//   deliberately NOT listed: they are the headword convention, and declaring
//   them free would hide a genuinely untaught form later.)
export const ES_UNIT15 = {
  id: "es-u15",
  lang: "es",
  title: "La casa",
  order: 15,
  stage: "a1",
  lessons: [
    {
      id: "es-u15l1",
      unit: 15,
      lesson: 1,
      title: "Las habitaciones",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Name the parts of a home and ask where one is: la cocina, el dormitorio, el salón, ¿dónde está el baño?",
      items: [
        { id: "es-u15l1-lacocina", type: "vocab", front: "la cocina", reading: "lacocina", meaning: "the kitchen", example: { jp: "La cocina es pequeña.", en: "The kitchen is small." }, drill: { jp: "La cocina de mi casa es pequeña", en: "My kitchen is small" }, accept: ["kitchen", "where meals are cooked", "cooking room"], hint: "Same word family as cocinar, to cook — the room and the verb travel together." },
        { id: "es-u15l1-eldormitorio", type: "vocab", front: "el dormitorio", reading: "eldormitorio", meaning: "the bedroom", example: { jp: "Mi dormitorio es grande.", en: "My bedroom is big." }, drill: { jp: "El dormitorio está limpio", en: "The bedroom is clean" }, accept: ["bedroom", "the bed room", "where you sleep"], hint: "From dormir, to sleep — literally the sleeping room." },
        { id: "es-u15l1-elsalon", type: "vocab", front: "el salón", reading: "elsalon", meaning: "the living room", example: { jp: "El salón es muy grande y bonito.", en: "The living room is very big and pretty." }, drill: { jp: "El salón es muy grande", en: "The living room is very big" }, accept: ["living room", "lounge", "sitting room"], hint: "Masculine despite the -ón ending: el salón, los salones. The main living room; in Latin America la sala is commoner." },
        { id: "es-u15l1-elbano", type: "vocab", front: "el baño", reading: "elbano", meaning: "the bathroom", example: { jp: "¿Dónde está el baño?", en: "Where's the bathroom?" }, drill: { jp: "El baño está limpio", en: "The bathroom is clean" }, accept: ["bathroom", "toilet", "restroom"], hint: "The single most useful question in a new country: ¿dónde está el baño?" },
        { id: "es-u15l1-lapuerta", type: "vocab", front: "la puerta", reading: "lapuerta", meaning: "the door", example: { jp: "Abro la puerta.", en: "I open the door." }, drill: { jp: "La puerta de la cocina", en: "The kitchen door" }, accept: ["door", "gate", "what you walk through"], hint: "Feminine: la puerta, las puertas. Any door or gate — and at an airport, the boarding gate as well." },
        { id: "es-u15l1-laventana", type: "vocab", front: "la ventana", reading: "laventana", meaning: "the window", example: { jp: "Hay una ventana en la cocina.", en: "There's a window in the kitchen." }, drill: { jp: "La ventana del salón es grande", en: "The living room window is big" }, accept: ["window", "glass in a wall", "where light comes in"], hint: "Feminine: la ventana. A window in a wall; a shop's display window is el escaparate, which is a different word." },
      ],
    },
    {
      id: "es-u15l2",
      unit: 15,
      lesson: 2,
      title: "Los muebles",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Say what furniture is in a room: hay una cama y un armario en el dormitorio.",
      items: [
        { id: "es-u15l2-lacama", type: "vocab", front: "la cama", reading: "lacama", meaning: "the bed", example: { jp: "La cama está en el dormitorio.", en: "The bed is in the bedroom." }, drill: { jp: "La cama del dormitorio es nueva", en: "The bedroom bed is new" }, accept: ["bed", "where you lie to sleep", "a double bed"], hint: "Feminine: la cama. Hacer la cama = to make the bed, and irse a la cama = to go to bed for the night." },
        { id: "es-u15l2-elsofa", type: "vocab", front: "el sofá", reading: "elsofa", meaning: "the sofa", example: { jp: "El sofá del salón es nuevo.", en: "The living room sofa is new." }, drill: { jp: "El sofá del salón es viejo", en: "The living room sofa is old" }, accept: ["sofa", "couch", "settee"], hint: "Masculine, with the stress right at the end: el sofá. The plural just adds s — los sofás, never los sofaes." },
        { id: "es-u15l2-elarmario", type: "vocab", front: "el armario", reading: "elarmario", meaning: "the wardrobe", example: { jp: "El armario está en el dormitorio.", en: "The wardrobe is in the bedroom." }, drill: { jp: "El armario es muy grande", en: "The wardrobe is very big" }, accept: ["wardrobe", "closet", "cupboard"], hint: "Masculine: el armario. A standing wardrobe or a fitted cupboard; the kitchen units are armarios too." },
        { id: "es-u15l2-lalampara", type: "vocab", front: "la lámpara", reading: "lalampara", meaning: "the lamp", example: { jp: "Hay una lámpara en el salón.", en: "There's a lamp in the living room." }, drill: { jp: "La lámpara está en la mesa", en: "The lamp is on the table" }, accept: ["lamp", "light", "a light you switch on"], hint: "Feminine, stressed on the first syllable: LÁM-pa-ra. The bulb inside it is la bombilla, a separate word." },
        { id: "es-u15l2-elespejo", type: "vocab", front: "el espejo", reading: "elespejo", meaning: "the mirror", example: { jp: "Hay un espejo en el baño.", en: "There's a mirror in the bathroom." }, drill: { jp: "El espejo del baño", en: "The bathroom mirror" }, accept: ["mirror", "glass you see yourself in", "a looking glass"], hint: "Masculine: el espejo. Mirarse al espejo = to look at yourself in the mirror; the verb needs that se." },
        { id: "es-u15l2-elcuadro", type: "vocab", front: "el cuadro", reading: "elcuadro", meaning: "the picture", example: { jp: "Hay un cuadro en el salón.", en: "There's a picture in the living room." }, drill: { jp: "El cuadro es muy bonito", en: "The picture is very pretty" }, accept: ["painting", "the picture", "frame"], hint: "A framed picture on a wall — from cuadro, \"square\". A photo is una foto." },
      ],
    },
    {
      id: "es-u15l3",
      unit: 15,
      lesson: 3,
      title: "Cosas de casa",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Name the everyday objects you look for around the house: el reloj, la caja, la bolsa, el papel.",
      items: [
        { id: "es-u15l3-elreloj", type: "vocab", front: "el reloj", reading: "elreloj", meaning: "the clock", example: { jp: "El reloj del salón es muy viejo.", en: "The living room clock is very old." }, drill: { jp: "El reloj de mi abuelo", en: "My grandfather's clock" }, accept: ["watch", "clock", "wristwatch"], hint: "One word for both a clock on the wall and a watch on your wrist." },
        { id: "es-u15l3-lacaja", type: "vocab", front: "la caja", reading: "lacaja", meaning: "the box", example: { jp: "La caja está en la cocina.", en: "The box is in the kitchen." }, drill: { jp: "La caja está en el suelo", en: "The box is on the floor" }, accept: ["box", "case", "a container with a lid"], hint: "Feminine: la caja. It is also the till in a shop, so pagar en caja means to pay at the checkout." },
        { id: "es-u15l3-labolsa", type: "vocab", front: "la bolsa", reading: "labolsa", meaning: "the bag", example: { jp: "Compro una bolsa en la tienda.", en: "I buy a bag at the shop." }, drill: { jp: "La bolsa está en la silla", en: "The bag is on the chair" }, accept: ["bag", "carrier bag", "what you carry shopping in"], hint: "Feminine: la bolsa. A shopping bag — a handbag is un bolso, masculine, and la Bolsa is the stock exchange." },
        { id: "es-u15l3-elpapel", type: "vocab", front: "el papel", reading: "elpapel", meaning: "the paper", example: { jp: "Necesito papel para escribir.", en: "I need paper to write on." }, drill: { jp: "El papel está en la mesa", en: "The paper is on the table" }, accept: ["paper", "sheet of paper", "what you write on"], hint: "Masculine: el papel. Also a role — hacer un papel = to play a part. In the plural, papeles means documents." },
        { id: "es-u15l3-lafoto", type: "vocab", front: "la foto", reading: "lafoto", meaning: "the photo", example: { jp: "Hay una foto de María en el salón.", en: "There's a photo of María in the living room." }, drill: { jp: "Me gusta la foto de mi familia", en: "I like the photo of my family" }, accept: ["photo", "picture", "photograph"], hint: "Feminine even though it ends in -o — it's short for la fotografía." },
        { id: "es-u15l3-elmovil", type: "vocab", front: "el móvil", reading: "elmovil", meaning: "the mobile phone", example: { jp: "Mi móvil está en la mesa.", en: "My mobile is on the table." }, drill: { jp: "El móvil está en la cocina", en: "The mobile is in the kitchen" }, accept: ["mobile", "phone", "cell phone", "cellphone"], hint: "In Spain el móvil; across most of Latin America el celular. Both are just the adjective — \"the mobile (one)\"." },
      ],
    },
    {
      id: "es-u15l4",
      unit: 15,
      lesson: 4,
      title: "En el edificio",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Describe the building you live in: vivo en un piso, hay un jardín, hay una escalera en el edificio.",
      items: [
        { id: "es-u15l4-laluz", type: "vocab", front: "la luz", reading: "laluz", meaning: "the light", example: { jp: "No hay luz en la cocina.", en: "There's no light in the kitchen." }, drill: { jp: "La luz del salón", en: "The living room light" }, accept: ["light", "electricity", "brightness"], hint: "Feminine despite the -z: la luz, las luces. Also electricity, so no hay luz means the power is out." },
        { id: "es-u15l4-elsuelo", type: "vocab", front: "el suelo", reading: "elsuelo", meaning: "the floor", example: { jp: "La caja está en el suelo.", en: "The box is on the floor." }, drill: { jp: "El suelo de la cocina está limpio", en: "The kitchen floor is clean" }, accept: ["floor", "ground", "what you walk on indoors"], hint: "el suelo is the surface you stand on. In Spain el piso (below) is the storey or the whole flat; in Latin America piso is usually this same surface, so the two words overlap there." },
        { id: "es-u15l4-eljardin", type: "vocab", front: "el jardín", reading: "eljardin", meaning: "the garden", example: { jp: "Hay un jardín pequeño en la casa.", en: "The house has a small garden." }, drill: { jp: "El jardín es muy bonito", en: "The garden is very pretty" }, accept: ["garden", "yard", "green space by a house"], hint: "Masculine and accented: el jardín, plural los jardines where the accent disappears. A planted garden, not a yard." },
        { id: "es-u15l4-elpiso", type: "vocab", front: "el piso", reading: "elpiso", meaning: "the flat", example: { jp: "Vivo en un piso en Madrid.", en: "I live in a flat in Madrid." }, drill: { jp: "El piso es pequeño pero bonito", en: "The flat is small but pretty" }, accept: ["apartment", "floor", "storey", "story"], hint: "In Spain el piso is the apartment you live in. In Latin America that's el apartamento or el departamento, and piso there usually means the floor underfoot." },
        { id: "es-u15l4-eledificio", type: "vocab", front: "el edificio", reading: "eledificio", meaning: "the building", example: { jp: "El edificio es muy grande.", en: "The building is very big." }, drill: { jp: "El edificio es muy viejo", en: "The building is very old" }, accept: ["building", "block", "a structure with floors"], hint: "Masculine: el edificio. Any building with floors; a house is una casa and a block of flats un bloque de pisos." },
        { id: "es-u15l4-laescalera", type: "vocab", front: "la escalera", reading: "laescalera", meaning: "the stairs", example: { jp: "Hay una escalera en el edificio.", en: "There are stairs in the building." }, drill: { jp: "La escalera del edificio", en: "The building's stairs" }, accept: ["staircase", "stairway", "ladder"], hint: "Feminine, and the singular already covers a whole flight: la escalera. It also means a ladder." },
      ],
    },
  ],
};
