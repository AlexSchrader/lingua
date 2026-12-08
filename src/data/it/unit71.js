// IT Unit 71 — Grammatica 8 — sfumature e nomi astratti (slot: grammar-8) — B1
// Nuance and nominalization: -mente adverbs built on taught adjectives (pratico
// → praticamente), -ezza/-ità abstract nouns from taught adjectives (bello →
// la bellezza, debole → la debolezza), -ante/-ente adjectives from verbs
// (sorprendere → sorprendente), the gerund formulas volendo / strada facendo,
// and the discourse words pure, addirittura, ovvero, del resto, a dire il vero.
// Relies on the A2 connectives (u29, u36) and u49's particles; mica / eppure /
// magari are A2 and not carded again.
export const IT_UNIT71 = {
  id: "it-u71",
  lang: "it",
  title: "Grammatica 8 — sfumature e nomi astratti",
  order: 71,
  stage: "b1",
  lessons: [
    // Lesson 1: adjective + -mente. Feminine singular + -mente (completa →
    // completamente); -le/-re adjectives drop their e (generale → generalmente).
    {
      id: "it-u71l1",
      unit: 71,
      lesson: 1,
      title: "Avverbi in -mente",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Qualify what you say with -mente adverbs — say a job is practically done, that you are not particularly tired, that you have lately been sleeping badly.",
      items: [
        { id: "it-u71l1-praticamente", type: "vocab", front: "praticamente", reading: "praticamente", meaning: "practically", example: { jp: "Il progetto è praticamente finito, quindi domani possiamo mostrarlo al capo.", en: "The project is practically finished, so tomorrow we can show it to the boss." }, drill: { jp: "Il lavoro è praticamente finito", en: "The work is practically finished" }, accept: ["virtually", "almost", "more or less", "in practice"], hint: "\"pra-tee-ka-MEN-teh\" — the stress always falls on MEN in a -mente adverb. Feminine pratica + -mente. In speech it also means \"basically\": Praticamente, ha detto di no." },
        { id: "it-u71l1-particolarmente", type: "vocab", front: "particolarmente", reading: "particolarmente", meaning: "particularly", example: { jp: "Non sono particolarmente stanco, però preferisco restare a casa stasera.", en: "I'm not particularly tired, but I'd rather stay home tonight." }, drill: { jp: "Oggi non sono particolarmente stanco", en: "Today I'm not particularly tired" }, accept: ["especially", "specially", "notably", "in particular"], hint: "\"par-tee-ko-lar-MEN-teh\" — particolare drops its final e before -mente: particolar-mente. Same rule as generale → generalmente." },
        { id: "it-u71l1-completamente", type: "vocab", front: "completamente", reading: "completamente", meaning: "completely", example: { jp: "Avevo completamente dimenticato la riunione, perciò sono arrivato tardi.", en: "I had completely forgotten the meeting, so I arrived late." }, drill: { jp: "Ho completamente dimenticato il compleanno", en: "I completely forgot the birthday" }, accept: ["totally", "entirely", "fully", "utterly"], hint: "\"kom-pleh-ta-MEN-teh\" — feminine completa + -mente. The adverb sits between avere and the participle: ho completamente dimenticato." },
        { id: "it-u71l1-direttamente", type: "vocab", front: "direttamente", reading: "direttamente", meaning: "directly", example: { jp: "Dopo il lavoro vado direttamente a casa, perché sono troppo stanco per uscire.", en: "After work I'm going straight home, because I'm too tired to go out." }, drill: { jp: "Paga direttamente alla cassa", en: "Pay directly at the till" }, accept: ["straight", "right away", "in person", "without stopping"], hint: "\"dee-ret-ta-MEN-teh\" — held tt. Vado direttamente a casa = I go straight home, no stops on the way." },
        { id: "it-u71l1-ultimamente", type: "vocab", front: "ultimamente", reading: "ultimamente", meaning: "lately", example: { jp: "Ultimamente dormo poco, quindi la mattina sono sempre nervoso.", en: "Lately I've been sleeping little, so in the morning I'm always edgy." }, drill: { jp: "Ultimamente lavoro anche il sabato", en: "Lately I work on Saturdays too" }, accept: ["recently", "of late", "these days", "in recent times"], hint: "\"ool-tee-ma-MEN-teh\" — from ultimo, but it does NOT mean \"finally\" (that is finalmente). Italian uses the present for \"lately I've been…\": ultimamente dormo poco." },
        { id: "it-u71l1-generalmente", type: "vocab", front: "generalmente", reading: "generalmente", meaning: "generally", example: { jp: "Generalmente pranzo in ufficio, ma il venerdì vado al ristorante con i colleghi.", en: "I generally have lunch in the office, but on Fridays I go to the restaurant with my colleagues." }, drill: { jp: "Generalmente la banca chiude presto", en: "The bank generally closes early" }, accept: ["usually", "as a rule", "in general", "normally"], hint: "\"jeh-neh-ral-MEN-teh\" — generale drops its e: general-mente. A touch more formal than di solito." },
      ],
    },
    // Lesson 2: adjective → abstract noun. -ezza makes feminine nouns from
    // adjectives (bello → la bellezza); -ità ones never change in the plural.
    {
      id: "it-u71l2",
      unit: 71,
      lesson: 2,
      title: "Nomi in -ezza e -ità",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Talk about a quality as a thing — the beauty of a city, someone's kindness, the safety of a street — and announce a piece of news.",
      items: [
        { id: "it-u71l2-labellezza", type: "vocab", front: "la bellezza", reading: "labellezza", meaning: "beauty", example: { jp: "La bellezza di Venezia è famosa in tutto il mondo, anche se la città è piena di turisti.", en: "Venice's beauty is famous all over the world, even though the city is full of tourists." }, drill: { jp: "La bellezza non è tutto", en: "Beauty isn't everything" }, accept: ["loveliness", "beautifulness", "attractiveness", "good looks"], hint: "\"bel-LET-tsa\" — bello + -ezza, and every -ezza noun is feminine. Che bellezza! = how lovely!" },
        { id: "it-u71l2-ladebolezza", type: "vocab", front: "la debolezza", reading: "ladebolezza", meaning: "weakness", example: { jp: "I dolci sono la mia debolezza, perciò cerco di non tenerne in casa.", en: "Sweet things are my weakness, so I try not to keep any in the house." }, drill: { jp: "La debolezza di Luca è il dolce", en: "Luca's weakness is dessert" }, accept: ["weak point", "frailty", "soft spot", "feebleness"], hint: "\"deh-bo-LET-tsa\" — from debole (weak) + -ezza. Like English, it is both a physical state and a soft spot: il dolce è la mia debolezza." },
        { id: "it-u71l2-lasicurezza", type: "vocab", front: "la sicurezza", reading: "lasicurezza", meaning: "safety", example: { jp: "Per la sicurezza dei bambini il comune ha chiuso la strada, anche se i negozi protestano.", en: "For the children's safety the council has closed the road, even though the shops are protesting." }, drill: { jp: "La sicurezza dei pedoni è importante", en: "Pedestrians' safety is important" }, accept: ["security", "certainty", "protection", "being safe"], hint: "\"see-koo-RET-tsa\" — from sicuro + -ezza. One word for both safety and security, and also certainty: con sicurezza = for sure." },
        { id: "it-u71l2-lagentilezza", type: "vocab", front: "la gentilezza", reading: "lagentilezza", meaning: "kindness", example: { jp: "La ringrazio per la gentilezza, perché senza di Lei avrei perso il treno.", en: "Thank you for your kindness, because without you I would have missed the train." }, drill: { jp: "Tutti ricordano la gentilezza di Anna", en: "Everyone remembers Anna's kindness" }, accept: ["thoughtfulness", "kindliness", "niceness", "goodness"], hint: "\"jen-tee-LET-tsa\" — gentile + -ezza. Grazie per la gentilezza is the standard thank-you to a stranger who helped you." },
        { id: "it-u71l2-lachiarezza", type: "vocab", front: "la chiarezza", reading: "lachiarezza", meaning: "clarity", example: { jp: "Il capo chiede più chiarezza nei contratti, perché molti clienti si lamentano.", en: "The boss wants more clarity in the contracts, because a lot of clients complain." }, drill: { jp: "La chiarezza è importante in un contratto", en: "Clarity is important in a contract" }, accept: ["clearness", "plainness", "lucidity", "transparency"], hint: "\"kya-RET-tsa\" — from chiaro + -ezza; chi is a hard k. Con chiarezza (no article) = clearly." },
        { id: "it-u71l2-lanovita", type: "vocab", front: "la novità", reading: "lanovita", meaning: "something new", example: { jp: "Ci sono novità al lavoro, perché il capo ha deciso di cambiare ufficio.", en: "There's news at work, because the boss has decided to move offices." }, drill: { jp: "La novità è che parto domani", en: "The news is that I'm leaving tomorrow" }, accept: ["news", "novelty", "new development", "latest"], hint: "\"no-vee-TAH\" — from nuovo + -ità; stress on the accented end, and it never changes in the plural: le novità. Ci sono novità? = any news? (personal news; la notizia is news reported)." },
      ],
    },
    // Lesson 3: -ante/-ente adjectives (present participles: sorprendere →
    // sorprendente) and the two gerund formulas a learner hears daily.
    {
      id: "it-u71l3",
      unit: 71,
      lesson: 3,
      title: "Affascinante!",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Review a film, a trip or an argument in one word — fascinating, surprising, disappointing, convincing — and keep a plan open with volendo and strada facendo.",
      items: [
        { id: "it-u71l3-affascinante", type: "vocab", front: "affascinante", reading: "affascinante", meaning: "fascinating", example: { jp: "Il centro storico è affascinante, anche se ci sono sempre troppi turisti.", en: "The old town is fascinating, even though there are always too many tourists." }, drill: { jp: "Il paesaggio è davvero affascinante", en: "The landscape is really fascinating" }, accept: ["charming", "captivating", "enchanting", "alluring"], hint: "\"af-fa-shee-NAN-teh\" — sci is sh. -ante adjectives have one form for masculine and feminine: un uomo affascinante, una donna affascinante." },
        { id: "it-u71l3-sorprendente", type: "vocab", front: "sorprendente", reading: "sorprendente", meaning: "surprising", example: { jp: "Il risultato è stato sorprendente, perché nessuno pensava che la squadra potesse vincere.", en: "The result was surprising, because nobody thought the team could win." }, drill: { jp: "Il successo del libro è sorprendente", en: "The book's success is surprising" }, accept: ["astonishing", "amazing", "unexpected", "startling"], hint: "\"sor-pren-DEN-teh\" — from sorprendere (to surprise) + -ente. One form for both genders: una notizia sorprendente." },
        { id: "it-u71l3-deludente", type: "vocab", front: "deludente", reading: "deludente", meaning: "disappointing", example: { jp: "Il concerto è stato deludente, perciò siamo usciti prima della fine.", en: "The concert was disappointing, so we left before the end." }, drill: { jp: "Il nuovo romanzo è deludente", en: "The new novel is disappointing" }, accept: ["a letdown", "underwhelming", "unsatisfying", "a disappointment"], hint: "\"deh-loo-DEN-teh\" — from deludere, the verb behind deluso (u22): the film is deludente, so I am deluso." },
        { id: "it-u71l3-convincente", type: "vocab", front: "convincente", reading: "convincente", meaning: "convincing", example: { jp: "La sua risposta non era convincente, quindi abbiamo continuato a fare domande.", en: "His answer wasn't convincing, so we kept asking questions." }, drill: { jp: "Il suo punto di vista è convincente", en: "Her point of view is convincing" }, accept: ["persuasive", "believable", "credible", "compelling"], hint: "\"kon-veen-CHEN-teh\" — ce is soft, \"chen\". From convincere (u47) + -ente: poco convincente = not very convincing." },
        { id: "it-u71l3-volendo", type: "vocab", front: "volendo", reading: "volendo", meaning: "if you like", example: { jp: "Volendo possiamo partire stasera, così domattina siamo già al mare.", en: "If you like we can leave tonight, so that tomorrow morning we're already at the sea." }, drill: { jp: "Volendo possiamo mangiare fuori", en: "If you like we can eat out" }, accept: ["if you want", "if we want", "if you wish", "if need be, we could"], hint: "\"vo-LEN-doh\" — the gerund of volere used as a whole word: \"wanting (to)\". It opens a door without pushing: volendo… = it's possible, if you fancy it." },
        { id: "it-u71l3-stradafacendo", type: "vocab", front: "strada facendo", reading: "stradafacendo", meaning: "along the way", example: { jp: "Non abbiamo un programma, quindi decidiamo strada facendo.", en: "We don't have a plan, so we'll decide as we go." }, drill: { jp: "Ne parliamo strada facendo", en: "We'll talk about it on the way" }, accept: ["as we go", "on the way", "as we go along", "en route"], hint: "\"STRA-da fa-CHEN-doh\" — literally \"doing the road\"; facendo is the gerund of fare. Both literal (on the way there) and figurative (as we go along)." },
      ],
    },
    // Lesson 4: discourse words that colour a sentence rather than add facts.
    {
      id: "it-u71l4",
      unit: 71,
      lesson: 4,
      title: "Pure, addirittura",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Colour what you say like a native — add yourself with pure, stress a surprise with addirittura, rephrase with ovvero, and admit the truth with a dire il vero.",
      items: [
        { id: "it-u71l4-pure", type: "vocab", front: "pure", reading: "pure", meaning: "as well", example: { jp: "Se andate al mare domenica, vengo pure io, perché ho bisogno di una pausa.", en: "If you're going to the seaside on Sunday, I'm coming too, because I need a break." }, drill: { jp: "Stasera vengo pure io", en: "Tonight I'm coming as well" }, accept: ["too", "also", "even", "likewise"], hint: "\"POO-reh\" — = anche, but it usually goes AFTER the verb: vengo pure io. After an imperative it means \"go ahead\": Entri pure! (please, come in)." },
        { id: "it-u71l4-addirittura", type: "vocab", front: "addirittura", reading: "addirittura", meaning: "no less than", example: { jp: "Non solo ha superato l'esame, ma ha addirittura preso il voto più alto della classe.", en: "Not only did she pass the exam, she even got the highest mark in the class." }, drill: { jp: "Ha addirittura vinto il premio", en: "She actually won the prize" }, accept: ["even", "actually", "would you believe", "really"], hint: "\"ad-dee-reet-TOO-ra\" — held dd and tt. Stronger than perfino: it flags something as almost too much to believe. Alone, Addirittura! = Really? No way!" },
        { id: "it-u71l4-ovvero", type: "vocab", front: "ovvero", reading: "ovvero", meaning: "that is to say", example: { jp: "Parto alla fine del mese, ovvero tra tre settimane, quindi abbiamo ancora tempo.", en: "I'm leaving at the end of the month, that is in three weeks, so we still have time." }, drill: { jp: "Parto a maggio ovvero tra un mese", en: "I'm leaving in May that is in a month" }, accept: ["that is", "namely", "in other words", "i.e."], hint: "\"ov-VEH-ro\" — held vv. A more written cioè: it restates or specifies what you just said. (In old or legal texts it can mean \"or\".)" },
        { id: "it-u71l4-delresto", type: "vocab", front: "del resto", reading: "delresto", meaning: "after all", example: { jp: "Non è strano che abbia perso il treno, del resto arriva sempre in ritardo.", en: "It's not strange that he missed the train — after all, he's always late." }, drill: { jp: "Del resto è sempre stato così", en: "After all it has always been like that" }, accept: ["besides", "anyway", "then again", "moreover"], hint: "\"del RES-toh\" — literally \"of the rest\". It adds a reason everyone already knows: del resto… = and anyway, let's face it…" },
        { id: "it-u71l4-adireilvero", type: "vocab", front: "a dire il vero", reading: "adireilvero", meaning: "to tell the truth", example: { jp: "A dire il vero non ho letto il libro, però ho visto il film.", en: "To tell the truth I haven't read the book, but I've seen the film." }, drill: { jp: "A dire il vero non mi piace", en: "To tell the truth I don't like it" }, accept: ["honestly", "actually", "truth be told", "frankly"], hint: "\"a DEE-reh eel VEH-ro\" — a + infinitive, \"to say the true\". It softens an admission: a dire il vero, non lo so." },
        { id: "it-u71l4-tanteveroche", type: "vocab", front: "tant'è vero che", reading: "tanteveroche", meaning: "so much so that", example: { jp: "Marco era stanchissimo, tant'è vero che si è addormentato sul divano alle nove.", en: "Marco was exhausted, so much so that he fell asleep on the sofa at nine." }, drill: { jp: "Marco è stanco tant'è vero che dorme", en: "Marco is tired so much so that he's sleeping" }, accept: ["to the point that", "so much that", "in fact", "the proof is that"], hint: "\"tan-TEH VEH-ro keh\" — tanto è vero che, cut short: \"it is so true that\". What follows is the PROOF of what you just said." },
      ],
    },
  ],
};
