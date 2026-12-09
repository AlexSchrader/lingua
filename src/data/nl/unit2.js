// NL Unit 2 — Begroeten ("Greetings") — A1
// Slot: greetings. Hello and goodbye through the day, how-are-you, jij vs u, and
// the politeness set. Conventions: nl/unit1.js header — binding.
//
// V2 AND jij/u START HERE (header rules 5–6), modelled rather than explained:
//   "Ben jij Sanne?"      yes/no question by inversion, no helper verb
//   "Zie jij het huis?"   verb-first with jij drops the -t (jij ziet → zie jij)
//   "Ziet u het huis?"    with u the -t stays
// FIXED FORMULAS: tot ziens, tot straks, dank je wel and graag gedaan are taught
// as whole phrases. `goed` (u1) and `graag` (u6) are separate cards; a frozen
// greeting is one thing in the learner's mouth, not a re-teach.
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT2 = {
  id: "nl-u2",
  lang: "nl",
  title: "Begroeten",
  order: 2,
  stage: "a1",
  lessons: [
    {
      id: "nl-u2l1",
      unit: 2,
      lesson: 1,
      title: "Hello and goodbye",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Say hello and goodbye to a friend or a stranger, and say when you'll see them again.",
      items: [
        { id: "nl-u2l1-hallo", type: "vocab", front: "hallo", reading: "hallo", meaning: "hello", accept: ["hi", "hey", "hello there"], example: { jp: "Hallo, ik ben Sanne!", en: "Hello, I'm Sanne!" }, drill: { jp: "Hallo Bram en Fleur", en: "Hello Bram and Fleur" }, hint: "HAH-loh. Neutral, fine with anyone — the safe choice with a stranger. On the phone the Dutch answer with their name: Met Sanne." },
        { id: "nl-u2l1-hoi", type: "vocab", front: "hoi", reading: "hoi", meaning: "hi", accept: ["hey", "hiya", "hi there"], example: { jp: "Hoi Daan, hoe is het?", en: "Hi Daan, how are you?" }, drill: { jp: "Hoi ik ben Noor", en: "Hi I'm Noor" }, hint: "Rhymes with \"boy\". Casual — friends, colleagues, anyone around your age. With a much older stranger use hallo or goedemiddag." },
        { id: "nl-u2l1-dag", type: "vocab", front: "dag", reading: "dag", meaning: "hello; goodbye (both)", accept: ["hi", "bye", "good day"], example: { jp: "Dag Sanne! Dag Daan!", en: "Bye, Sanne! Bye, Daan!" }, drill: { jp: "Dag meneer en mevrouw", en: "Hello sir and madam" }, hint: "DAKH, with the throat g. Hello AND goodbye — friendly, a little old-fashioned between young people, everywhere in shops. Doubled, dag dag is a warm goodbye. As a noun, de dag is \"the day\"." },
        { id: "nl-u2l1-doei", type: "vocab", front: "doei", reading: "doei", meaning: "bye (casual)", accept: ["bye", "see ya", "bye-bye"], example: { jp: "Doei Fleur, tot straks!", en: "Bye Fleur, see you later!" }, drill: { jp: "Doei Bram en Noor", en: "Bye Bram and Noor" }, hint: "DOO-ee. Very casual — friends and family; doei doei is cheerier still. Hoi is hello, doei is bye." },
        { id: "nl-u2l1-totziens", type: "vocab", front: "tot ziens", reading: "totziens", meaning: "goodbye", accept: ["see you", "bye", "see you again"], example: { jp: "Dag mevrouw, tot ziens!", en: "Goodbye, madam, see you!" }, drill: { jp: "Tot ziens meneer Jansen", en: "Goodbye Mr Jansen" }, hint: "tot = until, ziens from zien: \"until seeing\". The neutral, polite goodbye — shops, strangers, anyone you call u. Said tot ZEENS." },
        { id: "nl-u2l1-totstraks", type: "vocab", front: "tot straks", reading: "totstraks", meaning: "see you later (today)", accept: ["see you soon", "later", "until later"], example: { jp: "Goed, Daan. Tot straks!", en: "OK, Daan. See you later!" }, drill: { jp: "Tot straks Sanne en Daan", en: "See you later Sanne and Daan" }, hint: "straks = in a little while, later today — plain s, not German \"sht\". Only when you really will meet again soon; for an open goodbye say tot ziens." },
        { id: "nl-u9l2-morgen", type: "vocab", front: "morgen", reading: "morgen", meaning: "tomorrow", example: { jp: "Doei, Daan! Tot morgen!", en: "Bye, Daan! See you tomorrow!" }, accept: ["the next day", "the day after today", "next day (tomorrow)"], drill: { jp: "Ik zie Sanne morgen", en: "I'm seeing Sanne tomorrow" }, hint: "MOR-khuh, the final n usually silent. Also 'morning' (goedemorgen) — context decides. Tot morgen = see you tomorrow." },
      ],
    },
    {
      id: "nl-u2l2",
      unit: 2,
      lesson: 2,
      title: "Good morning — how are you?",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Greet someone at any time of day, ask how they are, and answer.",
      items: [
        { id: "nl-u2l2-goedemorgen", type: "vocab", front: "goedemorgen", reading: "goedemorgen", meaning: "good morning", accept: ["morning", "good morning to you", "hello (in the morning)"], example: { jp: "Goedemorgen, meneer! — Goedemorgen, Sanne!", en: "Good morning, sir! — Good morning, Sanne!" }, drill: { jp: "Goedemorgen Sanne en Daan", en: "Good morning Sanne and Daan" }, hint: "goede + morgen, written as one word: KHOO-duh-MOR-khuh. Until about noon. Often just Morgen! — the same word as morgen, tomorrow." },
        { id: "nl-u2l2-goedemiddag", type: "vocab", front: "goedemiddag", reading: "goedemiddag", meaning: "good afternoon", accept: ["afternoon", "good afternoon to you", "hello (in the afternoon)"], example: { jp: "Goedemiddag, mevrouw. Welkom!", en: "Good afternoon, madam. Welcome!" }, drill: { jp: "Goedemiddag meneer en mevrouw", en: "Good afternoon sir and madam" }, hint: "KHOO-duh-MID-dakh. From noon to about six. A bit formal — shops, phone calls, strangers. Between friends it's just hoi." },
        { id: "nl-u2l2-goedenavond", type: "vocab", front: "goedenavond", reading: "goedenavond", meaning: "good evening", accept: ["evening", "good evening to you", "hello (in the evening)"], example: { jp: "Goedenavond! Ik ben Lotte.", en: "Good evening! I'm Lotte." }, drill: { jp: "Goedenavond meneer Jansen", en: "Good evening Mr Jansen" }, hint: "Note the extra n: goeden-avond, KHOO-duh-NAA-vont. A greeting when you ARRIVE in the evening; going to bed is welterusten." },
        { id: "nl-u2l2-welterusten", type: "vocab", front: "welterusten", reading: "welterusten", meaning: "good night (sleep well)", accept: ["good night", "sleep well", "night night"], example: { jp: "Welterusten, Daan!", en: "Sleep well, Daan!" }, drill: { jp: "Welterusten Sanne en Bram", en: "Good night Sanne and Bram" }, hint: "Literally \"rest well\": WEL-tuh-RUS-tuh. Only when someone is going to bed — never as a greeting or an ordinary goodbye at night." },
        { id: "nl-u2l2-hoe", type: "vocab", front: "hoe", reading: "hoe", meaning: "how", accept: ["in what way", "by what means", "what way"], example: { jp: "Hoi Bram, hoe is het?", en: "Hi Bram, how are you?" }, drill: { jp: "Hoe oud is het huis", en: "How old is the house" }, hint: "Rhymes with \"who\": HOO (oe = oo). Hoe is het? and Hoe gaat het? both mean \"how are you?\". Hoe heet jij? = what's your name (literally, how are you called?)." },
        { id: "nl-u2l2-prima", type: "vocab", front: "prima", reading: "prima", meaning: "fine (great)", accept: ["fine", "great", "excellent", "OK", "good"], example: { jp: "Hoe is het? — Prima, dank je wel!", en: "How are you? — Great, thank you!" }, drill: { jp: "Prima ik doe het", en: "Fine I'll do it" }, hint: "PREE-mah. A cheerful \"fine\" — the answer to hoe is het? — and also agreement: Prima! = sounds good. It never changes form." },
      ],
    },
    {
      id: "nl-u2l3",
      unit: 2,
      lesson: 3,
      title: "jij or u? — talking to strangers",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Choose between jij and u, address a man or a woman politely, and ask \"are you…?\" with the verb first.",
      items: [
        { id: "nl-u2l3-jij", type: "vocab", front: "jij", reading: "jij", meaning: "you (informal)", accept: ["you", "you informal", "informal you"], example: { jp: "Ik ben Sanne. En jij?", en: "I'm Sanne. And you?" }, drill: { jp: "Zie jij het huis", en: "Do you see the house" }, hint: "YAY. The everyday you — friends, colleagues, children, most people your age. Unstressed it's je: hoe heet je? As an object it's jou. With the verb first the -t drops: jij ziet → zie jij?" },
        { id: "nl-u2l3-u", type: "vocab", front: "u", reading: "u", meaning: "you (formal)", accept: ["you", "you formal", "formal you"], example: { jp: "Bent u mevrouw Bakker?", en: "Are you Mrs Bakker?" }, drill: { jp: "Ziet u het huis", en: "Do you see the house" }, hint: "UU — say ee with rounded lips. The polite you: strangers clearly older than you, officials, customers. The verb keeps its -t: u bent, ziet u? One form for one person or several." },
        { id: "nl-u2l3-meneer", type: "vocab", front: "meneer", reading: "meneer", meaning: "Mr (sir)", accept: ["sir", "mister", "gentleman"], example: { jp: "Goedemiddag, meneer Visser!", en: "Good afternoon, Mr Visser!" }, drill: { jp: "Meneer Jansen is oud", en: "Mr Jansen is old" }, hint: "muh-NEER. Before a surname — meneer Jansen — or alone to address a man: Pardon, meneer! On letters it's de heer." },
        { id: "nl-u2l3-mevrouw", type: "vocab", front: "mevrouw", reading: "mevrouw", meaning: "Mrs (madam)", accept: ["madam", "Ms", "ma'am", "lady"], example: { jp: "Dag mevrouw, welkom!", en: "Hello, madam, welcome!" }, drill: { jp: "Mevrouw Bakker lacht", en: "Mrs Bakker laughs" }, hint: "muh-VROW (ou = ow). For any adult woman, married or not — Dutch has no separate Miss or Ms. Alone: Pardon, mevrouw!" },
        { id: "nl-u2l3-pardon", type: "vocab", front: "pardon", reading: "pardon", meaning: "excuse me (pardon)", accept: ["sorry", "pardon me", "I beg your pardon"], example: { jp: "Pardon, mevrouw, bent u mevrouw Bakker?", en: "Excuse me, madam, are you Mrs Bakker?" }, drill: { jp: "Pardon ik ben Emma", en: "Excuse me I am Emma" }, hint: "par-DON, stress on the end, as in French. To get past someone or get their attention — and Pardon? = what did you say? A real apology is sorry." },
        { id: "nl-u2l3-welkom", type: "vocab", front: "welkom", reading: "welkom", meaning: "welcome", accept: ["be welcome", "glad you came", "welcome here"], example: { jp: "Hallo, en welkom!", en: "Hello, and welcome!" }, drill: { jp: "U bent welkom", en: "You are welcome (to come)" }, hint: "WEL-kom. Welkom in Nederland! Hartelijk welkom = a warm welcome. NOT the reply to thanks — that is graag gedaan." },
      ],
    },
    {
      id: "nl-u2l4",
      unit: 2,
      lesson: 4,
      title: "Please, thank you, sorry",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Say please and thank you to a friend and to a stranger, answer thanks, and apologise.",
      items: [
        { id: "nl-u2l4-dankjewel", type: "vocab", front: "dank je wel", reading: "dankjewel", meaning: "thank you (informal)", accept: ["thanks", "thanks very much", "many thanks"], example: { jp: "Dank je wel, Sanne!", en: "Thank you, Sanne!" }, drill: { jp: "Het is goed dank je wel", en: "It's fine thank you" }, hint: "DANK yuh vel. With jij-people; with u-people it's dank u wel. Shorter: dank je. The answer is graag gedaan." },
        { id: "nl-u2l4-bedankt", type: "vocab", front: "bedankt", reading: "bedankt", meaning: "thanks (casual)", accept: ["thanks", "cheers", "thank you"], example: { jp: "Hoe is het? — Goed, bedankt. En jij?", en: "How are you? — Fine, thanks. And you?" }, drill: { jp: "Het is goed bedankt", en: "It's fine thanks" }, hint: "buh-DANKT. One short word that works with jij AND u. Goed, bedankt is the standard answer to hoe is het?" },
        { id: "nl-u2l4-alsjeblieft", type: "vocab", front: "alsjeblieft", reading: "alsjeblieft", meaning: "please (informal); here you go", accept: ["please", "here you are", "there you go"], example: { jp: "Alsjeblieft, Sanne. — Dank je wel!", en: "Here you go, Sanne. — Thank you!" }, drill: { jp: "Ja alsjeblieft Daan", en: "Yes please Daan" }, hint: "als-yuh-BLEEFT, \"if it pleases you\". Two jobs: please, and \"here you are\" as you hand something over. The jij-version; written short as ajb." },
        { id: "nl-u2l4-alstublieft", type: "vocab", front: "alstublieft", reading: "alstublieft", meaning: "please (formal); here you are", accept: ["please", "here you go", "if you please"], example: { jp: "Alstublieft, meneer. — Dank u wel!", en: "Here you are, sir. — Thank you!" }, drill: { jp: "Ja alstublieft mevrouw", en: "Yes please madam" }, hint: "als-tuu-BLEEFT — the u-version of alsjeblieft, for strangers and customers. A waiter putting down your plate says alstublieft. Written short as aub." },
        { id: "nl-u2l4-graaggedaan", type: "vocab", front: "graag gedaan", reading: "graaggedaan", meaning: "you're welcome", accept: ["you are welcome", "my pleasure", "no problem", "don't mention it"], example: { jp: "Dank je wel! — Graag gedaan.", en: "Thank you! — You're welcome." }, drill: { jp: "Graag gedaan meneer Visser", en: "You're welcome Mr Visser" }, hint: "\"Gladly done\": KHRAAKH khuh-DAAN, three throat sounds. THE reply to dank je wel / dank u wel, with jij and u alike. Gedaan is the participle of doen." },
        { id: "nl-u2l4-sorry", type: "vocab", front: "sorry", reading: "sorry", meaning: "sorry (apologising)", accept: ["I'm sorry", "my apologies", "apologies", "sorry (apologizing)"], example: { jp: "Sorry, meneer! — Het is goed.", en: "Sorry, sir! — That's all right." }, drill: { jp: "Sorry ik doe het", en: "Sorry I'll do it" }, hint: "SOR-ree — borrowed from English and used exactly the same way. Sorry? also means \"say that again?\". To get past someone, pardon is more usual." },
      ],
    },
  ],
};
