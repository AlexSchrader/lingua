// IT Unit 45 — Forme e materiali (slot: coverage-a2-6) — A2
// Coverage: what things are made of, their shape, and their size and weight.
// Materials are taught through di + material ("un tavolo di legno", "d'oro"),
// which is how Italian makes a material adjective — no -en ending as in English.
// Relies on u10 grande/piccolo/alto/basso/lungo (the dimension adjectives here
// extend them), u21 disegnare, u42 il marciapiede. Adjective fronts are
// masculine singular, so each drill's noun is masculine singular too.
// FREE: Como
export const IT_UNIT45 = {
  id: "it-u45",
  lang: "it",
  title: "Forme e materiali",
  order: 45,
  stage: "a2",
  lessons: [
    {
      id: "it-u45l1",
      unit: 45,
      lesson: 1,
      title: "Di che cos'è?",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Say what something is made of — wood, iron, glass, wool, cotton or gold — with di.",
      items: [
        { id: "it-u45l1-illegno", type: "vocab", front: "il legno", reading: "illegno", meaning: "wood", example: { jp: "Il tavolo della cucina è di legno.", en: "The kitchen table is made of wood." }, drill: { jp: "Il legno è caldo e naturale.", en: "Wood is warm and natural." }, accept: ["timber", "lumber", "piece of wood"], hint: "\"LEH-nyo\" — gn is ny. Di legno = wooden. A wood full of trees is il bosco." },
        { id: "it-u45l1-ilferro", type: "vocab", front: "il ferro", reading: "ilferro", meaning: "iron", example: { jp: "Il cancello di casa è di ferro.", en: "The gate of the house is made of iron." }, drill: { jp: "Il ferro è pesante.", en: "Iron is heavy." }, accept: ["iron metal", "clothes iron", "flat iron", "iron bar"], hint: "\"FER-ro\" — roll the rr. Also the clothes iron: il ferro da stiro (stirare = to iron)." },
        { id: "it-u45l1-ilvetro", type: "vocab", front: "il vetro", reading: "ilvetro", meaning: "glass", example: { jp: "Questa bottiglia è di vetro e quella è di plastica.", en: "This bottle is glass and that one is plastic." }, drill: { jp: "Il vetro della finestra è rotto.", en: "The window glass is broken." }, accept: ["pane", "window pane", "glazing", "sheet of glass"], hint: "\"VEH-tro\" — the material. A glass you drink from is il bicchiere." },
        { id: "it-u45l1-lalana", type: "vocab", front: "la lana", reading: "lalana", meaning: "wool", example: { jp: "D'inverno porto sempre un cappello di lana.", en: "In winter I always wear a woollen hat." }, drill: { jp: "La lana è calda.", en: "Wool is warm." }, accept: ["woollen", "woolen", "yarn", "sheep's wool"], hint: "\"LAH-na\" — feminine. Di lana = woollen: un maglione di lana, a wool jumper." },
        { id: "it-u45l1-ilcotone", type: "vocab", front: "il cotone", reading: "ilcotone", meaning: "cotton", example: { jp: "D'estate porto camicie di cotone.", en: "In summer I wear cotton shirts." }, drill: { jp: "Il cotone costa poco.", en: "Cotton is cheap." }, accept: ["cotton fabric", "cotton cloth", "cotton wool"], hint: "\"ko-TOH-neh\" — masculine, one t. Una maglietta di cotone = a cotton T-shirt." },
        { id: "it-u45l1-loro", type: "vocab", front: "l'oro", reading: "loro", meaning: "gold", example: { jp: "Mia nonna ha un orologio d'oro.", en: "My grandmother has a gold watch." }, drill: { jp: "L'oro costa sempre di più.", en: "Gold keeps getting more expensive." }, accept: ["golden", "pure gold", "gold metal"], hint: "\"LOH-ro\" — masculine: un anello d'oro. Written l'oro, it folds to the same letters as loro (they): the apostrophe tells them apart." },
      ],
    },
    {
      id: "it-u45l2",
      unit: 45,
      lesson: 2,
      title: "Pelle e seta",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Name more materials — silver, leather, plastic, metal, silk, marble — and describe things by what they're made of.",
      items: [
        { id: "it-u45l2-largento", type: "vocab", front: "l'argento", reading: "largento", meaning: "silver", example: { jp: "Il nonno mi ha dato una penna d'argento.", en: "Grandad gave me a silver pen." }, drill: { jp: "L'argento costa meno dell'oro.", en: "Silver costs less than gold." }, accept: ["silver metal", "sterling silver", "silverware"], hint: "\"ar-JEN-to\" — masculine: un anello d'argento. Argentina is named after it." },
        { id: "it-u45l2-lapelle", type: "vocab", front: "la pelle", reading: "lapelle", meaning: "leather", example: { jp: "Questa giacca di pelle è troppo cara.", en: "This leather jacket is too expensive." }, drill: { jp: "La pelle di queste scarpe è buona.", en: "The leather on these shoes is good." }, accept: ["skin", "hide", "leathers"], hint: "\"PEL-leh\" — held ll. Also skin, yours included. Una borsa di pelle = a leather bag. Feminine." },
        { id: "it-u45l2-laplastica", type: "vocab", front: "la plastica", reading: "laplastica", meaning: "plastic", example: { jp: "In casa ricicliamo la plastica, il vetro e la carta.", en: "At home we recycle plastic, glass and paper." }, drill: { jp: "Non usiamo più la plastica.", en: "We don't use plastic any more." }, accept: ["plastics", "plastic material", "PVC"], hint: "\"PLAS-tee-ka\" — stress on the FIRST syllable, and it is a feminine noun. Di plastica = made of plastic." },
        { id: "it-u45l2-ilmetallo", type: "vocab", front: "il metallo", reading: "ilmetallo", meaning: "metal", example: { jp: "Le sedie del giardino sono di metallo.", en: "The garden chairs are made of metal." }, drill: { jp: "Il metallo diventa caldo al sole.", en: "Metal gets hot in the sun." }, accept: ["metals", "metal material", "piece of metal"], hint: "\"meh-TAL-lo\" — held ll, stress on the second syllable. Di metallo = metal (as an adjective)." },
        { id: "it-u45l2-laseta", type: "vocab", front: "la seta", reading: "laseta", meaning: "silk", example: { jp: "Questa camicia di seta viene da Como.", en: "This silk shirt comes from Como." }, drill: { jp: "La seta è molto cara.", en: "Silk is very expensive." }, accept: ["silks", "silk fabric", "silk cloth"], hint: "\"SEH-ta\" — feminine. Como, on its lake, is the Italian silk capital." },
        { id: "it-u45l2-ilmarmo", type: "vocab", front: "il marmo", reading: "ilmarmo", meaning: "marble", example: { jp: "Il pavimento della chiesa è di marmo bianco.", en: "The church floor is white marble." }, drill: { jp: "Il marmo è freddo.", en: "Marble is cold." }, accept: ["marble stone", "marble slab", "Carrara marble"], hint: "\"MAR-mo\" — the white marble of Carrara built half of Rome and Florence. Di marmo = marble (as an adjective)." },
      ],
    },
    {
      id: "it-u45l3",
      unit: 45,
      lesson: 3,
      title: "Le forme",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Describe shapes — round, square, a circle, a line, a side — and ask what shape something is.",
      items: [
        { id: "it-u45l3-laforma", type: "vocab", front: "la forma", reading: "laforma", meaning: "shape", example: { jp: "Che forma ha il tavolo? È rotondo.", en: "What shape is the table? It's round." }, drill: { jp: "La forma di questo piatto è strana.", en: "The shape of this plate is strange." }, accept: ["form", "shapes", "figure"], hint: "\"FOR-ma\" — Italian asks what shape does it HAVE: che forma ha? Essere in forma = to be fit. A form to fill in is il modulo." },
        { id: "it-u45l3-rotondo", type: "vocab", front: "rotondo", reading: "rotondo", meaning: "round", example: { jp: "Preferisco un tavolo rotondo per la cucina.", en: "I prefer a round table for the kitchen." }, drill: { jp: "Il piatto è rotondo.", en: "The plate is round." }, accept: ["circular", "rounded", "round-shaped"], hint: "\"ro-TON-do\" — the same word as la rotonda, the roundabout. Agrees: una finestra rotonda." },
        { id: "it-u45l3-quadrato", type: "vocab", front: "quadrato", reading: "quadrato", meaning: "square-shaped", example: { jp: "La finestra è quadrata e molto grande.", en: "The window is square and very big." }, drill: { jp: "Il tavolo è quadrato.", en: "The table is square." }, accept: ["square", "squared", "four-sided"], hint: "\"kwa-DRAH-to\" — also the noun: un quadrato = a square. A town square is la piazza." },
        { id: "it-u45l3-ilcerchio", type: "vocab", front: "il cerchio", reading: "ilcerchio", meaning: "circle", example: { jp: "I bambini giocano in cerchio nel parco.", en: "The children play in a circle in the park." }, drill: { jp: "Il cerchio è perfetto.", en: "The circle is perfect." }, accept: ["ring", "circles", "round shape"], hint: "\"CHER-kyo\" — the first c is soft (ce), the second hard (chi). In cerchio = in a circle." },
        { id: "it-u45l3-lalinea", type: "vocab", front: "la linea", reading: "lalinea", meaning: "line", example: { jp: "La linea 3 della metropolitana va alla stazione.", en: "Underground line 3 goes to the station." }, drill: { jp: "Disegno la linea con la penna.", en: "I draw the line with the pen." }, accept: ["lines", "stroke", "route", "phone line"], hint: "\"LEE-neh-a\" — stress on the FIRST syllable. Also a bus or metro line, and the phone line: è caduta la linea = I got cut off." },
        { id: "it-u45l3-illato", type: "vocab", front: "il lato", reading: "illato", meaning: "side", example: { jp: "Il quadrato ha quattro lati uguali.", en: "A square has four equal sides." }, drill: { jp: "Il lato del tavolo è lungo.", en: "The side of the table is long." }, accept: ["edge", "sides", "flank", "aspect"], hint: "\"LAH-toh\" — a side of a shape, a road or a question: dall'altro lato della strada = on the other side of the street." },
      ],
    },
    {
      id: "it-u45l4",
      unit: 45,
      lesson: 4,
      title: "Le misure",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Describe size and weight — wide, narrow, thin, heavy, light, deep.",
      items: [
        { id: "it-u45l4-largo", type: "vocab", front: "largo", reading: "largo", meaning: "wide", example: { jp: "Questa strada è larga, ma c'è sempre traffico.", en: "This street is wide, but there's always traffic." }, drill: { jp: "Il fiume è largo.", en: "The river is wide." }, accept: ["broad", "loose", "spacious", "loose-fitting"], hint: "\"LAR-go\" — false friend: wide, not large (that is grande). Clothes that are larghi are loose." },
        { id: "it-u45l4-stretto", type: "vocab", front: "stretto", reading: "stretto", meaning: "narrow", example: { jp: "A Venezia le strade sono molto strette.", en: "In Venice the streets are very narrow." }, drill: { jp: "Il marciapiede è troppo stretto.", en: "The pavement is too narrow." }, accept: ["tight", "cramped", "tight-fitting", "close"], hint: "\"STRET-toh\" — held tt. Also tight: queste scarpe sono strette. Lo stretto di Messina = the Strait of Messina." },
        { id: "it-u45l4-sottile", type: "vocab", front: "sottile", reading: "sottile", meaning: "thin", example: { jp: "Il vetro di questa finestra è troppo sottile.", en: "The glass in this window is too thin." }, drill: { jp: "Il quaderno è molto sottile.", en: "The notebook is very thin." }, accept: ["slim", "slender", "fine", "delicate"], hint: "\"sot-TEE-leh\" — for things: un libro sottile, una fetta sottile. A thin person is magro." },
        { id: "it-u45l4-pesante", type: "vocab", front: "pesante", reading: "pesante", meaning: "heavy", example: { jp: "La valigia è così pesante che non posso portarla.", en: "The suitcase is so heavy that I can't carry it." }, drill: { jp: "Il pacco è molto pesante.", en: "The parcel is very heavy." }, accept: ["weighty", "hefty", "heavyweight", "burdensome"], hint: "\"peh-SAN-teh\" — from il peso, weight. Also heavy food: una cena pesante." },
        { id: "it-u45l4-leggero", type: "vocab", front: "leggero", reading: "leggero", meaning: "lightweight", example: { jp: "Questa bicicletta è leggera, quindi la porto su per le scale.", en: "This bike is light, so I carry it up the stairs." }, drill: { jp: "Il cappotto è leggero ma caldo.", en: "The coat is light but warm." }, accept: ["light", "not heavy", "featherweight"], hint: "\"led-JEH-ro\" — held soft gg. Also light food or clothes: una giacca leggera. Light you see by is la luce." },
        { id: "it-u45l4-profondo", type: "vocab", front: "profondo", reading: "profondo", meaning: "deep", example: { jp: "Qui il mare è profondo, quindi i bambini restano vicino alla spiaggia.", en: "The sea is deep here, so the children stay near the beach." }, drill: { jp: "Il lago è molto profondo.", en: "The lake is very deep." }, accept: ["profound", "very deep", "far down"], hint: "\"pro-FON-do\" — also profound: un pensiero profondo. Quanto è profondo? = How deep is it?" },
      ],
    },
  ],
};
