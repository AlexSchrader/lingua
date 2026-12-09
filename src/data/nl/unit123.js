// NL Unit 123 — Maat en vorm ("Size and shape") — B2
// Slot u123: dimensions, measuring, shapes, surfaces and edges.
// Already carded and used freely: de lengte (u43), rond (u45), de maat (u15),
// meten, het gewicht, de hoek (u45), het midden (u45), vlak (u49), dik, dun, hoog,
// laag, recht — and breed, smal, diep, de hoogte, de vorm, de lijn, vierkant and
// de cirkel, which moved to A1/A2 in the 2026-12-08 path fix; their slots took
// de verhouding, evenredig, de doorsnede, steil, de bol, de kubus, de straal and
// symmetrisch.
// Refills: de afmeting, de afstand, het formaat, de grootte, de driehoek,
// de rechthoek, hol, scherp, de rand, de omtrek, krom.
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT123 = {
  id: "nl-u123",
  lang: "nl",
  title: "Maat en vorm",
  order: 123,
  stage: "b2",
  lessons: [
    {
      id: "nl-u123l1",
      unit: 123,
      lesson: 1,
      title: "Width, depth and proportion",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Describe how wide and deep something is, how steep a slope is, and how one size relates to another.",
      items: [
        { id: "nl-u123l1-breedte", type: "vocab", front: "de breedte", reading: "debreedte", meaning: "width", example: { jp: "Meet eerst de breedte van de kamer, anders past de nieuwe kast er straks niet in.", en: "Measure the width of the room first, otherwise the new cupboard won't fit in later." }, accept: ["breadth", "wideness", "how wide"], drill: { jp: "Wat is de breedte van de deur", en: "What is the width of the door" }, hint: "BRAYT-te. Plural: breedtes. From breed (wide) — like English wide → width. De breedtegraad = latitude." },
        { id: "nl-u123l1-verhouding", type: "vocab", front: "de verhouding", reading: "deverhouding", meaning: "ratio (proportion)", example: { jp: "In onze klas is de verhouding tussen jongens en meisjes ongeveer gelijk.", en: "In our class the ratio between boys and girls is about equal." }, accept: ["ratio", "proportion", "relation"], drill: { jp: "De verhouding is drie op één", en: "The ratio is three to one" }, hint: "ver-HOW-ding. Plural verhoudingen. A ratio, said with op: twee op één. in verhouding tot = in proportion to. Between people it means relationship: een goede verhouding met je baas." },
        { id: "nl-u123l1-diepte", type: "vocab", front: "de diepte", reading: "dediepte", meaning: "depth", example: { jp: "Door de diepte van het water durfden de kinderen niet van de boot te springen.", en: "Because of the depth of the water, the children didn't dare to jump off the boat." }, accept: ["deepness", "how deep", "depths"], drill: { jp: "De diepte is hier drie meter", en: "The depth here is three meters" }, hint: "DEEP-te. Plural: dieptes. From diep. In de diepte = down below. Figurative too: de diepte van een gesprek." },
        { id: "nl-u123l1-evenredig", type: "vocab", front: "evenredig", reading: "evenredig", meaning: "proportional", example: { jp: "De kosten stijgen niet evenredig met het aantal mensen: voor een groep van twintig betaal je niet twee keer zo veel als voor tien.", en: "The costs don't rise in proportion to the number of people: for a group of twenty you don't pay twice as much as for ten." }, accept: ["proportionate", "in proportion", "commensurate"], drill: { jp: "De belasting is evenredig met het inkomen", en: "The tax is proportional to the income" }, hint: "ay-ven-RAY-dukh, stress on RAY. -e form evenredige. evenredig met or aan = in proportion to; omgekeerd evenredig = inversely proportional. The noun is de evenredigheid." },
        { id: "nl-u123l1-doorsnede", type: "vocab", front: "de doorsnede", reading: "dedoorsnede", meaning: "diameter (cross-section)", example: { jp: "De oude boom bij de kerk heeft een doorsnede van bijna twee meter.", en: "The old tree by the church has a diameter of almost two meters." }, accept: ["diameter", "cross-section", "cross section", "section"], drill: { jp: "Wat is de doorsnede van de cirkel", en: "What is the diameter of the circle" }, hint: "DOHR-snay-de (door = through + snijden = to cut). Plural doorsneden or doorsnedes. Both the diameter of something round and a cross-section drawing. Not doorsnee, which means average: de doorsnee Nederlander." },
        { id: "nl-u123l1-steil", type: "vocab", front: "steil", reading: "steil", meaning: "steep (of a slope)", example: { jp: "Nederland is vrij vlak, maar in Limburg zijn sommige wegen zo steil dat veel mensen met hun fiets naar boven lopen.", en: "The Netherlands is fairly flat, but in Limburg some roads are so steep that many people walk their bikes up." }, accept: ["sheer", "precipitous", "very steep"], drill: { jp: "De trap naar de zolder is steil", en: "The stairs to the attic are steep" }, hint: "STAYL, ei = ay. -e form steile. Dutch stairs are famously steil: een steile trap. Also of hair: steil haar = straight hair. And of numbers: een steile stijging = a steep rise." },
      ],
    },
    {
      id: "nl-u123l2",
      unit: 123,
      lesson: 2,
      title: "Measuring and size",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Give the dimensions of something, say how far apart two places are, and talk about size, perimeter and extent.",
      items: [
        { id: "nl-u123l2-afmeting", type: "vocab", front: "de afmeting", reading: "deafmeting", meaning: "dimension (measurement)", example: { jp: "Geef me even de afmetingen van het bed, dan kijk ik of het in de slaapkamer past.", en: "Just give me the dimensions of the bed, then I'll see whether it fits in the bedroom." }, accept: ["dimensions", "measurements", "length and width"], drill: { jp: "De afmeting van het raam klopt niet", en: "The measurement of the window is wrong" }, hint: "AF-may-ting. Plural afmetingen — mostly used in the plural: length, width and height together. From afmeten (to measure off)." },
        { id: "nl-u123l2-afstand", type: "vocab", front: "de afstand", reading: "deafstand", meaning: "distance", example: { jp: "De afstand tussen mijn huis en het station is maar duizend meter, dus ik loop meestal.", en: "The distance between my house and the station is only a thousand meters, so I usually walk." }, accept: ["gap", "range", "separation"], drill: { jp: "De afstand is te groot", en: "The distance is too great" }, hint: "AF-stant — final d = t. Plural: afstanden. Afstand houden = to keep your distance. Op afstand = at a distance, remote." },
        { id: "nl-u123l2-formaat", type: "vocab", front: "het formaat", reading: "hetformaat", meaning: "format (standard size)", example: { jp: "Een koffer van dit formaat mag je gratis mee in het vliegtuig nemen, maar een grotere niet.", en: "You can take a suitcase of this size into the plane for free, but not a bigger one." }, accept: ["standard size", "proportions", "dimensions (format)"], drill: { jp: "Het formaat is te groot", en: "The size is too big" }, hint: "for-MAAT — stress on the end. A het-word; plural formaten. Size by a standard: A4-formaat, een foto op klein formaat. Van formaat = substantial." },
        { id: "nl-u123l2-omtrek", type: "vocab", front: "de omtrek", reading: "deomtrek", meaning: "circumference (perimeter)", example: { jp: "De omtrek van de tuin is veertig meter, dus we hebben genoeg hout nodig voor alle kanten.", en: "The perimeter of the garden is forty meters, so we need enough wood for all the sides." }, accept: ["perimeter", "circumference", "surrounding area"], drill: { jp: "Wat is de omtrek van de cirkel", en: "What is the circumference of the circle" }, hint: "OM-trek. Plural: omtrekken. Also the area around a place: in de omtrek van Utrecht = around Utrecht." },
        { id: "nl-u123l2-omvang", type: "vocab", front: "de omvang", reading: "deomvang", meaning: "extent (scale)", example: { jp: "Pas na een paar dagen werd duidelijk hoe groot de omvang van de schade was.", en: "Only after a few days did it become clear how great the extent of the damage was." }, accept: ["extent", "magnitude", "scope"], drill: { jp: "De omvang van het probleem is groot", en: "The scale of the problem is big" }, hint: "OM-vang. No plural in use. For size in the abstract: de omvang van een probleem, van een ramp. Omvangrijk = extensive." },
        { id: "nl-u123l2-grootte", type: "vocab", front: "de grootte", reading: "degrootte", meaning: "size (how big)", example: { jp: "De grootte van een huis zegt niet alles: licht en rust zijn minstens zo belangrijk.", en: "The size of a house doesn't tell you everything: light and quiet are at least as important." }, accept: ["size", "bigness", "largeness"], drill: { jp: "De grootte van de kamer is prima", en: "The size of the room is fine" }, hint: "KHROHT-te. No plural. From groot. For clothes and shoes say de maat (u15). Ter grootte van = the size of." },
      ],
    },
    {
      id: "nl-u123l3",
      unit: 123,
      lesson: 3,
      title: "Shapes and solids",
      cefr: "B2",
      dominantMode: "produce",
      canDo: "Name shapes and solids — a triangle, a rectangle, a sphere, a cube — give a radius, and say whether something is symmetrical.",
      items: [
        { id: "nl-u123l3-bol", type: "vocab", front: "de bol", reading: "debol", meaning: "sphere (ball shape)", example: { jp: "Een sinaasappel is bijna een bol, maar een ei heeft een heel andere vorm.", en: "An orange is almost a sphere, but an egg has quite a different shape." }, accept: ["sphere", "globe", "orb", "spheres"], drill: { jp: "De bol is helemaal rond", en: "The sphere is completely round" }, hint: "BOL, short o. Plural bollen. A ball shape — and in the Netherlands also the flower bulb: de tulpenbol, de bollenvelden in spring." },
        { id: "nl-u123l3-kubus", type: "vocab", front: "de kubus", reading: "dekubus", meaning: "cube", example: { jp: "Het nieuwe museum is één grote kubus van glas, en je ziet het al van ver.", en: "The new museum is one big glass cube, and you can see it from far away." }, accept: ["cubes", "cube shape", "hexahedron"], drill: { jp: "De kubus heeft zes gelijke kanten", en: "The cube has six equal sides" }, hint: "KUU-bus, uu as in u1. Plural kubussen. Maths and design; in everyday speech a small cube is een blokje: een ijsblokje = an ice cube." },
        { id: "nl-u123l3-straal", type: "vocab", front: "de straal", reading: "destraal", meaning: "radius (also: ray, beam)", example: { jp: "Er is binnen een straal van tien kilometer geen supermarkt, dus ze doen één keer per week grote boodschappen.", en: "There's no supermarket within a radius of ten kilometers, so they do a big shop once a week." }, accept: ["radius", "ray", "beam", "jet (of water)"], drill: { jp: "De straal is de helft van de doorsnede", en: "The radius is half the diameter" }, hint: "STRAAL, long aa. Plural stralen. Half the diameter of a circle — and anything that shoots out in a straight line: een zonnestraal (sunbeam), een straal water (a jet of water)." },
        { id: "nl-u123l3-driehoek", type: "vocab", front: "de driehoek", reading: "dedriehoek", meaning: "triangle", example: { jp: "Het bord voor gevaar langs de weg heeft de vorm van een driehoek met een rode rand.", en: "The road sign for danger has the shape of a triangle with a red edge." }, accept: ["three-sided shape", "trigon", "triangle shape"], drill: { jp: "De driehoek heeft drie hoeken", en: "The triangle has three corners" }, hint: "DREE-hook — oe = oo. drie + de hoek (corner, u45). Plural: driehoeken. Also the warning triangle you keep in the car." },
        { id: "nl-u123l3-rechthoek", type: "vocab", front: "de rechthoek", reading: "derechthoek", meaning: "rectangle", example: { jp: "Een normaal raam is een rechthoek, maar in deze oude kerk zijn de ramen rond.", en: "An ordinary window is a rectangle, but in this old church the windows are round." }, accept: ["oblong", "rectangular shape", "right-angled shape"], drill: { jp: "De rechthoek is twee keer zo lang", en: "The rectangle is twice as long" }, hint: "REKHT-hook. recht (straight, right) + de hoek: four right angles. Plural: rechthoeken. Rechthoekig = rectangular." },
        { id: "nl-u123l3-symmetrisch", type: "vocab", front: "symmetrisch", reading: "symmetrisch", meaning: "symmetrical", example: { jp: "Het gezicht van een mens is nooit helemaal symmetrisch, en dat maakt het juist interessant.", en: "A human face is never completely symmetrical, and that's exactly what makes it interesting." }, accept: ["symmetric", "balanced", "mirror-image"], drill: { jp: "Het gebouw is helemaal symmetrisch", en: "The building is completely symmetrical" }, hint: "sim-MAY-trees, stress on MAY. -e form symmetrische. The noun is de symmetrie; the opposite is asymmetrisch." },
      ],
    },
    {
      id: "nl-u123l4",
      unit: 123,
      lesson: 4,
      title: "Surfaces, edges and contents",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Describe a surface, an edge and what something holds: sharp, hollow, crooked, the contents of a bottle.",
      items: [
        { id: "nl-u123l4-oppervlak", type: "vocab", front: "het oppervlak", reading: "hetoppervlak", meaning: "surface", example: { jp: "Het oppervlak van het meer was helemaal stil, omdat er geen wind stond.", en: "The surface of the lake was completely still, because there was no wind." }, accept: ["outer layer", "exterior", "top layer"], drill: { jp: "Het oppervlak van de maan is grijs", en: "The surface of the moon is gray" }, hint: "OP-per-vlak. A het-word; plural oppervlakken. The surface itself; de oppervlakte = the area in square meters. Oppervlakkig = superficial." },
        { id: "nl-u123l4-inhoud", type: "vocab", front: "de inhoud", reading: "deinhoud", meaning: "contents (capacity)", example: { jp: "De inhoud van de fles is twee liter, genoeg voor de hele dag.", en: "The bottle holds two liters, enough for the whole day." }, accept: ["content", "capacity", "volume (capacity)"], drill: { jp: "De inhoud van de tas is nat", en: "The contents of the bag are wet" }, hint: "IN-howt — ou = ow, final d = t. No plural in use. Both what is inside (de inhoud van een brief) and how much fits in. De inhoudsopgave = table of contents." },
        { id: "nl-u123l4-hol", type: "vocab", front: "hol", reading: "hol", meaning: "hollow", example: { jp: "Deze oude boom is van binnen hol, dus er wonen veel kleine dieren in.", en: "This old tree is hollow inside, so lots of small animals live in it." }, accept: ["empty inside", "concave", "sunken"], drill: { jp: "Die muur klinkt hol", en: "That wall sounds hollow" }, hint: "HOL, short o. -e form: een holle boom (double l). Also a noun: het hol = den, burrow. Holle woorden = hollow, empty words." },
        { id: "nl-u123l4-scherp", type: "vocab", front: "scherp", reading: "scherp", meaning: "sharp", example: { jp: "Dit mes is zo scherp dat je er heel makkelijk tomaten mee snijdt.", en: "This knife is so sharp that you can cut tomatoes with it really easily." }, accept: ["keen", "pointed", "cutting"], drill: { jp: "Het mes is erg scherp", en: "The knife is very sharp" }, hint: "SKHERP — sch = s + the throat sound (u1). -e form: de scherpe kant. Figurative too: een scherpe opmerking, scherpe prijzen (keen prices)." },
        { id: "nl-u123l4-rand", type: "vocab", front: "de rand", reading: "derand", meaning: "edge (rim)", example: { jp: "Zet het glas niet zo dicht bij de rand van de tafel, anders valt het.", en: "Don't put the glass so close to the edge of the table, or it'll fall." }, accept: ["edge", "rim", "brink"], drill: { jp: "Ze zit op de rand van het bed", en: "She is sitting on the edge of the bed" }, hint: "RANT — final d = t. Plural: randen. The edge of a table, the rim of a cup. Aan de rand van de stad = on the edge of town." },
        { id: "nl-u123l4-krom", type: "vocab", front: "krom", reading: "krom", meaning: "crooked (bent)", example: { jp: "De oude man liep een beetje krom, maar hij wandelde nog elke dag naar het dorp.", en: "The old man walked a little bent over, but he still walked to the village every day." }, accept: ["crooked", "bent", "curved"], drill: { jp: "Die spijker is helemaal krom", en: "That nail is completely bent" }, hint: "KROM, short o. -e form: een kromme lijn (double m). Also of language: krom Nederlands = clumsy, ungrammatical Dutch." },
      ],
    },
  ],
};
