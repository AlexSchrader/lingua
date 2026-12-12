// IT Unit 20 — Parole utili (slot: coverage-6) — A1
// The A1 glue no theme unit owns: when/which/if and time links, the possessives,
// quantity words (poco, tutto, troppo, più, meno, ogni) and the indefinites.
// Relies on everything u1–u19 teaches; this is the last A1 unit.
// Possessives are carded in the masculine singular (mio, tuo, suo, nostro) and
// TAKE THE ARTICLE (il mio cane) — the hint of each gives all four forms, and the
// no-article rule for singular family (mio padre). vostro is carded at u21 l4; loro as "their" lives in the loro hint (u12).
export const IT_UNIT20 = {
  id: "it-u20",
  lang: "it",
  title: "Parole utili",
  order: 20,
  stage: "a1",
  lessons: [
    {
      id: "it-u20l1",
      unit: 20,
      lesson: 1,
      title: "Quando? Quale?",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Ask when and which, say \"if\", put two events in order with then and after — and say what you need.",
      items: [
        { id: "it-u20l1-quando", type: "vocab", front: "quando", reading: "quando", meaning: "when", example: { jp: "Quando arrivi a Roma?", en: "When do you arrive in Rome?" }, drill: { jp: "Quando parte il treno", en: "When does the train leave" }, accept: ["at what time", "whenever", "what time"], hint: "\"KWAHN-doh\" — a question word, and also a link: quando arrivo, chiamo = when I arrive, I'll call." },
        { id: "it-u20l1-quale", type: "vocab", front: "quale", reading: "quale", meaning: "which", example: { jp: "Quale giacca compri, la nera o la rossa?", en: "Which jacket are you buying, the black one or the red one?" }, drill: { jp: "Quale treno prendi domani", en: "Which train are you taking tomorrow" }, accept: ["which one", "what", "whichever"], hint: "\"KWAH-leh\" — which, out of a choice. Before è it drops the e with NO apostrophe: Qual è? — a classic spelling trap." },
        { id: "it-u20l1-se", type: "vocab", front: "se", reading: "se", meaning: "if", example: { jp: "Se hai tempo, andiamo al mare.", en: "If you have time, let's go to the seaside." }, drill: { jp: "Se vuoi vengo con Marco", en: "If you want I'll come with Marco" }, accept: ["whether", "in case", "provided"], hint: "\"seh\" — no accent. With an accent, sé means oneself. Se vuoi = if you like." },
        { id: "it-u20l1-poi", type: "vocab", front: "poi", reading: "poi", meaning: "then", example: { jp: "Mangio e poi esco.", en: "I eat and then I go out." }, drill: { jp: "Vado al mercato e poi torno", en: "I go to the market and then I come back" }, accept: ["afterwards", "next", "later on"], hint: "\"POY\" — one syllable. The pair to learn: prima … poi … = first … then …" },
        { id: "it-u20l1-dopo", type: "vocab", front: "dopo", reading: "dopo", meaning: "after", example: { jp: "Dopo la lezione torno a casa.", en: "After the lesson I go back home." }, drill: { jp: "Esco dopo la riunione", en: "I'm going out after the meeting" }, accept: ["later", "afterward", "past"], hint: "\"DOH-poh\" — after; alone it means later: a dopo! = see you later." },
        { id: "it-u20l1-hobisognodi", type: "vocab", front: "ho bisogno di", reading: "hobisognodi", meaning: "I need", example: { jp: "Ho bisogno di un caffè!", en: "I need a coffee!" }, drill: { jp: "Ho bisogno di una valigia nuova", en: "I need a new suitcase" }, accept: ["need", "i require", "i'm in need of"], hint: "\"oh bee-ZOH-nyoh dee\" — literally \"I have need of\". It conjugates through avere: hai bisogno di?" },
      ],
    },
    {
      id: "it-u20l2",
      unit: 20,
      lesson: 2,
      title: "Mio e tuo",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Say whose something is — my, your, his or her, our — and say before and together.",
      items: [
        { id: "it-u20l2-mio", type: "vocab", front: "mio", reading: "mio", meaning: "my", example: { jp: "Questa è la mia borsa.", en: "This is my bag." }, drill: { jp: "Il mio cane è nero", en: "My dog is black" }, accept: ["mine", "of mine", "my own"], hint: "\"MEE-oh\" — mio, mia, miei, mie, and WITH the article: il mio libro. One family member drops it: mio padre." },
        { id: "it-u20l2-tuo", type: "vocab", front: "tuo", reading: "tuo", meaning: "your", example: { jp: "Com'è la tua casa?", en: "What's your house like?" }, drill: { jp: "Il tuo libro è qui", en: "Your book is here" }, accept: ["yours", "of yours", "your own"], hint: "\"TOO-oh\" — your, to someone you call tu: il tuo, la tua, i tuoi, le tue." },
        { id: "it-u20l2-suo", type: "vocab", front: "suo", reading: "suo", meaning: "his", example: { jp: "Anna parla con il suo capo.", en: "Anna is talking to her boss." }, drill: { jp: "Marco cerca il suo telefono", en: "Marco is looking for his phone" }, accept: ["her", "hers", "its"], hint: "\"SOO-oh\" — his, her AND its: it agrees with the THING owned, not the owner. Anna e il suo capo = Anna and HER boss." },
        { id: "it-u20l2-nostro", type: "vocab", front: "nostro", reading: "nostro", meaning: "our", example: { jp: "La nostra casa è vicino al mare.", en: "Our house is near the sea." }, drill: { jp: "Il nostro appartamento è piccolo", en: "Our apartment is small" }, accept: ["ours", "of ours", "our own"], hint: "\"NOS-troh\" — il nostro, la nostra, i nostri, le nostre." },
        { id: "it-u20l2-prima", type: "vocab", front: "prima", reading: "prima", meaning: "before", example: { jp: "Prima di cena faccio una doccia.", en: "Before dinner I have a shower." }, drill: { jp: "Prima chiamo la mamma", en: "First I'll call Mum" }, accept: ["first", "earlier", "beforehand"], hint: "\"PREE-ma\" — before, or first. Before a noun it takes di: prima di cena." },
        { id: "it-u20l2-insieme", type: "vocab", front: "insieme", reading: "insieme", meaning: "together", example: { jp: "Il sabato cuciniamo insieme.", en: "On Saturdays we cook together." }, drill: { jp: "Possiamo mangiare insieme domani", en: "We can eat together tomorrow" }, accept: ["with each other", "jointly", "all together"], hint: "\"een-SYEH-meh\" — stress on SYE. Insieme a = together with." },
      ],
    },
    {
      id: "it-u20l3",
      unit: 20,
      lesson: 3,
      title: "Poco, tutto, troppo",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Say how much — little, all, too much, more, less, every.",
      items: [
        { id: "it-u20l3-poco", type: "vocab", front: "poco", reading: "poco", meaning: "little", example: { jp: "Oggi ho dormito poco.", en: "I didn't sleep much today." }, drill: { jp: "Marco mangia poco la sera", en: "Marco doesn't eat much in the evening" }, accept: ["not much", "few", "not very"], hint: "\"POH-koh\" — not much: mangio poco. A bit is un po', its short form — with an apostrophe, not an accent." },
        { id: "it-u20l3-tutto", type: "vocab", front: "tutto", reading: "tutto", meaning: "all", example: { jp: "Ho mangiato tutto il pane.", en: "I ate all the bread." }, drill: { jp: "Lavoro tutto il giorno", en: "I work all day" }, accept: ["everything", "whole", "entire"], hint: "\"TOOT-toh\" — held tt. Tutto il giorno = all day; tutti = everyone; tutto bene? = all good?" },
        { id: "it-u20l3-troppo", type: "vocab", front: "troppo", reading: "troppo", meaning: "too much", example: { jp: "Questo cappotto è troppo caro.", en: "This coat is too expensive." }, drill: { jp: "Ieri ho mangiato troppo", en: "Yesterday I ate too much" }, accept: ["too", "too many", "excessively"], hint: "\"TROP-poh\" — too much, and before an adjective just \"too\": troppo caro = too expensive." },
        { id: "it-u20l3-piu", type: "vocab", front: "più", reading: "piu", meaning: "more", example: { jp: "Il treno è più veloce dell'autobus.", en: "The train is faster than the bus." }, drill: { jp: "Voglio più tempo per studiare", en: "I want more time to study" }, accept: ["plus", "any more", "more of it"], hint: "\"PYOO\" — the accent is spelling. Più grande = bigger; il più grande = the biggest; non … più = not any more." },
        { id: "it-u20l3-meno", type: "vocab", front: "meno", reading: "meno", meaning: "less", example: { jp: "La bicicletta costa meno della macchina.", en: "The bicycle costs less than the car." }, drill: { jp: "Oggi lavoro meno di ieri", en: "Today I'm working less than yesterday" }, accept: ["fewer", "minus", "not as much"], hint: "\"MEH-noh\" — the opposite of più: meno caro = cheaper. Also minus: dieci meno due." },
        { id: "it-u20l3-ogni", type: "vocab", front: "ogni", reading: "ogni", meaning: "every", example: { jp: "Ogni mattina corro nel parco.", en: "Every morning I run in the park." }, drill: { jp: "Studio italiano ogni giorno", en: "I study Italian every day" }, accept: ["each", "every single", "any"], hint: "\"OH-nyee\" — gn is ny. It never changes and takes a singular noun: ogni giorno, ogni settimana." },
      ],
    },
    {
      id: "it-u20l4",
      unit: 20,
      lesson: 4,
      title: "Qualcosa e nessuno",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Talk about something, someone and nobody, and say other, same and only.",
      items: [
        { id: "it-u20l4-qualcosa", type: "vocab", front: "qualcosa", reading: "qualcosa", meaning: "something", example: { jp: "Vuoi bere qualcosa?", en: "Do you want something to drink?" }, drill: { jp: "Devo comprare qualcosa per Anna", en: "I have to buy something for Anna" }, accept: ["anything", "some thing", "something or other"], hint: "\"kwal-KOH-za\" — qualche + cosa. In a question it is \"anything\": vuoi qualcosa?" },
        { id: "it-u20l4-qualcuno", type: "vocab", front: "qualcuno", reading: "qualcuno", meaning: "someone", example: { jp: "C'è qualcuno in casa?", en: "Is anyone home?" }, drill: { jp: "Qualcuno ha preso la mia penna", en: "Someone has taken my pen" }, accept: ["somebody", "anyone", "anybody"], hint: "\"kwal-KOO-noh\" — someone, or anyone in a question: c'è qualcuno?" },
        { id: "it-u20l4-nessuno", type: "vocab", front: "nessuno", reading: "nessuno", meaning: "nobody", example: { jp: "Non c'è nessuno al parco.", en: "There's nobody in the park." }, drill: { jp: "Nessuno parla inglese qui", en: "Nobody speaks English here" }, accept: ["no one", "none", "not anyone"], hint: "\"nes-SOO-noh\" — after the verb it needs non: non c'è nessuno. Before the verb, no non: nessuno parla." },
        { id: "it-u20l4-altro", type: "vocab", front: "altro", reading: "altro", meaning: "other", example: { jp: "Prendo un altro caffè, grazie.", en: "I'll have another coffee, thanks." }, drill: { jp: "Voglio un altro biglietto", en: "I want another ticket" }, accept: ["another", "else", "different"], hint: "\"AHL-troh\" — un altro = another. L'altro giorno = the other day." },
        { id: "it-u20l4-stesso", type: "vocab", front: "stesso", reading: "stesso", meaning: "same", example: { jp: "Abbiamo la stessa macchina!", en: "We have the same car!" }, drill: { jp: "Prendo sempre lo stesso treno", en: "I always take the same train" }, accept: ["the same one", "identical", "very same"], hint: "\"STES-soh\" — it takes lo, because s + consonant: lo stesso. Fa lo stesso = it makes no difference." },
        { id: "it-u20l4-solo", type: "vocab", front: "solo", reading: "solo", meaning: "only", example: { jp: "Ho solo dieci euro.", en: "I only have ten euros." }, drill: { jp: "Il sabato lavoro solo la mattina", en: "On Saturdays I only work in the morning" }, accept: ["just", "merely", "alone"], hint: "\"SOH-loh\" — before what it limits: ho solo dieci euro. As an adjective it means alone: sono solo." },
      ],
    },
  ],
};
