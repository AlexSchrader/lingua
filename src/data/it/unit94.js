// IT Unit 94 — Scienza e tecnologia (slot: science) — B2
// Science and technology: the scientific method (formulare, osservare, la
// scoperta, empirico), the disciplines (la fisica … l'astronomia), new
// technology (l'intelligenza artificiale, l'algoritmo, il brevetto, automatizzare)
// and weighing its risks (la sorveglianza, la dipendenza, obsoleto, l'impatto).
// Relies on A2 u33/u34 la scienza, lo scienziato, l'esperimento, scoprire, and on
// u54 l'ipotesi, u89 il dato / il campione. la ricerca is NOT carded here: taken as "search".
export const IT_UNIT94 = {
  id: "it-u94",
  lang: "it",
  title: "Scienza e tecnologia",
  order: 94,
  stage: "b2",
  lessons: [
    {
      id: "it-u94l1",
      unit: 94,
      lesson: 1,
      title: "Il metodo scientifico",
      cefr: "B2",
      dominantMode: "recognize",
      canDo: "Describe how a scientific result is reached — observing a phenomenon, formulating a hypothesis and testing it in the lab.",
      items: [
        { id: "it-u94l1-formulare", type: "vocab", front: "formulare", reading: "formulare", meaning: "to formulate", example: { jp: "Prima di formulare un'ipotesi, lo scienziato deve osservare il fenomeno a lungo.", en: "Before formulating a hypothesis, the scientist has to observe the phenomenon for a long time." }, drill: { jp: "È difficile formulare una buona domanda", en: "It's hard to formulate a good question" }, accept: ["to frame", "to put forward", "to word", "to devise"], hint: "\"for-moo-LAH-reh\" — stress on LAH. Formulare un'ipotesi, una domanda, un giudizio. La formula = the formula." },
        { id: "it-u94l1-osservare", type: "vocab", front: "osservare", reading: "osservare", meaning: "to observe", example: { jp: "Se osservi bene le foglie di un albero, noterai che nessuna è uguale a un'altra.", en: "If you observe the leaves of a tree closely, you'll notice that no two are alike." }, drill: { jp: "Mi piace osservare le stelle", en: "I like observing the stars" }, accept: ["to watch", "to examine", "to watch closely", "to remark"], hint: "\"os-ser-VAH-reh\" — hold the ss. Also to remark: lei osserva che… = she points out that… L'osservazione = the observation." },
        { id: "it-u94l1-lascoperta", type: "vocab", front: "la scoperta", reading: "lascoperta", meaning: "discovery", example: { jp: "È una scoperta così importante che potrebbe cambiare la medicina per sempre.", en: "It's such an important discovery that it could change medicine forever." }, drill: { jp: "La scoperta ha cambiato tutto", en: "The discovery changed everything" }, accept: ["finding", "breakthrough", "find", "discovering"], hint: "\"sko-PER-ta\" — the participle of scoprire (u34) used as a noun: ho scoperto → la scoperta." },
        { id: "it-u94l1-ilfenomeno", type: "vocab", front: "il fenomeno", reading: "ilfenomeno", meaning: "phenomenon", example: { jp: "Gli scienziati non riescono ancora a spiegare questo fenomeno, benché lo studino da decenni.", en: "Scientists still can't explain this phenomenon, even though they've been studying it for decades." }, drill: { jp: "Il fenomeno è molto raro", en: "The phenomenon is very rare" }, accept: ["occurrence", "natural event", "phenomena", "marvel"], hint: "\"feh-NOH-meh-noh\" — stress on NOH. Plural i fenomeni. Colloquially un fenomeno is also a person who is brilliant at something." },
        { id: "it-u94l1-empirico", type: "vocab", front: "empirico", reading: "empirico", meaning: "empirical", example: { jp: "Una teoria resta un'ipotesi finché non c'è un dato empirico che la confermi.", en: "A theory remains a hypothesis until there's empirical data to confirm it." }, drill: { jp: "Il metodo empirico richiede tempo", en: "The empirical method takes time" }, accept: ["experimental", "evidence-based", "observational", "based on experience"], hint: "\"em-PEE-ree-ko\" — stress on PEE. Plural empirici. Its opposite is teorico (u90)." },
        { id: "it-u94l1-illaboratorio", type: "vocab", front: "il laboratorio", reading: "illaboratorio", meaning: "laboratory", example: { jp: "Lavoro in un laboratorio dove si studiano i campioni di sangue che arrivano dagli ospedali.", en: "I work in a laboratory where they study the blood samples that come in from the hospitals." }, drill: { jp: "Il laboratorio chiude alle sei", en: "The laboratory closes at six" }, accept: ["lab", "research lab", "workshop", "laboratories"], hint: "\"lah-bo-ra-TOH-ryoh\" — stress on TOH. Also a craftsman's workshop: un laboratorio artigiano." },
      ],
    },
    {
      id: "it-u94l2",
      unit: 94,
      lesson: 2,
      title: "Le discipline",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Say which sciences you studied, what each one explains, and which you would choose if you went back to school.",
      items: [
        { id: "it-u94l2-lafisica", type: "vocab", front: "la fisica", reading: "lafisica", meaning: "physics", example: { jp: "Se avessi studiato di più la fisica a scuola, adesso capirei meglio come funziona il mondo.", en: "If I had studied physics more at school, I'd now understand better how the world works." }, drill: { jp: "La fisica mi è sempre piaciuta", en: "I've always liked physics" }, accept: ["physical science", "physics lessons", "the science of matter", "natural philosophy"], hint: "\"FEE-zee-ka\" — stress on FEE. Il fisico = the physicist, but also the body: ha un bel fisico = he's in good shape." },
        { id: "it-u94l2-lachimica", type: "vocab", front: "la chimica", reading: "lachimica", meaning: "chemistry", example: { jp: "La chimica studia ciò di cui è fatta la materia, mentre la fisica ne studia le leggi.", en: "Chemistry studies what matter is made of, while physics studies its laws." }, drill: { jp: "Non ho mai capito la chimica", en: "I've never understood chemistry" }, accept: ["chemical science", "chemistry class", "chem", "science of substances"], hint: "\"KEE-mee-ka\" — ch is a hard k; stress on KEE. Il chimico = the chemist in a lab (the one in a shop is il farmacista)." },
        { id: "it-u94l2-labiologia", type: "vocab", front: "la biologia", reading: "labiologia", meaning: "biology", example: { jp: "Mia figlia vuole studiare biologia perché le interessa capire come funziona il corpo umano.", en: "My daughter wants to study biology because she's interested in how the human body works." }, drill: { jp: "La biologia studia la vita", en: "Biology studies life" }, accept: ["life science", "life sciences", "bio", "biology class"], hint: "\"bee-oh-loh-JEE-a\" — stress on JEE, as in every -logia. Il biologo = the biologist." },
        { id: "it-u94l2-lamatematica", type: "vocab", front: "la matematica", reading: "lamatematica", meaning: "mathematics", example: { jp: "Molti studenti odiano la matematica, eppure è la lingua in cui è scritta tutta la scienza.", en: "Many students hate mathematics, and yet it's the language all of science is written in." }, drill: { jp: "La matematica non è un'opinione", en: "Mathematics isn't a matter of opinion" }, accept: ["maths", "math", "arithmetic", "numbers"], hint: "\"ma-teh-MAH-tee-ka\" — stress on MAH. Singular in Italian: la matematica è difficile. La matematica non è un'opinione = facts are facts." },
        { id: "it-u94l2-lagenetica", type: "vocab", front: "la genetica", reading: "lagenetica", meaning: "genetics", example: { jp: "Oggi sappiamo che la genetica conta, ma che anche l'ambiente in cui cresciamo ci influenza.", en: "Today we know that genetics matters, but that the environment we grow up in shapes us too." }, drill: { jp: "La genetica spiega molte malattie", en: "Genetics explains many diseases" }, accept: ["heredity science", "gene science", "genetic science", "study of heredity"], hint: "\"jeh-NEH-tee-ka\" — g before e is a soft j; stress on NEH. Il gene, i geni = the genes." },
        { id: "it-u94l2-lastronomia", type: "vocab", front: "l'astronomia", reading: "lastronomia", meaning: "astronomy", example: { jp: "Mi interesso di astronomia da quando ero bambino e mio nonno mi mostrava le stelle in campagna.", en: "I've been interested in astronomy since I was a child and my grandfather showed me the stars in the countryside." }, drill: { jp: "L'astronomia studia il cielo", en: "Astronomy studies the sky" }, accept: ["stargazing", "study of the stars", "space science", "astronomy class"], hint: "\"as-tro-no-MEE-a\" — stress on MEE. Feminine: un'astronomia. Not l'astrologia, which is horoscopes." },
      ],
    },
    {
      id: "it-u94l3",
      unit: 94,
      lesson: 3,
      title: "Le nuove tecnologie",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Explain what a new technology does and argue whether it should be patented or used to automate a job.",
      items: [
        { id: "it-u94l3-lintelligenzaartificiale", type: "vocab", front: "l'intelligenza artificiale", reading: "lintelligenzaartificiale", meaning: "artificial intelligence", example: { jp: "Molti temono che l'intelligenza artificiale sostituisca milioni di posti di lavoro, anche se altri pensano il contrario.", en: "Many fear that artificial intelligence will replace millions of jobs, even though others think the opposite." }, drill: { jp: "L'intelligenza artificiale scrive anche poesie", en: "Artificial intelligence even writes poems" }, accept: ["ai", "machine intelligence", "thinking machines"], hint: "\"een-tel-lee-JEN-tsa ar-tee-fee-CHAH-leh\" — feminine. Italians say l'IA (ee-AH) or, borrowing English, l'AI." },
        { id: "it-u94l3-lalgoritmo", type: "vocab", front: "l'algoritmo", reading: "lalgoritmo", meaning: "algorithm", example: { jp: "È un algoritmo che decide quali notizie vediamo, perciò nessuno sceglie davvero da solo.", en: "It's an algorithm that decides which news we see, so nobody really chooses for themselves." }, drill: { jp: "L'algoritmo decide cosa vediamo", en: "The algorithm decides what we see" }, accept: ["formula", "rule set", "set of rules", "step-by-step method"], hint: "\"al-go-REET-mo\" — stress on REET. Masculine: un algoritmo. Named after al-Khwarizmi, like the English word." },
        { id: "it-u94l3-ildispositivo", type: "vocab", front: "il dispositivo", reading: "ildispositivo", meaning: "device", example: { jp: "Ogni dispositivo che usiamo in casa raccoglie dati su di noi, anche se non ce ne accorgiamo.", en: "Every device we use at home collects data about us, even if we don't notice." }, drill: { jp: "Il dispositivo si spegne da solo", en: "The device switches itself off" }, accept: ["gadget", "appliance", "apparatus", "piece of equipment"], hint: "\"dees-po-zee-TEE-vo\" — stress on TEE. The formal word; in a shop you'd more often hear l'apparecchio." },
        { id: "it-u94l3-digitale", type: "vocab", front: "digitale", reading: "digitale", meaning: "digital", example: { jp: "Se tutti i documenti fossero digitali, la burocrazia sarebbe molto più veloce.", en: "If all documents were digital, bureaucracy would be much faster." }, drill: { jp: "Il mondo digitale cambia in fretta", en: "The digital world changes fast" }, accept: ["electronic", "computerised", "digitized", "computerized"], hint: "\"dee-jee-TAH-leh\" — g before i is a soft j. Same form for both genders. L'impronta digitale = fingerprint (from il dito)." },
        { id: "it-u94l3-ilbrevetto", type: "vocab", front: "il brevetto", reading: "ilbrevetto", meaning: "patent", example: { jp: "Hanno chiesto un brevetto affinché nessun concorrente potesse rubare l'idea.", en: "They applied for a patent so that no competitor could steal the idea." }, drill: { jp: "Il brevetto scade tra vent'anni", en: "The patent expires in twenty years" }, accept: ["patent right", "patented invention", "exclusive right", "patent protection"], hint: "\"breh-VET-to\" — hold the tt. Also a licence or certificate: il brevetto di pilota." },
        { id: "it-u94l3-automatizzare", type: "vocab", front: "automatizzare", reading: "automatizzare", meaning: "to automate", example: { jp: "Se l'azienda automatizzasse la fabbrica, potrebbe produrre il doppio con meno operai.", en: "If the company automated the factory, it could produce twice as much with fewer workers." }, drill: { jp: "Vogliono automatizzare tutto il processo", en: "They want to automate the whole process" }, accept: ["to mechanize", "to computerise", "to make automatic", "to robotize", "to computerize"], hint: "\"ow-to-ma-teed-DZAH-reh\" — zz is a voiced dz. Automatico = automatic." },
      ],
    },
    {
      id: "it-u94l4",
      unit: 94,
      lesson: 4,
      title: "Progresso e rischi",
      cefr: "B2",
      dominantMode: "recognize",
      canDo: "Weigh the benefits of an innovation against its risks — surveillance, addiction, obsolescence — and argue for limits.",
      items: [
        { id: "it-u94l4-linnovazione", type: "vocab", front: "l'innovazione", reading: "linnovazione", meaning: "innovation", example: { jp: "Un'azienda che non investe nell'innovazione prima o poi diventa obsoleta, anche se oggi va bene.", en: "A company that doesn't invest in innovation sooner or later becomes obsolete, even if it's doing well today." }, drill: { jp: "L'innovazione richiede coraggio", en: "Innovation takes courage" }, accept: ["novelty", "new idea", "modernisation", "new development", "modernization"], hint: "\"een-no-va-TSYOH-neh\" — feminine, like every -zione: un'innovazione. Innovare = to innovate." },
        { id: "it-u94l4-lasorveglianza", type: "vocab", front: "la sorveglianza", reading: "lasorveglianza", meaning: "surveillance", example: { jp: "Accetto un po' di sorveglianza, purché i miei dati non vengano venduti a nessuno.", en: "I accept a bit of surveillance, as long as my data isn't sold to anyone." }, drill: { jp: "La sorveglianza in città è aumentata", en: "Surveillance in the city has increased" }, accept: ["monitoring", "supervision", "watch", "close watch"], hint: "\"sor-veh-LYAN-tsa\" — gli is the lli sound in million. Sorvegliare = to keep watch over." },
        { id: "it-u94l4-ladipendenza", type: "vocab", front: "la dipendenza", reading: "ladipendenza", meaning: "addiction", example: { jp: "Molti genitori temono che i figli sviluppino una dipendenza dal cellulare, anche perché loro stessi non riescono a farne a meno.", en: "Many parents fear their children will develop a phone addiction, partly because they themselves can't do without one." }, drill: { jp: "La dipendenza dal gioco è una malattia", en: "Gambling addiction is an illness" }, accept: ["dependence", "dependency", "compulsion", "reliance"], hint: "\"dee-pen-DEN-tsa\" — from dipendere (u39). Also the plain sense: la dipendenza economica = economic dependence." },
        { id: "it-u94l4-obsoleto", type: "vocab", front: "obsoleto", reading: "obsoleto", meaning: "obsolete", example: { jp: "Il telefono che ho comprato tre anni fa è già obsoleto, sebbene funzioni ancora bene.", en: "The phone I bought three years ago is already obsolete, even though it still works fine." }, drill: { jp: "Questo programma è già obsoleto", en: "This program is already obsolete" }, accept: ["outdated", "out of date", "old-fashioned", "superseded"], hint: "\"ob-so-LEH-toh\" — stress on LEH. Stronger than vecchio: it no longer does its job." },
        { id: "it-u94l4-larealtavirtuale", type: "vocab", front: "la realtà virtuale", reading: "larealtavirtuale", meaning: "virtual reality", example: { jp: "Con la realtà virtuale potresti visitare un museo dall'altra parte del mondo senza muoverti da casa.", en: "With virtual reality you could visit a museum on the other side of the world without leaving home." }, drill: { jp: "La realtà virtuale mi fa paura", en: "Virtual reality scares me" }, accept: ["vr", "virtual world", "simulated reality", "virtual environment"], hint: "\"reh-al-TAH veer-TWAH-leh\" — feminine. Virtuale, like reale, has one form for both genders." },
        { id: "it-u94l4-limpatto", type: "vocab", front: "l'impatto", reading: "limpatto", meaning: "impact", example: { jp: "Nessuno sa ancora quale impatto avrà questa scoperta sulla società, ma probabilmente sarà enorme.", en: "Nobody knows yet what impact this discovery will have on society, but it's likely to be huge." }, drill: { jp: "L'impatto sull'ambiente è minimo", en: "The impact on the environment is minimal" }, accept: ["influence", "repercussions", "bearing", "knock-on effect"], hint: "\"eem-PAT-toh\" — hold the tt. Masculine: un impatto. Also a physical collision: al momento dell'impatto." },
      ],
    },
  ],
};
