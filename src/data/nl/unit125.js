// NL Unit 125 — Vaste combinaties ("Fixed combinations") — B2
// Slot u125: verb–noun collocations, carded whole as fronts. Each front is
// headworded in the infinitive, with every word of the phrase, and its drill keeps
// the phrase intact — after a modal or another verb that pushes it to the end —
// because in a main clause the verb splits off: ik houd rekening met jou.
// Already carded and used freely: op prijs stellen (u73), de voorkeur (u37),
// het belang (u58), het gevaar (u85), de twijfel (u54), de discussie.
// Refills: aandacht besteden aan, onder de aandacht brengen, ter discussie stellen,
// in twijfel trekken, aan het licht komen, de voorkeur geven aan, deel uitmaken van,
// de doorslag geven, op gang komen, ten koste gaan van, in gevaar brengen,
// in de steek laten.
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT125 = {
  id: "nl-u125",
  lang: "nl",
  title: "Vaste combinaties",
  order: 125,
  stage: "b2",
  lessons: [
    {
      id: "nl-u125l1",
      unit: 125,
      lesson: 1,
      title: "Attention and awareness",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Say what you take into account, keep an eye on, are informed about and pay attention to — and what is worth it.",
      items: [
        { id: "nl-u125l1-rekeninghoudenmet", type: "vocab", front: "rekening houden met", reading: "rekeninghoudenmet", meaning: "to take into account", example: { jp: "Bij het plannen van de reis moet je rekening houden met vertraging, zeker in de winter.", en: "When planning the trip you have to allow for delays, especially in winter." }, accept: ["allow for", "take account of", "bear in mind"], drill: { jp: "Je moet rekening houden met regen", en: "You have to allow for rain" }, hint: "RAY-ke-ning HOU-den met. In a main clause the verb splits off: ik houd rekening met jou. Nothing to do with paying — de rekening is the bill, but here it is part of a fixed phrase. Daar had ik geen rekening mee gehouden = I hadn't counted on that." },
        { id: "nl-u125l1-indegatenhouden", type: "vocab", front: "in de gaten houden", reading: "indegatenhouden", meaning: "to keep an eye on", example: { jp: "Kun jij de kinderen even in de gaten houden? Ik moet snel iets uit de auto halen.", en: "Could you keep an eye on the children for a moment? I have to quickly fetch something from the car." }, accept: ["monitor", "watch over", "watch closely"], drill: { jp: "Ik zal het weer in de gaten houden", en: "I'll keep an eye on the weather" }, hint: "in de KHAA-ten HOU-den — literally 'hold in the holes'. Splits: ik houd hem in de gaten. Iets in de gaten hebben = to notice something." },
        { id: "nl-u125l1-opdehoogtezijn", type: "vocab", front: "op de hoogte zijn", reading: "opdehoogtezijn", meaning: "to be informed (be up to date)", example: { jp: "Ben je al op de hoogte van het nieuws? Daan gaat volgend jaar in het buitenland werken.", en: "Have you heard the news yet? Daan is going to work abroad next year." }, accept: ["be aware", "be up to date", "know about"], drill: { jp: "Ik wil graag op de hoogte zijn", en: "I'd like to be kept informed" }, hint: "op de HOHKH-te — de hoogte is the height (u123). Op de hoogte van = informed about. Iemand op de hoogte houden = to keep someone posted." },
        { id: "nl-u125l1-aandachtbestedenaan", type: "vocab", front: "aandacht besteden aan", reading: "aandachtbestedenaan", meaning: "to devote attention to", example: { jp: "De school wil meer aandacht besteden aan lezen, omdat veel kinderen bijna geen boeken meer lezen.", en: "The school wants to devote more attention to reading, because many children hardly read books any more." }, accept: ["focus on", "pay attention to", "give attention to"], drill: { jp: "We moeten aandacht besteden aan veiligheid", en: "We must pay attention to safety" }, hint: "AAN-dakht be-STAY-den aan. Literally 'spend attention on'. Splits: ze besteedt veel aandacht aan details. de aandacht = attention." },
        { id: "nl-u125l1-onderdeaandachtbrengen", type: "vocab", front: "onder de aandacht brengen", reading: "onderdeaandachtbrengen", meaning: "to draw attention to", example: { jp: "Met dit plan wil de gemeente het probleem van eenzaamheid onder de aandacht brengen.", en: "With this plan the council wants to draw attention to the problem of loneliness." }, accept: ["spotlight", "raise awareness of", "bring to notice"], drill: { jp: "Ik wil dit onder de aandacht brengen", en: "I want to draw attention to this" }, hint: "Literally 'bring under the attention'. Splits: we brengen het onder de aandacht. Typical of news and policy language." },
        { id: "nl-u125l1-demoeitewaard", type: "vocab", front: "de moeite waard", reading: "demoeitewaard", meaning: "worth it (worth the effort)", example: { jp: "De weg naar boven is zwaar, maar het uitzicht is zeker de moeite waard.", en: "The way up is hard, but the view is definitely worth it." }, accept: ["worth it", "worth the trouble", "worth doing"], drill: { jp: "Dat boek is echt de moeite waard", en: "That book is really worth it" }, hint: "de MOOI-te WAART — oei = ooy, final d = t. de moeite = effort, trouble; waard = worth. Niet de moeite waard = not worth it." },
      ],
    },
    {
      id: "nl-u125l2",
      unit: 125,
      lesson: 2,
      title: "Raising and questioning",
      cefr: "B2",
      dominantMode: "produce",
      canDo: "Bring a topic up, say when it will be discussed, call something into question, and say which option you prefer.",
      items: [
        { id: "nl-u125l2-tersprakebrengen", type: "vocab", front: "ter sprake brengen", reading: "tersprakebrengen", meaning: "to bring up (a topic)", example: { jp: "Ik durfde het probleem niet ter sprake te brengen, omdat iedereen zo vrolijk was.", en: "I didn't dare bring the problem up, because everyone was so cheerful." }, accept: ["broach", "bring up", "put on the table"], drill: { jp: "Ik wil iets ter sprake brengen", en: "I'd like to bring something up" }, hint: "ter SPRAA-ke. ter is an old form of te + der, frozen in phrases like ter sprake and ter discussie. Splits: hij bracht het ter sprake." },
        { id: "nl-u125l2-aandeordekomen", type: "vocab", front: "aan de orde komen", reading: "aandeordekomen", meaning: "to come up (for discussion)", example: { jp: "Dat onderwerp komt volgende week aan de orde, want vandaag is er geen tijd meer.", en: "That subject will come up next week, because there's no time left today." }, accept: ["be discussed", "come up", "be on the agenda"], drill: { jp: "Dat zal later aan de orde komen", en: "That will come up later" }, hint: "aan de OR-de. de orde = order. Splits: het komt aan de orde, kwam aan de orde, is aan de orde gekomen (with zijn). Iets aan de orde stellen = to put it on the agenda." },
        { id: "nl-u125l2-terdiscussiestellen", type: "vocab", front: "ter discussie stellen", reading: "terdiscussiestellen", meaning: "to open to debate (challenge)", example: { jp: "De nieuwe minister durft oude regels ter discussie te stellen, ook als dat niet bij iedereen goed valt.", en: "The new minister dares to challenge old rules, even when that doesn't go down well with everyone." }, accept: ["contest", "open to debate", "question openly"], drill: { jp: "We moeten deze regel ter discussie stellen", en: "We should open this rule to debate" }, hint: "ter dis-KUS-sie — ter as in ter sprake. Splits: zij stelt het ter discussie. Ter discussie staan = to be up for debate." },
        { id: "nl-u125l2-intwijfeltrekken", type: "vocab", front: "in twijfel trekken", reading: "intwijfeltrekken", meaning: "to cast doubt on", example: { jp: "Niemand trekt zijn kennis in twijfel, maar zijn manier van werken is wel een probleem.", en: "Nobody doubts his knowledge, but the way he works is a problem." }, accept: ["dispute", "call into doubt", "be skeptical of"], drill: { jp: "Ik wil zijn eerlijkheid niet in twijfel trekken", en: "I don't want to cast doubt on his honesty" }, hint: "in TWAY-fel TREK-ken. Literally 'pull into doubt'. Splits: ze trekt het in twijfel, trok, heeft in twijfel getrokken. de twijfel (u54) = doubt." },
        { id: "nl-u125l2-aanhetlichtkomen", type: "vocab", front: "aan het licht komen", reading: "aanhetlichtkomen", meaning: "to come to light", example: { jp: "Pas jaren later kwam aan het licht dat het bedrijf de cijfers had veranderd.", en: "Only years later did it come to light that the company had changed the figures." }, accept: ["emerge", "be revealed", "come out"], drill: { jp: "De waarheid zal aan het licht komen", en: "The truth will come to light" }, hint: "Literally 'come to the light', as in English. Splits: het kwam aan het licht, is aan het licht gekomen (with zijn). Aan het licht brengen = to bring to light." },
        { id: "nl-u125l2-devoorkeurgevenaan", type: "vocab", front: "de voorkeur geven aan", reading: "devoorkeurgevenaan", meaning: "to give preference to", example: { jp: "Voor deze baan geven we de voorkeur aan iemand met ervaring in het onderwijs.", en: "For this job we give preference to someone with experience in education." }, accept: ["favor", "opt for", "put first"], drill: { jp: "Ik zou de voorkeur geven aan de trein", en: "I would prefer the train" }, hint: "de VOHR-keur — de voorkeur (u37) = preference. Formal, typical of job ads. Splits: ik geef de voorkeur aan thee. Mijn voorkeur gaat uit naar… = my preference is for…" },
      ],
    },
    {
      id: "nl-u125l3",
      unit: 125,
      lesson: 3,
      title: "Able, important, eligible",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Say what someone is capable of, what matters, what plays a part, who qualifies and what tips the balance.",
      items: [
        { id: "nl-u125l3-instaatzijn", type: "vocab", front: "in staat zijn", reading: "instaatzijn", meaning: "to be capable (be able)", example: { jp: "Na de operatie was ze weken niet in staat om te werken, maar nu gaat het weer goed.", en: "After the operation she wasn't able to work for weeks, but now she's doing fine again." }, accept: ["be able", "be capable", "be in a position"], drill: { jp: "Iedereen wil in staat zijn om te helpen", en: "Everyone wants to be able to help" }, hint: "in STAAT. Literally 'in a state'. In staat zijn om te / tot iets = capable of. Tot alles in staat zijn = capable of anything." },
        { id: "nl-u125l3-vanbelangzijn", type: "vocab", front: "van belang zijn", reading: "vanbelangzijn", meaning: "to be of importance", example: { jp: "Voor het onderzoek is het van belang dat elke deelnemer de vragen in dezelfde volgorde krijgt.", en: "For the research it is important that every participant gets the questions in the same order." }, accept: ["matter", "be important", "be relevant"], drill: { jp: "Dat kan later van belang zijn", en: "That may matter later" }, hint: "van be-LANG. het belang (u58) = importance, interest. A formal belangrijk zijn. Van groot belang = of great importance." },
        { id: "nl-u125l3-eenrolspelen", type: "vocab", front: "een rol spelen", reading: "eenrolspelen", meaning: "to play a part", example: { jp: "Bij de keuze voor een huis speelt de afstand tot het werk vaak een grote rol.", en: "When choosing a house, the distance to work often plays a big part." }, accept: ["play a role", "be a factor", "be involved"], drill: { jp: "Geld kan ook een rol spelen", en: "Money can play a part too" }, hint: "een ROL SPAY-len. de rol = role, part. Splits: dat speelt een rol, speelde, heeft gespeeld. Geen rol spelen = to make no difference." },
        { id: "nl-u125l3-inaanmerkingkomen", type: "vocab", front: "in aanmerking komen", reading: "inaanmerkingkomen", meaning: "to be eligible", example: { jp: "Alleen mensen met een laag inkomen komen in aanmerking voor deze toeslag.", en: "Only people on a low income are eligible for this allowance." }, accept: ["qualify", "be considered", "be entitled"], drill: { jp: "Wie kan in aanmerking komen voor hulp", en: "Who can qualify for help" }, hint: "in AAN-mer-king. Formal, typical of letters from the government. Splits: ik kom in aanmerking voor…, kwam, is in aanmerking gekomen (with zijn)." },
        { id: "nl-u125l3-deeluitmakenvan", type: "vocab", front: "deel uitmaken van", reading: "deeluitmakenvan", meaning: "to be part of", example: { jp: "Sporten maakt al jaren deel uit van mijn dagelijks leven, ook als ik het druk heb.", en: "Exercise has been part of my daily life for years, even when I'm busy." }, accept: ["form part of", "belong to", "be a member of"], drill: { jp: "Ik wil deel uitmaken van het team", en: "I want to be part of the team" }, hint: "DAYL UIT-maa-ken van. uitmaken splits: het maakt deel uit van, maakte deel uit, heeft deel uitgemaakt. het deel = part." },
        { id: "nl-u125l3-dedoorslaggeven", type: "vocab", front: "de doorslag geven", reading: "dedoorslaggeven", meaning: "to be decisive (tip the balance)", example: { jp: "Beide huizen waren mooi, maar de grote tuin gaf uiteindelijk de doorslag.", en: "Both houses were lovely, but in the end the big garden tipped the balance." }, accept: ["tip the balance", "be decisive", "clinch it"], drill: { jp: "De prijs zal de doorslag geven", en: "The price will be decisive" }, hint: "de DOHR-slakh. The image is the blow that tips the scales. Splits: dat gaf de doorslag. Doorslaggevend = decisive." },
      ],
    },
    {
      id: "nl-u125l4",
      unit: 125,
      lesson: 4,
      title: "When things go right — or wrong",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Say that something came about or got going, got out of hand, came at a cost, put people at risk, or let someone down.",
      items: [
        { id: "nl-u125l4-totstandkomen", type: "vocab", front: "tot stand komen", reading: "totstandkomen", meaning: "to come about (be established)", example: { jp: "Het akkoord is na maanden praten eindelijk tot stand gekomen.", en: "The agreement finally came about after months of talks." }, accept: ["come about", "materialize", "be realized"], drill: { jp: "Zo kan een goed plan tot stand komen", en: "That's how a good plan can come about" }, hint: "tot STANT — final d = t. Splits: het kwam tot stand, is tot stand gekomen (with zijn). Tot stand brengen = to bring about." },
        { id: "nl-u125l4-uitdehandlopen", type: "vocab", front: "uit de hand lopen", reading: "uitdehandlopen", meaning: "to get out of hand", example: { jp: "Het begon als een kleine discussie, maar de ruzie liep helemaal uit de hand.", en: "It started as a small discussion, but the quarrel got completely out of hand." }, accept: ["escalate", "get out of control", "spiral out of control"], drill: { jp: "Het feest kan uit de hand lopen", en: "The party could get out of hand" }, hint: "Literally 'walk out of the hand', close to English. Splits: het liep uit de hand, is uit de hand gelopen (with zijn)." },
        { id: "nl-u125l4-opgangkomen", type: "vocab", front: "op gang komen", reading: "opgangkomen", meaning: "to get going (get under way)", example: { jp: "In het begin was het stil, maar na een uur kwam het gesprek eindelijk op gang.", en: "At first it was quiet, but after an hour the conversation finally got going." }, accept: ["get under way", "start up", "gain momentum"], drill: { jp: "De economie moet weer op gang komen", en: "The economy has to get going again" }, hint: "op GANG. de gang = motion, pace (also: hallway). Splits: het komt op gang, kwam op gang, is op gang gekomen. Op gang brengen = to get something going." },
        { id: "nl-u125l4-tenkostegaanvan", type: "vocab", front: "ten koste gaan van", reading: "tenkostegaanvan", meaning: "to be at the expense of", example: { jp: "Meer winst mag nooit ten koste gaan van de veiligheid van het personeel.", en: "More profit must never come at the expense of the staff's safety." }, accept: ["come at the cost of", "be at the cost of", "harm (at the expense of)"], drill: { jp: "Dat mag niet ten koste gaan van kwaliteit", en: "That mustn't come at the expense of quality" }, hint: "ten KOS-te. ten is an old form of te + den. de kosten = the costs. Splits: het gaat ten koste van, ging ten koste van. Ten koste van alles = at all costs." },
        { id: "nl-u125l4-ingevaarbrengen", type: "vocab", front: "in gevaar brengen", reading: "ingevaarbrengen", meaning: "to endanger (put at risk)", example: { jp: "Wie met zijn telefoon in de hand fietst, brengt niet alleen zichzelf in gevaar.", en: "Anyone who cycles with their phone in their hand isn't only endangering themselves." }, accept: ["endanger", "jeopardize", "put at risk"], drill: { jp: "Dat kan je gezondheid in gevaar brengen", en: "That can put your health at risk" }, hint: "in ghe-VAAR. het gevaar (u85) = danger. Splits: hij brengt anderen in gevaar, bracht, heeft in gevaar gebracht. In gevaar zijn = to be in danger." },
        { id: "nl-u125l4-indesteeklaten", type: "vocab", front: "in de steek laten", reading: "indesteeklaten", meaning: "to let down (abandon)", example: { jp: "Toen hij ziek werd, lieten zijn vrienden hem niet in de steek, maar kwamen ze elke dag langs.", en: "When he fell ill his friends didn't let him down, but came by every day." }, accept: ["abandon", "walk out on", "leave in the lurch"], drill: { jp: "Ik zal je nooit in de steek laten", en: "I will never let you down" }, hint: "in de STAYK. Splits: ze laat hem in de steek, liet, heeft in de steek gelaten. Also of things: mijn geheugen laat me in de steek = my memory fails me." },
      ],
    },
  ],
};
