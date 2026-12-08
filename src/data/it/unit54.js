// IT Unit 54 — Forse sì, forse no (slot: hedging) — B1
// The hedges a speaker uses to avoid sounding categorical: può darsi, chissà,
// a quanto pare; the language of doubt and risk (incerto, l'ipotesi, il rischio);
// approximation (più o meno, circa, pressappoco); and, at the other end, real
// certainty and prediction (senza dubbio, evidente, prevedere). Relies on A2
// forse / probabilmente / magari / sicuro / certo (u37), immaginare / dubitare
// (u47) and mi pare (u51). Può darsi che, suppongo che and c'è la possibilità che
// take the congiuntivo, used correctly here and drilled at u69.
export const IT_UNIT54 = {
  id: "it-u54",
  lang: "it",
  title: "Forse sì, forse no",
  order: 54,
  stage: "b1",
  lessons: [
    {
      id: "it-u54l1",
      unit: 54,
      lesson: 1,
      title: "Può darsi",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Answer without committing yourself — it may be, who knows, apparently, you never know — and report what is only alleged.",
      items: [
        { id: "it-u54l1-puodarsi", type: "vocab", front: "può darsi", reading: "puodarsi", meaning: "it may be", example: { jp: "Può darsi che piova domani, quindi prendi la giacca.", en: "It may rain tomorrow, so take your jacket." }, drill: { jp: "Può darsi che abbia ragione", en: "He may be right" }, accept: ["it could be", "possibly", "maybe so", "it's possible"], hint: "\"pwoh DAR-see\" — può darsi che + congiuntivo: può darsi che sia vero. On its own, Può darsi = could be." },
        { id: "it-u54l1-chissa", type: "vocab", front: "chissà", reading: "chissa", meaning: "who knows", example: { jp: "Chissà se Marco verrà alla festa, perché non risponde mai al telefono.", en: "Who knows if Marco will come to the party, because he never answers the phone." }, drill: { jp: "Chissà dove abita adesso", en: "Who knows where he lives now" }, accept: ["heaven knows", "goodness knows", "i wonder", "nobody knows"], hint: "\"kees-SAH\" — chi + sa, the s doubled, stress at the end. Often means \"I wonder\": Chissà cosa pensa." },
        { id: "it-u54l1-nonsisamai", type: "vocab", front: "non si sa mai", reading: "nonsisamai", meaning: "you never know", example: { jp: "Porto qualcosa da mangiare, perché non si sa mai quando arriviamo.", en: "I'm bringing something to eat, because you never know when we'll get there." }, drill: { jp: "Con lui non si sa mai", en: "With him you never know" }, accept: ["one never knows", "who can tell", "just in case", "you can never tell"], hint: "\"non see sah MAH-ee\" — si sa = one knows (impersonal si). Said as you pack the umbrella: Non si sa mai!" },
        { id: "it-u54l1-aquantopare", type: "vocab", front: "a quanto pare", reading: "aquantopare", meaning: "apparently", example: { jp: "A quanto pare il negozio è chiuso, quindi torniamo domani.", en: "Apparently the shop is closed, so we'll come back tomorrow." }, drill: { jp: "A quanto pare ha vinto Giulia", en: "Apparently Giulia won" }, accept: ["it seems", "seemingly", "so it seems", "evidently"], hint: "\"ah KWAHN-toh PAH-reh\" — \"from how much it appears\". Pare is the same verb as mi pare (u51). It reports; it doesn't vouch." },
        { id: "it-u54l1-presunto", type: "vocab", front: "presunto", reading: "presunto", meaning: "alleged", example: { jp: "Il sindaco nega il presunto accordo con l'azienda, ma nessuno gli crede.", en: "The mayor denies the alleged deal with the company, but nobody believes him." }, drill: { jp: "Parlano di un presunto accordo", en: "They're talking about an alleged deal" }, accept: ["supposed", "presumed", "so-called", "reputed"], hint: "\"preh-ZOON-toh\" — s is z. The past participle of presumere: the news word for something not yet proven — il presunto colpevole." },
        { id: "it-u54l1-supporre", type: "vocab", front: "supporre", reading: "supporre", meaning: "to suppose", example: { jp: "Suppongo che tu abbia ragione, anche se non ne sono sicuro.", en: "I suppose you're right, although I'm not sure of it." }, drill: { jp: "Possiamo supporre che sia vero", en: "We can suppose it's true" }, accept: ["to assume", "to presume", "to guess", "to imagine"], hint: "\"soop-POR-reh\" — conjugates like porre: suppongo, supponi, ho supposto. Supponiamo che… = let's say that…" },
      ],
    },
    {
      id: "it-u54l2",
      unit: 54,
      lesson: 2,
      title: "Non ne sono sicuro",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Say how sure you are and weigh up a risk before deciding — uncertain, doubtful, hesitant, a real possibility.",
      items: [
        { id: "it-u54l2-incerto", type: "vocab", front: "incerto", reading: "incerto", meaning: "uncertain", example: { jp: "Il futuro dell'azienda è incerto, perciò molti dipendenti cercano un altro lavoro.", en: "The company's future is uncertain, so many employees are looking for another job." }, drill: { jp: "Il risultato è ancora incerto", en: "The result is still uncertain" }, accept: ["unsure", "unclear", "undecided", "unsettled"], hint: "\"een-CHER-toh\" — in + certo (u37). Il tempo è incerto = the weather is unsettled." },
        { id: "it-u54l2-dubbioso", type: "vocab", front: "dubbioso", reading: "dubbioso", meaning: "doubtful", example: { jp: "Mio padre è dubbioso, perché il prezzo gli sembra troppo basso.", en: "My father is doubtful, because the price seems too low to him." }, drill: { jp: "Lo vedo ancora dubbioso", en: "I can see he's still doubtful" }, accept: ["skeptical", "sceptical", "unconvinced", "dubious"], hint: "\"doob-BYOH-zoh\" — hold the bb; s is z. From il dubbio, doubt. It describes a person; for a fact use incerto." },
        { id: "it-u54l2-esitare", type: "vocab", front: "esitare", reading: "esitare", meaning: "to hesitate", example: { jp: "Se ti serve qualcosa, non esitare a chiamarmi.", en: "If you need anything, don't hesitate to call me." }, drill: { jp: "Perché continui a esitare", en: "Why do you keep hesitating" }, accept: ["to waver", "to hold back", "to dither", "to falter"], hint: "\"eh-zee-TAH-reh\" — s is z, stress on TAH. Senza esitare = without hesitating. Non esitate a contattarci = don't hesitate to contact us." },
        { id: "it-u54l2-lipotesi", type: "vocab", front: "l'ipotesi", reading: "lipotesi", meaning: "hypothesis", example: { jp: "La polizia ha un'ipotesi, però deve ancora controllarla.", en: "The police have a theory, but they still have to check it." }, drill: { jp: "L'ipotesi mi sembra giusta", en: "The hypothesis seems right to me" }, accept: ["theory", "assumption", "supposition", "conjecture"], hint: "\"ee-POH-teh-zee\" — stress on POH. Feminine (un'ipotesi), and the plural is the same: le ipotesi." },
        { id: "it-u54l2-lapossibilita", type: "vocab", front: "la possibilità", reading: "lapossibilita", meaning: "possibility", example: { jp: "C'è la possibilità che il volo parta in ritardo, quindi controlla l'orario.", en: "There's a possibility the flight will leave late, so check the timetable." }, drill: { jp: "La possibilità di vincere è bassa", en: "The chance of winning is low" }, accept: ["chance", "opportunity", "likelihood", "prospect"], hint: "\"pos-see-bee-lee-TAH\" — stress on the accented end. Feminine, unchanged in the plural. Avere la possibilità di = to have the chance to." },
        { id: "it-u54l2-ilrischio", type: "vocab", front: "il rischio", reading: "ilrischio", meaning: "risk", example: { jp: "Se non prenoti adesso, corri il rischio di restare senza biglietto.", en: "If you don't book now, you run the risk of ending up without a ticket." }, drill: { jp: "Il rischio è troppo alto", en: "The risk is too high" }, accept: ["danger", "hazard", "gamble", "peril"], hint: "\"REES-kyoh\" — sch is sk. Masculine. Correre il rischio = to run the risk; rischiare = to risk." },
      ],
    },
    {
      id: "it-u54l3",
      unit: 54,
      lesson: 3,
      title: "Più o meno",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Give a rough answer when you don't know exactly — about, roughly, more or less, around eight, in a sense.",
      items: [
        { id: "it-u54l3-piuomeno", type: "vocab", front: "più o meno", reading: "piuomeno", meaning: "more or less", example: { jp: "Il viaggio dura più o meno tre ore, se non c'è traffico.", en: "The journey takes more or less three hours, if there's no traffic." }, drill: { jp: "Ho capito più o meno tutto", en: "I understood more or less everything" }, accept: ["give or take", "kind of", "sort of", "pretty much"], hint: "\"pyoo oh MEH-noh\" — più (u20) + o + meno. Come stai? — Più o meno = so-so." },
        { id: "it-u54l3-circa", type: "vocab", front: "circa", reading: "circa", meaning: "approximately", example: { jp: "Alla festa c'erano circa cento persone, quindi non ho parlato con tutti.", en: "There were about a hundred people at the party, so I didn't talk to everyone." }, drill: { jp: "Abbiamo aspettato circa un'ora", en: "We waited about an hour" }, accept: ["about", "around", "some", "or so"], hint: "\"CHEER-ka\" — c before i is ch. Same as English circa, but everyday: circa cento persone." },
        { id: "it-u54l3-pressappoco", type: "vocab", front: "pressappoco", reading: "pressappoco", meaning: "roughly", example: { jp: "Non ricordo il prezzo esatto, ma pressappoco erano venti euro.", en: "I don't remember the exact price, but it was roughly twenty euros." }, drill: { jp: "È pressappoco la stessa cosa", en: "It's roughly the same thing" }, accept: ["nearly", "just about", "in round numbers", "near enough"], hint: "\"pres-sap-POK-koh\" — presso + a + poco, run together: hold the ss, pp and kk. A little more casual than circa." },
        { id: "it-u54l3-inuncertosenso", type: "vocab", front: "in un certo senso", reading: "inuncertosenso", meaning: "in a sense", example: { jp: "In un certo senso hai ragione, però non sono del tutto d'accordo.", en: "In a sense you're right, but I don't entirely agree." }, drill: { jp: "In un certo senso è vero", en: "In a sense it's true" }, accept: ["in a way", "in some sense", "in one way", "to some extent"], hint: "\"een oon CHER-toh SEN-soh\" — certo before a noun means \"a certain\", not \"sure\": una certa età. A polite half-yes." },
        { id: "it-u54l3-vago", type: "vocab", front: "vago", reading: "vago", meaning: "vague", example: { jp: "La sua risposta è stata vaga, quindi non ho capito cosa vuole.", en: "His answer was vague, so I didn't understand what he wants." }, drill: { jp: "Ho un ricordo vago", en: "I have a vague memory" }, accept: ["hazy", "fuzzy", "imprecise", "indistinct"], hint: "\"VAH-goh\" — hard g; plural vaghi (the h keeps it hard). Also wandering: uno sguardo vago = a faraway look." },
        { id: "it-u54l3-verso", type: "vocab", front: "verso", reading: "verso", meaning: "towards", example: { jp: "Arrivo verso le otto, però se c'è traffico ti chiamo.", en: "I'll arrive around eight, but if there's traffic I'll call you." }, drill: { jp: "Camminiamo verso la stazione", en: "We're walking towards the station" }, accept: ["toward", "in the direction of", "around", "near"], hint: "\"VER-soh\" — two jobs: direction (verso casa) and a rough time (verso le otto). Before a pronoun add di: verso di me." },
      ],
    },
    {
      id: "it-u54l4",
      unit: 54,
      lesson: 4,
      title: "Senza dubbio",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Say what you are sure of and predict what will happen — no doubt, evidently, I guarantee it, nobody could have foreseen it.",
      items: [
        { id: "it-u54l4-senzadubbio", type: "vocab", front: "senza dubbio", reading: "senzadubbio", meaning: "no doubt", example: { jp: "È senza dubbio il miglior film dell'anno, anche se a me non è piaciuto.", en: "It's without doubt the best film of the year, even though I didn't like it." }, drill: { jp: "Domani pioverà senza dubbio", en: "It'll rain tomorrow, no doubt" }, accept: ["without a doubt", "doubtless", "surely", "beyond doubt"], hint: "\"SEN-tsa DOOB-byoh\" — senza (u29) + il dubbio, doubt. Dubbio isn't carded on its own — dubitare (u47) is the verb." },
        { id: "it-u54l4-indubbiamente", type: "vocab", front: "indubbiamente", reading: "indubbiamente", meaning: "undoubtedly", example: { jp: "Indubbiamente è un buon progetto, ma costa troppo.", en: "It's undoubtedly a good project, but it costs too much." }, drill: { jp: "È indubbiamente il più bravo", en: "He's undoubtedly the best" }, accept: ["unquestionably", "indisputably", "beyond question", "doubtlessly"], hint: "\"een-doob-byah-MEN-teh\" — in + dubbio + -mente. Formal; in speech senza dubbio is more common." },
        { id: "it-u54l4-evidente", type: "vocab", front: "evidente", reading: "evidente", meaning: "evident", example: { jp: "È evidente che sei stanco, quindi vai a dormire.", en: "It's evident that you're tired, so go to sleep." }, drill: { jp: "Il motivo è evidente a tutti", en: "The reason is evident to everyone" }, accept: ["clear", "manifest", "visible", "patent"], hint: "\"eh-vee-DEN-teh\" — stress on DEN. Same for m and f. È evidente che takes the indicative — it states a fact." },
        { id: "it-u54l4-garantire", type: "vocab", front: "garantire", reading: "garantire", meaning: "to guarantee", example: { jp: "Ti garantisco che il lavoro sarà finito entro venerdì, anche se dobbiamo lavorare di sera.", en: "I guarantee the work will be finished by Friday, even if we have to work in the evenings." }, drill: { jp: "Nessuno può garantire il risultato", en: "Nobody can guarantee the result" }, accept: ["to assure", "to ensure", "to vouch for", "to warrant"], hint: "\"gah-rahn-TEE-reh\" — an -isc- verb: garantisco, garantisci. La garanzia (u27) = the guarantee." },
        { id: "it-u54l4-prevedere", type: "vocab", front: "prevedere", reading: "prevedere", meaning: "to foresee", example: { jp: "Nessuno poteva prevedere la crisi, quindi molte aziende hanno chiuso.", en: "Nobody could have foreseen the crisis, so many companies closed." }, drill: { jp: "È impossibile prevedere il futuro", en: "It's impossible to predict the future" }, accept: ["to predict", "to anticipate", "to expect", "to see coming"], hint: "\"preh-veh-DEH-reh\" — pre + vedere, conjugated like vedere: prevedo, ho previsto. Also to provide for: la legge prevede…" },
        { id: "it-u54l4-laprevisione", type: "vocab", front: "la previsione", reading: "laprevisione", meaning: "forecast", example: { jp: "Secondo le previsioni domani piove, perciò rimandiamo la gita.", en: "According to the forecast it's raining tomorrow, so we're postponing the trip." }, drill: { jp: "La previsione era sbagliata", en: "The forecast was wrong" }, accept: ["prediction", "projection", "weather forecast", "outlook"], hint: "\"preh-vee-ZYOH-neh\" — s is z; feminine. Le previsioni del tempo = the weather forecast, usually plural." },
      ],
    },
  ],
};
