// IT Unit 117 — Il carattere II (slot: coverage) — B2
// The nuanced traits A2 u31 left out: admirable ones (premuroso, tenace, leale),
// difficult ones (permaloso, invadente, meschino), temperament (riservato,
// estroverso, pacato) and the double-edged ones (ambizioso, pignolo, furbo).
// Builds on u31's basic pairs (timido, generoso, egoista, testardo…) and the B1/B2
// abstract nouns l'altruismo, la lealtà, lo scrupolo (u97). Three false friends are
// flagged in their hints: lunatico, ingenuo, diffidente. Drills put each adjective
// on a masculine singular noun so the headword survives verbatim.
export const IT_UNIT117 = {
  id: "it-u117",
  lang: "it",
  title: "Il carattere II",
  order: 117,
  stage: "b2",
  lessons: [
    {
      id: "it-u117l1",
      unit: 117,
      lesson: 1,
      title: "Pregi",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Describe what you admire in someone — thoughtful, unselfish, humble, tenacious, loyal, enterprising — and back it up with what they actually do.",
      items: [
        { id: "it-u117l1-premuroso", type: "vocab", front: "premuroso", reading: "premuroso", meaning: "thoughtful", example: { jp: "Mio marito è molto premuroso, perché quando sono malata mi prepara sempre la cena.", en: "My husband is very thoughtful, because when I'm ill he always makes me dinner." }, drill: { jp: "È un padre molto premuroso", en: "He's a very caring father" }, accept: ["caring", "attentive", "considerate", "solicitous"], hint: "\"preh-moo-ROH-zo\" — la premura = care (and also hurry). Someone who sees what you need before you ask: premuroso con i figli." },
        { id: "it-u117l1-altruista", type: "vocab", front: "altruista", reading: "altruista", meaning: "unselfish", example: { jp: "Paolo è molto altruista, infatti passa ogni sabato a fare il volontario in ospedale.", en: "Paolo is very unselfish; in fact he spends every Saturday volunteering at the hospital." }, drill: { jp: "Il nostro vicino è molto altruista", en: "Our neighbour is very selfless" }, accept: ["altruistic", "selfless", "giving", "self-sacrificing"], hint: "\"al-troo-EES-ta\" — like egoista (u31), one form for him and her: lui è altruista, lei è altruista; plural altruisti / altruiste. L'altruismo (u97) is the quality." },
        { id: "it-u117l1-umile", type: "vocab", front: "umile", reading: "umile", meaning: "humble", example: { jp: "Anche se è diventato famoso, è rimasto umile e saluta ancora tutti nel quartiere.", en: "Even though he's become famous, he has stayed humble and still says hello to everyone in the neighbourhood." }, drill: { jp: "Il nuovo direttore sembra un uomo umile", en: "The new director seems a humble man" }, accept: ["modest", "unassuming", "down-to-earth", "self-effacing"], hint: "\"OO-mee-leh\" — stress on the FIRST syllable; no h in Italian. Also of origins: di umili origini = of humble birth. Same form for both genders." },
        { id: "it-u117l1-tenace", type: "vocab", front: "tenace", reading: "tenace", meaning: "tenacious", example: { jp: "È una ricercatrice tenace, perciò non si è arresa neanche dopo cento esperimenti falliti.", en: "She's a tenacious researcher, so she didn't give up even after a hundred failed experiments." }, drill: { jp: "Il suo carattere tenace lo aiuta", en: "His tenacious character helps him" }, accept: ["persistent", "determined", "dogged", "resolute"], hint: "\"teh-NAH-cheh\" — from tenere (u38), to hold: you don't let go. Also of things: una macchia tenace = a stubborn stain. Same form for both genders." },
        { id: "it-u117l1-leale", type: "vocab", front: "leale", reading: "leale", meaning: "loyal", example: { jp: "Marco è un amico leale, quindi non ti tradirebbe mai, neanche per denaro.", en: "Marco is a loyal friend, so he would never betray you, not even for money." }, drill: { jp: "È sempre stato un collega leale", en: "He has always been a loyal colleague" }, accept: ["faithful", "true", "trustworthy", "devoted"], hint: "\"leh-AH-leh\" — three syllables. Loyal, and also fair in play: un avversario leale. La lealtà (u97) is the quality. Same form for both genders." },
        { id: "it-u117l1-intraprendente", type: "vocab", front: "intraprendente", reading: "intraprendente", meaning: "enterprising", example: { jp: "È una ragazza intraprendente, perché a vent'anni ha già aperto un'attività tutta sua.", en: "She's an enterprising girl, because at twenty she has already opened a business of her own." }, drill: { jp: "È un giovane molto intraprendente", en: "He's a very enterprising young man" }, accept: ["resourceful", "go-getting", "proactive", "entrepreneurial"], hint: "\"een-tra-pren-DEN-teh\" — from intraprendere (u110), to undertake: someone who starts things on their own initiative. Same form for both genders." },
      ],
    },
    {
      id: "it-u117l2",
      unit: 117,
      lesson: 2,
      title: "Difetti",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Describe difficult people precisely — touchy, presumptuous, arrogant, intrusive, petty, moody — and say what they do that makes them hard work.",
      items: [
        { id: "it-u117l2-permaloso", type: "vocab", front: "permaloso", reading: "permaloso", meaning: "touchy", example: { jp: "Non scherzare con lui, perché è molto permaloso e si offende per niente.", en: "Don't joke with him, because he's very touchy and takes offence at nothing." }, drill: { jp: "Mio zio è un po' permaloso", en: "My uncle is a bit touchy" }, accept: ["thin-skinned", "easily offended", "oversensitive", "huffy"], hint: "\"per-ma-LOH-zo\" — someone who takes a joke as an insult. Non fare il permaloso! = don't be so touchy!" },
        { id: "it-u117l2-presuntuoso", type: "vocab", front: "presuntuoso", reading: "presuntuoso", meaning: "presumptuous", example: { jp: "È un ragazzo presuntuoso, perché crede di sapere tutto anche se ha appena cominciato.", en: "He's a presumptuous boy, because he thinks he knows everything even though he's only just started." }, drill: { jp: "Non essere così presuntuoso", en: "Don't be so presumptuous" }, accept: ["conceited", "cocky", "self-important", "full of oneself"], hint: "\"preh-zoon-TWOH-zo\" — from presumere, to presume: overrates what he knows. Watch the n: presuntuoso, never presumptuoso." },
        { id: "it-u117l2-arrogante", type: "vocab", front: "arrogante", reading: "arrogante", meaning: "arrogant", example: { jp: "Il nuovo capo è arrogante e non ascolta nessuno, quindi molti colleghi vogliono cambiare reparto.", en: "The new boss is arrogant and listens to nobody, so many colleagues want to change department." }, drill: { jp: "Il suo tono è un po' arrogante", en: "His tone is a bit arrogant" }, accept: ["haughty", "overbearing", "high-handed", "supercilious"], hint: "\"ar-ro-GAN-teh\" — double rr; same form for both genders. Arrogante looks down on people; presuntuoso overrates what he knows." },
        { id: "it-u117l2-invadente", type: "vocab", front: "invadente", reading: "invadente", meaning: "intrusive", example: { jp: "La mia vicina è invadente, perché mi fa sempre domande sulla mia vita privata.", en: "My neighbour is intrusive, because she's always asking me questions about my private life." }, drill: { jp: "Non voglio sembrare invadente", en: "I don't want to seem pushy" }, accept: ["nosy", "pushy", "meddlesome", "invasive"], hint: "\"een-va-DEN-teh\" — from invadere, to invade: comes too close, asks too much. Same form for both genders." },
        { id: "it-u117l2-meschino", type: "vocab", front: "meschino", reading: "meschino", meaning: "petty", example: { jp: "È stato meschino a raccontare a tutti il tuo errore, anche se voleva solo sembrare migliore di te.", en: "It was petty of him to tell everyone about your mistake, even if he only wanted to look better than you." }, drill: { jp: "È un comportamento davvero meschino", en: "It's really petty behaviour" }, accept: ["small-minded", "mean-spirited", "spiteful", "mean"], hint: "\"mes-KEE-no\" — sch is sk. Small-minded and spiteful — not stingy, which is avaro (u31). In older Italian: wretched, poor." },
        { id: "it-u117l2-lunatico", type: "vocab", front: "lunatico", reading: "lunatico", meaning: "moody", example: { jp: "Mio fratello è lunatico, quindi non sai mai se ti saluterà o ti ignorerà.", en: "My brother is moody, so you never know whether he'll say hello or ignore you." }, drill: { jp: "Il mio capo è proprio lunatico", en: "My boss is really moody" }, accept: ["temperamental", "changeable", "grumpy", "fickle"], hint: "\"loo-NAH-tee-ko\" — false friend: NOT a lunatic (that's pazzo). Ruled by the moon — fine one day, grumpy the next. Plural lunatici." },
      ],
    },
    {
      id: "it-u117l3",
      unit: 117,
      lesson: 3,
      title: "Dentro e fuori",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Describe someone's temperament — reserved or outgoing, introverted or sociable, spontaneous or even-tempered — and how it shows in company.",
      items: [
        { id: "it-u117l3-riservato", type: "vocab", front: "riservato", reading: "riservato", meaning: "reserved", example: { jp: "Luca è una persona riservata, quindi preferisce non parlare dei suoi problemi al lavoro.", en: "Luca is a reserved person, so he prefers not to talk about his problems at work." }, drill: { jp: "È un ragazzo molto riservato", en: "He's a very reserved boy" }, accept: ["private", "discreet", "reticent", "withdrawn"], hint: "\"ree-zer-VAH-toh\" — also booked or restricted: un tavolo riservato, un'area riservata. Same word, two senses." },
        { id: "it-u117l3-estroverso", type: "vocab", front: "estroverso", reading: "estroverso", meaning: "outgoing", example: { jp: "Mia sorella è estroversa e fa amicizia subito, mentre io ho bisogno di più tempo.", en: "My sister is outgoing and makes friends straight away, whereas I need more time." }, drill: { jp: "Il nuovo collega è molto estroverso", en: "The new colleague is very outgoing" }, accept: ["extrovert", "extroverted", "gregarious", "outward-looking"], hint: "\"es-tro-VER-so\" — Italian writes es-, not ex-. Turned outward: talks to everyone, recharges in company." },
        { id: "it-u117l3-introverso", type: "vocab", front: "introverso", reading: "introverso", meaning: "introverted", example: { jp: "Da bambino era introverso e timido, ma all'università ha imparato a parlare in pubblico.", en: "As a child he was introverted and shy, but at university he learned to speak in public." }, drill: { jp: "Mio figlio è un po' introverso", en: "My son is a bit introverted" }, accept: ["introvert", "inward-looking", "self-contained", "quiet"], hint: "\"een-tro-VER-so\" — turned inward: needs quiet to recharge. Not the same as timido (u31): an introvert can be confident, just not chatty." },
        { id: "it-u117l3-socievole", type: "vocab", front: "socievole", reading: "socievole", meaning: "sociable", example: { jp: "Il nostro cane è socievole con tutti, quindi i bambini del parco giocano sempre con lui.", en: "Our dog is friendly with everyone, so the children in the park always play with him." }, drill: { jp: "Il mio vicino è molto socievole", en: "My neighbour is very sociable" }, accept: ["friendly", "companionable", "social", "convivial"], hint: "\"so-CHEH-vo-leh\" — enjoys company and makes it easy. Estroverso is a temperament; socievole is how you get on with people. Same form for both genders." },
        { id: "it-u117l3-spontaneo", type: "vocab", front: "spontaneo", reading: "spontaneo", meaning: "spontaneous", example: { jp: "È una persona spontanea, perciò dice sempre quello che pensa senza riflettere troppo.", en: "She's a spontaneous person, so she always says what she thinks without thinking too much." }, drill: { jp: "Il suo comportamento è spontaneo", en: "His behaviour is natural" }, accept: ["natural", "impulsive", "unaffected", "unplanned"], hint: "\"spon-TAH-neh-o\" — stress on TA. Natural, unplanned; of things too: una reazione spontanea." },
        { id: "it-u117l3-pacato", type: "vocab", front: "pacato", reading: "pacato", meaning: "even-tempered", example: { jp: "Anche quando gli altri litigano e urlano, lui resta pacato, quindi tutti si fidano di lui.", en: "Even when the others argue and shout, he stays even-tempered, so everyone trusts him." }, drill: { jp: "Ha parlato con un tono pacato", en: "He spoke in a calm tone" }, accept: ["calm", "placid", "composed", "mild-mannered"], hint: "\"pa-KAH-toh\" — related to la pace: calm, measured, never raises his voice. Un tono pacato = a calm tone." },
      ],
    },
    {
      id: "it-u117l4",
      unit: 117,
      lesson: 4,
      title: "Tratti complessi",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Discuss traits that cut both ways — ambitious, conscientious, fussy, naive, crafty, distrustful — and say when each becomes a strength or a weakness.",
      items: [
        { id: "it-u117l4-ambizioso", type: "vocab", front: "ambizioso", reading: "ambizioso", meaning: "ambitious", example: { jp: "È molto ambizioso, e questo lo aiuta nel lavoro, ma a volte dimentica la famiglia.", en: "He's very ambitious, and that helps him at work, but sometimes he forgets his family." }, drill: { jp: "È un progetto molto ambizioso", en: "It's a very ambitious project" }, accept: ["aspiring", "driven", "go-ahead", "high-flying"], hint: "\"am-bee-TSYOH-zo\" — z is ts. Neutral in Italian: un progetto ambizioso is praise, una persona troppo ambiziosa is not." },
        { id: "it-u117l4-scrupoloso", type: "vocab", front: "scrupoloso", reading: "scrupoloso", meaning: "conscientious", example: { jp: "È un medico scrupoloso, quindi controlla ogni risultato due volte prima di decidere.", en: "He's a conscientious doctor, so he checks every result twice before deciding." }, drill: { jp: "Il suo lavoro è sempre scrupoloso", en: "His work is always meticulous" }, accept: ["scrupulous", "meticulous", "painstaking", "careful"], hint: "\"skroo-po-LOH-zo\" — lo scrupolo (u97) = scruple: careful about every detail and every duty. A compliment, unlike pignolo." },
        { id: "it-u117l4-pignolo", type: "vocab", front: "pignolo", reading: "pignolo", meaning: "fussy", example: { jp: "Il mio professore è pignolo, perché corregge anche gli errori più piccoli.", en: "My teacher is fussy, because he corrects even the smallest mistakes." }, drill: { jp: "Il nostro insegnante è molto pignolo", en: "Our teacher is very nitpicky" }, accept: ["pedantic", "nitpicky", "finicky", "picky"], hint: "\"peen-YOH-lo\" — gn is ny. Fussy about details: the irritating side of scrupoloso. Non fare il pignolo! = stop nitpicking!" },
        { id: "it-u117l4-ingenuo", type: "vocab", front: "ingenuo", reading: "ingenuo", meaning: "naive", example: { jp: "Era così ingenuo che ha creduto alla truffa e ha mandato il denaro.", en: "He was so naive that he believed the scam and sent the money." }, drill: { jp: "Sembra un ragazzo ingenuo", en: "He seems a naive boy" }, accept: ["gullible", "credulous", "innocent", "green"], hint: "\"een-JEH-noo-o\" — stress on JE. False friend: NOT ingenious (that's ingegnoso). Trusting to a fault, though sometimes sweetly: un sorriso ingenuo." },
        { id: "it-u117l4-furbo", type: "vocab", front: "furbo", reading: "furbo", meaning: "crafty", example: { jp: "Il ragazzo è stato furbo e ha trovato un modo per non pagare il biglietto.", en: "The boy was crafty and found a way not to pay for the ticket." }, drill: { jp: "Non fare il furbo con me", en: "Don't try to be clever with me" }, accept: ["cunning", "sly", "shrewd", "clever"], hint: "\"FOOR-bo\" — praise or blame, depending on the tone. Fare il furbo = try to be clever, cut corners; i furbi are the ones who skip the queue." },
        { id: "it-u117l4-diffidente", type: "vocab", front: "diffidente", reading: "diffidente", meaning: "distrustful", example: { jp: "Dopo tante delusioni è diventato diffidente, quindi non apre la porta a chi non conosce.", en: "After so many disappointments he has become distrustful, so he doesn't open the door to people he doesn't know." }, drill: { jp: "Il gatto è ancora diffidente", en: "The cat is still wary" }, accept: ["mistrustful", "suspicious", "wary", "guarded"], hint: "\"deef-fee-DEN-teh\" — false friend: NOT diffident (shy is timido). Distrustful, wary of people: diffidente verso gli estranei. Same form for both genders." },
      ],
    },
  ],
};
