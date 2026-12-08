// IT Unit 91 — Sfumature e gradi (slot: nuance) — B2
// Saying exactly how much: formal degree adverbs (alquanto, assai, affatto),
// words for fine distinctions (sfumatura, implicito/esplicito), how much a point
// matters (trascurabile … rilevante) and qualifying a claim so it holds (per
// certi versi, in linea di massima, di per sé). Relies on A2/B1 abbastanza,
// piuttosto, leggermente (u49/u53), the u88 vocabulary of argument and the u69
// congiuntivo. The examples pair each word with the claim it is grading.
export const IT_UNIT91 = {
  id: "it-u91",
  lang: "it",
  title: "Sfumature e gradi",
  order: 91,
  stage: "b2",
  lessons: [
    {
      id: "it-u91l1",
      unit: 91,
      lesson: 1,
      title: "Più o meno",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Grade a claim precisely — somewhat, a great deal, extremely, entirely, or not in the slightest.",
      items: [
        { id: "it-u91l1-alquanto", type: "vocab", front: "alquanto", reading: "alquanto", meaning: "somewhat", example: { jp: "La sua risposta è stata alquanto vaga, perciò ho dovuto chiedere di nuovo.", en: "His answer was somewhat vague, so I had to ask again." }, drill: { jp: "Il film era alquanto noioso", en: "The film was rather boring" }, accept: ["rather", "fairly", "a little", "to some degree"], hint: "\"al-KWAN-toh\" — formal, often ironic: alquanto strano = rather odd (read: very). Before a noun it agrees: alquanti dubbi = quite a few doubts." },
        { id: "it-u91l1-assai", type: "vocab", front: "assai", reading: "assai", meaning: "a great deal", example: { jp: "La situazione è assai più grave di quanto pensassimo, quindi non possiamo aspettare.", en: "The situation is a great deal more serious than we thought, so we can't wait." }, drill: { jp: "Il problema è assai complesso", en: "The problem is highly complex" }, accept: ["very", "much", "a lot", "greatly"], hint: "\"as-SAI\" — stress on the end. Literary in the north, everyday in the south (Naples: assai = very). It means very — not enough, unlike French assez." },
        { id: "it-u91l1-estremamente", type: "vocab", front: "estremamente", reading: "estremamente", meaning: "extremely", example: { jp: "Il viaggio è stato estremamente lungo, ma ne è valsa la pena.", en: "The journey was extremely long, but it was worth it." }, drill: { jp: "È un compito estremamente difficile", en: "It's an extremely difficult task" }, accept: ["exceedingly", "hugely", "incredibly", "intensely"], hint: "\"es-treh-ma-MEN-teh\" — estremo (u53) + -mente. In every -mente adverb the stress falls on MEN." },
        { id: "it-u91l1-minimamente", type: "vocab", front: "minimamente", reading: "minimamente", meaning: "in the slightest", example: { jp: "Non ho minimamente intenzione di cambiare idea, anche se insistete per tutta la sera.", en: "I have not the slightest intention of changing my mind, even if you insist all evening." }, drill: { jp: "Non mi interessa minimamente", en: "It doesn't interest me in the slightest" }, accept: ["in the least", "the least bit", "remotely", "one bit"], hint: "\"mee-nee-ma-MEN-teh\" — from minimo (u53). It lives in negative sentences: non … minimamente = not in the slightest." },
        { id: "it-u91l1-deltutto", type: "vocab", front: "del tutto", reading: "deltutto", meaning: "entirely", example: { jp: "Non sono del tutto convinto della tua tesi, anche se alcuni punti mi sembrano giusti.", en: "I'm not entirely convinced by your thesis, even though some points seem right to me." }, drill: { jp: "È del tutto inutile insistere", en: "It's completely pointless to insist" }, accept: ["completely", "wholly", "fully", "totally"], hint: "\"del TOOT-toh\" — after non it softens: non del tutto = not quite. Del tutto falso = wholly false." },
        { id: "it-u91l1-affatto", type: "vocab", front: "affatto", reading: "affatto", meaning: "at all", example: { jp: "Non è affatto vero che i giovani non leggano; anzi, secondo i dati leggono più degli adulti.", en: "It's not at all true that young people don't read; on the contrary, according to the figures they read more than adults." }, drill: { jp: "Non sono affatto stanco", en: "I'm not tired at all" }, accept: ["not at all", "in any way", "whatsoever", "by any means"], hint: "\"af-FAT-toh\" — with non it means not at all: non è affatto facile. Alone, as a reply, Affatto! still means not at all — never \"completely\"." },
      ],
    },
    {
      id: "it-u91l2",
      unit: 91,
      lesson: 2,
      title: "Le sfumature",
      cefr: "B2",
      dominantMode: "recognize",
      canDo: "Draw a fine distinction — name the nuance, and separate what was said outright from what was only implied.",
      items: [
        { id: "it-u91l2-lasfumatura", type: "vocab", front: "la sfumatura", reading: "lasfumatura", meaning: "nuance", example: { jp: "Tra arrabbiato e deluso c'è una sfumatura importante, che però molti non notano.", en: "Between angry and disappointed there's an important nuance, which many people don't notice, though." }, drill: { jp: "La sfumatura è molto importante", en: "The nuance is very important" }, accept: ["shade", "shade of meaning", "tinge", "fine shade"], hint: "\"sfoo-ma-TOO-ra\" — from sfumare, to fade like smoke (fumo): the soft edge where one colour becomes another. Also a shade of colour." },
        { id: "it-u91l2-lasottigliezza", type: "vocab", front: "la sottigliezza", reading: "lasottigliezza", meaning: "subtlety", example: { jp: "Questa è una sottigliezza: il senso generale non cambia, anche se la parola è diversa.", en: "That's a subtlety: the general meaning doesn't change, even though the word is different." }, drill: { jp: "La sottigliezza del discorso è notevole", en: "The subtlety of the speech is remarkable" }, accept: ["fine point", "nicety", "subtle point", "thinness"], hint: "\"sot-tee-LYET-tsa\" — from sottile (u45), thin: a distinction so thin you barely see it. Plural le sottigliezze = hair-splitting." },
        { id: "it-u91l2-ladistinzione", type: "vocab", front: "la distinzione", reading: "ladistinzione", meaning: "distinction", example: { jp: "Bisogna fare una distinzione tra chi non può pagare e chi non vuole pagare.", en: "We need to distinguish between those who can't pay and those who won't." }, drill: { jp: "La distinzione non è chiara", en: "The distinction isn't clear" }, accept: ["differentiation", "difference", "separation", "contrast"], hint: "\"dees-teen-TSYOH-neh\" — from distinguere (u53). Senza distinzione = without exception; una persona di grande distinzione = a very refined person." },
        { id: "it-u91l2-ambiguo", type: "vocab", front: "ambiguo", reading: "ambiguo", meaning: "ambiguous", example: { jp: "La frase è ambigua, perché si può leggere in due modi diversi.", en: "The sentence is ambiguous, because it can be read in two different ways." }, drill: { jp: "Il suo messaggio era ambiguo", en: "His message was ambiguous" }, accept: ["equivocal", "unclear", "double-edged", "open to interpretation"], hint: "\"am-BEE-gwoh\" — stress on BEE, gu = gw. Of people too: un tipo ambiguo = a shady character." },
        { id: "it-u91l2-implicito", type: "vocab", front: "implicito", reading: "implicito", meaning: "implicit", example: { jp: "Nel suo discorso c'era un'accusa implicita al governo, anche se non l'ha mai detto chiaramente.", en: "In his speech there was an implicit accusation against the government, even though he never said so clearly." }, drill: { jp: "C'era un accordo implicito tra noi", en: "There was an unspoken agreement between us" }, accept: ["implied", "tacit", "unspoken", "understood"], hint: "\"eem-PLEE-chee-toh\" — stress on PLEE. Opposite of esplicito; same family as implicare (u52)." },
        { id: "it-u91l2-esplicito", type: "vocab", front: "esplicito", reading: "esplicito", meaning: "explicit", example: { jp: "Il contratto è esplicito: se paghi in ritardo, devi pagare anche una multa.", en: "The contract is explicit: if you pay late, you also have to pay a fine." }, drill: { jp: "Il divieto è esplicito", en: "The ban is explicit" }, accept: ["express", "spelled out", "outright", "unambiguous"], hint: "\"es-PLEE-chee-toh\" — stress on PLEE, like implicito. Contenuti espliciti = explicit content, as in English." },
      ],
    },
    {
      id: "it-u91l3",
      unit: 91,
      lesson: 3,
      title: "Quanto conta",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Say how much a point matters — negligible, marginal, considerable, substantial, or simply beside the point.",
      items: [
        { id: "it-u91l3-trascurabile", type: "vocab", front: "trascurabile", reading: "trascurabile", meaning: "negligible", example: { jp: "La differenza di prezzo è trascurabile, quindi scegliamo il prodotto di qualità migliore.", en: "The price difference is negligible, so let's choose the better-quality product." }, drill: { jp: "Il rischio è trascurabile", en: "The risk is negligible" }, accept: ["insignificant", "minor", "slight", "inconsequential"], hint: "\"tras-koo-RAH-bee-leh\" — from trascurare (u60), to neglect: something you can afford to neglect. One form for both genders." },
        { id: "it-u91l3-considerevole", type: "vocab", front: "considerevole", reading: "considerevole", meaning: "considerable", example: { jp: "Il progetto richiede un investimento considerevole, ma tra dieci anni il risparmio sarà enorme.", en: "The project needs a considerable investment, but in ten years the savings will be huge." }, drill: { jp: "Il danno è considerevole", en: "The damage is considerable" }, accept: ["sizeable", "significant", "appreciable", "large"], hint: "\"kon-see-deh-REH-voh-leh\" — from considerare (u75): big enough to take into account. Formal; in speech, notevole." },
        { id: "it-u91l3-sostanziale", type: "vocab", front: "sostanziale", reading: "sostanziale", meaning: "substantial", example: { jp: "Tra le due proposte non c'è una differenza sostanziale, quindi decidete voi.", en: "There's no substantial difference between the two proposals, so you decide." }, drill: { jp: "Il problema sostanziale resta questo", en: "The real problem remains this one" }, accept: ["essential", "fundamental", "material", "real"], hint: "\"sos-tan-TSYAH-leh\" — from la sostanza (substance). It means both big and essential: una differenza sostanziale = a real, not cosmetic, difference." },
        { id: "it-u91l3-marginale", type: "vocab", front: "marginale", reading: "marginale", meaning: "marginal", example: { jp: "Il tema è interessante, ma nel dibattito di oggi ha un ruolo marginale.", en: "The topic is interesting, but in today's debate it plays a marginal role." }, drill: { jp: "Il problema è del tutto marginale", en: "The problem is entirely marginal" }, accept: ["peripheral", "secondary", "borderline", "on the fringe"], hint: "\"mar-jee-NAH-leh\" — from il margine (margin, edge). Of people: emarginato = marginalised." },
        { id: "it-u91l3-rilevante", type: "vocab", front: "rilevante", reading: "rilevante", meaning: "relevant", example: { jp: "Il fatto che lui fosse presente è rilevante, perché dimostra che sapeva tutto.", en: "The fact that he was present is relevant, because it shows he knew everything." }, drill: { jp: "Questo fatto è molto rilevante", en: "This fact is highly relevant" }, accept: ["significant", "important", "material to", "noteworthy"], hint: "\"ree-leh-VAN-teh\" — mostly significant, important, not just on topic: un aumento rilevante = a significant rise." },
        { id: "it-u91l3-irrilevante", type: "vocab", front: "irrilevante", reading: "irrilevante", meaning: "irrelevant", example: { jp: "Che sia ricco o povero è irrilevante: la legge deve essere uguale per tutti.", en: "Whether he's rich or poor is irrelevant: the law must be the same for everyone." }, drill: { jp: "Il prezzo è irrilevante", en: "The price is irrelevant" }, accept: ["immaterial", "beside the point", "unimportant", "of no consequence"], hint: "\"eer-ree-leh-VAN-teh\" — in- becomes ir- before r, so the r doubles: irrilevante, irregolare." },
      ],
    },
    {
      id: "it-u91l4",
      unit: 91,
      lesson: 4,
      title: "Relativamente",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Qualify a statement so it holds — relatively, in some respects, broadly speaking, in itself, more than anything.",
      items: [
        { id: "it-u91l4-relativamente", type: "vocab", front: "relativamente", reading: "relativamente", meaning: "relatively", example: { jp: "L'esame è stato relativamente facile, anche se alcune domande erano un po' ambigue.", en: "The exam was relatively easy, even though some questions were a bit ambiguous." }, drill: { jp: "La casa è relativamente economica", en: "The house is relatively cheap" }, accept: ["comparatively", "fairly", "reasonably", "in relative terms"], hint: "\"reh-la-tee-va-MEN-teh\" — relativo + -mente. Relativamente a = with regard to: relativamente al punto due." },
        { id: "it-u91l4-percertiversi", type: "vocab", front: "per certi versi", reading: "percertiversi", meaning: "in some respects", example: { jp: "Per certi versi la vita in campagna è più dura, ma per altri è molto più semplice.", en: "In some respects life in the countryside is harder, but in others it's much simpler." }, drill: { jp: "Hai ragione per certi versi", en: "You're right in some ways" }, accept: ["in some ways", "in certain respects", "in a way", "from some angles"], hint: "\"per CHER-tee VER-see\" — il verso = direction, way. Often paired: per certi versi … per altri … = in some ways … in others …" },
        { id: "it-u91l4-inlineadimassima", type: "vocab", front: "in linea di massima", reading: "inlineadimassima", meaning: "broadly speaking", example: { jp: "In linea di massima il piano mi convince, però vorrei vedere i numeri prima di decidere.", en: "Broadly speaking the plan convinces me, but I'd like to see the figures before deciding." }, drill: { jp: "Sono d'accordo in linea di massima", en: "I agree in principle" }, accept: ["in principle", "as a rule", "in general terms", "roughly speaking"], hint: "\"een LEE-neh-a dee MAS-see-ma\" — literally \"along the line of the maximum\". It signals a yes with reservations: in linea di massima sì." },
        { id: "it-u91l4-diperse", type: "vocab", front: "di per sé", reading: "diperse", meaning: "in itself", example: { jp: "Il denaro di per sé non porta la felicità, ma rende la vita molto più facile.", en: "Money in itself doesn't bring happiness, but it makes life much easier." }, drill: { jp: "L'idea di per sé è buona", en: "The idea in itself is good" }, accept: ["per se", "as such", "by itself", "intrinsically"], hint: "\"dee per SEH\" — sé carries the accent (self); se without it means if. Il problema di per sé non è grave = the problem as such isn't serious." },
        { id: "it-u91l4-piuchealtro", type: "vocab", front: "più che altro", reading: "piuchealtro", meaning: "more than anything", example: { jp: "Non era arrabbiato; più che altro era deluso, perché nessuno lo aveva ascoltato.", en: "He wasn't angry; more than anything he was disappointed, because nobody had listened to him." }, drill: { jp: "Era stanco più che altro", en: "He was tired more than anything" }, accept: ["mainly", "mostly", "chiefly", "more than anything else"], hint: "\"pyoo keh AL-troh\" — literally \"more than other\". It corrects your own first word: non è timido, più che altro è stanco." },
        { id: "it-u91l4-inmisuraminore", type: "vocab", front: "in misura minore", reading: "inmisuraminore", meaning: "to a lesser extent", example: { jp: "La crisi è un problema soprattutto per i giovani e, in misura minore, per le famiglie con figli.", en: "The crisis is a problem above all for young people and, to a lesser extent, for families with children." }, drill: { jp: "Lo stesso vale per Torino in misura minore", en: "The same goes for Turin to a lesser extent" }, accept: ["less so", "to a smaller degree", "to a lesser degree", "less"], hint: "\"een mee-ZOO-ra mee-NOH-reh\" — la misura = measure, from misurare (u47). The mirror image: in misura maggiore = to a greater extent." },
      ],
    },
  ],
};
