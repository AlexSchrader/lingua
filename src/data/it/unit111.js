// IT Unit 111 — Verbi frequenti III (slot: coverage) — B2
// Coverage: frequent B2 verbs of thinking a problem through, acting on it,
// strengthening or weakening something, and linking one fact to another — the
// verbs of a report, a policy paper or a serious newspaper. Relies on the B1
// opinion/cause verbs (ritenere, valutare, determinare — u51/u52/u75) and on the
// congiuntivo (presupporre che + congiuntivo). comportare (to entail) is NOT B1
// comportarsi (to behave): its hint says so. risalire a keeps its a whole in the
// drill. Every example is two clauses; drills keep the infinitive.
export const IT_UNIT111 = {
  id: "it-u111",
  lang: "it",
  title: "Verbi frequenti III",
  order: 111,
  stage: "b2",
  lessons: [
    // Lesson 1: verbs of thinking things through.
    {
      id: "it-u111l1",
      unit: 111,
      lesson: 1,
      title: "Pensare a fondo",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Describe how a plan or an idea came about — weighed up, sensed, conceived, worked out, cleverly devised — and what it takes for granted.",
      items: [
        { id: "it-u111l1-ponderare", type: "vocab", front: "ponderare", reading: "ponderare", meaning: "to weigh up", example: { jp: "Prima di accettare l'offerta voglio ponderare bene la cosa, perché dovrei trasferirmi in un'altra città.", en: "Before accepting the offer I want to weigh it up carefully, because I would have to move to another city." }, drill: { jp: "Devi ponderare ogni parola", en: "You must weigh every word" }, accept: ["to ponder", "to consider carefully", "to think over", "to mull over"], hint: "\"pon-deh-RAH-reh\" — Latin pondus, weight: to weigh in the mind. Una decisione ponderata = a carefully considered decision." },
        { id: "it-u111l1-intuire", type: "vocab", front: "intuire", reading: "intuire", meaning: "to intuit", example: { jp: "Ho intuito subito che qualcosa non andava, perché Marco non mi guardava negli occhi.", en: "I sensed at once that something was wrong, because Marco wouldn't look me in the eye." }, drill: { jp: "È facile intuire la risposta", en: "It's easy to guess the answer" }, accept: ["to sense", "to guess", "to grasp", "to perceive"], hint: "\"een-too-EE-reh\" — an -isc- verb: intuisco, intuisci. To grasp without being told. L'intuito = intuition, gut feeling." },
        { id: "it-u111l1-concepire", type: "vocab", front: "concepire", reading: "concepire", meaning: "to conceive", example: { jp: "Non riesco a concepire una vita senza musica, eppure c'è chi vive benissimo così.", en: "I can't conceive of a life without music, and yet there are people who live perfectly well like that." }, drill: { jp: "Bisogna concepire un piano diverso", en: "We need to conceive a different plan" }, accept: ["to imagine", "to conceive of", "to think up", "to form (an idea)"], hint: "\"kon-cheh-PEE-reh\" — -isc-: concepisco; past participle concepito. An idea, a plan, a child. Inconcepibile = inconceivable." },
        { id: "it-u111l1-elaborare", type: "vocab", front: "elaborare", reading: "elaborare", meaning: "to elaborate", example: { jp: "Il gruppo ha elaborato un piano preciso, che presenterà al capo la settimana prossima.", en: "The team has worked out a detailed plan, which it will present to the boss next week." }, drill: { jp: "Dobbiamo elaborare una nuova strategia", en: "We have to work out a new strategy" }, accept: ["to work out", "to develop", "to draw up", "to process"], hint: "\"eh-la-bo-RAH-reh\" — not just \"add detail\": to work out, develop, process. Elaborare i dati = to process data; elaborare un lutto = to come to terms with a loss." },
        { id: "it-u111l1-escogitare", type: "vocab", front: "escogitare", reading: "escogitare", meaning: "to devise", example: { jp: "Gli studenti hanno escogitato un sistema per non studiare, ma il professore se n'è accorto subito.", en: "The students devised a system to avoid studying, but the teacher noticed straight away." }, drill: { jp: "Devo escogitare una scusa", en: "I have to come up with an excuse" }, accept: ["to come up with", "to think up", "to contrive", "to dream up"], hint: "\"es-ko-jee-TAH-reh\" — stress on TAH. Always something clever or sly: escogitare un trucco, una scusa." },
        { id: "it-u111l1-presupporre", type: "vocab", front: "presupporre", reading: "presupporre", meaning: "to presuppose", example: { jp: "Questo corso presuppone che gli studenti sappiano già leggere, quindi non è adatto ai bambini piccoli.", en: "This course presupposes that the students can already read, so it isn't suitable for small children." }, drill: { jp: "Non bisogna presupporre niente", en: "One mustn't assume anything" }, accept: ["to assume", "to take for granted", "to imply", "to suppose"], hint: "\"preh-soop-POR-reh\" — like porre: presuppongo, presuppose, presupposto. Takes che + congiuntivo. Il presupposto = the premise." },
      ],
    },
    // Lesson 2: verbs of taking action.
    {
      id: "it-u111l2",
      unit: 111,
      lesson: 2,
      title: "Agire",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Report what an institution actually did about a problem — launched, implemented, adopted, promoted, stepped in or fell back on.",
      items: [
        { id: "it-u111l2-attuare", type: "vocab", front: "attuare", reading: "attuare", meaning: "to implement", example: { jp: "Il governo ha annunciato la riforma, ma non ha ancora spiegato come vuole attuarla.", en: "The government has announced the reform, but it hasn't yet explained how it wants to implement it." }, drill: { jp: "È difficile attuare questa riforma", en: "It's hard to implement this reform" }, accept: ["to carry out", "to put into practice", "to put into effect", "to execute"], hint: "\"at-too-AH-reh\" — attuo, attua. To turn a plan into action. Shares a root with attuale, which is a false friend: it means current." },
        { id: "it-u111l2-avviare", type: "vocab", front: "avviare", reading: "avviare", meaning: "to launch", example: { jp: "L'azienda ha avviato un nuovo progetto, che dovrebbe dare lavoro a cento persone.", en: "The company has launched a new project, which should give work to a hundred people." }, drill: { jp: "Vogliamo avviare un'attività insieme", en: "We want to start a business together" }, accept: ["to start", "to set up", "to initiate", "to start up"], hint: "\"av-vee-AH-reh\" — avvio, avvii. A business, a project, a computer (avviare il computer). L'avvio = the start." },
        { id: "it-u111l2-intervenire", type: "vocab", front: "intervenire", reading: "intervenire", meaning: "to intervene", example: { jp: "Quando la situazione è diventata pericolosa, è dovuta intervenire la polizia.", en: "When the situation became dangerous, the police had to step in." }, drill: { jp: "Il medico deve intervenire subito", en: "The doctor must intervene immediately" }, accept: ["to step in", "to interfere", "to take part", "to speak up"], hint: "\"een-ter-veh-NEE-reh\" — like venire: intervengo, intervenne, è intervenuto. Also to speak in a debate. L'intervento = an operation, a speech." },
        { id: "it-u111l2-promuovere", type: "vocab", front: "promuovere", reading: "promuovere", meaning: "to promote", example: { jp: "Il Comune vuole promuovere la bicicletta, perché in centro c'è troppo traffico.", en: "The council wants to promote cycling, because there's too much traffic in the centre." }, drill: { jp: "Vogliamo promuovere i prodotti italiani", en: "We want to promote Italian products" }, accept: ["to foster", "to further", "to advertise", "to pass (a student)"], hint: "\"pro-MWOH-veh-reh\" — like muovere: promosso. An idea or a product — and at school, to let a pupil pass: è stato promosso = he passed the year." },
        { id: "it-u111l2-adottare", type: "vocab", front: "adottare", reading: "adottare", meaning: "to adopt", example: { jp: "Molte scuole hanno adottato un nuovo metodo, ma i risultati non sono ancora chiari.", en: "Many schools have adopted a new method, but the results aren't clear yet." }, drill: { jp: "Hanno deciso di adottare un bambino", en: "They decided to adopt a child" }, accept: ["to take on", "to embrace", "to take up", "to choose"], hint: "\"a-dot-TAH-reh\" — a child, a method, a measure: adottare una misura. L'adozione = adoption. One d, double t." },
        { id: "it-u111l2-ricorrere", type: "vocab", front: "ricorrere", reading: "ricorrere", meaning: "to resort to", example: { jp: "Se non troviamo un accordo, dovremo ricorrere a un avvocato.", en: "If we can't reach an agreement, we'll have to turn to a lawyer." }, drill: { jp: "Non voglio ricorrere alla violenza", en: "I don't want to resort to violence" }, accept: ["to turn to", "to have recourse to", "to fall back on", "to appeal to"], hint: "\"ree-KOR-reh-reh\" — like correre: ricorse, ricorso; it takes a: ricorrere a. Il ricorso = a legal appeal. Also \"to recur\": una data che ricorre." },
      ],
    },
    // Lesson 3: verbs of changing strength and size.
    {
      id: "it-u111l3",
      unit: 111,
      lesson: 3,
      title: "Rafforzare e indebolire",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Say how a situation has changed in strength or scope — consolidated, strengthened, weakened, widened, narrowed or made worse — and what caused it.",
      items: [
        { id: "it-u111l3-consolidare", type: "vocab", front: "consolidare", reading: "consolidare", meaning: "to consolidate", example: { jp: "La vittoria ha consolidato la posizione del partito, anche se i problemi del governo restano.", en: "The victory has consolidated the party's position, even though the government's problems remain." }, drill: { jp: "Dobbiamo consolidare i risultati", en: "We must consolidate the results" }, accept: ["to secure", "to cement", "to firm up", "to make solid"], hint: "\"kon-so-lee-DAH-reh\" — solido inside: to make firmer. A position, a friendship, a debt (consolidare il debito)." },
        { id: "it-u111l3-rafforzare", type: "vocab", front: "rafforzare", reading: "rafforzare", meaning: "to strengthen", example: { jp: "Il viaggio ha rafforzato la nostra amicizia, anche se all'inizio litigavamo sempre.", en: "The trip strengthened our friendship, even though at the start we argued all the time." }, drill: { jp: "Bisogna rafforzare la sicurezza", en: "Security needs to be strengthened" }, accept: ["to reinforce", "to make stronger", "to toughen", "to boost"], hint: "\"raf-for-TSAH-reh\" — ra- + forza: to make strong. Il rafforzamento = reinforcement. The opposite is indebolire." },
        { id: "it-u111l3-indebolire", type: "vocab", front: "indebolire", reading: "indebolire", meaning: "to weaken", example: { jp: "La crisi ha indebolito l'economia, perciò il governo ha ridotto le tasse.", en: "The crisis weakened the economy, so the government cut taxes." }, drill: { jp: "La malattia può indebolire il cuore", en: "The illness can weaken the heart" }, accept: ["to make weaker", "to undermine", "to sap", "to enfeeble"], hint: "\"een-deh-bo-LEE-reh\" — -isc-: indebolisco. Debole (weak) inside, with in- \"into\". Indebolirsi = to grow weak." },
        { id: "it-u111l3-ampliare", type: "vocab", front: "ampliare", reading: "ampliare", meaning: "to expand", example: { jp: "La biblioteca ha ampliato l'orario, perché molti studenti studiano anche la sera.", en: "The library has extended its opening hours, because lots of students also study in the evening." }, drill: { jp: "Vorrei ampliare le mie conoscenze", en: "I'd like to broaden my knowledge" }, accept: ["to enlarge", "to widen", "to broaden", "to extend"], hint: "\"am-plee-AH-reh\" — amplio, ampli. Ampio = wide. A house, an offer, your knowledge, the opening hours." },
        { id: "it-u111l3-restringere", type: "vocab", front: "restringere", reading: "restringere", meaning: "to narrow down", example: { jp: "Abbiamo ristretto la scelta a due candidati, quindi la decisione arriverà presto.", en: "We've narrowed the choice down to two candidates, so the decision will come soon." }, drill: { jp: "Dobbiamo restringere la ricerca", en: "We need to narrow the search" }, accept: ["to narrow", "to restrict", "to limit", "to shrink"], hint: "\"res-TREEN-jeh-reh\" — like stringere, but the participle is ristretto (with ri-). Clothes shrink too: il maglione si è ristretto. Un caffè ristretto = a short espresso." },
        { id: "it-u111l3-aggravare", type: "vocab", front: "aggravare", reading: "aggravare", meaning: "to aggravate", example: { jp: "Lavorare di notte può aggravare la malattia, perciò il medico gli ha detto di lavorare meno.", en: "Working at night can aggravate the illness, so the doctor told him to work less." }, drill: { jp: "Non voglio aggravare la situazione", en: "I don't want to make the situation worse" }, accept: ["to worsen", "to make worse", "to exacerbate", "to compound"], hint: "\"ag-gra-VAH-reh\" — grave (serious) inside: to make worse. Aggravarsi = to get worse. False friend: to annoy someone is irritare, never aggravare." },
      ],
    },
    // Lesson 4: verbs that link one fact to another.
    {
      id: "it-u111l4",
      unit: 111,
      lesson: 4,
      title: "Che cosa comporta",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Explain how facts connect — what a choice entails, whom it concerns, whose call it is, what won out, how far back it dates and whether it matches the facts.",
      items: [
        { id: "it-u111l4-comportare", type: "vocab", front: "comportare", reading: "comportare", meaning: "to entail", example: { jp: "Il nuovo lavoro comporta molte responsabilità, ma anche uno stipendio più alto.", en: "The new job entails a lot of responsibility, but also a higher salary." }, drill: { jp: "Questa scelta può comportare dei rischi", en: "This choice can involve risks" }, accept: ["to involve", "to imply", "to bring with it", "to carry"], hint: "\"kom-por-TAH-reh\" — transitive, about consequences: comportare dei rischi = to involve risks. Not B1 comportarsi (to behave): with -si it is about conduct." },
        { id: "it-u111l4-riguardare", type: "vocab", front: "riguardare", reading: "riguardare", meaning: "to concern", example: { jp: "La riforma riguarda soprattutto i giovani, che avranno più difficoltà a trovare casa.", en: "The reform mainly concerns young people, who will find it harder to find a home." }, drill: { jp: "La cosa potrebbe riguardare anche te", en: "The matter might concern you too" }, accept: ["to be about", "to regard", "to affect", "to relate to"], hint: "\"ree-gwar-DAH-reh\" — per quanto riguarda = as far as … is concerned. Non ti riguarda = it's none of your business. Literally also \"to look at again\"." },
        { id: "it-u111l4-spettare", type: "vocab", front: "spettare", reading: "spettare", meaning: "to be up to", example: { jp: "Spetta al giudice decidere, perché la legge non è chiara su questo punto.", en: "It's up to the judge to decide, because the law isn't clear on this point." }, drill: { jp: "La scelta dovrebbe spettare a te", en: "The choice should be yours" }, accept: ["to be someone's job", "to be due to", "to belong to", "to fall to"], hint: "\"spet-TAH-reh\" — spetta a te = it's up to you. Also \"to be owed\": il rimborso che ti spetta = the refund you're entitled to. Not aspettare (to wait)." },
        { id: "it-u111l4-prevalere", type: "vocab", front: "prevalere", reading: "prevalere", meaning: "to prevail", example: { jp: "Alla fine ha prevalso il buon senso, e la riunione si è chiusa in pace.", en: "In the end common sense prevailed, and the meeting closed peacefully." }, drill: { jp: "La ragione deve prevalere sulla paura", en: "Reason must prevail over fear" }, accept: ["to win out", "to predominate", "to triumph", "to have the upper hand"], hint: "\"preh-va-LEH-reh\" — like valere: prevale, prevalse, prevalso. Prevalere su = to win out over. Prevalentemente = mainly." },
        { id: "it-u111l4-risalirea", type: "vocab", front: "risalire a", reading: "risalirea", meaning: "to date back to", example: { jp: "Questa chiesa risale a mille anni fa, anche se dentro sembra moderna.", en: "This church dates back a thousand years, even though inside it looks modern." }, drill: { jp: "Questa tradizione sembra risalire a tempi antichi", en: "This tradition seems to date back to ancient times" }, accept: ["to date from", "to go back to", "to originate in", "to trace back to"], hint: "\"ree-sa-LEE-reh a\" — literally to climb back up, here back in time. With a date the a fuses: risale al Medioevo. Perfect with essere: è risalito." },
        { id: "it-u111l4-corrispondere", type: "vocab", front: "corrispondere", reading: "corrispondere", meaning: "to correspond", example: { jp: "Il colore del divano non corrisponde a quello della fotografia, quindi lo restituisco.", en: "The colour of the sofa doesn't match the one in the photo, so I'm sending it back." }, drill: { jp: "La fotografia deve corrispondere alla realtà", en: "The photo must match reality" }, accept: ["to match", "to tally", "to agree with", "to be equivalent to"], hint: "\"kor-ree-SPON-deh-reh\" — like rispondere: corrisposto. Corrispondere a = to match. Also to write to each other: la corrispondenza = correspondence, mail." },
      ],
    },
  ],
};
