// IT Unit 90 — Sistemi e astrazioni (slot: systems) — B2
// How a system is built, modelled and kept running: structure and mechanism,
// abstraction and categories, flows, cycles and balance, wholes and their parts.
// Relies on A2 il sistema (u74), B1 u58 (concetto, teoria, principio), u78
// (complesso, astratto, generale) and u56 (processo, fase). l'unità is carded in
// its "unit" sense and its "unity" sense is shown in the drill and hint — one
// lexeme. la componente is the abstract-factor gender (il componente = a part).
export const IT_UNIT90 = {
  id: "it-u90",
  lang: "it",
  title: "Sistemi e astrazioni",
  order: 90,
  stage: "b2",
  lessons: [
    {
      id: "it-u90l1",
      unit: 90,
      lesson: 1,
      title: "La struttura",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Describe how a system is built — what it is made up of, what its parts constitute, and what connects them.",
      items: [
        { id: "it-u90l1-lastruttura", type: "vocab", front: "la struttura", reading: "lastruttura", meaning: "structure", example: { jp: "La struttura del palazzo è antica, anche se dentro è stato tutto rinnovato.", en: "The building's structure is old, even though inside everything has been renovated." }, drill: { jp: "La struttura del progetto è semplice", en: "The structure of the project is simple" }, accept: ["framework", "build", "setup", "facility"], hint: "\"stroot-TOO-ra\" — also a facility: una struttura sanitaria = a health facility." },
        { id: "it-u90l1-ilmeccanismo", type: "vocab", front: "il meccanismo", reading: "ilmeccanismo", meaning: "mechanism", example: { jp: "Il meccanismo è semplice: quando la temperatura sale, il motore si spegne da solo.", en: "The mechanism is simple: when the temperature rises, the engine switches itself off." }, drill: { jp: "Il meccanismo non funziona più", en: "The mechanism no longer works" }, accept: ["mechanics", "workings", "device", "how it works"], hint: "\"mek-ka-NEEZ-moh\" — s before m is a z sound. Masculine like most -ismo words: il razzismo, il turismo." },
        { id: "it-u90l1-lacomponente", type: "vocab", front: "la componente", reading: "lacomponente", meaning: "component", example: { jp: "In ogni investimento c'è una componente di rischio, anche quando i dati sembrano chiari.", en: "In every investment there's an element of risk, even when the figures look clear." }, drill: { jp: "La componente economica conta molto", en: "The economic component counts for a lot" }, accept: ["element", "constituent", "factor", "part"], hint: "\"kom-poh-NEN-teh\" — the gender splits by sense: la componente = a factor in something abstract; il componente = a part of a machine or a member of a group." },
        { id: "it-u90l1-ilnesso", type: "vocab", front: "il nesso", reading: "ilnesso", meaning: "connection", example: { jp: "Gli scienziati hanno trovato un nesso tra l'inquinamento e alcune malattie, anche se il meccanismo non è ancora chiaro.", en: "Scientists have found a link between pollution and some illnesses, although the mechanism isn't clear yet." }, drill: { jp: "Non vedo il nesso con il problema", en: "I don't see the connection with the problem" }, accept: ["link", "nexus", "relationship", "correlation"], hint: "\"NES-soh\" — hold the ss. Formal; un nesso causale is a causal link. In speech: il collegamento." },
        { id: "it-u90l1-costituire", type: "vocab", front: "costituire", reading: "costituire", meaning: "to constitute", example: { jp: "I turisti costituiscono una parte importante dell'economia, ma portano anche molto traffico.", en: "Tourists make up an important part of the economy, but they also bring a lot of traffic." }, drill: { jp: "Questo può costituire un problema", en: "This may constitute a problem" }, accept: ["to make up", "to form", "to represent", "to set up"], hint: "\"kos-tee-too-EE-reh\" — an -isc verb: costituisco, costituisce. Costituire una società = to set up a company; costituirsi = to turn oneself in." },
        { id: "it-u90l1-compostoda", type: "vocab", front: "composto da", reading: "compostoda", meaning: "made up of", example: { jp: "La squadra è composta da ragazzi di paesi diversi, che però parlano tutti italiano.", en: "The team is made up of young people from different countries, who all speak Italian, though." }, drill: { jp: "Il gruppo è composto da sei persone", en: "The group is made up of six people" }, accept: ["consisting of", "composed of", "comprising", "formed by"], hint: "\"kom-POS-toh da\" — past participle of comporre, and it agrees: una squadra composta da … Alone, composto also means composed, calm." },
      ],
    },
    {
      id: "it-u90l2",
      unit: 90,
      lesson: 2,
      title: "Astrarre",
      cefr: "B2",
      dominantMode: "recognize",
      canDo: "Move from cases to the general — abstract the pattern, build a model, sort cases into categories, and say when that generalises too far.",
      items: [
        { id: "it-u90l2-lastrazione", type: "vocab", front: "l'astrazione", reading: "lastrazione", meaning: "abstraction", example: { jp: "Senza la capacità di astrazione non potremmo capire nessuna teoria, perché i concetti non si possono toccare.", en: "Without the capacity for abstraction we couldn't understand any theory, because concepts can't be touched." }, drill: { jp: "L'astrazione non è facile per tutti", en: "Abstraction isn't easy for everyone" }, accept: ["abstract thinking", "abstractness", "generalisation", "conceptualisation", "generalization"], hint: "\"as-tra-TSYOH-neh\" — feminine: un'astrazione. From astrarre (to draw away), like astratto (u78)." },
        { id: "it-u90l2-generalizzare", type: "vocab", front: "generalizzare", reading: "generalizzare", meaning: "to generalise", example: { jp: "Non si può generalizzare partendo da un solo caso, anche se quel caso è molto evidente.", en: "You can't generalise from a single case, even if that case is very clear-cut." }, drill: { jp: "È sbagliato generalizzare così", en: "It's wrong to generalise like that" }, accept: ["to generalize", "to make sweeping statements", "to extrapolate", "to universalise"], hint: "\"jeh-neh-ra-leed-DZAH-reh\" — the zz is a voiced dz. Non generalizziamo! = let's not generalise." },
        { id: "it-u90l2-ilmodello", type: "vocab", front: "il modello", reading: "ilmodello", meaning: "model", example: { jp: "Il modello funziona bene sulla carta, però non tiene conto di tutte le variabili.", en: "The model works well on paper, but it doesn't take all the variables into account." }, drill: { jp: "Il modello non spiega tutto", en: "The model doesn't explain everything" }, accept: ["pattern", "template", "role model", "design"], hint: "\"moh-DEL-loh\" — the same word for a scientific model, a car model and a pattern to copy. A fashion model is la modella." },
        { id: "it-u90l2-teorico", type: "vocab", front: "teorico", reading: "teorico", meaning: "theoretical", example: { jp: "Il rischio è solo teorico, perché finora non è mai successo nella realtà.", en: "The risk is only theoretical, because so far it has never happened in reality." }, drill: { jp: "Il corso è troppo teorico", en: "The course is too theoretical" }, accept: ["theoretic", "hypothetical", "academic", "in theory"], hint: "\"teh-OH-ree-koh\" — stress on OH; plural teorici (soft c). In teoria = in theory." },
        { id: "it-u90l2-lacategoria", type: "vocab", front: "la categoria", reading: "lacategoria", meaning: "category", example: { jp: "Non tutti i casi appartengono alla stessa categoria, quindi bisogna distinguerli con attenzione.", en: "Not all cases fall into the same category, so they need to be told apart carefully." }, drill: { jp: "La categoria non è chiara", en: "The category isn't clear" }, accept: ["class", "kind", "type", "bracket"], hint: "\"ka-teh-goh-REE-a\" — stress on REE. Also a trade or professional group: la categoria dei medici." },
        { id: "it-u90l2-schematico", type: "vocab", front: "schematico", reading: "schematico", meaning: "schematic", example: { jp: "La spiegazione è un po' schematica, ma serve a capire il meccanismo generale.", en: "The explanation is a bit schematic, but it helps you understand the general mechanism." }, drill: { jp: "Il modello è troppo schematico", en: "The model is too schematic" }, accept: ["simplified", "diagrammatic", "oversimplified", "in outline"], hint: "\"skeh-MAH-tee-koh\" — sch = sk. From lo schema (a diagram, an outline), masculine despite the -a." },
      ],
    },
    {
      id: "it-u90l3",
      unit: 90,
      lesson: 3,
      title: "Come funziona",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Explain a process — what flows through it, how its parts interact, what regulates it and what keeps it in balance.",
      items: [
        { id: "it-u90l3-interagire", type: "vocab", front: "interagire", reading: "interagire", meaning: "to interact", example: { jp: "Se due medicine interagiscono tra loro, l'effetto può essere molto più forte del previsto.", en: "If two medicines interact with each other, the effect can be much stronger than expected." }, drill: { jp: "Devono imparare a interagire con gli altri", en: "They have to learn to interact with others" }, accept: ["to interrelate", "to engage", "to communicate", "to work together"], hint: "\"een-teh-ra-JEE-reh\" — an -isc verb: interagisco, interagisce. Interagire con = to interact with." },
        { id: "it-u90l3-regolare", type: "vocab", front: "regolare", reading: "regolare", meaning: "to regulate", example: { jp: "Il corpo regola la temperatura da solo, ma se fa troppo caldo questo meccanismo non basta.", en: "The body regulates its temperature by itself, but if it's too hot this mechanism isn't enough." }, drill: { jp: "Il governo vuole regolare il mercato", en: "The government wants to regulate the market" }, accept: ["to adjust", "to control", "to govern", "to set"], hint: "\"reh-goh-LAH-reh\" — present: rè-golo, rè-gola. Same spelling as the adjective regolare (regular). Regolare i conti = to settle accounts." },
        { id: "it-u90l3-ilflusso", type: "vocab", front: "il flusso", reading: "ilflusso", meaning: "flow", example: { jp: "Quando il flusso di dati diventa troppo grande, la rete rallenta e alcuni messaggi si perdono.", en: "When the flow of data gets too big, the network slows down and some messages get lost." }, drill: { jp: "Il flusso di turisti è aumentato", en: "The flow of tourists has increased" }, accept: ["stream", "current", "influx", "flux"], hint: "\"FLOOS-soh\" — hold the ss. Il flusso del traffico; un flusso di coscienza = a stream of consciousness." },
        { id: "it-u90l3-ilciclo", type: "vocab", front: "il ciclo", reading: "ilciclo", meaning: "cycle", example: { jp: "L'acqua sale nel cielo, cade come pioggia e torna al mare, in un ciclo che non finisce mai.", en: "Water rises into the sky, falls as rain and returns to the sea, in a cycle that never ends." }, drill: { jp: "Il ciclo ricomincia ogni anno", en: "The cycle starts again every year" }, accept: ["loop", "round", "recurring sequence", "series"], hint: "\"CHEE-kloh\" — soft c. Also a series: un ciclo di lezioni = a course of lectures." },
        { id: "it-u90l3-lequilibrio", type: "vocab", front: "l'equilibrio", reading: "lequilibrio", meaning: "equilibrium", example: { jp: "Se sparisce un animale, l'equilibrio di tutto il bosco può cambiare, perché ogni parte dipende dalle altre.", en: "If one animal disappears, the balance of the whole forest can change, because every part depends on the others." }, drill: { jp: "Non è facile trovare l'equilibrio", en: "It isn't easy to find a balance" }, accept: ["balance", "stability", "poise", "steadiness"], hint: "\"eh-kwee-LEE-bryoh\" — masculine: un equilibrio. Perdere l'equilibrio = to lose your balance." },
        { id: "it-u90l3-lavariabile", type: "vocab", front: "la variabile", reading: "lavariabile", meaning: "variable", example: { jp: "Il risultato dipende da molte variabili, alcune delle quali sono difficili da misurare.", en: "The result depends on many variables, some of which are hard to measure." }, drill: { jp: "La variabile più importante è il prezzo", en: "The most important variable is the price" }, accept: ["parameter", "unknown", "changing factor", "variable factor"], hint: "\"va-RYAH-bee-leh\" — also an adjective: il tempo è variabile = the weather is changeable. As a noun, feminine." },
      ],
    },
    {
      id: "it-u90l4",
      unit: 90,
      lesson: 4,
      title: "Le parti e il tutto",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Talk about wholes and parts — subdivide a topic, rank its levels, and sum up the overall picture in a sentence.",
      items: [
        { id: "it-u90l4-suddividere", type: "vocab", front: "suddividere", reading: "suddividere", meaning: "to subdivide", example: { jp: "Il libro è suddiviso in tre parti, ognuna delle quali tratta un periodo diverso.", en: "The book is subdivided into three parts, each of which deals with a different period." }, drill: { jp: "Possiamo suddividere il lavoro in tre fasi", en: "We can split the work into three phases" }, accept: ["to divide up", "to split up", "to break down", "to partition"], hint: "\"sood-dee-VEE-deh-reh\" — sub- + dividere, past suddiviso. Suddividere in = to divide into." },
        { id: "it-u90l4-lagerarchia", type: "vocab", front: "la gerarchia", reading: "lagerarchia", meaning: "hierarchy", example: { jp: "In quell'azienda la gerarchia è così forte che nessuno contraddice mai il capo.", en: "In that company the hierarchy is so strong that nobody ever contradicts the boss." }, drill: { jp: "La gerarchia è molto chiara", en: "The hierarchy is very clear" }, accept: ["pecking order", "chain of command", "ranking", "order of rank"], hint: "\"jeh-rar-KEE-a\" — ge is soft, chi is hard. Stress on KEE. Gerarchico = hierarchical." },
        { id: "it-u90l4-complessivo", type: "vocab", front: "complessivo", reading: "complessivo", meaning: "overall", example: { jp: "Alcune parti del film sono lente, ma l'effetto complessivo è ottimo.", en: "Some parts of the film are slow, but the overall effect is excellent." }, drill: { jp: "Il risultato complessivo è buono", en: "The overall result is good" }, accept: ["total", "aggregate", "global", "comprehensive"], hint: "\"kom-ples-SEE-voh\" — an adjective, so it agrees: la spesa complessiva. In speech also totale." },
        { id: "it-u90l4-nelcomplesso", type: "vocab", front: "nel complesso", reading: "nelcomplesso", meaning: "all in all", example: { jp: "Ci sono stati alcuni problemi, ma nel complesso il progetto è stato un successo.", en: "There were a few problems, but all in all the project was a success." }, drill: { jp: "Nel complesso è andata bene", en: "All in all it went well" }, accept: ["by and large", "taken as a whole", "generally speaking", "overall picture"], hint: "\"nel kom-PLES-soh\" — same family as complessivo and complesso (u78). It sums up after a list of good and bad points." },
        { id: "it-u90l4-lunita", type: "vocab", front: "l'unità", reading: "lunita", meaning: "unit", example: { jp: "L'unità di misura cambia da paese a paese, quindi bisogna fare attenzione quando si confrontano i dati.", en: "The unit of measurement changes from country to country, so you have to be careful when comparing figures." }, drill: { jp: "L'unità del partito è in pericolo", en: "The party's unity is in danger" }, accept: ["unity", "oneness", "unit of measure", "department"], hint: "\"oo-nee-TAH\" — feminine and invariable: le unità. Both a unit (l'unità di misura) and unity (l'unità d'Italia, 1861)." },
        { id: "it-u90l4-latotalita", type: "vocab", front: "la totalità", reading: "latotalita", meaning: "entirety", example: { jp: "La quasi totalità dei medici concorda su questo punto, anche se qualcuno resta dubbioso.", en: "Almost all doctors agree on this point, even if a few remain doubtful." }, drill: { jp: "La totalità dei cittadini è d'accordo", en: "All the citizens agree" }, accept: ["whole", "totality", "all of it", "the whole lot"], hint: "\"toh-ta-lee-TAH\" — feminine and invariable. La quasi totalità = nearly all; nella sua totalità = in its entirety." },
      ],
    },
  ],
};
