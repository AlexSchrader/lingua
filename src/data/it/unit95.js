// IT Unit 95 — Storia e cultura (slot: history) — B2
// History and culture: the named eras (il Medioevo, il Rinascimento,
// l'antichità), war and revolution (la battaglia, la sconfitta, l'invasione),
// power (il re, la dittatura, il popolo, l'unificazione) and what a culture hands
// down (il patrimonio, l'eredità, tramandare, il reperto). Relies on A1–B1
// la storia, il secolo, l'epoca, il decennio, la tradizione, il monumento, la guerra,
// la pace. Narrative stays in the passato prossimo / imperfetto: the passato
// remoto of written history belongs to u110 (Register 4).
// FREE: latino, romano, romana, francese
export const IT_UNIT95 = {
  id: "it-u95",
  lang: "it",
  title: "Storia e cultura",
  order: 95,
  stage: "b2",
  lessons: [
    {
      id: "it-u95l1",
      unit: 95,
      lesson: 1,
      title: "Le epoche",
      cefr: "B2",
      dominantMode: "recognize",
      canDo: "Place an event in its period — antiquity, the Middle Ages, the Renaissance — and explain what set that age apart.",
      items: [
        { id: "it-u95l1-ilmedioevo", type: "vocab", front: "il Medioevo", reading: "ilmedioevo", meaning: "Middle Ages", example: { jp: "Molti pensano che il Medioevo sia stato un'epoca senza cultura, ma in realtà è stato un periodo di grandi scoperte.", en: "Many people think the Middle Ages were an age without culture, but in reality they were a period of great discoveries." }, drill: { jp: "Il Medioevo è durato mille anni", en: "The Middle Ages lasted a thousand years" }, accept: ["medieval period", "dark ages", "medieval era", "medieval times"], hint: "\"meh-dyoh-EH-voh\" — medio (middle) + evo (age). Capital M, and singular: il Medioevo, never plural." },
        { id: "it-u95l1-ilrinascimento", type: "vocab", front: "il Rinascimento", reading: "ilrinascimento", meaning: "Renaissance", example: { jp: "Il Rinascimento è nato a Firenze, dove le famiglie ricche pagavano gli artisti perché dipingessero e costruissero per loro.", en: "The Renaissance was born in Florence, where rich families paid artists to paint and build for them." }, drill: { jp: "Il Rinascimento ha cambiato tutto", en: "The Renaissance changed everything" }, accept: ["the rebirth", "italian renaissance", "renaissance period", "revival of learning"], hint: "\"ree-na-shee-MEN-toh\" — sc before i is sh. Literally 'rebirth', from rinascere: nascere (u14) again. Capital R." },
        { id: "it-u95l1-lantichita", type: "vocab", front: "l'antichità", reading: "lantichita", meaning: "antiquity", example: { jp: "Sebbene l'antichità ci sembri lontanissima, molte delle nostre parole vengono dal latino.", en: "Although antiquity seems very distant to us, many of our words come from Latin." }, drill: { jp: "Amo l'antichità più del Medioevo", en: "I love antiquity more than the Middle Ages" }, accept: ["ancient times", "the ancient world", "classical antiquity", "ancient history"], hint: "\"an-tee-kee-TAH\" — stress on the final TAH. Feminine: un'antichità. Plural le antichità = antiques." },
        { id: "it-u95l1-lapreistoria", type: "vocab", front: "la preistoria", reading: "lapreistoria", meaning: "prehistory", example: { jp: "Gli oggetti che hanno trovato in quella grotta vengono dalla preistoria, quando nessuno sapeva ancora scrivere.", en: "The objects they found in that cave date from prehistory, when nobody could write yet." }, drill: { jp: "La preistoria è un periodo lunghissimo", en: "Prehistory is a very long period" }, accept: ["prehistoric times", "prehistoric era", "the stone age", "time before history"], hint: "\"preh-ees-TOH-rya\" — pre + la storia (u35). Preistorico = prehistoric." },
        { id: "it-u95l1-limpero", type: "vocab", front: "l'impero", reading: "limpero", meaning: "empire", example: { jp: "L'impero romano era così grande che ci volevano mesi per attraversarlo.", en: "The Roman Empire was so big that it took months to cross it." }, drill: { jp: "L'impero è caduto lentamente", en: "The empire fell slowly" }, accept: ["imperial power", "dominion", "imperium", "imperial state"], hint: "\"eem-PEH-roh\" — masculine: un impero. L'imperatore = the emperor." },
        { id: "it-u95l1-medievale", type: "vocab", front: "medievale", reading: "medievale", meaning: "medieval", example: { jp: "Il centro storico è ancora medievale, perciò le strade sono così strette che le macchine non ci passano.", en: "The old town is still medieval, so the streets are so narrow that cars can't get through." }, drill: { jp: "Il centro storico è tutto medievale", en: "The old town is entirely medieval" }, accept: ["mediaeval", "of the middle ages", "from the middle ages", "feudal"], hint: "\"meh-dyeh-VAH-leh\" — same for both genders: una città medievale. Also a put-down: un'idea medievale = hopelessly backward." },
      ],
    },
    {
      id: "it-u95l2",
      unit: 95,
      lesson: 2,
      title: "Guerre e rivoluzioni",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Recount a battle or revolution in order — the invasion, the turning point, who won and what defeat cost the losers.",
      items: [
        { id: "it-u95l2-larivoluzione", type: "vocab", front: "la rivoluzione", reading: "larivoluzione", meaning: "revolution", example: { jp: "La Rivoluzione francese ha dimostrato che anche un re poteva perdere il potere, se il popolo non lo sopportava più.", en: "The French Revolution showed that even a king could lose power if the people could no longer stand him." }, drill: { jp: "La rivoluzione digitale cambia il lavoro", en: "The digital revolution is changing work" }, accept: ["uprising", "revolt", "upheaval", "overthrow"], hint: "\"ree-vo-loo-TSYOH-neh\" — feminine, like every -zione. Rivoluzionario = revolutionary." },
        { id: "it-u95l2-labattaglia", type: "vocab", front: "la battaglia", reading: "labattaglia", meaning: "battle", example: { jp: "La battaglia è durata tre giorni, e alla fine nessuno dei due eserciti aveva davvero vinto.", en: "The battle lasted three days, and in the end neither army had really won." }, drill: { jp: "La battaglia è cominciata all'alba", en: "The battle began at dawn" }, accept: ["fight", "combat", "clash", "engagement"], hint: "\"bat-TAH-lya\" — hold the tt; gli as in million. Also figurative: la battaglia contro il cancro." },
        { id: "it-u95l2-lasconfitta", type: "vocab", front: "la sconfitta", reading: "lasconfitta", meaning: "defeat", example: { jp: "Dopo la sconfitta l'esercito è tornato a casa, sebbene il re volesse continuare la guerra.", en: "After the defeat the army went home, even though the king wanted to carry on the war." }, drill: { jp: "La sconfitta è stata pesante", en: "The defeat was heavy" }, accept: ["rout", "beating", "failure", "loss in battle"], hint: "\"skon-FEET-ta\" — hold the tt. From sconfiggere, to defeat. Also in sport: una sconfitta per tre a zero." },
        { id: "it-u95l2-lavittoria", type: "vocab", front: "la vittoria", reading: "lavittoria", meaning: "victory", example: { jp: "La vittoria è costata così tante vite che pochi avevano voglia di festeggiare.", en: "The victory cost so many lives that few people felt like celebrating." }, drill: { jp: "Tutti festeggiano la vittoria", en: "Everyone is celebrating the victory" }, accept: ["win", "triumph", "conquest", "success in battle"], hint: "\"veet-TOH-rya\" — hold the tt. Vittorioso = victorious; the name Vittoria comes from it." },
        { id: "it-u95l2-lesercito", type: "vocab", front: "l'esercito", reading: "lesercito", meaning: "army", example: { jp: "Il loro esercito era il doppio del nostro, eppure abbiamo vinto la battaglia.", en: "Their army was twice the size of ours, and yet we won the battle." }, drill: { jp: "L'esercito è entrato in città", en: "The army entered the city" }, accept: ["troops", "armed forces", "military", "soldiers"], hint: "\"eh-ZER-chee-toh\" — stress on ZER. Masculine: un esercito. Plural gli eserciti." },
        { id: "it-u95l2-linvasione", type: "vocab", front: "l'invasione", reading: "linvasione", meaning: "invasion", example: { jp: "Dopo l'invasione molti abitanti hanno lasciato le loro case, perché temevano il peggio.", en: "After the invasion many inhabitants left their homes, because they feared the worst." }, drill: { jp: "L'invasione è cominciata di notte", en: "The invasion began at night" }, accept: ["incursion", "occupation", "attack", "raid"], hint: "\"een-va-ZYOH-neh\" — feminine: un'invasione. Also used of crowds: un'invasione di turisti." },
      ],
    },
    {
      id: "it-u95l3",
      unit: 95,
      lesson: 3,
      title: "Il potere",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Describe who held power in a state — a king, a dictator, the people — and how the country was finally unified.",
      items: [
        { id: "it-u95l3-ilre", type: "vocab", front: "il re", reading: "ilre", meaning: "king", example: { jp: "Se il re avesse ascoltato il popolo, forse non avrebbe perso il regno.", en: "If the king had listened to the people, perhaps he wouldn't have lost the kingdom." }, drill: { jp: "Il re non aveva figli", en: "The king had no children" }, accept: ["monarch", "sovereign", "ruler", "kings"], hint: "\"REH\" — one syllable, no accent. Invariable: il re, i re. Feminine: la regina." },
        { id: "it-u95l3-laregina", type: "vocab", front: "la regina", reading: "laregina", meaning: "queen", example: { jp: "La regina che tutti ammiravano è morta dopo cinquant'anni di regno.", en: "The queen everyone admired died after fifty years on the throne." }, drill: { jp: "La regina parla al popolo", en: "The queen speaks to the people" }, accept: ["female monarch", "queen consort", "queen regnant", "queens"], hint: "\"reh-JEE-na\" — g before i is a soft j. The pizza margherita is named after a queen, Margherita di Savoia." },
        { id: "it-u95l3-ilregno", type: "vocab", front: "il regno", reading: "ilregno", meaning: "kingdom", example: { jp: "Prima dell'unificazione l'Italia era divisa in molti regni, che spesso erano in guerra tra loro.", en: "Before unification Italy was divided into many kingdoms, which were often at war with one another." }, drill: { jp: "Il regno è diviso in tre parti", en: "The kingdom is divided into three parts" }, accept: ["realm", "reign", "monarchy", "domain"], hint: "\"REH-nyoh\" — gn as in canyon. Both the kingdom and the reign: durante il suo regno = during his reign." },
        { id: "it-u95l3-ladittatura", type: "vocab", front: "la dittatura", reading: "ladittatura", meaning: "dictatorship", example: { jp: "Durante la dittatura nessuno poteva criticare il governo senza che la polizia lo arrestasse.", en: "Under the dictatorship nobody could criticise the government without the police arresting them." }, drill: { jp: "La dittatura è durata vent'anni", en: "The dictatorship lasted twenty years" }, accept: ["tyranny", "autocracy", "despotism", "authoritarian rule"], hint: "\"deet-ta-TOO-ra\" — hold both tt. Il dittatore = the dictator. Italy's lasted twenty years: il Ventennio." },
        { id: "it-u95l3-ilpopolo", type: "vocab", front: "il popolo", reading: "ilpopolo", meaning: "populace", example: { jp: "Il governo deve ascoltare il popolo, perché in una democrazia il potere appartiene a tutti.", en: "The government must listen to the people, because in a democracy power belongs to everyone." }, drill: { jp: "Il popolo vuole la pace", en: "The people want peace" }, accept: ["the people", "nation", "the masses", "common people"], hint: "\"POH-poh-loh\" — stress on the first POH. A people or nation (il popolo italiano); everyday 'people' is la gente." },
        { id: "it-u95l3-lunificazione", type: "vocab", front: "l'unificazione", reading: "lunificazione", meaning: "unification", example: { jp: "Anche dopo l'unificazione, nel 1861, la maggior parte degli italiani non parlava italiano.", en: "Even after unification, in 1861, most Italians didn't speak Italian." }, drill: { jp: "L'unificazione è stata lunga e difficile", en: "Unification was long and difficult" }, accept: ["unifying", "union", "reunification", "joining together"], hint: "\"oo-nee-fee-ka-TSYOH-neh\" — feminine: un'unificazione. In Italy it means 1861; the movement behind it is il Risorgimento." },
      ],
    },
    {
      id: "it-u95l4",
      unit: 95,
      lesson: 4,
      title: "L'eredità",
      cefr: "B2",
      dominantMode: "recognize",
      canDo: "Explain what a community hands down — customs, heritage, finds in a museum — and argue why it should be preserved.",
      items: [
        { id: "it-u95l4-ilpatrimonio", type: "vocab", front: "il patrimonio", reading: "ilpatrimonio", meaning: "heritage", example: { jp: "L'Italia ha un patrimonio così ricco che lo Stato non riesce a proteggerlo tutto.", en: "Italy has such a rich heritage that the State can't protect all of it." }, drill: { jp: "Il patrimonio della città è enorme", en: "The city's heritage is enormous" }, accept: ["cultural heritage", "patrimony", "inheritance", "assets"], hint: "\"pa-tree-MOH-nyoh\" — stress on MOH. Also personal wealth: un patrimonio di milioni = a fortune." },
        { id: "it-u95l4-leredita", type: "vocab", front: "l'eredità", reading: "leredita", meaning: "legacy", example: { jp: "Il nonno ci ha lasciato un'eredità che non si misura in denaro: l'abitudine di leggere ogni sera.", en: "Grandad left us a legacy that can't be measured in money: the habit of reading every evening." }, drill: { jp: "L'eredità è divisa tra i figli", en: "The inheritance is divided among the children" }, accept: ["inheritance", "bequest", "heritage of the past", "what is left behind"], hint: "\"eh-reh-dee-TAH\" — stress on the final TAH. Feminine: un'eredità. Both money left in a will and a cultural legacy." },
        { id: "it-u95l4-tramandare", type: "vocab", front: "tramandare", reading: "tramandare", meaning: "to hand down", example: { jp: "Queste ricette si tramandano di madre in figlia, sebbene nessuno le abbia mai scritte.", en: "These recipes are handed down from mother to daughter, although nobody has ever written them down." }, drill: { jp: "Vogliamo tramandare questa tradizione", en: "We want to hand down this tradition" }, accept: ["to pass down", "to pass on", "to transmit", "to hand on"], hint: "\"tra-man-DAH-reh\" — tra (across) + mandare (u33): to send across the generations." },
        { id: "it-u95l4-lusanza", type: "vocab", front: "l'usanza", reading: "lusanza", meaning: "custom", example: { jp: "È un'usanza antica che, sebbene molti giovani la trovino strana, sopravvive ancora nei paesi.", en: "It's an ancient custom which, although many young people find it strange, still survives in the villages." }, drill: { jp: "L'usanza esiste ancora in campagna", en: "The custom still exists in the countryside" }, accept: ["practice", "usage", "local custom", "convention"], hint: "\"oo-ZAN-tsa\" — feminine: un'usanza. Paese che vai, usanza che trovi = when in Rome, do as the Romans do." },
        { id: "it-u95l4-commemorare", type: "vocab", front: "commemorare", reading: "commemorare", meaning: "to commemorate", example: { jp: "Ogni anno ci troviamo in piazza per commemorare le vittime della guerra, affinché nessuno le dimentichi.", en: "Every year we gather in the square to commemorate the war's victims, so that nobody forgets them." }, drill: { jp: "È giusto commemorare le vittime", en: "It's right to commemorate the victims" }, accept: ["to honour", "to mark", "to pay tribute to", "to memorialise", "to honor"], hint: "\"kom-meh-mo-RAH-reh\" — stress on RAH. La commemorazione = the ceremony. Same root as la memoria (u63)." },
        { id: "it-u95l4-ilreperto", type: "vocab", front: "il reperto", reading: "ilreperto", meaning: "archaeological find", example: { jp: "I reperti che sono stati trovati durante i lavori per la metropolitana ora si possono vedere al museo.", en: "The finds that turned up during the work on the underground can now be seen at the museum." }, drill: { jp: "Il reperto è di epoca romana", en: "The find dates from Roman times" }, accept: ["find", "artefact", "artifact", "relic"], hint: "\"reh-PER-toh\" — stress on PER. Also evidence in a trial: il reperto numero tre." },
      ],
    },
  ],
};
