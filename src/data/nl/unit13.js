// NL Unit 13 — Werkwoorden: kunnen, willen, opstaan ("Verbs: modals and separable verbs") — A1
// Slot: grammar-2 (block 2). Conventions: nl/unit1.js header (binding), rule 2.
//   l1  The five modals + the INFINITIVE AT THE END: "Ik kan morgen niet komen".
//       Each hint gives the person-marked present (ik kan / jij kunt / wij kunnen)
//       and the past — forms are never cards.
//   l2–l3  SEPARABLE VERBS. The example shows the verb SPLIT in a main clause
//       ("Ik sta morgen vroeg op"); the drill shows it WHOLE after a modal
//       ("Ik wil morgen vroeg opstaan"), so the router finds the front.
//       Never the te-infinitive (op te staan splits it).
//   l4  Knowing and saying: weten (facts) vs kennen (people, places), and the
//       learner's survival verbs zeggen, begrijpen, betekenen, uitleggen.
// `gaan` is u7 and not re-carded. Fillers beyond the allocation: helpen,
// meekomen, terugkomen, uitgaan, afspreken, ophalen, proberen, begrijpen,
// betekenen, uitleggen.
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT13 = {
  id: "nl-u13",
  lang: "nl",
  title: "Werkwoorden: kunnen, willen, opstaan",
  order: 13,
  stage: "a1",
  lessons: [
    {
      id: "nl-u13l1",
      unit: 13,
      lesson: 1,
      title: "Can, want, must, may, shall — and needn't",
      cefr: "A1",
      dominantMode: "produce",
      canDo: "Say what you can, want, must or may do — and what you don't have to do — with the second verb at the end: Ik wil graag koffie drinken. Je hoeft niet te komen.",
      items: [
        { id: "nl-u13l1-kunnen", type: "vocab", front: "kunnen", reading: "kunnen", meaning: "can (be able to)", example: { jp: "Ik kan morgen niet komen.", en: "I cannot come tomorrow." }, accept: ["be able to", "could", "to be able"], drill: { jp: "Kunnen jullie morgen komen", en: "Can you all come tomorrow" }, hint: "Short u: KUH-nuh. ik kan, jij kunt (or kan), hij kan, wij kunnen; past kon. The other verb goes to the END as an infinitive: Ik kan morgen niet komen." },
        { id: "nl-u13l1-willen", type: "vocab", front: "willen", reading: "willen", meaning: "to want", example: { jp: "Ik wil graag een broodje kaas.", en: "I would like a cheese roll." }, accept: ["wish", "would like", "feel like"], drill: { jp: "Wij willen Nederlands leren", en: "We want to learn Dutch" }, hint: "WIL-luh. ik wil, jij wilt (or wil), hij wil, wij willen; past wilde. Ik wil graag… is the polite 'I'd like…'. Not English 'will' — the future is zullen." },
        { id: "nl-u13l1-moeten", type: "vocab", front: "moeten", reading: "moeten", meaning: "must", example: { jp: "Ik moet morgen vroeg werken.", en: "I have to work early tomorrow." }, accept: ["have to", "need to", "should"], drill: { jp: "Jullie moeten nu gaan", en: "You have to go now" }, hint: "oe = oo: MOO-tuh. ik moet, jij moet, wij moeten; past moest. Infinitive at the end: …vroeg werken." },
        { id: "nl-u13l1-mogen", type: "vocab", front: "mogen", reading: "mogen", meaning: "may (be allowed to)", example: { jp: "Mag ik een koffie, alstublieft?", en: "May I have a coffee, please?" }, accept: ["be allowed to", "can (permission)", "to be permitted"], drill: { jp: "Wij mogen vandaag laat eten", en: "We may eat late today" }, hint: "MOH-khuh. ik mag, jij mag, wij mogen; past mocht. Mag ik…? = may I…? — no second verb needed when it's obvious. Also 'to like (a person)'." },
        { id: "nl-u13l1-zullen", type: "vocab", front: "zullen", reading: "zullen", meaning: "shall (will)", example: { jp: "Zal ik je helpen?", en: "Shall I help you?" }, accept: ["will", "going to", "be going to"], drill: { jp: "Zullen we morgen gaan", en: "Shall we go tomorrow" }, hint: "ZUH-luh. ik zal, jij zult (or zal), wij zullen; past zou. Offers and suggestions: Zal ik…? Zullen we…? Everyday future more often uses gaan: Ik ga morgen werken." },
        { id: "nl-u13l1-helpen", type: "vocab", front: "helpen", reading: "helpen", meaning: "to help", example: { jp: "Kan ik u helpen?", en: "Can I help you?" }, accept: ["assist", "give a hand", "aid"], drill: { jp: "Wil je me helpen", en: "Will you help me" }, hint: "HEL-puh. ik help, jij helpt; past hielp, perfect geholpen. Kan ik u helpen? — what every shop assistant says." },
        { id: "nl-u13l1-hulp", type: "vocab", front: "de hulp", reading: "dehulp", meaning: "help (assistance)", example: { jp: "Mijn vader wil geen hulp.", en: "My father doesn't want any help." }, accept: ["help", "assistance", "aid", "a helping hand"], drill: { jp: "Bedankt voor de hulp", en: "Thanks for the help" }, hint: "Short u, like 'uh': hulp. A de-word, no plural. The noun that goes with helpen. Shouting for it you say Help!" },
        { id: "nl-u61l1-hoeven", type: "vocab", front: "hoeven", reading: "hoeven", meaning: "not have to (need not)", example: { jp: "Jij bent ziek, dus je hoeft morgen niet te werken.", en: "You're ill, so you don't have to work tomorrow." }, accept: ["need not", "needn't", "don't have to"], drill: { jp: "Wij hoeven niet te lopen", en: "We don't have to walk" }, hint: "HOO-vuh, oe = oo. Used with niet or geen, and with te: je hoeft niet te komen = you don't have to come. Moeten + niet can sound like a ban; hoeven + niet is the friendly 'no need'. Ik hoef niet = no thanks." },
      ],
    },
    {
      id: "nl-u13l2",
      unit: 13,
      lesson: 2,
      title: "Separable verbs: get up, phone, take along, stop",
      cefr: "A1",
      dominantMode: "produce",
      canDo: "Use a separable verb both ways — split in a plain sentence (Ik sta vroeg op) and whole after a modal (Ik wil vroeg opstaan).",
      items: [
        { id: "nl-u13l2-opstaan", type: "vocab", front: "opstaan", reading: "opstaan", meaning: "to get up", example: { jp: "Ik sta morgen vroeg op.", en: "I am getting up early tomorrow." }, accept: ["stand up", "rise", "get out of bed"], drill: { jp: "Ik wil morgen vroeg opstaan", en: "I want to get up early tomorrow" }, hint: "op + staan. Splits in a main clause, the op flying to the end: Ik sta vroeg op. Whole after a modal: Ik wil vroeg opstaan. Past stond op, perfect is opgestaan." },
        { id: "nl-u13l2-opbellen", type: "vocab", front: "opbellen", reading: "opbellen", meaning: "to phone", example: { jp: "Ik bel mijn moeder vandaag op.", en: "I am phoning my mother today." }, accept: ["call (phone)", "ring", "ring up"], drill: { jp: "Ik moet oma opbellen", en: "I have to phone grandma" }, hint: "op + bellen. Splits: Ik bel je op. Whole: Ik moet oma opbellen. Plain bellen means the same and is just as common." },
        { id: "nl-u13l2-meenemen", type: "vocab", front: "meenemen", reading: "meenemen", meaning: "to take along", example: { jp: "Ik neem brood en kaas mee.", en: "I am bringing bread and cheese." }, accept: ["take with you", "carry along", "take along", "bring"], drill: { jp: "Mag ik een appel meenemen", en: "May I take an apple with me" }, hint: "mee (along) + nemen. Splits: Ik neem brood mee. Past nam mee, perfect meegenomen. A takeaway is om mee te nemen." },
        { id: "nl-u13l2-meekomen", type: "vocab", front: "meekomen", reading: "meekomen", meaning: "to come along", example: { jp: "Kom jij ook mee?", en: "Are you coming along too?" }, accept: ["come with", "come too", "join (come)"], drill: { jp: "Mijn zus wil ook meekomen", en: "My sister wants to come along too" }, hint: "mee + komen. Splits: Kom je mee? = are you coming? Perfect is meegekomen, with zijn." },
        { id: "nl-u13l2-terugkomen", type: "vocab", front: "terugkomen", reading: "terugkomen", meaning: "to come back", example: { jp: "Ik kom morgen terug.", en: "I am coming back tomorrow." }, accept: ["return", "get back", "be back"], drill: { jp: "Wanneer moet je terugkomen", en: "When do you have to come back" }, hint: "terug (back) + komen: te-RUKH-ko-muh. Splits: Ik kom morgen terug. Perfect is teruggekomen, with zijn." },
        { id: "nl-u13l2-uitgaan", type: "vocab", front: "uitgaan", reading: "uitgaan", meaning: "to go out", example: { jp: "Zaterdag gaan we uit in Utrecht.", en: "On Saturday we are going out in Utrecht." }, accept: ["have a night out", "go partying", "go out (evening)"], drill: { jp: "Wij willen zaterdag uitgaan", en: "We want to go out on Saturday" }, hint: "uit + gaan (ui as in huis). Splits: We gaan zaterdag uit. For an evening out, not just leaving the house. Perfect is uitgegaan, with zijn." },
        { id: "nl-u13l2-bellen", type: "vocab", front: "bellen", reading: "bellen", meaning: "to call (phone, ring)", example: { jp: "Ik bel vandaag mijn moeder.", en: "I'm calling my mother today." }, accept: ["call", "ring", "phone", "telephone"], drill: { jp: "Ik wil morgen Daan bellen", en: "I want to call Daan tomorrow" }, hint: "BEL-luh. Regular: ik bel, jij belt — perfect heeft gebeld. To phone someone, and also to ring a doorbell. opbellen (this lesson) means the same; bellen is what most people say." },
        { id: "nl-u13l2-ophouden", type: "vocab", front: "ophouden", reading: "ophouden", meaning: "to stop (doing something)", example: { jp: "Hou op met lachen, Daan — ik wil werken.", en: "Stop laughing, Daan — I want to work." }, accept: ["quit", "cease", "stop doing", "leave off"], drill: { jp: "De regen wil niet ophouden", en: "The rain won't stop" }, hint: "OP-how-duh. Separable: ik hou op, hij houdt op — past hield op, perfect is opgehouden. Hou op! = stop it! Ophouden met + noun or infinitive: ophouden met lachen." },
      ],
    },
    {
      id: "nl-u13l3",
      unit: 13,
      lesson: 3,
      title: "Begin and end, buy, make, fetch, try",
      cefr: "A1",
      dominantMode: "produce",
      canDo: "Make a plan with someone — Zullen we morgen afspreken? — say when it begins and ends, and what you will buy, fetch, make or try.",
      items: [
        { id: "nl-u13l3-beginnen", type: "vocab", front: "beginnen", reading: "beginnen", meaning: "to begin", example: { jp: "Het weekend begint vrijdag.", en: "The weekend begins on Friday." }, accept: ["start", "commence", "get started"], drill: { jp: "Wij moeten nu beginnen", en: "We have to begin now" }, hint: "be-KHIN-nuh, throaty g. ik begin, jij begint; past begon, perfect is begonnen — with zijn." },
        { id: "nl-u13l3-kopen", type: "vocab", front: "kopen", reading: "kopen", meaning: "to buy", example: { jp: "Ik koop brood in de supermarkt.", en: "I buy bread at the supermarket." }, accept: ["purchase", "shop for", "pick up (buy)"], drill: { jp: "Wij willen een fiets kopen", en: "We want to buy a bike" }, hint: "Long oo: KOH-puh. ik koop, jij koopt; past kocht, perfect gekocht. The same root as goedkoop (unit 10)." },
        { id: "nl-u13l3-maken", type: "vocab", front: "maken", reading: "maken", meaning: "to make", example: { jp: "Ik maak soep voor het avondeten.", en: "I am making soup for dinner." }, accept: ["create", "fix (repair)", "make"], drill: { jp: "Ik wil een broodje maken", en: "I want to make a sandwich" }, hint: "Long aa: MAA-kuh. ik maak, jij maakt; past maakte, perfect gemaakt — fully regular. Also 'to fix': Hij maakt de fiets." },
        { id: "nl-u13l3-afspreken", type: "vocab", front: "afspreken", reading: "afspreken", meaning: "to arrange to meet", example: { jp: "We spreken vrijdag af in het centrum.", en: "We are meeting up on Friday in the centre." }, accept: ["make an appointment", "agree (on)", "arrange"], drill: { jp: "Zullen we morgen afspreken", en: "Shall we meet up tomorrow" }, hint: "af + spreken. Splits: We spreken vrijdag af. The noun is de afspraak (appointment). The Dutch plan even a coffee with a friend in advance." },
        { id: "nl-u13l3-ophalen", type: "vocab", front: "ophalen", reading: "ophalen", meaning: "to pick up (collect)", example: { jp: "Ik haal mijn dochter op.", en: "I am picking up my daughter." }, accept: ["collect", "pick (someone) up", "call for"], drill: { jp: "Kun jij Sanne ophalen", en: "Can you pick Sanne up" }, hint: "op + halen (to fetch). Splits: Ik haal je op = I'll pick you up. Perfect opgehaald." },
        { id: "nl-u13l3-proberen", type: "vocab", front: "proberen", reading: "proberen", meaning: "to try", example: { jp: "Ik probeer het morgen weer.", en: "I will try it again tomorrow." }, accept: ["attempt", "have a go", "try out"], drill: { jp: "Ik wil het proberen", en: "I want to try it" }, hint: "pro-BAY-ruh. ik probeer, jij probeert; perfect geprobeerd. With food it means try a bite: Mag ik de kaas proberen? (tasting as such is proeven, coming in unit 41)." },
        { id: "nl-u74l2-halen", type: "vocab", front: "halen", reading: "halen", meaning: "to fetch (go and get)", example: { jp: "We hebben geen melk. Zal ik melk halen?", en: "We have no milk. Shall I go and get some?" }, accept: ["fetch", "get", "go and get"], drill: { jp: "Ik ga brood halen", en: "I'm going to get bread" }, hint: "HAA-luh. Regular: haalde, heeft gehaald. Go somewhere, get it, bring it back; ophalen (this lesson) is collecting someone or something. De trein halen = catch the train." },
        { id: "nl-u13l3-eindigen", type: "vocab", front: "eindigen", reading: "eindigen", meaning: "to end (come to an end)", example: { jp: "Het weekend begint vrijdag en eindigt zondag.", en: "The weekend starts on Friday and ends on Sunday." }, accept: ["come to an end", "be over", "end up"], drill: { jp: "De vakantie mag niet eindigen", en: "The holiday mustn't end" }, hint: "AYN-duh-khuh, throat g. Weak: eindigde, is geëindigd (with zijn). Things end by themselves; to stop doing something is ophouden. From het einde, the end." },
      ],
    },
    {
      id: "nl-u13l4",
      unit: 13,
      lesson: 4,
      title: "Know, say, understand, get it, explain",
      cefr: "A1",
      dominantMode: "produce",
      canDo: "Tell weten from kennen, say you don't understand or don't get it, and ask what a word means or how to say it in Dutch.",
      items: [
        { id: "nl-u13l4-weten", type: "vocab", front: "weten", reading: "weten", meaning: "to know (a fact)", example: { jp: "Ik weet het niet.", en: "I do not know." }, accept: ["know (facts)", "be aware", "know that"], drill: { jp: "Wij weten waar Sanne woont", en: "We know where Sanne lives" }, hint: "WAY-tuh. ik weet, jij weet, hij weet, wij weten; past wist. Facts and information. A waar/wat-clause after it sends its verb to the end: …waar Sanne woont." },
        { id: "nl-u13l4-kennen", type: "vocab", front: "kennen", reading: "kennen", meaning: "to know (be familiar with)", example: { jp: "Ken jij mijn broer?", en: "Do you know my brother?" }, accept: ["know (a person)", "be familiar with", "be acquainted with"], drill: { jp: "Wij kennen Daan goed", en: "We know Daan well" }, hint: "Short e: KEN-nuh. ik ken, jij kent; past kende. People, places, languages: Ken jij Daan? Facts are weten." },
        { id: "nl-u13l4-zeggen", type: "vocab", front: "zeggen", reading: "zeggen", meaning: "to say", example: { jp: "Hoe zeg je dat in het Nederlands?", en: "How do you say that in Dutch?" }, accept: ["state", "utter", "say", "tell"], drill: { jp: "Wat wil je zeggen", en: "What do you want to say" }, hint: "ZEH-khuh. ik zeg, jij zegt; past zei (irregular!), perfect gezegd. Hoe zeg je … in het Nederlands? — keep this one handy." },
        { id: "nl-u13l4-begrijpen", type: "vocab", front: "begrijpen", reading: "begrijpen", meaning: "to understand", example: { jp: "Sorry, ik begrijp het niet.", en: "Sorry, I do not understand." }, accept: ["comprehend", "get (understand)", "grasp"], drill: { jp: "Ik kan het niet begrijpen", en: "I cannot understand it" }, hint: "be-KHRAY-puh. ik begrijp, jij begrijpt; past begreep, perfect begrepen (no ge- added: be- is already there)." },
        { id: "nl-u13l4-betekenen", type: "vocab", front: "betekenen", reading: "betekenen", meaning: "to mean", example: { jp: "Wat betekent 'gezellig'?", en: "What does 'gezellig' mean?" }, accept: ["signify", "stand for", "mean (word)"], drill: { jp: "Wat kan het betekenen", en: "What can it mean" }, hint: "be-TAY-ke-nuh. Wat betekent…? = what does … mean? The noun is de betekenis. Perfect betekend." },
        { id: "nl-u13l4-uitleggen", type: "vocab", front: "uitleggen", reading: "uitleggen", meaning: "to explain", example: { jp: "De dokter legt het uit.", en: "The doctor explains it." }, accept: ["make clear", "clarify", "explain (to)"], drill: { jp: "Kunt u het uitleggen", en: "Can you explain it" }, hint: "uit + leggen (to lay out). Splits: Ik leg het uit. Whole after a modal: Kunt u het uitleggen? Perfect uitgelegd." },
        { id: "nl-u13l4-geheim", type: "vocab", front: "het geheim", reading: "hetgeheim", meaning: "secret", example: { jp: "Ik weet het geheim, maar ik zeg niets.", en: "I know the secret, but I'm not saying anything." }, accept: ["secret", "hidden thing", "confidence (a secret)"], drill: { jp: "Wat is het geheim", en: "What is the secret" }, hint: "khuh-HAYM — ei = 'ay', stress on the second syllable. A het-word; plural geheimen. Also an adjective: een geheime code." },
        { id: "nl-u13l4-snappen", type: "vocab", front: "snappen", reading: "snappen", meaning: "to get (understand, informal)", example: { jp: "Snap jij het? — Nee, ik snap het niet.", en: "Do you get it? — No, I don't get it." }, accept: ["get it", "catch on", "grasp"], drill: { jp: "Ik kan het niet snappen", en: "I can't get it" }, hint: "SNAP-puh. Regular: snapte, heeft gesnapt. Everyday speech for begrijpen: Snap je? = get it? Ik snap er niks van = I don't get it at all." },
      ],
    },
  ],
};
