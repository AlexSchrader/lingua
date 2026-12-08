// IT Unit 31 — Il carattere (slot: personality) — A2
// Personality adjectives: everyday traits, good qualities, bad ones, outlook and
// manners, plus the noun il carattere. Builds on u10 (simpatico, gentile, cattivo)
// and u22 (emotions). Every adjective card's drill uses a masculine singular noun
// so the front appears whole; -e and -ista adjectives keep one form for he and she.
// False friends flagged in hints: educato (polite), sensibile (sensitive).
// lang/unit/lesson are stamped in src/data/index.js.
export const IT_UNIT31 = {
  id: "it-u31",
  lang: "it",
  title: "Il carattere",
  order: 31,
  stage: "a2",
  lessons: [
    // Lesson 1: everyday traits — how someone comes across.
    {
      id: "it-u31l1",
      unit: 31,
      lesson: 1,
      title: "Com'è?",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Describe how someone comes across — shy, cheerful, serious, funny, boring or cute.",
      items: [
        { id: "it-u31l1-timido", type: "vocab", front: "timido", reading: "timido", meaning: "shy", example: { jp: "Mio fratello è timido: non parla molto con le persone nuove.", en: "My brother is shy: he doesn't talk much with new people." }, drill: { jp: "Il bambino è molto timido.", en: "The child is very shy." }, accept: ["timid", "bashful", "reserved"], hint: "\"TEE-mee-do\" — stress on the first syllable. It agrees: una ragazza timida." },
        { id: "it-u31l1-allegro", type: "vocab", front: "allegro", reading: "allegro", meaning: "cheerful", example: { jp: "Mia nonna è sempre allegra e canta in cucina.", en: "My grandmother is always cheerful and sings in the kitchen." }, drill: { jp: "Luca è un ragazzo allegro.", en: "Luca is a cheerful boy." }, accept: ["jolly", "merry", "lighthearted"], hint: "\"al-LEH-gro\" — hold the ll. A temperament, not a reaction: contento is pleased about something, allegro is how you are. Musicians know it as a lively tempo." },
        { id: "it-u31l1-serio", type: "vocab", front: "serio", reading: "serio", meaning: "serious", example: { jp: "Il mio capo è molto serio, ma è anche gentile.", en: "My boss is very serious, but he's also kind." }, drill: { jp: "Paolo è un uomo serio.", en: "Paolo is a serious man." }, accept: ["earnest", "solemn", "grave"], hint: "\"SEH-ryo\" — two syllables. Plural seri, serie. Sul serio? = seriously? / really?" },
        { id: "it-u31l1-divertente", type: "vocab", front: "divertente", reading: "divertente", meaning: "funny", example: { jp: "Luca è divertente: con lui ridiamo sempre.", en: "Luca is funny: we always laugh with him." }, drill: { jp: "Il tuo amico è divertente.", en: "Your friend is funny." }, accept: ["fun", "amusing", "entertaining"], hint: "\"dee-ver-TEN-teh\" — one form for he and she. Same root as divertirsi (to have fun): funny as in amusing, never funny-strange." },
        { id: "it-u31l1-noioso", type: "vocab", front: "noioso", reading: "noioso", meaning: "boring", example: { jp: "L'insegnante non è noioso: le sue lezioni sono divertenti.", en: "The teacher isn't boring: his lessons are fun." }, drill: { jp: "Il film è molto noioso.", en: "The film is very boring." }, accept: ["dull", "tedious", "dreary"], hint: "\"noy-OH-zo\" — noioso is the thing that bores you, annoiato is how you feel: un libro noioso, uno studente annoiato." },
        { id: "it-u31l1-carino", type: "vocab", front: "carino", reading: "carino", meaning: "cute", example: { jp: "Il cane di Sara è piccolo e molto carino.", en: "Sara's dog is small and very cute." }, drill: { jp: "Il tuo vestito è carino.", en: "Your dress is cute." }, accept: ["sweet", "pretty", "lovely"], hint: "\"ka-REE-no\" — a little form of caro. Small and pleasing: a child, a dress, a café. Said of what someone did, it means kind: è stato carino." },
      ],
    },
    // Lesson 2: good qualities.
    {
      id: "it-u31l2",
      unit: 31,
      lesson: 2,
      title: "I pregi",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Say what you like in a person — generous, honest, patient, intelligent, sincere, brave.",
      items: [
        { id: "it-u31l2-generoso", type: "vocab", front: "generoso", reading: "generoso", meaning: "generous", example: { jp: "Mio zio è generoso: paga sempre il conto per tutti.", en: "My uncle is generous: he always pays the bill for everyone." }, drill: { jp: "Il nonno è molto generoso.", en: "Grandad is very generous." }, accept: ["giving", "open-handed", "big-hearted"], hint: "\"jeh-neh-ROH-zo\" — soft g, single s sounds like z. Its opposite comes in the next lesson: avaro." },
        { id: "it-u31l2-onesto", type: "vocab", front: "onesto", reading: "onesto", meaning: "honest", example: { jp: "Il commesso è stato onesto e mi ha restituito il portafoglio.", en: "The shop assistant was honest and gave me back my wallet." }, drill: { jp: "Mio padre è un uomo onesto.", en: "My father is an honest man." }, accept: ["truthful", "upright", "trustworthy"], hint: "\"oh-NES-to\" — no h in Italian. It agrees: una persona onesta." },
        { id: "it-u31l2-paziente", type: "vocab", front: "paziente", reading: "paziente", meaning: "patient", example: { jp: "L'insegnante è paziente con gli studenti nuovi.", en: "The teacher is patient with the new students." }, drill: { jp: "Il medico è molto paziente.", en: "The doctor is very patient." }, accept: ["forbearing", "uncomplaining", "long-suffering"], hint: "\"pa-TSYEN-teh\" — z is ts. One form for he and she. Like English, it is also the noun: il paziente, a patient in hospital." },
        { id: "it-u31l2-intelligente", type: "vocab", front: "intelligente", reading: "intelligente", meaning: "intelligent", example: { jp: "Giulia è intelligente e impara le lingue in poco tempo.", en: "Giulia is intelligent and learns languages in no time." }, drill: { jp: "Il tuo cane è intelligente.", en: "Your dog is intelligent." }, accept: ["clever", "smart", "bright"], hint: "\"een-tel-lee-JEN-teh\" — held ll, soft g. One form for he and she: una ragazza intelligente." },
        { id: "it-u31l2-sincero", type: "vocab", front: "sincero", reading: "sincero", meaning: "sincere", example: { jp: "Un amico sincero dice anche le cose difficili.", en: "A sincere friend also says the hard things." }, drill: { jp: "Il mio amico è sincero.", en: "My friend is sincere." }, accept: ["genuine", "frank", "candid"], hint: "\"seen-CHEH-ro\" — soft c. Sincero is saying what you really think; onesto is not cheating." },
        { id: "it-u31l2-coraggioso", type: "vocab", front: "coraggioso", reading: "coraggioso", meaning: "brave", example: { jp: "Il bambino è stato coraggioso dal medico e non ha pianto.", en: "The child was brave at the doctor's and didn't cry." }, drill: { jp: "Il poliziotto è coraggioso.", en: "The police officer is brave." }, accept: ["courageous", "bold", "fearless"], hint: "\"ko-rad-JOH-zo\" — held gg. Built on il coraggio (courage) + -oso, like generoso and curioso." },
      ],
    },
    // Lesson 3: bad qualities.
    {
      id: "it-u31l3",
      unit: 31,
      lesson: 3,
      title: "I difetti",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Complain about someone's faults — lazy, selfish, rude, unpleasant, stubborn, stingy.",
      items: [
        { id: "it-u31l3-pigro", type: "vocab", front: "pigro", reading: "pigro", meaning: "lazy", example: { jp: "Mio fratello è pigro: la domenica dorme fino alle dieci.", en: "My brother is lazy: on Sundays he sleeps until ten." }, drill: { jp: "Il gatto è molto pigro.", en: "The cat is very lazy." }, accept: ["idle", "slothful", "work-shy"], hint: "\"PEE-gro\" — short and stressed on the first syllable. It agrees: una ragazza pigra." },
        { id: "it-u31l3-egoista", type: "vocab", front: "egoista", reading: "egoista", meaning: "selfish", example: { jp: "Non essere egoista: dai il gelato anche a tua sorella.", en: "Don't be selfish: give your sister some ice cream too." }, drill: { jp: "Il mio collega è egoista.", en: "My colleague is selfish." }, accept: ["self-centred", "egotistical", "self-centered"], hint: "\"eh-go-EES-ta\" — ends in -a for a man too: un uomo egoista. Plural egoisti, egoiste." },
        { id: "it-u31l3-maleducato", type: "vocab", front: "maleducato", reading: "maleducato", meaning: "rude", example: { jp: "Il cliente è stato maleducato con il cameriere.", en: "The customer was rude to the waiter." }, drill: { jp: "Quel ragazzo è maleducato.", en: "That boy is rude." }, accept: ["impolite", "bad-mannered", "ill-mannered"], hint: "\"ma-leh-doo-KAH-to\" — male + educato: badly brought up. It is about manners, never about schooling." },
        { id: "it-u31l3-antipatico", type: "vocab", front: "antipatico", reading: "antipatico", meaning: "unpleasant", example: { jp: "Il vicino è antipatico: non saluta mai nessuno.", en: "The neighbour is unpleasant: he never says hello to anyone." }, drill: { jp: "Il nuovo capo è antipatico.", en: "The new boss is unpleasant." }, accept: ["unlikeable", "disagreeable", "obnoxious"], hint: "\"an-tee-PAH-tee-ko\" — stress on PA. The opposite of simpatico, with the same soft plural: antipatici." },
        { id: "it-u31l3-testardo", type: "vocab", front: "testardo", reading: "testardo", meaning: "stubborn", example: { jp: "Mio padre è testardo e non ascolta mai nessuno.", en: "My father is stubborn and never listens to anyone." }, drill: { jp: "Sei testardo come tuo nonno.", en: "You're as stubborn as your grandfather." }, accept: ["obstinate", "headstrong", "pig-headed"], hint: "\"tes-TAR-do\" — from la testa (head): hard-headed. It agrees: una bambina testarda." },
        { id: "it-u31l3-avaro", type: "vocab", front: "avaro", reading: "avaro", meaning: "stingy", example: { jp: "Mio zio è avaro: risparmia tutto e non spende mai niente.", en: "My uncle is stingy: he saves everything and never spends anything." }, drill: { jp: "Il proprietario è molto avaro.", en: "The owner is very stingy." }, accept: ["miserly", "tight-fisted", "penny-pinching"], hint: "\"a-VAH-ro\" — about money only. The opposite of generoso." },
      ],
    },
    // Lesson 4: outlook and manners, and the word for character itself.
    {
      id: "it-u31l4",
      unit: 31,
      lesson: 4,
      title: "Persone diverse",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Talk about someone's character and outlook — polite, curious, sensitive, optimistic or pessimistic.",
      items: [
        { id: "it-u31l4-educato", type: "vocab", front: "educato", reading: "educato", meaning: "polite", example: { jp: "I tuoi figli sono molto educati: salutano sempre.", en: "Your children are very polite: they always say hello." }, drill: { jp: "Il cameriere è molto educato.", en: "The waiter is very polite." }, accept: ["well-mannered", "courteous", "civil"], hint: "\"eh-doo-KAH-to\" — FALSE FRIEND: well brought up, not educated (that is istruito). Opposite: maleducato." },
        { id: "it-u31l4-curioso", type: "vocab", front: "curioso", reading: "curioso", meaning: "curious", example: { jp: "Il bambino è curioso e fa sempre domande.", en: "The child is curious and always asks questions." }, drill: { jp: "Il mio gatto è curioso.", en: "My cat is curious." }, accept: ["inquisitive", "nosy", "interested"], hint: "\"koo-RYOH-zo\" — single s sounds like z. Of a thing it means odd: una cosa curiosa." },
        { id: "it-u31l4-sensibile", type: "vocab", front: "sensibile", reading: "sensibile", meaning: "sensitive", example: { jp: "Sara è sensibile: piange quando guarda un film triste.", en: "Sara is sensitive: she cries when she watches a sad film." }, drill: { jp: "Mio figlio è molto sensibile.", en: "My son is very sensitive." }, accept: ["thin-skinned", "easily hurt", "delicate"], hint: "\"sen-SEE-bee-leh\" — stress on SEE. FALSE FRIEND: sensitive, not sensible. One form for he and she." },
        { id: "it-u31l4-ottimista", type: "vocab", front: "ottimista", reading: "ottimista", meaning: "optimistic", example: { jp: "Sono ottimista: prima o poi trovo un lavoro.", en: "I'm optimistic: sooner or later I'll find a job." }, drill: { jp: "Il mio capo è sempre ottimista.", en: "My boss is always optimistic." }, accept: ["hopeful", "positive", "an optimist"], hint: "\"ot-tee-MEES-ta\" — held tt. Like egoista, -a for a man too: un ragazzo ottimista. Also the noun: an optimist." },
        { id: "it-u31l4-pessimista", type: "vocab", front: "pessimista", reading: "pessimista", meaning: "pessimistic", example: { jp: "Non essere pessimista: l'esame è facile!", en: "Don't be pessimistic: the exam is easy!" }, drill: { jp: "Luca è sempre pessimista.", en: "Luca is always pessimistic." }, accept: ["gloomy", "negative", "a pessimist"], hint: "\"pes-see-MEES-ta\" — held ss. Plural pessimisti, pessimiste." },
        { id: "it-u31l4-ilcarattere", type: "vocab", front: "il carattere", reading: "ilcarattere", meaning: "personality", example: { jp: "Mia sorella ha un carattere forte, ma è molto gentile.", en: "My sister has a strong personality, but she's very kind." }, drill: { jp: "Il carattere di Marco è difficile.", en: "Marco's character is difficult." }, accept: ["character", "temperament", "nature"], hint: "\"ka-RAT-teh-reh\" — stress on RAT. Masculine despite the -e: un carattere. Avere un bel carattere = to be easy to get on with." },
      ],
    },
  ],
};
