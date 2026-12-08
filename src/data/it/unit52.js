// IT Unit 52 — Cause e conseguenze (slot: cause) — B1
// Naming causes and effects and linking them in one sentence: the cause nouns
// (la causa, il motivo, la colpa), the effect nouns (la conseguenza, l'effetto,
// il risultato), the formal connectors (poiché, dunque, pertanto, di conseguenza)
// and the verbs of influence. Relies on A1 perché (u1), A2 quindi/perciò (u29),
// siccome/dato che (u36). la ragione is not carded: hai ragione is A2 (u44) and
// its gloss would collide with il motivo.
export const IT_UNIT52 = {
  id: "it-u52",
  lang: "it",
  title: "Cause e conseguenze",
  order: 52,
  stage: "b1",
  lessons: [
    {
      id: "it-u52l1",
      unit: 52,
      lesson: 1,
      title: "Il motivo",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Name the cause of something and who is to blame — because of the traffic, thanks to her help, it isn't my fault.",
      items: [
        { id: "it-u52l1-lacausa", type: "vocab", front: "la causa", reading: "lacausa", meaning: "cause", example: { jp: "La causa del ritardo è un guasto al treno, quindi arriveremo tardi.", en: "The cause of the delay is a fault on the train, so we'll arrive late." }, drill: { jp: "La causa non è chiara", en: "The cause isn't clear" }, accept: ["source", "root", "grounds", "what caused it"], hint: "\"KOW-za\" — au is a glide, s is z. Feminine. Also a lawsuit: fare causa a qualcuno = to sue someone." },
        { id: "it-u52l1-ilmotivo", type: "vocab", front: "il motivo", reading: "ilmotivo", meaning: "reason", example: { jp: "Non conosco il motivo, ma Giulia ha lasciato il lavoro all'improvviso.", en: "I don't know the reason, but Giulia suddenly left her job." }, drill: { jp: "Il motivo è semplice", en: "The reason is simple" }, accept: ["motive", "grounds for", "rationale", "purpose"], hint: "\"moh-TEE-voh\" — stress on TEE. Per questo motivo = for this reason. Also a tune or a pattern: un motivo musicale." },
        { id: "it-u52l1-acausadi", type: "vocab", front: "a causa di", reading: "acausadi", meaning: "because of", example: { jp: "A causa del traffico siamo arrivati in ritardo, perciò il capo era arrabbiato.", en: "Because of the traffic we arrived late, so the boss was angry." }, drill: { jp: "Siamo in ritardo a causa di Paolo", en: "We're late because of Paolo" }, accept: ["owing to", "on account of", "caused by", "by reason of"], hint: "\"ah KOW-za dee\" — di fuses with the article: a causa del traffico, della pioggia. Usually for bad causes; for good ones say grazie a." },
        { id: "it-u52l1-graziea", type: "vocab", front: "grazie a", reading: "graziea", meaning: "thanks to", example: { jp: "Grazie a te ho trovato lavoro, quindi stasera offro io.", en: "Thanks to you I found a job, so tonight it's my treat." }, drill: { jp: "Ho superato l'esame grazie a Giulia", en: "I passed the exam thanks to Giulia" }, accept: ["with the help of", "courtesy of", "on the strength of", "helped by"], hint: "\"GRAH-tsyeh ah\" — a fuses with the article: grazie al tuo aiuto, grazie alla pioggia. The positive twin of a causa di." },
        { id: "it-u52l1-lacolpa", type: "vocab", front: "la colpa", reading: "lacolpa", meaning: "fault", example: { jp: "Non è colpa mia se il treno è in ritardo, quindi non guardarmi così.", en: "It's not my fault if the train is late, so don't look at me like that." }, drill: { jp: "La colpa è del governo", en: "The government is to blame" }, accept: ["blame", "guilt", "wrongdoing", "culpability"], hint: "\"KOL-pa\" — feminine. È colpa mia = it's my fault (no article). Dare la colpa a qualcuno = to blame someone." },
        { id: "it-u52l1-provocare", type: "vocab", front: "provocare", reading: "provocare", meaning: "to bring about", example: { jp: "La pioggia ha provocato molti incidenti, perciò la strada è chiusa.", en: "The rain caused a lot of accidents, so the road is closed." }, drill: { jp: "Non voglio provocare problemi", en: "I don't want to cause problems" }, accept: ["to cause", "to provoke", "to trigger", "to give rise to"], hint: "\"pro-voh-KAH-reh\" — stress on KAH. Far more often \"to cause\" (an accident, a crisis) than \"to provoke\"; provocare qualcuno is to goad someone." },
      ],
    },
    {
      id: "it-u52l2",
      unit: 52,
      lesson: 2,
      title: "Gli effetti",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Explain what a decision led to — the result, the effect, what it implies — and link it with as a result.",
      items: [
        { id: "it-u52l2-laconseguenza", type: "vocab", front: "la conseguenza", reading: "laconseguenza", meaning: "consequence", example: { jp: "Se non paghi la multa, ci saranno conseguenze, quindi pagala subito.", en: "If you don't pay the fine there will be consequences, so pay it straight away." }, drill: { jp: "La conseguenza è chiara", en: "The consequence is clear" }, accept: ["outcome", "repercussion", "aftermath", "upshot"], hint: "\"kon-seh-GWEN-tsa\" — feminine. Di conseguenza (this unit) = as a result. Pagarne le conseguenze = to pay the price." },
        { id: "it-u52l2-leffetto", type: "vocab", front: "l'effetto", reading: "leffetto", meaning: "effect", example: { jp: "La medicina ha fatto effetto, perciò adesso mi sento meglio.", en: "The medicine has taken effect, so now I feel better." }, drill: { jp: "L'effetto è stato forte", en: "The effect was strong" }, accept: ["impact", "influence", "aftereffect", "effects"], hint: "\"ef-FET-toh\" — masculine: un effetto. Fare effetto = to take effect, or to make an impression. In effetti (u49) = in fact." },
        { id: "it-u52l2-ilrisultato", type: "vocab", front: "il risultato", reading: "ilrisultato", meaning: "result", example: { jp: "Abbiamo lavorato molto, eppure il risultato non è buono.", en: "We worked hard, and yet the result isn't good." }, drill: { jp: "Il risultato della partita è giusto", en: "The result of the match is fair" }, accept: ["score", "end result", "findings", "results"], hint: "\"ree-zool-TAH-toh\" — s between vowels is a z. Also a match score: Qual è il risultato? = What's the score?" },
        { id: "it-u52l2-diconseguenza", type: "vocab", front: "di conseguenza", reading: "diconseguenza", meaning: "as a result", example: { jp: "Ha perso il lavoro e, di conseguenza, ha dovuto cambiare casa.", en: "He lost his job and, as a result, he had to move house." }, drill: { jp: "Di conseguenza siamo arrivati tardi", en: "As a result we arrived late" }, accept: ["as a consequence", "therefore", "accordingly", "so"], hint: "\"dee kon-seh-GWEN-tsa\" — a formal quindi, common in writing and on the news. Often set off by commas." },
        { id: "it-u52l2-derivare", type: "vocab", front: "derivare", reading: "derivare", meaning: "to stem from", example: { jp: "Molti problemi derivano dalla povertà, perciò il governo deve aiutare le famiglie.", en: "Many problems stem from poverty, so the government must help families." }, drill: { jp: "Tutto può derivare da questo", en: "Everything can come from this" }, accept: ["to derive", "to come from", "to arise from", "to originate"], hint: "\"deh-ree-VAH-reh\" — derivare da = to come from. Past with essere: il problema è derivato da…" },
        { id: "it-u52l2-implicare", type: "vocab", front: "implicare", reading: "implicare", meaning: "to imply", example: { jp: "Questo lavoro implica molti viaggi, perciò devo pensarci bene.", en: "This job involves a lot of travel, so I have to think it over." }, drill: { jp: "Questo può implicare molti problemi", en: "This can involve a lot of problems" }, accept: ["to involve", "to entail", "to mean", "to suggest"], hint: "\"eem-plee-KAH-reh\" — stress on KAH; an h keeps the c hard: implichi. More often \"to involve, to entail\" than \"to hint\"." },
      ],
    },
    {
      id: "it-u52l3",
      unit: 52,
      lesson: 3,
      title: "Ecco perché",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Join cause and effect in one sentence — because, seeing that, hence, that's why — in speech and in writing.",
      items: [
        { id: "it-u52l3-poiche", type: "vocab", front: "poiché", reading: "poiche", meaning: "because", example: { jp: "Poiché il museo è chiuso, visiteremo la chiesa.", en: "Since the museum is closed, we'll visit the church." }, drill: { jp: "Resto a casa poiché sono malato", en: "I'm staying home because I'm ill" }, accept: ["since", "as", "for", "given that"], hint: "\"poy-KEH\" — closed é, stress at the end. A written, formal perché; it often opens the sentence, like siccome." },
        { id: "it-u52l3-vistoche", type: "vocab", front: "visto che", reading: "vistoche", meaning: "seeing that", example: { jp: "Visto che piove, prendiamo la macchina invece della bicicletta.", en: "Seeing that it's raining, let's take the car instead of the bike." }, drill: { jp: "Visto che sei qui resta a cena", en: "Since you're here, stay for dinner" }, accept: ["considering that", "since", "now that", "in view of the fact that"], hint: "\"VEES-toh keh\" — literally \"seen that\", from vedere. Spoken and friendly; dato che (u36) does the same job." },
        { id: "it-u52l3-dunque", type: "vocab", front: "dunque", reading: "dunque", meaning: "hence", example: { jp: "Il negozio chiude alle otto, dunque dobbiamo partire subito.", en: "The shop closes at eight, so we have to leave right away." }, drill: { jp: "Dunque cosa facciamo adesso", en: "So what do we do now" }, accept: ["therefore", "thus", "so", "ergo"], hint: "\"DOON-kweh\" — stress on DOON. Logical: Penso, dunque sono = I think, therefore I am. At the start of a turn it is a stalling \"So…\"." },
        { id: "it-u52l3-pertanto", type: "vocab", front: "pertanto", reading: "pertanto", meaning: "consequently", example: { jp: "Il treno è stato cancellato; pertanto riceverete un rimborso.", en: "The train has been cancelled; consequently you will receive a refund." }, drill: { jp: "Pertanto la riunione è rimandata", en: "The meeting is therefore postponed" }, accept: ["accordingly", "as a consequence", "thus", "therefore"], hint: "\"per-TAHN-toh\" — per + tanto. Very formal: letters, rules, announcements. In conversation you would say quindi." },
        { id: "it-u52l3-eccoperche", type: "vocab", front: "ecco perché", reading: "eccoperche", meaning: "that's why", example: { jp: "Ho dormito poco, ecco perché sono così stanco.", en: "I hardly slept, that's why I'm so tired." }, drill: { jp: "Ecco perché Marco è arrabbiato", en: "That's why Marco is angry" }, accept: ["that is why", "this is why", "which is why", "so that's why"], hint: "\"EK-koh per-KEH\" — ecco (u36) points: here is… So ecco perché = here's why. It always comes AFTER the cause." },
        { id: "it-u52l3-perquesto", type: "vocab", front: "per questo", reading: "perquesto", meaning: "for this reason", example: { jp: "Mia madre è malata, per questo torno a casa prima.", en: "My mother is ill, so I'm going home early." }, drill: { jp: "Per questo sono venuto qui", en: "That's why I came here" }, accept: ["because of this", "for that reason", "on this account", "hence why"], hint: "\"per KWEH-stoh\" — the plainest way to say that's why. Per questo motivo is the full form." },
      ],
    },
    {
      id: "it-u52l4",
      unit: 52,
      lesson: 4,
      title: "Influenze",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Explain what shapes a situation — the factors behind it, where it comes from, what it is due to and how people react.",
      items: [
        { id: "it-u52l4-influenzare", type: "vocab", front: "influenzare", reading: "influenzare", meaning: "to influence", example: { jp: "Il clima influenza il carattere delle persone, o almeno così si dice.", en: "The climate influences people's character, or at least so they say." }, drill: { jp: "I giornali possono influenzare le elezioni", en: "Newspapers can influence elections" }, accept: ["to affect", "to shape", "to have an effect on", "to condition"], hint: "\"een-floo-en-TSAH-reh\" — z is ts. Careful: l'influenza (u25) is also the flu. Influenzare qualcuno = to influence someone." },
        { id: "it-u52l4-determinare", type: "vocab", front: "determinare", reading: "determinare", meaning: "to determine", example: { jp: "Il tempo determinerà il risultato della partita, quindi speriamo che ci sia il sole.", en: "The weather will decide the result of the match, so let's hope it's sunny." }, drill: { jp: "È difficile determinare la causa", en: "It's hard to determine the cause" }, accept: ["to establish", "to settle", "to fix", "to define"], hint: "\"deh-ter-mee-NAH-reh\" — stress on NAH; in the present it moves: deTERmino. Determinato also means determined, resolute." },
        { id: "it-u52l4-dovutoa", type: "vocab", front: "dovuto a", reading: "dovutoa", meaning: "due to", example: { jp: "Il ritardo è dovuto a un guasto, quindi il treno partirà tra un'ora.", en: "The delay is due to a fault, so the train will leave in an hour." }, drill: { jp: "Il problema è dovuto a questo", en: "The problem is due to this" }, accept: ["attributable to", "down to", "the result of", "resulting from"], hint: "\"doh-VOO-toh ah\" — the past participle of dovere, so it agrees: la crisi è dovuta a… The a fuses with the article: dovuto al traffico." },
        { id: "it-u52l4-lorigine", type: "vocab", front: "l'origine", reading: "lorigine", meaning: "origin", example: { jp: "L'origine del problema è chiara, ma nessuno vuole parlarne.", en: "The origin of the problem is clear, but nobody wants to talk about it." }, drill: { jp: "L'origine della festa è antica", en: "The origin of the festival is ancient" }, accept: ["source", "beginning", "roots", "provenance"], hint: "\"oh-REE-jee-neh\" — stress on REE. Feminine: un'origine. Di origine italiana = of Italian descent." },
        { id: "it-u52l4-reagire", type: "vocab", front: "reagire", reading: "reagire", meaning: "to react", example: { jp: "Quando gli ho detto la notizia, ha reagito male, però poi si è calmato.", en: "When I told him the news he reacted badly, but then he calmed down." }, drill: { jp: "Non so come reagire", en: "I don't know how to react" }, accept: ["to respond", "to answer back", "to reply", "to counter"], hint: "\"reh-ah-JEE-reh\" — an -isc- verb: reagisco, reagisci. Reagire bene / male = to take something well / badly." },
        { id: "it-u52l4-ilfattore", type: "vocab", front: "il fattore", reading: "ilfattore", meaning: "factor", example: { jp: "Il prezzo è un fattore importante, ma per me conta di più il tempo.", en: "Price is an important factor, but for me time matters more." }, drill: { jp: "Il fattore tempo è importante", en: "The time factor is important" }, accept: ["element", "aspect", "variable", "consideration"], hint: "\"faht-TOH-reh\" — masculine, hold the tt. Il fattore tempo, il fattore umano — Italian puts the noun straight after it." },
      ],
    },
  ],
};
