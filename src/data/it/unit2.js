// IT Unit 2 — I saluti (slot: greetings) — A1
// The formulas every exchange opens and closes with: greetings by time of day,
// leave-taking, please / thank you / sorry / yes, how are you, and polite address.
// Relies on u1 only (è, ciao, perché, the u1 nouns) plus the FREE list. There is
// NO verb frame yet (volere / mi piace arrive in u3), so every drill is built from
// formulas, names and "è + adjective". Stare is u3: Sto bene waits until then.
// FREE: Rossi
export const IT_UNIT2 = {
  id: "it-u2",
  lang: "it",
  title: "I saluti",
  order: 2,
  stage: "a1",
  lessons: [
    // Lesson 1: hello and goodbye, by time of day.
    {
      id: "it-u2l1",
      unit: 2,
      lesson: 1,
      title: "Buongiorno!",
      cefr: "A1",
      dominantMode: "recognize",
      canDo: "Greet someone and say goodbye at any time of day — buongiorno in the morning, buonasera from mid-afternoon, a presto when you part.",
      items: [
        { id: "it-u2l1-buongiorno", type: "vocab", front: "buongiorno", reading: "buongiorno", meaning: "good morning", example: { jp: "Buongiorno, Marco! Come stai?", en: "Good morning, Marco! How are you?" }, drill: { jp: "Buongiorno signora Rossi", en: "Good morning Mrs Rossi" }, accept: ["good day", "morning", "hello"], hint: "\"bwon-JOR-no\" — one word: buon + giorno, \"good day\". Use it until early afternoon, then switch to buonasera." },
        { id: "it-u2l1-buonasera", type: "vocab", front: "buonasera", reading: "buonasera", meaning: "good evening", example: { jp: "Buonasera, signore! Benvenuto.", en: "Good evening, sir! Welcome." }, drill: { jp: "Buonasera Anna e buonasera Luca", en: "Good evening Anna and good evening Luca" }, accept: ["evening", "good afternoon", "hello this evening"], hint: "\"bwo-na-SEH-ra\" — buona + sera. Italians switch to it from mid-afternoon, so it often means \"good afternoon\" too." },
        { id: "it-u2l1-buonanotte", type: "vocab", front: "buonanotte", reading: "buonanotte", meaning: "good night", example: { jp: "Buonanotte, Giulia! A domani.", en: "Good night, Giulia! See you tomorrow." }, drill: { jp: "Grazie e buonanotte Chiara", en: "Thanks and good night Chiara" }, accept: ["night night", "sleep well", "nighty night"], hint: "\"bwo-na-NOT-teh\" — buona + notte, with the held tt from u1. Only when someone is off to bed; for a late \"bye\" in the street, say buonasera." },
        { id: "it-u2l1-arrivederci", type: "vocab", front: "arrivederci", reading: "arrivederci", meaning: "goodbye", example: { jp: "Grazie, signora, e arrivederci!", en: "Thank you, madam, and goodbye!" }, drill: { jp: "Arrivederci Marco e a presto", en: "Goodbye Marco and see you soon" }, accept: ["bye", "farewell", "see you again"], hint: "\"ar-ree-veh-DER-chee\" — literally \"until we see each other again\". Polite and neutral: fine for a shop, a stranger or a friend." },
        { id: "it-u2l1-salve", type: "vocab", front: "salve", reading: "salve", meaning: "hello", example: { jp: "Salve! Scusi, la piazza?", en: "Hello! Excuse me, the square?" }, drill: { jp: "Salve signore e benvenuto", en: "Hello sir and welcome" }, accept: ["hi there", "greetings", "good day to you"], hint: "\"SAHL-veh\" — Latin for \"be well\". The safe middle: politer than ciao, and right at any hour when you are unsure whether it is buongiorno or buonasera." },
        { id: "it-u2l1-apresto", type: "vocab", front: "a presto", reading: "apresto", meaning: "see you soon", example: { jp: "Ciao, Sara, a presto!", en: "Bye, Sara, see you soon!" }, drill: { jp: "Grazie Paolo e a presto", en: "Thanks Paolo and see you soon" }, accept: ["see you", "talk soon", "bye for now", "until soon"], hint: "\"ah PRES-toh\" — presto = soon. A + a time is the pattern for parting: a presto, a domani." },
      ],
    },
    // Lesson 2: the courtesy words.
    {
      id: "it-u2l2",
      unit: 2,
      lesson: 2,
      title: "Grazie e prego",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Say please, thank you, you're welcome, excuse me, sorry and yes — enough to order an ice cream politely and answer thanks.",
      items: [
        { id: "it-u2l2-grazie", type: "vocab", front: "grazie", reading: "grazie", meaning: "thank you", example: { jp: "Grazie, Anna! — Prego!", en: "Thank you, Anna! — You're welcome!" }, drill: { jp: "Grazie e buonasera signora", en: "Thank you and good evening madam" }, accept: ["thanks", "cheers", "many thanks"], hint: "\"GRAHT-tsyeh\" — three syllables, never \"grassy\": the z is ts. Grazie mille = thanks a lot." },
        { id: "it-u2l2-perfavore", type: "vocab", front: "per favore", reading: "perfavore", meaning: "please", example: { jp: "Un gelato, per favore.", en: "An ice cream, please." }, drill: { jp: "Il latte per favore", en: "The milk please" }, accept: ["pls", "if you please", "kindly"], hint: "\"per fah-VOH-reh\" — literally \"as a favour\". It usually goes at the end: Una pizza, per favore." },
        { id: "it-u2l2-prego", type: "vocab", front: "prego", reading: "prego", meaning: "you're welcome", example: { jp: "Grazie, signore! — Prego!", en: "Thank you, sir! — You're welcome!" }, drill: { jp: "Prego signora e benvenuta", en: "Please come in madam and welcome" }, accept: ["not at all", "don't mention it", "my pleasure", "go ahead"], hint: "\"PREH-goh\" — the answer to grazie. Also \"please, go ahead / come in\": a waiter's Prego? means \"what can I get you?\"" },
        { id: "it-u2l2-scusi", type: "vocab", front: "scusi", reading: "scusi", meaning: "excuse me", example: { jp: "Scusi, signora! — Prego?", en: "Excuse me, madam! — Yes, can I help?" }, drill: { jp: "Scusi signore la piazza", en: "Excuse me sir the square" }, accept: ["pardon", "pardon me", "sorry"], hint: "\"SKOO-zee\" — sc before u is a hard sk. Formal (Lei), for strangers; to a friend it is scusa." },
        { id: "it-u2l2-midispiace", type: "vocab", front: "mi dispiace", reading: "midispiace", meaning: "I'm sorry", example: { jp: "Come stai, Anna? Male? Mi dispiace!", en: "How are you, Anna? Not well? I'm sorry!" }, drill: { jp: "Mi dispiace signora Rossi", en: "I'm sorry Mrs Rossi" }, accept: ["I am sorry", "my apologies", "I regret it", "too bad"], hint: "\"mee dees-PYAH-cheh\" — literally \"it displeases me\". For real regret or bad news; for bumping into someone, say scusi." },
        { id: "it-u2l2-si", type: "vocab", front: "sì", reading: "si", meaning: "yes", example: { jp: "Un gelato? — Sì, grazie!", en: "An ice cream? — Yes, thanks!" }, drill: { jp: "Sì per favore signora", en: "Yes please madam" }, accept: ["yeah", "yep", "sure"], hint: "\"SEE\" — with the accent. Without it, si is \"oneself\" (si chiama, u3): shared reading, the accent tells them apart." },
      ],
    },
    // Lesson 3: how are you, and the answers.
    {
      id: "it-u2l3",
      unit: 2,
      lesson: 3,
      title: "Come stai?",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Ask a friend how they are and answer — bene, male, così così — and say va bene to agree.",
      items: [
        { id: "it-u2l3-comestai", type: "vocab", front: "come stai", reading: "comestai", meaning: "how are you", example: { jp: "Ciao, Luca! Come stai?", en: "Hi, Luca! How are you?" }, drill: { jp: "Buongiorno Anna come stai", en: "Good morning Anna how are you" }, accept: ["how are you doing", "how's it going", "how are things"], hint: "\"KOH-meh STAI\" — informal (tu), for friends and family. To a stranger use the Lei form: Come sta?" },
        { id: "it-u2l3-bene", type: "vocab", front: "bene", reading: "bene", meaning: "well", example: { jp: "Come stai? — Bene, grazie!", en: "How are you? — Well, thanks!" }, drill: { jp: "Bene grazie Marco", en: "Fine thanks Marco" }, accept: ["fine", "good", "all good"], hint: "\"BEH-neh\" — an adverb: how you are or how something goes. The adjective \"good\" is a different word, buono (Il gelato è buono)." },
        { id: "it-u2l3-male", type: "vocab", front: "male", reading: "male", meaning: "badly", example: { jp: "Come stai? — Male. — Mi dispiace!", en: "How are you? — Not well. — I'm sorry!" }, drill: { jp: "Male grazie signora", en: "Not well thanks madam" }, accept: ["bad", "not well", "poorly"], hint: "\"MAH-leh\" — two syllables; nothing to do with English male. The opposite of bene. Mal di testa = headache." },
        { id: "it-u2l3-cosicosi", type: "vocab", front: "così così", reading: "cosicosi", meaning: "so-so", example: { jp: "Come stai, Paolo? — Così così.", en: "How are you, Paolo? — So-so." }, drill: { jp: "Così così grazie Luca", en: "So-so thanks Luca" }, accept: ["not bad", "not great", "middling", "fair"], hint: "\"koh-ZEE koh-ZEE\" — said with a wobble of the hand; stress the accented ì. Così alone means \"like this\" or \"so\"." },
        { id: "it-u2l3-lamico", type: "vocab", front: "l'amico", reading: "lamico", meaning: "friend", example: { jp: "Luca è l'amico perfetto.", en: "Luca is the perfect friend." }, drill: { jp: "L'amico è speciale", en: "The friend is special" }, accept: ["pal", "buddy", "mate", "friends"], hint: "\"lah-MEE-koh\" — masculine: un amico. Plural amici (the c goes soft); a female friend is l'amica." },
        { id: "it-u2l3-vabene", type: "vocab", front: "va bene", reading: "vabene", meaning: "all right", example: { jp: "A domani? — Va bene!", en: "Tomorrow, then? — All right!" }, drill: { jp: "Sì va bene grazie", en: "Yes all right thanks" }, accept: ["okay", "that's fine", "agreed", "alright"], hint: "\"vah BEH-neh\" — literally \"it goes well\". The everyday OK: agreeing to a plan or accepting an offer." },
      ],
    },
    // Lesson 4: polite address and welcome.
    {
      id: "it-u2l4",
      unit: 2,
      lesson: 4,
      title: "Signore e signora",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Address a man or a woman politely, welcome a guest, wish someone a good meal and say see you tomorrow.",
      items: [
        { id: "it-u2l4-ilsignore", type: "vocab", front: "il signore", reading: "ilsignore", meaning: "gentleman", example: { jp: "Il signore è famoso: è il signor Rossi.", en: "The gentleman is famous: it's Mr Rossi." }, drill: { jp: "Il signore è elegante", en: "The gentleman is elegant" }, accept: ["sir", "mister", "Mr", "gentlemen"], hint: "\"seen-YOH-reh\" — gn is ny. Before a surname it drops the e (il signor Rossi); speaking TO him, no article: Buongiorno, signore." },
        { id: "it-u2l4-lasignora", type: "vocab", front: "la signora", reading: "lasignora", meaning: "lady", example: { jp: "Buongiorno, signora Rossi!", en: "Good morning, Mrs Rossi!" }, drill: { jp: "La signora è famosa", en: "The lady is famous" }, accept: ["madam", "Mrs", "ma'am", "ladies"], hint: "\"seen-YOH-ra\" — also \"Mrs\" before a surname: la signora Rossi. Talking TO her, drop the article: Grazie, signora." },
        { id: "it-u2l4-benvenuto", type: "vocab", front: "benvenuto", reading: "benvenuto", meaning: "welcome", example: { jp: "Benvenuta, Giulia!", en: "Welcome, Giulia!" }, drill: { jp: "Benvenuto signore e buonasera", en: "Welcome sir and good evening" }, accept: ["welcomed", "you are welcome here", "glad you came"], hint: "\"ben-veh-NOO-toh\" — ben + venuto, \"well come\". It agrees: benvenuto to a man, benvenuta to a woman, benvenuti to a group." },
        { id: "it-u2l4-buonappetito", type: "vocab", front: "buon appetito", reading: "buonappetito", meaning: "enjoy your meal", example: { jp: "La pizza! Buon appetito!", en: "The pizza! Enjoy your meal!" }, drill: { jp: "Grazie e buon appetito", en: "Thanks and enjoy your meal" }, accept: ["bon appetit", "enjoy your food", "have a nice meal"], hint: "\"bwon ahp-peh-TEE-toh\" — said as the food arrives. Buono shortens to buon before a masculine noun, as in buongiorno." },
        { id: "it-u2l4-lapersona", type: "vocab", front: "la persona", reading: "lapersona", meaning: "person", example: { jp: "Marco è una persona fantastica.", en: "Marco is a fantastic person." }, drill: { jp: "La persona è importante", en: "The person is important" }, accept: ["individual", "human being", "people"], hint: "\"per-SOH-na\" — always feminine, even for a man: Marco è una persona speciale." },
        { id: "it-u2l4-adomani", type: "vocab", front: "a domani", reading: "adomani", meaning: "see you tomorrow", example: { jp: "Buonanotte, Anna! A domani!", en: "Good night, Anna! See you tomorrow!" }, drill: { jp: "Ciao Luca e a domani", en: "Bye Luca and see you tomorrow" }, accept: ["until tomorrow", "till tomorrow", "see you then"], hint: "\"ah doh-MAH-nee\" — domani = tomorrow. Same shape as a presto: a + when you will meet again." },
      ],
    },
  ],
};
