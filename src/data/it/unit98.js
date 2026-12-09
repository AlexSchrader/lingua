// IT Unit 98 — Rischio e incertezza (slot: risk) — B2
// Risk and uncertainty as argument: taking a risk and what is at stake,
// probability and the unforeseen, precaution, and situations that could tip
// either way. Relies on B1 u54 (il rischio, incerto, l'ipotesi, la possibilità,
// prevedere) and u86 (il pericolo, il danno). Every example weighs a risk in two
// clauses: se / anche se / perché / quindi, with è probabile che + congiuntivo.
// il dubbio stays uncarded (its gloss collides with dubitare).
export const IT_UNIT98 = {
  id: "it-u98",
  lang: "it",
  title: "Rischio e incertezza",
  order: 98,
  stage: "b2",
  lessons: [
    {
      id: "it-u98l1",
      unit: 98,
      lesson: 1,
      title: "Rischiare",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Weigh up whether a risk is worth taking — say what is at stake, call a plan rash, and argue for going all in.",
      items: [
        { id: "it-u98l1-rischiare", type: "vocab", front: "rischiare", reading: "rischiare", meaning: "to run the risk", example: { jp: "Se decidi di lasciare il lavoro adesso, rischi di restare senza stipendio per mesi.", en: "If you decide to leave your job now, you risk going without a salary for months." }, drill: { jp: "Non vale la pena rischiare la vita", en: "It's not worth risking your life" }, accept: ["to risk", "to chance", "to hazard", "to put at risk"], hint: "\"ree-SKYAH-reh\" — sch is a hard sk. Rischiare di + infinitive = to risk doing: rischio di perdere il treno. From il rischio (u54)." },
        { id: "it-u98l1-rischioso", type: "vocab", front: "rischioso", reading: "rischioso", meaning: "risky", example: { jp: "È un progetto rischioso, perché nessuno sa come reagirà il mercato.", en: "It's a risky project, because nobody knows how the market will react." }, drill: { jp: "Il viaggio sembra troppo rischioso", en: "The trip seems too risky" }, accept: ["hazardous", "chancy", "dicey", "perilous"], hint: "\"ree-SKYOH-zo\" — a single s between vowels sounds like z. Il rischio + -oso; feminine rischiosa." },
        { id: "it-u98l1-azzardato", type: "vocab", front: "azzardato", reading: "azzardato", meaning: "rash", example: { jp: "Mi sembra azzardato cambiare città senza avere un lavoro, anche se capisco perché vuoi farlo.", en: "It seems rash to me to move cities without a job, even though I understand why you want to." }, drill: { jp: "Il tuo progetto è troppo azzardato", en: "Your plan is too rash" }, accept: ["reckless", "foolhardy", "hasty", "ill-advised"], hint: "\"ad-dzar-DAH-toh\" — zz is a voiced dz. From l'azzardo, a gamble — the same root as English hazard. Il gioco d'azzardo = gambling." },
        { id: "it-u98l1-scommettere", type: "vocab", front: "scommettere", reading: "scommettere", meaning: "to bet", example: { jp: "Ho scommesso cento euro che l'Italia avrebbe vinto, ma ho perso tutto.", en: "I bet a hundred euros that Italy would win, but I lost the lot." }, drill: { jp: "Non mi piace scommettere sul calcio", en: "I don't like betting on football" }, accept: ["to wager", "to gamble", "to place a bet", "to stake money"], hint: "\"skom-MET-teh-reh\" — conjugated like mettere: ho scommesso. Scommettere su = to bet on; la scommessa = the bet. Scommetto che… = I bet that…" },
        { id: "it-u98l1-lapostaingioco", type: "vocab", front: "la posta in gioco", reading: "lapostaingioco", meaning: "the stakes", example: { jp: "La posta in gioco è così alta che non possiamo permetterci di sbagliare.", en: "The stakes are so high that we can't afford to get it wrong." }, drill: { jp: "La posta in gioco è enorme", en: "The stakes are enormous" }, accept: ["what's at stake", "the stake", "what is at stake"], hint: "\"POS-ta een JOH-ko\" — la posta is also the post (u41); here it is the stake on the table. Feminine and singular, where English says 'the stakes'." },
        { id: "it-u98l1-giocarsiiltuttopertutto", type: "vocab", front: "giocarsi il tutto per tutto", reading: "giocarsiiltuttopertutto", meaning: "to go for broke", example: { jp: "Visto che non abbiamo più niente da perdere, tanto vale giocarsi il tutto per tutto.", en: "Seeing that we've nothing left to lose, we might as well go for broke." }, drill: { jp: "Ora bisogna giocarsi il tutto per tutto", en: "Now we have to go all out" }, accept: ["to risk everything", "to go all in", "to stake everything", "to bet everything"], hint: "\"joh-KAR-see eel TOOT-toh per TOOT-toh\" — literally 'to play the all for the all'. The reflexive moves with the person: mi gioco il tutto per tutto." },
      ],
    },
    {
      id: "it-u98l2",
      unit: 98,
      lesson: 2,
      title: "Probabile o no",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Estimate how likely something is — probable, unlikely, pure chance — and plan around the unforeseen.",
      items: [
        { id: "it-u98l2-laprobabilita", type: "vocab", front: "la probabilità", reading: "laprobabilita", meaning: "probability", example: { jp: "Secondo gli esperti la probabilità che piova domani è bassa, ma porto comunque la giacca.", en: "According to the experts the probability of rain tomorrow is low, but I'm taking my jacket anyway." }, drill: { jp: "La probabilità di vincere è minima", en: "The chance of winning is tiny" }, accept: ["likelihood", "chance", "odds", "chances"], hint: "\"pro-ba-bee-lee-TAH\" — stressed on the end and invariable: le probabilità. Feminine. Ho poche probabilità = I don't stand much chance." },
        { id: "it-u98l2-probabile", type: "vocab", front: "probabile", reading: "probabile", meaning: "likely", example: { jp: "È probabile che il treno arrivi in ritardo, quindi partiamo con un po' di anticipo.", en: "The train will probably be late, so let's leave a little early." }, drill: { jp: "Un ritardo è molto probabile", en: "A delay is very likely" }, accept: ["probable", "plausible", "expected", "on the cards"], hint: "\"pro-BAH-bee-leh\" — stress on BA. È probabile che + congiuntivo: è probabile che venga. Probabilmente (u37) is the adverb." },
        { id: "it-u98l2-improbabile", type: "vocab", front: "improbabile", reading: "improbabile", meaning: "unlikely", example: { jp: "È improbabile che il governo cambi idea, anche se la gente continua a protestare.", en: "The government is unlikely to change its mind, even though people keep protesting." }, drill: { jp: "Un accordo mi sembra improbabile", en: "An agreement seems unlikely to me" }, accept: ["improbable", "implausible", "far-fetched", "doubtful"], hint: "\"eem-pro-BAH-bee-leh\" — in- becomes im- before p. Like probabile, it takes the congiuntivo: è improbabile che succeda." },
        { id: "it-u98l2-imprevedibile", type: "vocab", front: "imprevedibile", reading: "imprevedibile", meaning: "unpredictable", example: { jp: "Il tempo in montagna è così imprevedibile che bisogna sempre portare una giacca in più.", en: "The weather in the mountains is so unpredictable that you always have to bring an extra jacket." }, drill: { jp: "Il mercato è del tutto imprevedibile", en: "The market is completely unpredictable" }, accept: ["unforeseeable", "erratic", "volatile", "capricious"], hint: "\"eem-preh-veh-DEE-bee-leh\" — im + prevedere (u54, to foresee) + -ibile. One form for both genders." },
        { id: "it-u98l2-limprevisto", type: "vocab", front: "l'imprevisto", reading: "limprevisto", meaning: "unforeseen event", example: { jp: "Se non ci sono imprevisti, finiremo il progetto entro venerdì.", en: "If nothing unexpected comes up, we'll finish the project by Friday." }, drill: { jp: "L'imprevisto fa parte del viaggio", en: "The unexpected is part of the journey" }, accept: ["the unexpected", "hitch", "setback", "contingency"], hint: "\"eem-preh-VEES-toh\" — masculine: un imprevisto. The participle of prevedere: what was not foreseen. Salvo imprevisti = barring surprises." },
        { id: "it-u98l2-casuale", type: "vocab", front: "casuale", reading: "casuale", meaning: "random", example: { jp: "Non è stato un incontro casuale: sapevo benissimo che lui sarebbe venuto.", en: "It wasn't a chance meeting: I knew perfectly well that he would come." }, drill: { jp: "Il numero è del tutto casuale", en: "The number is completely random" }, accept: ["chance", "accidental", "haphazard", "fortuitous"], hint: "\"ka-ZWAH-leh\" — false friend: it means random or by chance, NOT casual (that is informale). Per caso (u49) = by chance." },
      ],
    },
    {
      id: "it-u98l3",
      unit: 98,
      lesson: 3,
      title: "Le precauzioni",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Argue for playing it safe — propose precautions, check before acting, and contain the damage when something goes wrong.",
      items: [
        { id: "it-u98l3-laprecauzione", type: "vocab", front: "la precauzione", reading: "laprecauzione", meaning: "precaution", example: { jp: "Anche se il rischio è basso, prendiamo tutte le precauzioni necessarie perché i bambini siano al sicuro.", en: "Even though the risk is low, we're taking every necessary precaution so that the children are safe." }, drill: { jp: "La precauzione più importante è lavarsi le mani", en: "The most important precaution is washing your hands" }, accept: ["safeguard", "safety measure", "preventive measure", "precautionary measure"], hint: "\"preh-kow-TSYOH-neh\" — feminine, like every -zione noun. Per precauzione = as a precaution; prendere precauzioni = to take precautions." },
        { id: "it-u98l3-prudente", type: "vocab", front: "prudente", reading: "prudente", meaning: "prudent", example: { jp: "Sarebbe più prudente aspettare i risultati prima di prendere una decisione così importante.", en: "It would be wiser to wait for the results before taking such an important decision." }, drill: { jp: "Il medico è sempre molto prudente", en: "The doctor is always very cautious" }, accept: ["cautious", "careful", "sensible", "wise"], hint: "\"proo-DEN-teh\" — one form for both genders. La prudenza = prudence. Sii prudente! = be careful!" },
        { id: "it-u98l3-lacautela", type: "vocab", front: "la cautela", reading: "lacautela", meaning: "caution", example: { jp: "Bisogna leggere questi dati con cautela, perché il campione è molto piccolo.", en: "These figures need to be read with caution, because the sample is very small." }, drill: { jp: "La cautela è sempre necessaria", en: "Caution is always necessary" }, accept: ["care", "wariness", "carefulness", "circumspection"], hint: "\"kow-TEH-la\" — au glides into one syllable, kow. Feminine. Con cautela = cautiously; a notch more formal than attenzione." },
        { id: "it-u98l3-assicurarsi", type: "vocab", front: "assicurarsi", reading: "assicurarsi", meaning: "to make sure", example: { jp: "Prima di accettare il contratto, assicurati di aver capito tutte le clausole.", en: "Before you accept the contract, make sure you've understood every clause." }, drill: { jp: "Bisogna sempre assicurarsi che tutto funzioni", en: "You always have to make sure everything works" }, accept: ["to ensure", "to make certain", "to check", "to double-check"], hint: "\"as-see-koo-RAR-see\" — assicurarsi che + congiuntivo, or di + infinitive. Without -si, assicurare = to insure or assure; l'assicurazione (u66) = insurance." },
        { id: "it-u98l3-ilmarginedierrore", type: "vocab", front: "il margine di errore", reading: "ilmarginedierrore", meaning: "margin of error", example: { jp: "Il sondaggio ha un margine di errore del tre per cento, quindi non sappiamo ancora chi vincerà.", en: "The poll has a margin of error of three per cent, so we still don't know who will win." }, drill: { jp: "Il margine di errore è troppo alto", en: "The margin of error is too high" }, accept: ["error margin", "leeway", "room for error", "tolerance"], hint: "\"MAR-jee-neh dee er-ROH-reh\" — il margine is masculine despite the -e. Non c'è margine di errore = there is no room for mistakes." },
        { id: "it-u98l3-limitareidanni", type: "vocab", front: "limitare i danni", reading: "limitareidanni", meaning: "to limit the damage", example: { jp: "Ormai il progetto è fallito, ma possiamo ancora limitare i danni se ci muoviamo subito.", en: "The project has failed by now, but we can still limit the damage if we act at once." }, drill: { jp: "Adesso dobbiamo limitare i danni", en: "Now we have to limit the damage" }, accept: ["to minimise the damage", "damage control", "to contain the damage", "to cut one's losses", "to minimize the damage"], hint: "\"lee-mee-TAH-reh ee DAHN-nee\" — il danno (u86) in the plural. The set phrase for damage control after a mistake or a crisis." },
      ],
    },
    {
      id: "it-u98l4",
      unit: 98,
      lesson: 4,
      title: "In bilico",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Describe a situation that could tip either way — an insecure job, a wavering decision, prices that rise and fall.",
      items: [
        { id: "it-u98l4-lincertezza", type: "vocab", front: "l'incertezza", reading: "lincertezza", meaning: "uncertainty", example: { jp: "L'incertezza sul futuro è così forte che molte famiglie preferiscono risparmiare invece di spendere.", en: "Uncertainty about the future is so strong that many families prefer to save rather than spend." }, drill: { jp: "L'incertezza mi fa paura", en: "Uncertainty frightens me" }, accept: ["doubt", "insecurity", "indecision", "unpredictability"], hint: "\"een-cher-TET-tsa\" — feminine: un'incertezza. Incerto (u54) + -ezza, the opposite of la certezza." },
        { id: "it-u98l4-precario", type: "vocab", front: "precario", reading: "precario", meaning: "precarious", example: { jp: "Molti giovani hanno un lavoro precario, per cui non riescono a fare progetti per il futuro.", en: "Many young people have insecure jobs, which is why they can't make plans for the future." }, drill: { jp: "Il suo contratto è ancora precario", en: "His contract is still insecure" }, accept: ["insecure", "shaky", "temporary", "tenuous"], hint: "\"preh-KAH-ryoh\" — in Italy above all a work word: un precario is someone on rolling short contracts, and il precariato is that whole class of workers." },
        { id: "it-u98l4-instabile", type: "vocab", front: "instabile", reading: "instabile", meaning: "unstable", example: { jp: "Il governo è così instabile che nessuno sa se arriverà alla fine dell'anno.", en: "The government is so unstable that nobody knows whether it will last until the end of the year." }, drill: { jp: "Il tempo resta molto instabile", en: "The weather remains very changeable" }, accept: ["unsteady", "volatile", "changeable", "wobbly"], hint: "\"een-STAH-bee-leh\" — one form for both genders. Tempo instabile is the forecast's word for changeable weather. L'instabilità = instability." },
        { id: "it-u98l4-vacillare", type: "vocab", front: "vacillare", reading: "vacillare", meaning: "to waver", example: { jp: "Quando ha visto quanto costava la casa, la sua decisione ha cominciato a vacillare.", en: "When she saw how much the house cost, her decision began to waver." }, drill: { jp: "Non è il momento di vacillare", en: "This is no time to waver" }, accept: ["to falter", "to wobble", "to totter", "to sway"], hint: "\"va-cheel-LAH-reh\" — held ll. Of a body that sways, and above all of a resolve, a faith or a government that wavers." },
        { id: "it-u98l4-fluttuare", type: "vocab", front: "fluttuare", reading: "fluttuare", meaning: "to fluctuate", example: { jp: "I prezzi dell'energia continuano a fluttuare, quindi è difficile fare un bilancio preciso.", en: "Energy prices keep fluctuating, so it's hard to take accurate stock." }, drill: { jp: "La valuta può fluttuare molto", en: "The currency can fluctuate a lot" }, accept: ["to vary", "to rise and fall", "to swing", "to float"], hint: "\"floot-TWAH-reh\" — held tt. From il flutto, a literary word for a wave. Of prices, currencies and moods." },
        { id: "it-u98l4-inbilico", type: "vocab", front: "in bilico", reading: "inbilico", meaning: "hanging in the balance", example: { jp: "Il risultato è rimasto in bilico fino all'ultimo minuto, poi ha vinto la squadra di casa.", en: "The result hung in the balance until the last minute, then the home team won." }, drill: { jp: "Il suo futuro è in bilico", en: "His future hangs in the balance" }, accept: ["in the balance", "on a knife edge", "teetering", "in limbo"], hint: "\"een BEE-lee-ko\" — il bilico, the point of balance, lives only in this phrase. Essere in bilico tra due scelte = to be torn between two choices." },
      ],
    },
  ],
};
