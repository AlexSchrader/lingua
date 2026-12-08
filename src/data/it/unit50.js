// IT Unit 50 — Quanti? Quale? (slot: coverage) — A2
// Coverage: ordinals (primo, secondo, terzo, ultimo) and pairs; the number gaps
// A1 u5 left (11, 13, 15, 30, 50, il milione — each drill carries the number
// WORD, never digits); indefinite amounts (alcuni, qualche, parecchio, ciascuno,
// ognuno, la maggior parte); and measures (il litro, la dozzina, il doppio).
// Relies on u5 numbers, u20 ogni/poco/troppo, u27 il chilo / l'etto.
// Elided forms (trent'anni, cinquant'anni) appear only in hints.
export const IT_UNIT50 = {
  id: "it-u50",
  lang: "it",
  title: "Quanti? Quale?",
  order: 50,
  stage: "a2",
  lessons: [
    {
      id: "it-u50l1",
      unit: 50,
      lesson: 1,
      title: "Primo, secondo, terzo",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Put things in order — first, second, third, last — and talk about pairs and couples.",
      items: [
        { id: "it-u50l1-primo", type: "vocab", front: "primo", reading: "primo", meaning: "first", example: { jp: "È la prima volta che vengo a Roma.", en: "It's the first time I've come to Rome." }, drill: { jp: "Il primo giorno è difficile", en: "The first day is difficult" }, accept: ["1st", "first one", "earliest", "initial"], hint: "\"PREE-moh\" — goes BEFORE the noun and agrees: la prima volta. Il primo is also the first course of a meal." },
        { id: "it-u50l1-secondo", type: "vocab", front: "secondo", reading: "secondo", meaning: "second", example: { jp: "Abito al secondo piano, a destra.", en: "I live on the second floor, on the right." }, drill: { jp: "Il secondo treno è più veloce", en: "The second train is faster" }, accept: ["2nd", "second one", "according to", "runner-up"], hint: "\"seh-KOHN-doh\" — also \"according to\": secondo me = in my opinion. Un secondo = a second of time; il secondo = the main course." },
        { id: "it-u50l1-terzo", type: "vocab", front: "terzo", reading: "terzo", meaning: "third", example: { jp: "Il bagno è la terza porta a sinistra.", en: "The bathroom is the third door on the left." }, drill: { jp: "Il terzo libro è il migliore", en: "The third book is the best" }, accept: ["3rd", "third one", "tertiary"], hint: "\"TER-tsoh\" — z is ts. From eleventh on, ordinals end in -esimo: undicesimo = eleventh." },
        { id: "it-u50l1-ultimo", type: "vocab", front: "ultimo", reading: "ultimo", meaning: "final", example: { jp: "Questa è l'ultima volta che ti aiuto!", en: "This is the last time I help you!" }, drill: { jp: "È il mio ultimo giorno qui", en: "It's my last day here" }, accept: ["last", "latest", "final one", "most recent"], hint: "\"OOL-tee-moh\" — stress on the FIRST syllable. Last in a series; last week is la settimana scorsa (u14), not ultima." },
        { id: "it-u50l1-ilpaio", type: "vocab", front: "il paio", reading: "ilpaio", meaning: "pair", example: { jp: "Ho comprato un paio di scarpe per l'estate.", en: "I bought a pair of shoes for the summer." }, drill: { jp: "Il paio che preferisco è quello nero", en: "The pair I prefer is the black one" }, accept: ["two", "brace", "set of two", "a couple of"], hint: "\"PAH-yoh\" — the plural turns feminine: un paio, due paia. Un paio di giorni = a couple of days, a few." },
        { id: "it-u50l1-lacoppia", type: "vocab", front: "la coppia", reading: "lacoppia", meaning: "couple", example: { jp: "I nostri vicini sono una coppia molto simpatica.", en: "Our neighbours are a very nice couple." }, drill: { jp: "La coppia vive in campagna", en: "The couple live in the countryside" }, accept: ["partners", "duo", "twosome", "pair of people"], hint: "\"KOHP-pya\" — held pp. Two people together; for things that come in twos, use il paio. In coppia = in pairs." },
      ],
    },
    {
      id: "it-u50l2",
      unit: 50,
      lesson: 2,
      title: "Numeri grandi",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Fill the gaps in your numbers — eleven, thirteen, fifteen, thirty, fifty — and talk in millions.",
      items: [
        { id: "it-u50l2-undici", type: "vocab", front: "undici", reading: "undici", meaning: "eleven", example: { jp: "Mio figlio ha undici anni e gioca a calcio.", en: "My son is eleven and plays football." }, drill: { jp: "Il treno parte alle undici", en: "The train leaves at eleven" }, accept: ["11", "eleven o'clock", "number eleven"], hint: "\"OON-dee-chee\" — uno + dieci squeezed together; stress on the first syllable. 11 to 16 all end in -dici." },
        { id: "it-u50l2-tredici", type: "vocab", front: "tredici", reading: "tredici", meaning: "thirteen", example: { jp: "In Italia il numero tredici porta fortuna.", en: "In Italy the number thirteen brings good luck." }, drill: { jp: "La lezione finisce alle tredici", en: "The lesson finishes at one pm" }, accept: ["13", "number thirteen", "1 pm"], hint: "\"TREH-dee-chee\" — tre + dieci. In Italy 13 is lucky and 17 is the unlucky one. Clock times use 24 hours: alle tredici = at 1 pm." },
        { id: "it-u50l2-quindici", type: "vocab", front: "quindici", reading: "quindici", meaning: "fifteen", example: { jp: "Il treno arriva tra quindici minuti.", en: "The train arrives in fifteen minutes." }, drill: { jp: "Ho quindici giorni di vacanza", en: "I have a fortnight of holiday" }, accept: ["15", "number fifteen", "a quarter of an hour"], hint: "\"KWEEN-dee-chee\" — quin- as in quinto, fifth. Quindici giorni = a fortnight: Italians count it as 15 days." },
        { id: "it-u50l2-trenta", type: "vocab", front: "trenta", reading: "trenta", meaning: "thirty", example: { jp: "Settembre ha trenta giorni, come aprile.", en: "September has thirty days, like April." }, drill: { jp: "Il biglietto costa trenta euro", en: "The ticket costs thirty euros" }, accept: ["30", "number thirty", "thirty of them"], hint: "\"TREN-tah\" — tre + -nta. Before anni it drops its last vowel: trent'anni. Then trentuno, trentadue…" },
        { id: "it-u50l2-cinquanta", type: "vocab", front: "cinquanta", reading: "cinquanta", meaning: "fifty", example: { jp: "Ho pagato cinquanta euro per la cena: troppo!", en: "I paid fifty euros for dinner: too much!" }, drill: { jp: "Ci sono cinquanta persone alla festa", en: "There are fifty people at the party" }, accept: ["50", "number fifty", "half a hundred"], hint: "\"cheen-KWAHN-tah\" — cinque + -anta. Before anni it drops its last vowel: cinquant'anni." },
        { id: "it-u50l2-ilmilione", type: "vocab", front: "il milione", reading: "ilmilione", meaning: "million", example: { jp: "A Roma vivono quasi tre milioni di persone.", en: "Almost three million people live in Rome." }, drill: { jp: "Nessuno ha mai vinto il milione", en: "Nobody has ever won the million" }, accept: ["one million", "1000000", "millions", "a thousand thousand"], hint: "\"mee-LYOH-neh\" — masculine: un milione. It takes di before a noun: un milione di euro, tre milioni di persone." },
      ],
    },
    {
      id: "it-u50l3",
      unit: 50,
      lesson: 3,
      title: "Alcuni e parecchi",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Talk about vague amounts — some, a few, quite a lot, each one, everyone, most.",
      items: [
        { id: "it-u50l3-alcuni", type: "vocab", front: "alcuni", reading: "alcuni", meaning: "some", example: { jp: "Alcuni amici vengono a cena, altri no.", en: "Some friends are coming to dinner, others aren't." }, drill: { jp: "Ho letto alcuni libri italiani", en: "I've read some Italian books" }, accept: ["several", "certain", "some people", "a number of"], hint: "\"ahl-KOO-nee\" — plural, and it agrees: alcuni libri, alcune ragazze. Alcuni dicono… = some people say…" },
        { id: "it-u50l3-qualche", type: "vocab", front: "qualche", reading: "qualche", meaning: "a few", example: { jp: "Resto a Roma qualche giorno, poi vado a Napoli.", en: "I'm staying in Rome for a few days, then going to Naples." }, drill: { jp: "Ho qualche domanda per lei", en: "I have a few questions for her" }, accept: ["some", "a couple of", "one or two", "several"], hint: "\"KWAHL-keh\" — never changes, and takes a SINGULAR noun even though it means several: qualche giorno = a few days." },
        { id: "it-u50l3-parecchio", type: "vocab", front: "parecchio", reading: "parecchio", meaning: "quite a lot", example: { jp: "Ho aspettato parecchio, ma il treno non è arrivato.", en: "I waited quite a while, but the train didn't come." }, drill: { jp: "Mi è piaciuto parecchio", en: "I liked it quite a lot" }, accept: ["a lot", "plenty", "a good deal", "considerably"], hint: "\"pah-REK-kyoh\" — as an adverb it never changes; as an adjective it agrees: parecchie volte = quite a few times." },
        { id: "it-u50l3-ciascuno", type: "vocab", front: "ciascuno", reading: "ciascuno", meaning: "each one", example: { jp: "I bambini hanno ricevuto un regalo ciascuno.", en: "The children got a present each." }, drill: { jp: "Costano dieci euro ciascuno", en: "They cost ten euros each" }, accept: ["each", "every one", "apiece", "each person"], hint: "\"chah-SKOO-noh\" — sc before u is sk. A little more formal than ognuno. Before a noun it shortens: ciascun bambino." },
        { id: "it-u50l3-ognuno", type: "vocab", front: "ognuno", reading: "ognuno", meaning: "everyone", example: { jp: "Ognuno paga il suo caffè.", en: "Everyone pays for their own coffee." }, drill: { jp: "Ognuno ha il suo posto", en: "Everyone has their own seat" }, accept: ["everybody", "every person", "all", "each and every one"], hint: "\"oh-NYOO-noh\" — ogni (u20) + uno. Singular verb: ognuno fa quello che vuole = everyone does what they like." },
        { id: "it-u50l3-lamaggiorparte", type: "vocab", front: "la maggior parte", reading: "lamaggiorparte", meaning: "most", example: { jp: "La maggior parte dei miei amici vive a Milano.", en: "Most of my friends live in Milan." }, drill: { jp: "La maggior parte della gente lavora", en: "Most people work" }, accept: ["the majority", "most of", "the bulk", "the greater part"], hint: "\"lah mahj-JOHR PAR-teh\" — maggiore (u37) shortened before parte. It takes di: la maggior parte DEI turisti." },
      ],
    },
    {
      id: "it-u50l4",
      unit: 50,
      lesson: 4,
      title: "Quantità",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Ask for and talk about amounts — a litre, a dozen, a drop, double, and loads of something.",
      items: [
        { id: "it-u50l4-laquantita", type: "vocab", front: "la quantità", reading: "laquantita", meaning: "quantity", example: { jp: "Al mercato compro una grande quantità di frutta.", en: "At the market I buy a large quantity of fruit." }, drill: { jp: "La quantità non è importante", en: "The quantity isn't important" }, accept: ["amount", "volume", "how much", "number"], hint: "\"kwahn-tee-TAH\" — stress on the end. Feminine and unchanged in the plural, like la città. From quanto (u5)." },
        { id: "it-u50l4-illitro", type: "vocab", front: "il litro", reading: "illitro", meaning: "litre", example: { jp: "Compro due litri di latte e un chilo di pane.", en: "I buy two litres of milk and a kilo of bread." }, drill: { jp: "Il litro di latte costa poco", en: "A litre of milk is cheap" }, accept: ["liter", "one litre", "1 l"], hint: "\"LEE-troh\" — stress on the first syllable. Prices per unit use a: due euro al litro = two euros a litre." },
        { id: "it-u50l4-ladozzina", type: "vocab", front: "la dozzina", reading: "ladozzina", meaning: "dozen", example: { jp: "Ho comprato una dozzina di uova al mercato.", en: "I bought a dozen eggs at the market." }, drill: { jp: "La dozzina di uova costa tre euro", en: "The dozen eggs cost three euros" }, accept: ["twelve", "12", "about twelve", "a dozen of"], hint: "\"dod-DZEE-na\" — zz is a held dz. Always with di: una dozzina di uova. Una decina = about ten." },
        { id: "it-u50l4-unsaccodi", type: "vocab", front: "un sacco di", reading: "unsaccodi", meaning: "loads of", example: { jp: "Alla festa c'era un sacco di gente e ci siamo divertiti.", en: "There were loads of people at the party and we had fun." }, drill: { jp: "Ho un sacco di lavoro oggi", en: "I've got loads of work today" }, accept: ["lots of", "a lot of", "tons of", "heaps of"], hint: "\"oon SAHK-koh dee\" — literally \"a sack of\". Very common in speech; on its own, un sacco = a lot: mi piace un sacco." },
        { id: "it-u50l4-lagoccia", type: "vocab", front: "la goccia", reading: "lagoccia", meaning: "drop", example: { jp: "Vuoi del latte nel caffè? — Sì, solo una goccia.", en: "Do you want milk in your coffee? — Yes, just a drop." }, drill: { jp: "Sento la goccia del lavandino tutta la notte", en: "I hear the drip from the sink all night" }, accept: ["drip", "droplet", "dash", "a little"], hint: "\"GOHT-cha\" — held cc; the i only softens it. Feminine; the plural gocce drops the i. Una goccia di = a drop of." },
        { id: "it-u50l4-ildoppio", type: "vocab", front: "il doppio", reading: "ildoppio", meaning: "double", example: { jp: "In estate gli alberghi costano il doppio.", en: "In summer hotels cost double." }, drill: { jp: "Paolo guadagna il doppio di Marco", en: "Paolo earns twice as much as Marco" }, accept: ["twice as much", "twice", "two times", "twice the amount"], hint: "\"DOHP-pyoh\" — held pp. Il doppio di = twice as much as. As an adjective: una camera doppia = a double room." },
      ],
    },
  ],
};
