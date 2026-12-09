// IT Unit 34 — Natura e scienza (slot: science) — A2
// Climate and weather beyond u8's sole/pioggia/neve, the environment (pollution,
// recycling, energy, waste), the Earth and space, and science itself. Relies on
// u26's nature nouns (il cielo, la terra, il bosco) and u13 modals for the verb
// drills. Hooks flagged: il clima and il pianeta are masculine despite the -a;
// lo spazio is both outer space and room. Weather verbs (piove, nevica) are left
// for the A2 drill units.
// FREE: Marte, Colombo, America
// lang/unit/lesson are stamped in src/data/index.js.
export const IT_UNIT34 = {
  id: "it-u34",
  lang: "it",
  title: "Natura e scienza",
  order: 34,
  stage: "a2",
  lessons: [
    // Lesson 1: weather beyond sun and rain.
    {
      id: "it-u34l1",
      unit: 34,
      lesson: 1,
      title: "Il clima",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Talk about climate and the weather in more detail — temperature, wind, clouds, storms and fog.",
      items: [
        { id: "it-u34l1-ilclima", type: "vocab", front: "il clima", reading: "ilclima", meaning: "climate", example: { jp: "Il clima in Sicilia è caldo anche in autunno.", en: "The climate in Sicily is warm even in autumn." }, drill: { jp: "Il clima di Milano è freddo.", en: "Milan's climate is cold." }, accept: ["weather pattern", "climatic conditions", "prevailing weather"], hint: "\"KLEE-ma\" — MASCULINE despite the -a: il clima, i climi. Il tempo is today's weather; il clima is the pattern over years." },
        { id: "it-u34l1-latemperatura", type: "vocab", front: "la temperatura", reading: "latemperatura", meaning: "temperature", example: { jp: "In montagna la temperatura scende molto di notte.", en: "In the mountains the temperature drops a lot at night." }, drill: { jp: "La temperatura è troppo alta.", en: "The temperature is too high." }, accept: ["temp", "degrees", "how hot it is"], hint: "\"tem-peh-ra-TOO-ra\" — stress on TOO. Feminine. Ho la temperatura = I've got a temperature." },
        { id: "it-u34l1-ilvento", type: "vocab", front: "il vento", reading: "ilvento", meaning: "wind", example: { jp: "Oggi c'è molto vento e fa freddo.", en: "It's very windy today and it's cold." }, drill: { jp: "Il vento è molto forte.", en: "The wind is very strong." }, accept: ["breeze", "gale", "gust"], hint: "\"VEN-to\" — masculine. It's windy = c'è vento, or tira vento." },
        { id: "it-u34l1-lanuvola", type: "vocab", front: "la nuvola", reading: "lanuvola", meaning: "cloud", example: { jp: "Il cielo è pieno di nuvole nere: arriva la pioggia.", en: "The sky is full of black clouds: the rain is coming." }, drill: { jp: "La nuvola è bianca e grande.", en: "The cloud is white and big." }, accept: ["clouds", "storm cloud", "rain cloud"], hint: "\"NOO-vo-la\" — stress on the FIRST syllable. Feminine. Nuvoloso = cloudy." },
        { id: "it-u34l1-iltemporale", type: "vocab", front: "il temporale", reading: "iltemporale", meaning: "storm", example: { jp: "Durante il temporale siamo restati a casa.", en: "During the storm we stayed at home." }, drill: { jp: "Il temporale arriva stasera.", en: "The storm is coming tonight." }, accept: ["thunderstorm", "tempest", "downpour"], hint: "\"tem-po-RAH-leh\" — masculine. A thunderstorm with rain; a storm at sea is la tempesta." },
        { id: "it-u34l1-lanebbia", type: "vocab", front: "la nebbia", reading: "lanebbia", meaning: "fog", example: { jp: "C'è nebbia e non vedo la strada.", en: "It's foggy and I can't see the road." }, drill: { jp: "La nebbia arriva la mattina.", en: "The fog comes in the morning." }, accept: ["mist", "haze", "murk"], hint: "\"NEB-bya\" — held bb. Feminine. The Po valley fog around Milan in November is famous." },
      ],
    },
    // Lesson 2: the environment.
    {
      id: "it-u34l2",
      unit: 34,
      lesson: 2,
      title: "L'ambiente",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Talk about the environment — pollution, energy and waste — and what we do to recycle and protect it.",
      items: [
        { id: "it-u34l2-lambiente", type: "vocab", front: "l'ambiente", reading: "lambiente", meaning: "environment", example: { jp: "Andare in bicicletta fa bene all'ambiente.", en: "Cycling is good for the environment." }, drill: { jp: "L'ambiente è molto importante.", en: "The environment is very important." }, accept: ["surroundings", "setting", "natural environment"], hint: "\"am-BYEN-teh\" — masculine: un ambiente. Also the feel of a place: un ambiente tranquillo." },
        { id: "it-u34l2-linquinamento", type: "vocab", front: "l'inquinamento", reading: "linquinamento", meaning: "pollution", example: { jp: "In città l'inquinamento è un grande problema.", en: "In the city pollution is a big problem." }, drill: { jp: "L'inquinamento fa male ai bambini.", en: "Pollution is bad for children." }, accept: ["contamination", "smog", "dirty air"], hint: "\"een-kwee-na-MEN-to\" — qu is kw. Masculine: un inquinamento. From inquinare, to pollute." },
        { id: "it-u34l2-riciclare", type: "vocab", front: "riciclare", reading: "riciclare", meaning: "to recycle", example: { jp: "Nel nostro quartiere ricicliamo le bottiglie e la carta.", en: "In our neighbourhood we recycle bottles and paper." }, drill: { jp: "Dobbiamo riciclare di più.", en: "We must recycle more." }, accept: ["reuse", "sort the rubbish", "process waste"], hint: "\"ree-chee-KLAH-reh\" — the first c is soft (chee), the second hard (kla). Regular -are." },
        { id: "it-u34l2-lenergia", type: "vocab", front: "l'energia", reading: "lenergia", meaning: "energy", example: { jp: "Il sole e il vento danno energia pulita.", en: "The sun and the wind give clean energy." }, drill: { jp: "L'energia costa troppo.", en: "Energy costs too much." }, accept: ["power", "electricity", "strength"], hint: "\"eh-ner-JEE-a\" — stress on JEE. Feminine: un'energia. Your own energy too: non ho energia oggi." },
        { id: "it-u34l2-ilrifiuto", type: "vocab", front: "il rifiuto", reading: "ilrifiuto", meaning: "waste", example: { jp: "Non lasciare i rifiuti sulla spiaggia!", en: "Don't leave rubbish on the beach!" }, drill: { jp: "Il rifiuto di carta è facile da riciclare.", en: "Paper waste is easy to recycle." }, accept: ["rubbish", "garbage", "refuse"], hint: "\"ree-FYOO-to\" — usually plural, i rifiuti = the rubbish. From rifiutare (to refuse), so it is also a refusal." },
        { id: "it-u34l2-proteggere", type: "vocab", front: "proteggere", reading: "proteggere", meaning: "to protect", example: { jp: "La legge protegge gli animali del bosco.", en: "The law protects the animals of the forest." }, drill: { jp: "Dobbiamo proteggere l'ambiente.", en: "We must protect the environment." }, accept: ["defend", "guard", "shield"], hint: "\"pro-TED-jeh-re\" — stress on TED, held gg. Irregular past: ho protetto." },
      ],
    },
    // Lesson 3: the Earth and space.
    {
      id: "it-u34l3",
      unit: 34,
      lesson: 3,
      title: "La Terra e lo spazio",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Talk about the world and the sky above it — planets, the moon, the stars, space and the air.",
      items: [
        { id: "it-u34l3-ilpianeta", type: "vocab", front: "il pianeta", reading: "ilpianeta", meaning: "planet", example: { jp: "La Terra è il nostro pianeta: dobbiamo proteggerlo.", en: "The Earth is our planet: we must protect it." }, drill: { jp: "Marte è il pianeta rosso.", en: "Mars is the red planet." }, accept: ["globe", "heavenly body", "celestial body"], hint: "\"pya-NEH-ta\" — MASCULINE despite the -a: il pianeta, i pianeti." },
        { id: "it-u34l3-laluna", type: "vocab", front: "la luna", reading: "laluna", meaning: "moon", example: { jp: "Stasera la luna è piena e bellissima.", en: "Tonight the moon is full and beautiful." }, drill: { jp: "Guardo la luna dal balcone.", en: "I look at the moon from the balcony." }, accept: ["moonlight", "full moon", "crescent"], hint: "\"LOO-na\" — feminine. Luna di miele = honeymoon." },
        { id: "it-u34l3-lastella", type: "vocab", front: "la stella", reading: "lastella", meaning: "star", example: { jp: "In campagna di notte vediamo molte stelle.", en: "In the countryside at night we see lots of stars." }, drill: { jp: "La stella è molto lontana.", en: "The star is very far away." }, accept: ["celebrity", "star in the sky", "shining star"], hint: "\"STEL-la\" — held ll. Also a celebrity: una stella del cinema. Un albergo a cinque stelle = a five-star hotel." },
        { id: "it-u34l3-ilmondo", type: "vocab", front: "il mondo", reading: "ilmondo", meaning: "world", example: { jp: "Voglio viaggiare in tutto il mondo.", en: "I want to travel all over the world." }, drill: { jp: "Il mondo è piccolo.", en: "It's a small world." }, accept: ["earth", "globe", "planet earth"], hint: "\"MON-do\" — masculine. Tutto il mondo = the whole world, or everybody." },
        { id: "it-u34l3-lospazio", type: "vocab", front: "lo spazio", reading: "lospazio", meaning: "space", example: { jp: "Non c'è spazio in valigia per le scarpe.", en: "There's no room in the suitcase for the shoes." }, drill: { jp: "Lo spazio è enorme e vuoto.", en: "Space is enormous and empty." }, accept: ["room", "outer space", "place"], hint: "\"SPAH-tsyo\" — lo, because of s + consonant. Outer space AND room to fit things." },
        { id: "it-u34l3-laria", type: "vocab", front: "l'aria", reading: "laria", meaning: "air", example: { jp: "Apri la finestra: qui non c'è aria!", en: "Open the window: there's no air in here!" }, drill: { jp: "L'aria è pulita in montagna.", en: "The air is clean in the mountains." }, accept: ["atmosphere", "fresh air", "tune"], hint: "\"AH-rya\" — stress on the first syllable. Feminine: un'aria. Also a look or a tune: ha l'aria stanca = he looks tired." },
      ],
    },
    // Lesson 4: science and discoveries.
    {
      id: "it-u34l4",
      unit: 34,
      lesson: 4,
      title: "La scienza",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Talk about science — scientists, experiments, discoveries — and about fire and ice.",
      items: [
        { id: "it-u34l4-lascienza", type: "vocab", front: "la scienza", reading: "lascienza", meaning: "science", example: { jp: "Mio figlio ama la scienza e vuole fare il medico.", en: "My son loves science and wants to be a doctor." }, drill: { jp: "La scienza è molto interessante.", en: "Science is very interesting." }, accept: ["natural science", "scientific study", "sciences"], hint: "\"SHEN-tsa\" — sci before e is sh, and the i is silent. Feminine. At school the subject is plural: scienze." },
        { id: "it-u34l4-loscienziato", type: "vocab", front: "lo scienziato", reading: "loscienziato", meaning: "scientist", example: { jp: "Lo scienziato lavora all'università da vent'anni.", en: "The scientist has worked at the university for twenty years." }, drill: { jp: "Lo scienziato è molto famoso.", en: "The scientist is very famous." }, accept: ["researcher", "man of science", "scientific researcher"], hint: "\"shen-TSYAH-to\" — lo, because of sc. Feminine: la scienziata. Da + time with the present = has been doing it for." },
        { id: "it-u34l4-lesperimento", type: "vocab", front: "l'esperimento", reading: "lesperimento", meaning: "experiment", example: { jp: "Gli studenti hanno fatto un esperimento con il ghiaccio e il fuoco.", en: "The students did an experiment with ice and fire." }, drill: { jp: "L'esperimento è andato bene.", en: "The experiment went well." }, accept: ["test", "trial", "lab test"], hint: "\"es-peh-ree-MEN-to\" — masculine: un esperimento. You fare an experiment." },
        { id: "it-u34l4-scoprire", type: "vocab", front: "scoprire", reading: "scoprire", meaning: "to discover", example: { jp: "Colombo ha scoperto l'America nel 1492.", en: "Columbus discovered America in 1492." }, drill: { jp: "Voglio scoprire tutto il mondo.", en: "I want to discover the whole world." }, accept: ["find out", "uncover", "come across"], hint: "\"sko-PREE-re\" — s- + coprire (to cover): un-cover. Irregular past: ho scoperto." },
        { id: "it-u34l4-ilfuoco", type: "vocab", front: "il fuoco", reading: "ilfuoco", meaning: "fire", example: { jp: "Abbiamo cucinato la carne sul fuoco in giardino.", en: "We cooked the meat on the fire in the garden." }, drill: { jp: "Il fuoco è molto caldo.", en: "The fire is very hot." }, accept: ["flame", "blaze", "bonfire"], hint: "\"FWOH-ko\" — masculine, plural fuochi. A fire that burns a building down is un incendio." },
        { id: "it-u34l4-ilghiaccio", type: "vocab", front: "il ghiaccio", reading: "ilghiaccio", meaning: "ice", example: { jp: "D'inverno c'è ghiaccio sul lago e i bambini giocano.", en: "In winter there's ice on the lake and the children play." }, drill: { jp: "Metto il ghiaccio nell'acqua.", en: "I put the ice in the water." }, accept: ["ice cube", "frozen water", "sheet of ice"], hint: "\"GYAHT-cho\" — gh keeps the g hard, held cc. Not il gelato (ice cream): un caffè con ghiaccio is an iced coffee." },
      ],
    },
  ],
};
