// IT Unit 116 — Aggettivi precisi (slot: coverage) — B2
// Evaluative and descriptive adjectives a B2 speaker needs to judge an argument,
// describe a surface, place something in time and rate quality: valido, rigoroso,
// nitido, provvisorio, impeccabile… Builds on the basic pairs of A1/A2 (u10, u48)
// and the B1 set of u78 (preciso, complesso, concreto). definitivo is glossed
// "permanent" because ultimo (u50) owns "final"; nitido "sharp (image)" because a
// sharp knife is another word. Every drill puts the adjective on a masculine
// singular noun, so the masculine headword survives verbatim.
export const IT_UNIT116 = {
  id: "it-u116",
  lang: "it",
  title: "Aggettivi precisi",
  order: 116,
  stage: "b2",
  lessons: [
    {
      id: "it-u116l1",
      unit: 116,
      lesson: 1,
      title: "Un ragionamento valido",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Judge an argument or a piece of research — call it sound, rigorous, arbitrary, approximate, questionable or superficial, and say why.",
      items: [
        { id: "it-u116l1-valido", type: "vocab", front: "valido", reading: "valido", meaning: "sound", example: { jp: "Il tuo argomento è valido, ma non basta a convincere chi la pensa diversamente.", en: "Your argument is sound, but it isn't enough to convince people who think differently." }, drill: { jp: "È un motivo valido per restare", en: "It's a good reason to stay" }, accept: ["valid", "well-founded", "solid", "legitimate"], hint: "\"VAH-lee-doh\" — stress on the first syllable. Sound, well-founded: un motivo valido. Also valid in the legal sense: il biglietto non è più valido = the ticket has expired." },
        { id: "it-u116l1-arbitrario", type: "vocab", front: "arbitrario", reading: "arbitrario", meaning: "arbitrary", example: { jp: "La decisione del giudice sembra arbitraria, perché non rispetta nessuna regola chiara.", en: "The judge's decision seems arbitrary, because it doesn't follow any clear rule." }, drill: { jp: "Questo limite mi sembra arbitrario", en: "This limit seems arbitrary to me" }, accept: ["random", "capricious", "unjustified", "high-handed"], hint: "\"ar-bee-TRAH-ryo\" — stress on TRA; plural arbitrari. From l'arbitro, the referee, who decides alone." },
        { id: "it-u116l1-rigoroso", type: "vocab", front: "rigoroso", reading: "rigoroso", meaning: "rigorous", example: { jp: "Lo studio è stato rigoroso, quindi possiamo fidarci dei risultati anche se sono sorprendenti.", en: "The study was rigorous, so we can trust the results even though they're surprising." }, drill: { jp: "Il metodo deve essere più rigoroso", en: "The method has to be more rigorous" }, accept: ["strict", "thorough", "exacting", "meticulous"], hint: "\"ree-go-ROH-zo\" — single s between vowels = z. Also strict, of a rule or a check: un controllo rigoroso. Il rigore = rigour — and, in football, a penalty." },
        { id: "it-u116l1-approssimativo", type: "vocab", front: "approssimativo", reading: "approssimativo", meaning: "approximate", example: { jp: "Il preventivo era troppo approssimativo, perciò abbiamo chiesto all'impresa un prezzo più preciso.", en: "The estimate was too approximate, so we asked the firm for a more precise price." }, drill: { jp: "Il suo italiano è ancora approssimativo", en: "His Italian is still rough" }, accept: ["rough", "imprecise", "sloppy", "ballpark"], hint: "\"ap-pros-see-ma-TEE-vo\" — of a figure, approximate; of work or knowledge, sloppy: un lavoro approssimativo. Double pp and ss." },
        { id: "it-u116l1-discutibile", type: "vocab", front: "discutibile", reading: "discutibile", meaning: "questionable", example: { jp: "Il suo comportamento è discutibile, anche se non ha violato nessuna regola.", en: "His behaviour is questionable, even though he hasn't broken any rule." }, drill: { jp: "Questo argomento mi sembra discutibile", en: "This argument seems questionable to me" }, accept: ["debatable", "dubious", "arguable", "doubtful"], hint: "\"dees-koo-TEE-bee-leh\" — literally open to discussion (discutere, u38): debatable, dubious. Same form for both genders." },
        { id: "it-u116l1-superficiale", type: "vocab", front: "superficiale", reading: "superficiale", meaning: "superficial", example: { jp: "L'articolo del giornalista era superficiale, perché non aveva consultato nessuna fonte.", en: "The journalist's article was superficial, because he hadn't consulted a single source." }, drill: { jp: "Il suo giudizio è troppo superficiale", en: "His judgement is too superficial" }, accept: ["shallow", "cursory", "skin-deep", "slapdash"], hint: "\"soo-per-fee-CHAH-leh\" — la superficie = surface: a wound, a reading, a person. Same form for both genders." },
      ],
    },
    {
      id: "it-u116l2",
      unit: 116,
      lesson: 2,
      title: "Forma e superficie",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Describe the build and finish of objects and people — bulky or slender, angular, a sharp photo, a matt or transparent surface.",
      items: [
        { id: "it-u116l2-massiccio", type: "vocab", front: "massiccio", reading: "massiccio", meaning: "bulky", example: { jp: "Il tavolo è di legno massiccio, quindi è molto pesante ma durerà per sempre.", en: "The table is solid wood, so it's very heavy but it will last forever." }, drill: { jp: "È un uomo alto e massiccio", en: "He's a tall, heavily built man" }, accept: ["massive", "solid", "hefty", "heavy-set"], hint: "\"mas-SEET-cho\" — buildings, furniture, people. Legno massiccio = solid wood; figurative too: un uso massiccio = heavy use. Feminine massiccia, plural massicci." },
        { id: "it-u116l2-esile", type: "vocab", front: "esile", reading: "esile", meaning: "slender", example: { jp: "Sembra un ragazzo esile, ma in realtà è molto forte perché fa sport tutti i giorni.", en: "He looks like a slender boy, but in reality he's very strong because he does sport every day." }, drill: { jp: "Il suo corpo è esile", en: "Her body is slight" }, accept: ["slight", "frail", "delicate", "slim"], hint: "\"EH-zee-leh\" — stress on the FIRST syllable. Slight, delicate: a body, a voice, even a hope (una speranza esile). Same form for both genders." },
        { id: "it-u116l2-nitido", type: "vocab", front: "nitido", reading: "nitido", meaning: "sharp (image)", example: { jp: "La fotografia è nitida anche se l'ho fatta di notte, perché il telefono è nuovo.", en: "The photo is sharp even though I took it at night, because the phone is new." }, drill: { jp: "Il ricordo è ancora nitido", en: "The memory is still vivid" }, accept: ["clear", "crisp", "in focus", "well-defined"], hint: "\"NEE-tee-doh\" — stress on the first syllable. Sharp, crisp: a photo, a sound, a memory. Its opposite is sfocato (blurred)." },
        { id: "it-u116l2-opaco", type: "vocab", front: "opaco", reading: "opaco", meaning: "matt", example: { jp: "Il vetro della finestra è diventato opaco, quindi in cucina entra meno luce.", en: "The window glass has gone cloudy, so less light gets into the kitchen." }, drill: { jp: "Il colore del tavolo è opaco", en: "The colour of the table is matt" }, accept: ["matte", "dull", "frosted", "cloudy"], hint: "\"oh-PAH-ko\" — stress on PA; plural opachi. Not shiny, not see-through: matt paint, frosted glass. Figurative: uno sguardo opaco = a dull look." },
        { id: "it-u116l2-trasparente", type: "vocab", front: "trasparente", reading: "trasparente", meaning: "transparent", example: { jp: "Il governo dice di voler essere trasparente, ma non ha ancora pubblicato i dati sulla spesa.", en: "The government says it wants to be transparent, but it still hasn't published the spending figures." }, drill: { jp: "Il processo deve essere trasparente", en: "The process has to be transparent" }, accept: ["see-through", "clear", "open", "above board"], hint: "\"tras-pa-REN-teh\" — tras-, not trans-. Literal (glass, water) and figurative (a process, a person you can read). Same form for both genders." },
        { id: "it-u116l2-spigoloso", type: "vocab", front: "spigoloso", reading: "spigoloso", meaning: "angular", example: { jp: "Ha una faccia spigolosa e sembra severo, ma quando sorride è molto simpatico.", en: "He has an angular face and looks stern, but when he smiles he's very nice." }, drill: { jp: "Ha un carattere molto spigoloso", en: "He has a very prickly character" }, accept: ["sharp-edged", "bony", "prickly", "edgy"], hint: "\"spee-go-LOH-zo\" — lo spigolo = a sharp edge or corner: angular furniture, faces, and figuratively a prickly character." },
      ],
    },
    {
      id: "it-u116l3",
      unit: 116,
      lesson: 3,
      title: "Per quanto tempo",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Say when something is coming and how long it will last — imminent, timely, provisional, lasting, permanent, occasional — in plans, contracts and the news.",
      items: [
        { id: "it-u116l3-imminente", type: "vocab", front: "imminente", reading: "imminente", meaning: "imminent", example: { jp: "Le previsioni annunciano un temporale imminente, quindi è meglio rimandare la gita.", en: "The forecast says a storm is imminent, so it's better to put off the trip." }, drill: { jp: "Il pericolo sembra imminente", en: "The danger seems imminent" }, accept: ["impending", "about to happen", "looming", "forthcoming"], hint: "\"eem-mee-NEN-teh\" — hold the mm. About to happen: la partenza è imminente. Same form for both genders." },
        { id: "it-u116l3-tempestivo", type: "vocab", front: "tempestivo", reading: "tempestivo", meaning: "timely", example: { jp: "L'intervento dei soccorsi è stato tempestivo, perciò nessuno si è fatto male.", en: "The rescue services' response was timely, so nobody got hurt." }, drill: { jp: "Grazie per il tuo aiuto tempestivo", en: "Thanks for your timely help" }, accept: ["prompt", "well-timed", "swift", "opportune"], hint: "\"tem-pes-TEE-vo\" — false friend: nothing to do with la tempesta (storm). From il tempo: at the right moment. Una risposta tempestiva = a prompt reply." },
        { id: "it-u116l3-duraturo", type: "vocab", front: "duraturo", reading: "duraturo", meaning: "lasting", example: { jp: "Le due parti hanno firmato un accordo, ma nessuno sa se sarà duraturo.", en: "The two sides have signed an agreement, but nobody knows if it will be lasting." }, drill: { jp: "Cerchiamo un rapporto duraturo", en: "We're looking for a lasting relationship" }, accept: ["long-lasting", "enduring", "durable", "abiding"], hint: "\"doo-ra-TOO-ro\" — from durare (u46): built to last. Una pace duratura, un successo duraturo." },
        { id: "it-u116l3-provvisorio", type: "vocab", front: "provvisorio", reading: "provvisorio", meaning: "provisional", example: { jp: "Per ora abbiamo trovato una soluzione provvisoria, finché il meccanico non ripara la macchina.", en: "For now we've found a provisional solution, until the mechanic repairs the car." }, drill: { jp: "È solo un permesso provvisorio", en: "It's only a temporary permit" }, accept: ["temporary", "interim", "makeshift", "stopgap"], hint: "\"prov-vee-ZOH-ryo\" — double v; plural provvisori. Temporary, until something definite comes: un governo provvisorio." },
        { id: "it-u116l3-definitivo", type: "vocab", front: "definitivo", reading: "definitivo", meaning: "permanent", example: { jp: "Dopo anni di contratti a tempo determinato, finalmente ha ottenuto un posto definitivo.", en: "After years of fixed-term contracts, he has finally got a permanent position." }, drill: { jp: "Il risultato non è ancora definitivo", en: "The result isn't final yet" }, accept: ["definitive", "final", "for good", "conclusive"], hint: "\"deh-fee-nee-TEE-vo\" — settled for good, not to be changed: una decisione definitiva. Ultimo (u50) is last in a series; definitivo is fixed. In definitiva (u108) = all in all." },
        { id: "it-u116l3-saltuario", type: "vocab", front: "saltuario", reading: "saltuario", meaning: "occasional", example: { jp: "Fa un lavoro saltuario nei fine settimana, perché durante la settimana studia all'università.", en: "He does occasional work at weekends, because during the week he studies at university." }, drill: { jp: "Il servizio è solo saltuario", en: "The service is only occasional" }, accept: ["sporadic", "intermittent", "irregular", "casual"], hint: "\"sal-TWAH-ryo\" — from saltare (u38), to skip: now and then, irregular. Un lavoro saltuario = an odd job. Plural saltuari." },
      ],
    },
    {
      id: "it-u116l4",
      unit: 116,
      lesson: 4,
      title: "Un lavoro impeccabile",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Rate quality in a review or an evaluation — from impeccable and praiseworthy, through satisfactory and acceptable, down to shoddy and deplorable.",
      items: [
        { id: "it-u116l4-lodevole", type: "vocab", front: "lodevole", reading: "lodevole", meaning: "praiseworthy", example: { jp: "Il tuo impegno è lodevole, ma il progetto ha ancora bisogno di molto lavoro.", en: "Your commitment is praiseworthy, but the project still needs a lot of work." }, drill: { jp: "È un obiettivo lodevole", en: "It's a commendable aim" }, accept: ["commendable", "laudable", "admirable", "creditable"], hint: "\"lo-DEH-vo-leh\" — from lodare (u77), to praise. Formal; same form for both genders." },
        { id: "it-u116l4-deplorevole", type: "vocab", front: "deplorevole", reading: "deplorevole", meaning: "deplorable", example: { jp: "Il comportamento di alcuni spettatori è stato deplorevole, perciò la squadra dovrà pagare una multa.", en: "The behaviour of some spectators was deplorable, so the team will have to pay a fine." }, drill: { jp: "È un atteggiamento deplorevole", en: "It's a disgraceful attitude" }, accept: ["disgraceful", "shameful", "lamentable", "appalling"], hint: "\"deh-plo-REH-vo-leh\" — stress on RE. Strong and formal. Same form for both genders." },
        { id: "it-u116l4-accettabile", type: "vocab", front: "accettabile", reading: "accettabile", meaning: "acceptable", example: { jp: "Il prezzo è accettabile, anche se avrei preferito spendere un po' meno.", en: "The price is acceptable, though I'd have preferred to spend a bit less." }, drill: { jp: "Il compromesso mi sembra accettabile", en: "The compromise seems acceptable to me" }, accept: ["okay", "passable", "tolerable", "reasonable"], hint: "\"at-chet-TAH-bee-leh\" — double cc and tt, like accettare (u69). Good enough, no more: un risultato accettabile. Same form for both genders." },
        { id: "it-u116l4-impeccabile", type: "vocab", front: "impeccabile", reading: "impeccabile", meaning: "impeccable", example: { jp: "Il servizio nel ristorante era impeccabile, quindi abbiamo lasciato una buona mancia.", en: "The service in the restaurant was impeccable, so we left a good tip." }, drill: { jp: "Hai fatto un lavoro impeccabile", en: "You did a flawless job" }, accept: ["flawless", "faultless", "spotless", "perfect"], hint: "\"eem-pek-KAH-bee-leh\" — literally without sin (peccare = to sin): flawless work, manners, clothes. Same form for both genders." },
        { id: "it-u116l4-scadente", type: "vocab", front: "scadente", reading: "scadente", meaning: "shoddy", example: { jp: "Il prodotto costava poco, ma era così scadente che si è rotto dopo una settimana.", en: "The product was cheap, but it was so shoddy that it broke after a week." }, drill: { jp: "Il cibo qui è scadente", en: "The food here is poor" }, accept: ["poor quality", "inferior", "second-rate", "substandard"], hint: "\"ska-DEN-teh\" — same form for both genders. Shares scadere (u83) with in scadenza (about to expire), but means low quality, not out of date." },
        { id: "it-u116l4-soddisfacente", type: "vocab", front: "soddisfacente", reading: "soddisfacente", meaning: "satisfactory", example: { jp: "Il risultato dell'esame è soddisfacente, anche se speravo in un voto più alto.", en: "The exam result is satisfactory, though I was hoping for a higher mark." }, drill: { jp: "Il servizio non è stato soddisfacente", en: "The service wasn't satisfactory" }, accept: ["satisfying", "adequate", "good enough", "pleasing"], hint: "\"sod-dees-fa-CHEN-teh\" — double dd; from soddisfare, conjugated like fare. Good enough to pass; la soddisfazione (u105) is the feeling." },
      ],
    },
  ],
};
