// IT Unit 125 — Tendenze e quantità (slot: coverage) — B2
// Trends and quantities — the language of reporting figures: rises and falls
// (l'aumento, il calo, il picco, impennarsi, crollare, precipitare), multiplying
// and dividing (dimezzare, triplicare, moltiplicare, la proporzione, la frazione,
// il totale), calculating (calcolare, arrotondare, la cifra, la somma, ammontare a,
// il conteggio) and too much / too little (l'eccesso, scarso, abbondante,
// sufficiente, esiguo, la carenza). Relies on B1 aumentare, diminuire, la
// percentuale, il doppio, il tasso. raddoppiare and stimare are deliberately NOT
// carded: their glosses collide with il doppio and il preventivo.
export const IT_UNIT125 = {
  id: "it-u125",
  lang: "it",
  title: "Tendenze e quantità",
  order: 125,
  stage: "b2",
  lessons: [
    {
      id: "it-u125l1",
      unit: 125,
      lesson: 1,
      title: "Su e giù",
      cefr: "B2",
      dominantMode: "recognize",
      canDo: "Describe how a figure has moved — a rise, a decline, a peak — and say that prices soared, collapsed or plummeted.",
      items: [
        { id: "it-u125l1-laumento", type: "vocab", front: "l'aumento", reading: "laumento", meaning: "rise", example: { jp: "L'aumento delle bollette pesa soprattutto sulle famiglie, perché gli stipendi sono rimasti gli stessi.", en: "The rise in bills weighs above all on families, because salaries have stayed the same." }, drill: { jp: "L'aumento dei prezzi preoccupa tutti", en: "The rise in prices worries everyone" }, accept: ["increase", "raise", "hike", "growth"], hint: "\"ow-MEN-toh\" — Masculine: un aumento. Chiedere un aumento = to ask for a pay rise. The verb is aumentare." },
        { id: "it-u125l1-ilcalo", type: "vocab", front: "il calo", reading: "ilcalo", meaning: "decline", example: { jp: "Negli ultimi anni c'è stato un forte calo del numero di bambini, e molte scuole di paese hanno dovuto chiudere.", en: "In recent years there has been a sharp decline in the number of children, and many village schools have had to close." }, drill: { jp: "Il calo dei turisti è preoccupante", en: "The drop in tourists is worrying" }, accept: ["drop", "fall", "decrease", "dip"], hint: "\"KAH-loh\" — stress on KAH. From calare, to go down. Un calo di peso, un calo di attenzione." },
        { id: "it-u125l1-ilpicco", type: "vocab", front: "il picco", reading: "ilpicco", meaning: "peak", example: { jp: "Il traffico raggiunge il picco verso le otto, quando tutti escono di casa nello stesso momento.", en: "Traffic reaches its peak around eight, when everyone leaves home at the same time." }, drill: { jp: "Il picco arriva sempre a luglio", en: "The peak always comes in July" }, accept: ["high point", "spike", "top", "summit"], hint: "\"PEEK-koh\" — double cc; plural picchi. Le ore di picco = the rush hours; a picco = sheer (colare a picco = to sink)." },
        { id: "it-u125l1-impennarsi", type: "vocab", front: "impennarsi", reading: "impennarsi", meaning: "to soar", example: { jp: "Dopo la notizia il prezzo della benzina si è impennato, ma la settimana dopo è tornato al livello di prima.", en: "After the news the price of petrol soared, but the following week it went back to its previous level." }, drill: { jp: "I prezzi potrebbero impennarsi di nuovo", en: "Prices could soar again" }, accept: ["to shoot up", "to skyrocket", "to rise sharply", "to rear up"], hint: "\"eem-pen-NAR-see\" — a horse that rears up s'impenna, and so do prices. Reflexive, with essere: si è impennato." },
        { id: "it-u125l1-crollare", type: "vocab", front: "crollare", reading: "crollare", meaning: "to collapse", example: { jp: "Il ponte è crollato durante la notte, ma per fortuna in quel momento non passava nessuno.", en: "The bridge collapsed during the night, but luckily nobody was crossing it at that moment." }, drill: { jp: "La vecchia casa rischia di crollare", en: "The old house is in danger of collapsing" }, accept: ["to cave in", "to fall down", "to crash", "to slump"], hint: "\"krol-LAH-reh\" — takes essere: è crollato. Buildings, prices and people: crollare dal sonno = to be dropping with tiredness. Il crollo = the collapse." },
        { id: "it-u125l1-precipitare", type: "vocab", front: "precipitare", reading: "precipitare", meaning: "to plummet", example: { jp: "La temperatura è precipitata in poche ore, e la mattina dopo la strada era coperta di ghiaccio.", en: "The temperature plummeted within a few hours, and the next morning the road was covered in ice." }, drill: { jp: "La situazione può precipitare in fretta", en: "The situation can come to a head quickly" }, accept: ["to plunge", "to nosedive", "to fall headlong", "to crash down"], hint: "\"preh-chee-pee-TAH-reh\" — stress on TAH; takes essere. Also a plane crashing (l'aereo è precipitato) and a crisis coming to a head." },
      ],
    },
    {
      id: "it-u125l2",
      unit: 125,
      lesson: 2,
      title: "Proporzioni",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Say that something halved, tripled or multiplied, and express a share as a proportion, a fraction or a total.",
      items: [
        { id: "it-u125l2-dimezzare", type: "vocab", front: "dimezzare", reading: "dimezzare", meaning: "to halve", example: { jp: "Da quando lavoro da casa ho dimezzato le spese per la benzina, quindi riesco a risparmiare di più.", en: "Since I started working from home I've halved what I spend on petrol, so I manage to save more." }, drill: { jp: "Bisogna dimezzare i tempi di attesa", en: "Waiting times must be cut in half" }, accept: ["to cut in half", "to reduce by half", "to split in two"], hint: "\"dee-med-DZAH-reh\" — di + mezzo (half); zz sounds dz. The opposite is raddoppiare, to double." },
        { id: "it-u125l2-triplicare", type: "vocab", front: "triplicare", reading: "triplicare", meaning: "to triple", example: { jp: "In dieci anni il numero di turisti è triplicato, e ormai in centro è difficile camminare.", en: "In ten years the number of tourists has tripled, and these days it's a struggle to walk in the centre." }, drill: { jp: "Vogliamo triplicare i clienti entro dicembre", en: "We want to triple our customers by December" }, accept: ["to treble", "to increase threefold", "to multiply by three"], hint: "\"tree-plee-KAH-reh\" — stress on KAH. Avere when you triple something, essere when it triples by itself: è triplicato. In triplice copia = in triplicate." },
        { id: "it-u125l2-moltiplicare", type: "vocab", front: "moltiplicare", reading: "moltiplicare", meaning: "to multiply", example: { jp: "Se moltiplichi il prezzo per il numero di persone, vedrai che il conto finale è più alto del previsto.", en: "If you multiply the price by the number of people, you'll see that the final bill is higher than expected." }, drill: { jp: "Bisogna moltiplicare tutto per tre", en: "You have to multiply everything by three" }, accept: ["to proliferate", "to increase greatly", "to grow in number"], hint: "\"mol-tee-plee-KAH-reh\" — but moltiplico is stressed on TEE. Per = times: tre per quattro. Moltiplicarsi = to multiply by itself, of rabbits or problems." },
        { id: "it-u125l2-laproporzione", type: "vocab", front: "la proporzione", reading: "laproporzione", meaning: "proportion", example: { jp: "La proporzione di giovani che vivono ancora con i genitori è molto alta, perché gli affitti costano troppo.", en: "The proportion of young people still living with their parents is very high, because rents cost too much." }, drill: { jp: "La proporzione è di uno a tre", en: "The ratio is one to three" }, accept: ["ratio", "share", "relation", "balance"], hint: "\"pro-por-TSYOH-neh\" — z sounds ts. In proporzione a = in relation to; fuori proporzione = out of all proportion." },
        { id: "it-u125l2-lafrazione", type: "vocab", front: "la frazione", reading: "lafrazione", meaning: "fraction", example: { jp: "Il nuovo telefono costa una frazione di quello vecchio, eppure funziona molto meglio.", en: "The new phone costs a fraction of the old one, and yet it works much better." }, drill: { jp: "La frazione si scrive con due numeri", en: "A fraction is written with two numbers" }, accept: ["portion", "small part", "hamlet"], hint: "\"fra-TSYOH-neh\" — also a hamlet: a tiny village that belongs to a larger comune. Un mezzo, un terzo, un quarto are fractions." },
        { id: "it-u125l2-iltotale", type: "vocab", front: "il totale", reading: "iltotale", meaning: "total", example: { jp: "Il totale mi sembrava troppo alto, così ho ricontrollato lo scontrino e ho trovato un errore.", en: "The total seemed too high to me, so I checked the receipt again and found a mistake." }, drill: { jp: "Il totale è di cento euro", en: "The total is a hundred euros" }, accept: ["sum total", "grand total", "overall amount", "full amount"], hint: "\"toh-TAH-leh\" — masculine as a noun; also an adjective meaning complete. In totale = altogether." },
      ],
    },
    {
      id: "it-u125l3",
      unit: 125,
      lesson: 3,
      title: "Fare i calcoli",
      cefr: "B2",
      dominantMode: "recognize",
      canDo: "Work out a bill, round a figure off and say what a sum amounts to, keeping an accurate tally.",
      items: [
        { id: "it-u125l3-calcolare", type: "vocab", front: "calcolare", reading: "calcolare", meaning: "to calculate", example: { jp: "Prima di accettare l'offerta ho calcolato quanto avrei speso ogni mese, e non mi conveniva affatto.", en: "Before accepting the offer I worked out how much I would spend each month, and it wasn't worth it for me at all." }, drill: { jp: "Devi calcolare il tempo del viaggio", en: "You need to work out the travel time" }, accept: ["to work out", "to compute", "to reckon", "to figure out"], hint: "\"kal-ko-LAH-reh\" — but calcolo is stressed on KAL. Also to take into account: non avevo calcolato il traffico. La calcolatrice = calculator." },
        { id: "it-u125l3-arrotondare", type: "vocab", front: "arrotondare", reading: "arrotondare", meaning: "to round off", example: { jp: "Il conto era di poco più di cento euro, ma il cameriere l'ha arrotondato a cento, così non abbiamo dovuto cercare le monete.", en: "The bill came to just over a hundred euros, but the waiter rounded it down to a hundred, so we didn't have to look for coins." }, drill: { jp: "Possiamo arrotondare a cento euro", en: "We can round it to a hundred euros" }, accept: ["to round up", "to round down", "to round"], hint: "\"ar-roh-ton-DAH-reh\" — from rotondo, round. Per eccesso = up, per difetto = down. Arrotondare lo stipendio = to top up your salary with extra work." },
        { id: "it-u125l3-lacifra", type: "vocab", front: "la cifra", reading: "lacifra", meaning: "figure", example: { jp: "Non ricordo la cifra esatta, però so che per riparare il ponte hanno speso più di un milione.", en: "I don't remember the exact figure, but I know they spent more than a million to repair the bridge." }, drill: { jp: "La cifra mi sembra troppo alta", en: "The figure seems too high to me" }, accept: ["digit", "number", "amount"], hint: "\"CHEE-fra\" — a digit (un numero a tre cifre) or a sum of money (una bella cifra = a tidy sum). Also a cipher or monogram." },
        { id: "it-u125l3-lasomma", type: "vocab", front: "la somma", reading: "lasomma", meaning: "sum", example: { jp: "Ha ricevuto una bella somma dall'assicurazione, eppure dice che non basta per riparare il tetto.", en: "She received a tidy sum from the insurance, and yet she says it isn't enough to repair the roof." }, drill: { jp: "La somma è stata pagata ieri", en: "The sum was paid yesterday" }, accept: ["amount of money", "addition", "total amount"], hint: "\"SOM-ma\" — double m. Both addition (fare la somma) and an amount of money. Tirare le somme = to sum up, draw conclusions." },
        { id: "it-u125l3-ammontarea", type: "vocab", front: "ammontare a", reading: "ammontarea", meaning: "to amount to", example: { jp: "Secondo i primi calcoli, i danni dell'alluvione ammontano a diversi milioni, anche se il conto definitivo arriverà fra qualche mese.", en: "According to the first calculations, the flood damage amounts to several million, although the final bill will come in a few months." }, drill: { jp: "I danni potrebbero ammontare a mille euro", en: "The damage could amount to a thousand euros" }, accept: ["to come to", "to total", "to add up to", "to reach"], hint: "\"am-mon-TAH-reh\" — always with a: la spesa ammonta a… Mostly money. L'ammontare, as a noun, is the amount." },
        { id: "it-u125l3-ilconteggio", type: "vocab", front: "il conteggio", reading: "ilconteggio", meaning: "tally", example: { jp: "Il conteggio dei voti è andato avanti tutta la notte, e il risultato è arrivato solo all'alba.", en: "The vote count went on all night, and the result only came at dawn." }, drill: { jp: "Il conteggio non è ancora finito", en: "The count isn't finished yet" }, accept: ["count", "counting", "reckoning", "headcount"], hint: "\"kon-TED-joh\" — from contare. Il conto alla rovescia is the countdown; il conteggio is the actual counting up." },
      ],
    },
    {
      id: "it-u125l4",
      unit: 125,
      lesson: 4,
      title: "Quanto basta",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Say whether there is too much, too little or just enough of something — an excess, a shortage, plentiful or meagre supplies.",
      items: [
        { id: "it-u125l4-leccesso", type: "vocab", front: "l'eccesso", reading: "leccesso", meaning: "excess", example: { jp: "L'eccesso di zucchero fa male alla salute, quindi i medici consigliano di limitare i dolci.", en: "Too much sugar is bad for your health, so doctors advise cutting down on sweet things." }, drill: { jp: "L'eccesso di velocità è pericoloso", en: "Speeding is dangerous" }, accept: ["surplus", "too much", "overabundance"], hint: "\"et-CHES-soh\" — Masculine: un eccesso. L'eccesso di velocità = speeding; all'eccesso = to extremes. Eccessivo = excessive." },
        { id: "it-u125l4-scarso", type: "vocab", front: "scarso", reading: "scarso", meaning: "scarce", example: { jp: "Quest'anno la pioggia è stata scarsa, perciò in campagna temono di perdere metà della frutta.", en: "This year rain has been scarce, so in the countryside they're afraid of losing half the fruit." }, drill: { jp: "Il risultato è stato piuttosto scarso", en: "The result was rather poor" }, accept: ["poor", "insufficient", "limited", "lacking"], hint: "\"SKAR-soh\" — before or after the noun: scarsa visibilità, scarso interesse. Scarso in matematica = weak at maths." },
        { id: "it-u125l4-abbondante", type: "vocab", front: "abbondante", reading: "abbondante", meaning: "plentiful", example: { jp: "La porzione era così abbondante che non sono riuscito a finirla, anche se avevo molta fame.", en: "The portion was so generous that I couldn't finish it, even though I was very hungry." }, drill: { jp: "Il pranzo è stato molto abbondante", en: "Lunch was very generous" }, accept: ["abundant", "ample", "generous", "copious"], hint: "\"ab-bon-DAN-teh\" — same for both genders. Also slightly over: un chilo abbondante = a good kilo; una taglia abbondante = a roomy size." },
        { id: "it-u125l4-sufficiente", type: "vocab", front: "sufficiente", reading: "sufficiente", meaning: "sufficient", example: { jp: "Il tempo a disposizione non era sufficiente, quindi abbiamo chiesto una settimana in più.", en: "The time available wasn't sufficient, so we asked for an extra week." }, drill: { jp: "Questo stipendio non è sufficiente", en: "This salary isn't enough" }, accept: ["enough", "adequate", "satisfactory"], hint: "\"soof-fee-CHEN-teh\" — same for both genders. At school sufficiente (6 out of 10) is a bare pass. The everyday verb is bastare: basta così." },
        { id: "it-u125l4-esiguo", type: "vocab", front: "esiguo", reading: "esiguo", meaning: "meagre", example: { jp: "Il numero di iscritti era esiguo, ma la discussione è stata comunque molto interessante.", en: "The number of people signed up was meagre, but the discussion was very interesting all the same." }, drill: { jp: "Lo stipendio è davvero esiguo", en: "The salary is really meagre" }, accept: ["scanty", "slender", "slim", "paltry", "meager"], hint: "\"eh-ZEE-gwoh\" — stress on ZEE; the u glides: ZEE-gwoh. Formal: un numero esiguo; una maggioranza esigua = a slim majority." },
        { id: "it-u125l4-lacarenza", type: "vocab", front: "la carenza", reading: "lacarenza", meaning: "shortage", example: { jp: "La carenza di medici negli ospedali è così grave che i pazienti aspettano mesi per una visita.", en: "The shortage of doctors in hospitals is so serious that patients wait months for an appointment." }, drill: { jp: "La carenza di acqua preoccupa tutti", en: "The water shortage worries everyone" }, accept: ["lack", "scarcity", "deficiency", "dearth"], hint: "\"ka-REN-tsa\" — z sounds ts. Always carenza di: carenza di vitamine, di medici. Carente = lacking." },
      ],
    },
  ],
};
