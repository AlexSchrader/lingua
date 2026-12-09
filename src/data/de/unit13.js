// DE Unit 13 — Nominativ und Akkusativ (slot: grammar-2) — A1
// Block 2 (u8–u14). Conventions: see de/unit1.js.
// THE CASE SYSTEM STARTS HERE, and block 1 deliberately kept everything before it in
// the nominative so that der/den/dem would not arrive looking like three unrelated
// words. Where u1–u7 needed an object at all they used a neuter or feminine noun,
// whose accusative is identical to the nominative — so nothing leaked in early.
// The one fact this unit exists to deliver: ONLY THE MASCULINE CHANGES. der → den,
// ein → einen, mein → meinen. die, das and the plural look exactly as they did.
// Owns: den/einen and their possessive and negative cousins (l1), the accusative
// pronouns (l2), the accusative-only prepositions (l3), and the two-way prepositions
// used with motion — wohin? (l4).
// Block 1 taught ein (u5l1) and mein/dein (u4l4) in their NOMINATIVE forms only and
// left the accusative endings to this unit; einen, meinen, deinen are therefore new
// fronts by design, not duplicates. The same applies to the dative forms in u14.
// The remaining three two-way prepositions — über, unter, zwischen — are in u14,
// where they arrive alongside the dative and the wo/wohin contrast can finally be
// stated in full. u14 also teaches the contractions im and am.
export const DE_UNIT13 = {
  id: "de-u13",
  lang: "de",
  title: "Nominativ und Akkusativ",
  order: 13,
  stage: "a1",
  lessons: [
    {
      id: "de-u13l1",
      unit: 13,
      lesson: 1,
      title: "Der Akkusativ: den und einen",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Use a masculine noun as the object of a sentence, changing der to den and ein to einen.",
      items: [
        { id: "de-u13l1-den", type: "vocab", front: "den", reading: "den", meaning: "object form of der", example: { jp: "Ich suche den Weg.", en: "I am looking for the way." }, drill: { jp: "Wir suchen den Bahnhof", en: "We are looking for the station" }, accept: ["the", "the (accusative)", "the (object)", "the accusative form of der"], hint: "der becomes den when the noun is the OBJECT. Der Weg ist lang, but Ich suche den Weg. Only the masculine does this — die and das never change." },
        { id: "de-u13l1-einen", type: "vocab", front: "einen", reading: "einen", meaning: "object form of ein", example: { jp: "Ich suche einen Park.", en: "I am looking for a park." }, drill: { jp: "Wir haben einen Sohn", en: "We have a son" }, accept: ["a", "an", "a (accusative)", "one"], hint: "ein (u5) does exactly what der does: ein Park ist schön, but Ich suche einen Park. Feminine eine and neuter ein stay as they are." },
        { id: "de-u13l1-keinen", type: "vocab", front: "keinen", reading: "keinen", meaning: "object form of kein", example: { jp: "Ich habe keinen Hunger.", en: "I am not hungry." }, drill: { jp: "Ich habe keinen Durst", en: "I am not thirsty" }, accept: ["no", "not a", "not any"], hint: "kein (u12) takes the same endings as ein, so it makes keinen the same way. Ich habe keinen Hunger is the everyday way to say you are not hungry." },
        { id: "de-u13l1-meinen", type: "vocab", front: "meinen", reading: "meinen", meaning: "object form of mein", example: { jp: "Ich suche meinen Bruder.", en: "I am looking for my brother." }, drill: { jp: "Ich finde meinen Vater nicht", en: "I cannot find my father" }, accept: ["my", "my (accusative)", "my as an object"], hint: "mein (u4) joins the same club: mein Bruder ist hier, but Ich suche meinen Bruder. Once you know ein → einen, every one of these follows." },
        { id: "de-u13l1-deinen", type: "vocab", front: "deinen", reading: "deinen", meaning: "object form of dein", example: { jp: "Ich suche deinen Freund.", en: "I am looking for your friend." }, drill: { jp: "Ich suche deinen Onkel", en: "I am looking for your uncle" }, accept: ["your", "your (accusative)", "your as an object"], hint: "dein (u4) behaves identically. The pattern is now five words wide — den, einen, keinen, meinen, deinen — and it is one single rule." },
        { id: "de-u13l1-wen", type: "vocab", front: "wen", reading: "wen", meaning: "whom — object", example: { jp: "Wen suchst du?", en: "Whom are you looking for?" }, drill: { jp: "Wen suchen wir heute", en: "Whom are we looking for today" }, accept: ["whom", "who", "whom as the object"], hint: "wer (u12) is the subject, wen is the object — exactly the who/whom split English is losing. Wer sucht dich? against Wen suchst du?" },
      ],
    },
    {
      id: "de-u13l2",
      unit: 13,
      lesson: 2,
      title: "Pronomen im Akkusativ",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Say me, you, him and us as the object of a sentence, and say that something exists.",
      items: [
        { id: "de-u13l2-mich", type: "vocab", front: "mich", reading: "mich", meaning: "me — object", example: { jp: "Du findest mich hier.", en: "You will find me here." }, drill: { jp: "Er findet mich nicht", en: "He cannot find me" }, accept: ["me", "myself", "the object form of ich"], hint: "ich (u3) is the subject form, mich the object — the same I/me split English makes. MISH, with the soft ch of ich." },
        { id: "de-u13l2-dich", type: "vocab", front: "dich", reading: "dich", meaning: "you — object", example: { jp: "Ich suche dich.", en: "I am looking for you." }, drill: { jp: "Wir finden dich hier", en: "We will find you here" }, accept: ["you", "you (object)", "you as the object"], hint: "du (u3) → dich. English lost this distinction for you; German kept it, and it rhymes with mich to help you remember." },
        { id: "de-u13l2-ihn", type: "vocab", front: "ihn", reading: "ihn", meaning: "him — object", example: { jp: "Ich finde ihn nicht.", en: "I cannot find him." }, drill: { jp: "Wir suchen ihn heute", en: "We are looking for him today" }, accept: ["him", "it", "him as the object"], hint: "er (u3) → ihn. It also means it for any masculine thing: Der Weg? Ich finde ihn nicht." },
        { id: "de-u13l2-uns", type: "vocab", front: "uns", reading: "uns", meaning: "us", example: { jp: "Er findet uns hier.", en: "He will find us here." }, drill: { jp: "Sie hören uns nicht", en: "They cannot hear us" }, accept: ["us", "ourselves", "the object form of wir"], hint: "wir (u3) → uns. This one is easy in both directions, because uns is also the dative form — it never changes again." },
        { id: "de-u13l2-euch", type: "vocab", front: "euch", reading: "euch", meaning: "you — plural object", example: { jp: "Ich höre euch.", en: "I can hear you." }, drill: { jp: "Wir suchen euch dort", en: "We are looking for you over there" }, accept: ["you", "you all", "you (plural)"], hint: "ihr (u3) → euch. OYCH, with the eu of neu (u10). Like uns, it is the same in the dative." },
        { id: "de-u13l2-esgibt", type: "vocab", front: "es gibt", reading: "esgibt", meaning: "there is / there are", example: { jp: "Es gibt einen Markt hier.", en: "There is a market here." }, drill: { jp: "Es gibt hier keinen Kaffee", en: "There is no coffee here" }, accept: ["there is", "there are", "there exists"], hint: "Always es gibt, singular, whether one thing follows or many — and what follows is always ACCUSATIVE. Es gibt einen Markt, not ein Markt." },
      ],
    },
    {
      id: "de-u13l3",
      unit: 13,
      lesson: 3,
      title: "Präpositionen mit Akkusativ",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Use the five prepositions that always take the accusative, whatever they mean.",
      items: [
        { id: "de-u13l3-durch", type: "vocab", front: "durch", reading: "durch", meaning: "through", example: { jp: "Wir gehen durch den Park.", en: "We are walking through the park." }, drill: { jp: "Ich gehe durch die Stadt", en: "I am walking through the city" }, accept: ["through", "across", "by way of"], hint: "DOORSH. One of five prepositions that take the accusative every single time, with no exceptions to learn: durch, für, gegen, ohne, um." },
        { id: "de-u13l3-fuer", type: "vocab", front: "für", reading: "fur", meaning: "for", example: { jp: "Der Kaffee ist für dich.", en: "The coffee is for you." }, drill: { jp: "Das Buch ist für mich", en: "The book is for me" }, accept: ["for", "in favour of", "on behalf of", "in favor of"], hint: "Notice dich and not du — an accusative preposition forces the object form of a pronoun too. Type für or fur." },
        { id: "de-u13l3-gegen", type: "vocab", front: "gegen", reading: "gegen", meaning: "against", example: { jp: "Ich habe nichts gegen ihn.", en: "I have nothing against him." }, drill: { jp: "Wir haben nichts gegen dich", en: "We have nothing against you" }, accept: ["against", "versus", "around (time)"], hint: "Again the pronoun goes accusative: gegen ihn, not gegen er. It also means roughly with a time — gegen acht." },
        { id: "de-u13l3-ohne", type: "vocab", front: "ohne", reading: "ohne", meaning: "without", example: { jp: "Ich trinke den Kaffee ohne Milch.", en: "I drink the coffee without milk." }, drill: { jp: "Wir gehen ohne den Vater", en: "We are going without the father" }, accept: ["without", "lacking", "with no"], hint: "OH-ne. The opposite of mit, which is a DATIVE preposition arriving in u14 — a good pair to compare once you have both." },
        { id: "de-u13l3-um", type: "vocab", front: "um", reading: "um", meaning: "around / at (time)", example: { jp: "Wir gehen um den Platz.", en: "We walk around the square." }, drill: { jp: "Wir fahren um den Park", en: "We drive around the park" }, accept: ["around", "at", "round"], hint: "Two jobs: physically around something, and at a clock time — um zwei. Both take the accusative." },
        { id: "de-u13l3-brauchen", type: "vocab", front: "brauchen", reading: "brauchen", meaning: "to need", example: { jp: "Ich brauche einen Arzt.", en: "I need a doctor." }, drill: { jp: "Wir brauchen einen Arzt", en: "We need a doctor" }, accept: ["to need", "need", "to require", "to have to have"], hint: "A verb that always takes an accusative object, which makes it a good one to practise the new endings on: Ich brauche einen…" },
        { id: "de-u13l3-dafur", type: "vocab", front: "dafür", reading: "dafur", meaning: "for it", example: { jp: "Dafür brauche ich Zeit.", en: "For that I need time." }, drill: { jp: "Wir haben keine Zeit dafür", en: "We have no time for it" }, accept: ["for it", "for that", "in favour of it", "in favor of it"], hint: "German never says für es. For a thing, it welds da onto the preposition: dafür, dagegen, damit. An r slips in when the preposition opens with a vowel — darauf, darin." },
      ],
    },
    {
      id: "de-u13l4",
      unit: 13,
      lesson: 4,
      title: "Wohin? Bewegung mit Akkusativ",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Say where something is going — the six commonest two-way prepositions, used with the accusative because there is movement.",
      items: [
        { id: "de-u13l4-in", type: "vocab", front: "in", reading: "in", meaning: "into / in", example: { jp: "Ich gehe in den Park.", en: "I am going into the park." }, drill: { jp: "Wir fahren in die Stadt", en: "We are driving into the city" }, accept: ["into", "in", "to"], hint: "The most useful preposition in German, and block 1 avoided it entirely so it could land here. With MOVEMENT it takes the accusative: in den Park. Standing still it takes the dative, which is u14." },
        { id: "de-u13l4-auf", type: "vocab", front: "auf", reading: "auf", meaning: "onto / on", example: { jp: "Wir gehen auf den Markt.", en: "We are going to the market." }, drill: { jp: "Ich gehe auf den Platz", en: "I am going onto the square" }, accept: ["onto", "on", "to"], hint: "On a horizontal surface, where an is on a vertical one. Same rule: movement takes the accusative." },
        { id: "de-u13l4-an", type: "vocab", front: "an", reading: "an", meaning: "on — a vertical surface", example: { jp: "Wir fahren an den Bahnhof.", en: "We are driving to the station." }, drill: { jp: "Ich gehe an die Tür", en: "I go up to the door" }, accept: ["on", "at", "to", "onto", "against"], hint: "Up against something rather than on top of it — a picture hangs an der Wand. With movement, accusative: an den Bahnhof." },
        { id: "de-u13l4-vor", type: "vocab", front: "vor", reading: "vor", meaning: "in front of", example: { jp: "Das Auto fährt vor das Haus.", en: "The car drives in front of the house." }, drill: { jp: "Der Mann geht vor die Tür", en: "The man steps in front of the door" }, accept: ["in front of", "before", "ago"], hint: "One of the four two-way prepositions block 1 named as being kept back for this unit. It also means ago with a time — vor einem Jahr." },
        { id: "de-u13l4-hinter", type: "vocab", front: "hinter", reading: "hinter", meaning: "behind", example: { jp: "Der Weg geht hinter das Haus.", en: "The path goes behind the house." }, drill: { jp: "Wir gehen hinter das Hotel", en: "We walk behind the hotel" }, accept: ["behind", "at the back of", "to the rear of"], hint: "The opposite of vor. Both work the same way: accusative for movement, dative for position." },
        { id: "de-u13l4-neben", type: "vocab", front: "neben", reading: "neben", meaning: "next to / beside", example: { jp: "Das Kind geht neben die Mutter.", en: "The child walks next to the mother." }, drill: { jp: "Das Kind geht neben den Vater", en: "The child goes and stands next to the father" }, accept: ["next to", "beside", "alongside"], hint: "die Mutter here is feminine, so the accusative looks exactly like the nominative — which is precisely why u1–u7 could use feminine and neuter objects without the learner ever noticing a case was involved." },
      ],
    },
  ],
};
