// NL Unit 71 — Partikels en zelfstandige naamwoorden ("Particles and -heid/-ing nouns") — B1
// Slot u71, Grammar 8: nuance. Lessons 1–2 are the modal and discourse particles that
// make spoken Dutch sound Dutch — the ones not already carded (maar, toch, wel, even,
// eigenlijk, gewoon and juist are A1/A2's and are used freely). Lessons 3–4 are
// nominalisations: -heid nouns from taught adjectives and -ing nouns from taught verbs.
// A derived noun is a new lexeme (convention: derivation, not inflection), so each is a
// card; the hint names the word it comes from.
// Particles that B1 siblings carded first (toevallig u52, nogal u53, vast u54) and
// de eerlijkheid (u58) and de eenzaamheid (u68) went to the lower slots; the refills
// are überhaupt, sowieso, maar goed and de nieuwsgierigheid.
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT71 = {
  id: "nl-u71",
  lang: "nl",
  title: "Partikels en zelfstandige naamwoorden",
  order: 71,
  stage: "b1",
  lessons: [
    {
      id: "nl-u71l1",
      unit: 71,
      lesson: 1,
      title: "Particles of talk: nou, hoor, zeg, hè",
      cefr: "B1",
      dominantMode: "recognize",
      canDo: "Sound like a Dutch speaker in a chat: start a reply with nou, reassure with hoor, check with hè, and insist with heus wel.",
      items: [
        { id: "nl-u71l1-nou", type: "vocab", front: "nou", reading: "nou", meaning: "well (so, now then)", example: { jp: "Vind je het leuk? Nou, het is een beetje saai.", en: "Do you like it? Well, it's a bit boring." }, accept: ["well", "so", "now then", "right then"], drill: { jp: "Nou dat is jammer", en: "Well that's a pity" }, hint: "NOW. Opens a reply while you think, or softens bad news: nou, nee. Nou en? = so what? It is the spoken form of nu." },
        { id: "nl-u71l1-hoor", type: "vocab", front: "hoor", reading: "hoor", meaning: "you know (reassuring tag)", example: { jp: "Het geeft niet, hoor. Je mag best later komen.", en: "It doesn't matter, really. It's fine to come later." }, accept: ["you know", "really", "of course", "don't worry"], drill: { jp: "Ja hoor dat is goed", en: "Sure that's fine" }, hint: "HOHR. Tagged on at the end to make a statement friendly and reassuring: het is goed, hoor. Ja hoor = sure! It comes from horen (hear) but works as a particle." },
        { id: "nl-u71l1-zeg", type: "vocab", front: "zeg", reading: "zeg", meaning: "hey (listen, I say)", example: { jp: "Zeg, heb jij mijn sleutel gezien? Wat een mooie fiets, zeg!", en: "Hey, have you seen my key? What a lovely bike!" }, accept: ["hey", "say", "listen", "I say"], drill: { jp: "Zeg wil je koffie", en: "Hey do you want coffee" }, hint: "ZEKH. At the start it grabs attention (zeg, …); at the end it adds surprise or irritation: wat duur, zeg! Same form as ik zeg, but used as a particle." },
        { id: "nl-u71l1-he", type: "vocab", front: "hè", reading: "he", meaning: "right? (tag question)", example: { jp: "Het is koud vandaag, hè? Ja, en morgen wordt het nog kouder.", en: "It's cold today, isn't it? Yes, and tomorrow it'll be even colder." }, accept: ["right", "isn't it", "don't you think", "eh"], drill: { jp: "Leuk feest hè", en: "Nice party, isn't it" }, hint: "HEH, short and rising. Turns a statement into 'isn't it? / don't you?': je komt toch, hè? Written with è." },
        { id: "nl-u71l1-joh", type: "vocab", front: "joh", reading: "joh", meaning: "mate (come on, informal)", example: { jp: "Ben je boos? Nee joh, helemaal niet!", en: "Are you angry? No, of course not, not at all!" }, accept: ["mate", "man", "come on", "dude"], drill: { jp: "Doe normaal joh", en: "Come on, behave" }, hint: "YOH. Among friends: adds warmth or impatience. Nee joh! = no, of course not! Never to someone you call u." },
        { id: "nl-u71l1-heus", type: "vocab", front: "heus", reading: "heus", meaning: "really (honestly, I promise)", example: { jp: "Ik kom heus wel, maar ik ben een beetje laat.", en: "I really am coming, but I'll be a bit late." }, accept: ["honestly", "truly", "I promise", "really"], drill: { jp: "Ik heb heus mijn best gedaan", en: "I really did my best" }, hint: "HEUS, eu as in leuk. Insists against doubt: heus wel = really, I promise. Softer and warmer than echt." },
      ],
    },
    {
      id: "nl-u71l2",
      unit: 71,
      lesson: 2,
      title: "Particles that steer: immers, nu eenmaal, sowieso",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Give a reason everyone knows (immers), accept what can't change (nu eenmaal), say it happens either way (sowieso) and move a conversation on (maar goed).",
      items: [
        { id: "nl-u71l2-immers", type: "vocab", front: "immers", reading: "immers", meaning: "after all (as we know)", example: { jp: "We kunnen rustig aan doen. De trein vertrekt immers pas om tien uur.", en: "We can take it easy. After all, the train doesn't leave until ten." }, accept: ["after all", "as you know", "since (as we know)"], drill: { jp: "Hij is immers nog jong", en: "He is still young after all" }, hint: "IM-mers. A bit formal: the reason you both already know. It stands after the verb, never first. Tenslotte (u29) also = after all, but sums up." },
        { id: "nl-u71l2-nueenmaal", type: "vocab", front: "nu eenmaal", reading: "nueenmaal", meaning: "just (that's how it is)", example: { jp: "Het regent veel in Nederland. Zo is het nu eenmaal.", en: "It rains a lot in the Netherlands. That's just the way it is." }, accept: ["that's the way it is", "simply", "it can't be helped"], drill: { jp: "Ik ben nu eenmaal een slechte kok", en: "I'm just a bad cook, that's how it is" }, hint: "nuu AYN-maal. Accepting a fact you can't change. Zo is het nu eenmaal = that's just how it is. Eenmaal alone = once." },
        { id: "nl-u71l2-alvast", type: "vocab", front: "alvast", reading: "alvast", meaning: "in advance (go ahead and)", example: { jp: "Ik ben nog niet klaar. Begin maar alvast met eten.", en: "I'm not ready yet. Go ahead and start eating." }, accept: ["in advance", "beforehand", "already (ahead of time)", "go ahead and"], drill: { jp: "Ik zet alvast koffie", en: "I'll put the coffee on in the meantime" }, hint: "al-VAST. Doing something now, ahead of what comes: alvast bedankt = thanks in advance. Begin maar alvast = go ahead and start." },
        { id: "nl-u71l2-uberhaupt", type: "vocab", front: "überhaupt", reading: "uberhaupt", meaning: "at all (even, in the first place)", example: { jp: "Waarom wil je verhuizen? Heb je überhaupt een ander huis gevonden?", en: "Why do you want to move? Have you even found another house?" }, accept: ["at all", "in the first place", "even (at all)"], drill: { jp: "Kun je überhaupt zwemmen", en: "Can you even swim" }, hint: "uu-ber-HOWPT, borrowed from German, ü and all. In questions and negatives: heb je überhaupt tijd? = do you even have time? Ik weet het überhaupt niet = I don't know at all." },
        { id: "nl-u71l2-sowieso", type: "vocab", front: "sowieso", reading: "sowieso", meaning: "either way (regardless)", example: { jp: "Neem een jas mee, want het wordt sowieso koud vanavond.", en: "Take a coat, because it's going to be cold tonight either way." }, accept: ["either way", "regardless", "anyway", "in any case"], drill: { jp: "Ik kom sowieso morgen", en: "I'm coming tomorrow regardless" }, hint: "zoh-wee-ZOH. Whatever happens: ik kom sowieso = I'm coming either way. Everyday speech; it also means 'anyway, besides'." },
        { id: "nl-u71l2-maargoed", type: "vocab", front: "maar goed", reading: "maargoed", meaning: "oh well (moving on)", example: { jp: "Het concert was uitverkocht. Maar goed, we gaan volgende week.", en: "The concert was sold out. Oh well, we'll go next week." }, accept: ["oh well", "anyway", "moving on", "be that as it may"], drill: { jp: "Maar goed ik ga naar huis", en: "Anyway, I'm going home" }, hint: "maar KHOOT. Closes a topic or accepts a let-down and moves on — English 'anyway…'. Maar goed, het is niet anders = oh well, that's how it is." },
      ],
    },
    {
      id: "nl-u71l3",
      unit: 71,
      lesson: 3,
      title: "-heid: from a quality to an idea",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Turn a quality into a noun — gezond → de gezondheid, snel → de snelheid — and talk about it.",
      items: [
        { id: "nl-u71l3-mogelijkheid", type: "vocab", front: "de mogelijkheid", reading: "demogelijkheid", meaning: "possibility", example: { jp: "Er zijn twee mogelijkheden: we gaan met de trein of we blijven thuis.", en: "There are two options: we go by train or we stay at home." }, accept: ["chance (opportunity)", "opportunity", "possibility", "option"], drill: { jp: "Je hebt de mogelijkheid om te kiezen", en: "You have the option to choose" }, hint: "MOH-khe-luk-hayt. -heid makes a de-word from an adjective: mogelijk (u50) → de mogelijkheid. Plural -heden: mogelijkheden." },
        { id: "nl-u71l3-duidelijkheid", type: "vocab", front: "de duidelijkheid", reading: "deduidelijkheid", meaning: "clarity", example: { jp: "We willen duidelijkheid: komt de nieuwe weg er of niet?", en: "We want clarity: is the new road coming or not?" }, accept: ["clarity", "clearness", "a clear answer"], drill: { jp: "Ik mis de duidelijkheid in die brief", en: "I miss the clarity in that letter" }, hint: "DUY-de-luk-hayt. duidelijk (u48) → de duidelijkheid. Mostly singular. Voor de duidelijkheid = just to be clear." },
        { id: "nl-u71l3-gezondheid", type: "vocab", front: "de gezondheid", reading: "degezondheid", meaning: "health", example: { jp: "Sporten is goed voor je gezondheid. Op je gezondheid!", en: "Exercise is good for your health. Cheers! (To your health!)" }, accept: ["health", "physical wellbeing", "fitness"], drill: { jp: "De gezondheid van mijn opa is goed", en: "My grandpa's health is good" }, hint: "khe-ZONT-hayt. gezond (u11) → de gezondheid. Gezondheid! is also what you say when someone sneezes." },
        { id: "nl-u71l3-nieuwsgierigheid", type: "vocab", front: "de nieuwsgierigheid", reading: "denieuwsgierigheid", meaning: "curiosity", example: { jp: "Uit nieuwsgierigheid heb ik zijn brief gelezen. Dat was niet zo slim.", en: "Out of curiosity I read his letter. That wasn't very smart." }, accept: ["curiosity", "inquisitiveness", "nosiness"], drill: { jp: "De nieuwsgierigheid van kinderen is groot", en: "Children's curiosity is huge" }, hint: "NIEUWS-khee-rikh-hayt. nieuwsgierig (u31, literally 'greedy for news') → de nieuwsgierigheid. Uit nieuwsgierigheid = out of curiosity." },
        { id: "nl-u71l3-snelheid", type: "vocab", front: "de snelheid", reading: "desnelheid", meaning: "speed", example: { jp: "Met deze snelheid zijn we er om drie uur.", en: "At this speed we'll be there at three." }, accept: ["speed", "pace", "velocity"], drill: { jp: "De snelheid van de trein is hoog", en: "The train's speed is high" }, hint: "SNEL-hayt. snel (u10) → de snelheid. Plural snelheden. Met een snelheid van… = at a speed of…" },
        { id: "nl-u71l3-zekerheid", type: "vocab", front: "de zekerheid", reading: "dezekerheid", meaning: "certainty (security)", example: { jp: "Weet je het zeker? Nee, ik weet het niet met zekerheid.", en: "Are you sure? No, I don't know for certain." }, accept: ["certainty", "security", "assurance"], drill: { jp: "Ik wil de zekerheid hebben", en: "I want to be certain" }, hint: "ZAY-ker-hayt. zeker (u50) → de zekerheid. Met zekerheid = for certain; voor de zekerheid = to be on the safe side." },
      ],
    },
    {
      id: "nl-u71l4",
      unit: 71,
      lesson: 4,
      title: "-ing: from an action to a thing",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Turn an action into a noun — betalen → de betaling, vertalen → de vertaling — the style of letters, notices and the news.",
      items: [
        { id: "nl-u71l4-verwachting", type: "vocab", front: "de verwachting", reading: "deverwachting", meaning: "expectation", example: { jp: "Het concert was beter dan ik had verwacht. Ik had geen hoge verwachtingen.", en: "The concert was better than I'd expected. I didn't have high expectations." }, accept: ["expectation", "forecast", "anticipation"], drill: { jp: "De verwachting is dat het regent", en: "The forecast is that it will rain" }, hint: "ver-WAKH-ting. verwachten (u38) → de verwachting. Every -ing noun is a de-word, plural -en. In verwachting = expecting a baby!" },
        { id: "nl-u71l4-verklaring", type: "vocab", front: "de verklaring", reading: "deverklaring", meaning: "statement (explanation)", example: { jp: "De minister heeft een verklaring gegeven. Is er een verklaring voor het probleem?", en: "The minister has made a statement. Is there an explanation for the problem?" }, accept: ["statement", "explanation", "declaration"], drill: { jp: "De verklaring van de politie was kort", en: "The police statement was short" }, hint: "ver-KLAA-ring. verklaren (u70) → de verklaring — both 'statement' and 'explanation'. Een verklaring afleggen = make a statement." },
        { id: "nl-u71l4-waarschuwing", type: "vocab", front: "de waarschuwing", reading: "dewaarschuwing", meaning: "warning", example: { jp: "Ik geef je nog één waarschuwing: de volgende keer krijg je een boete.", en: "I'm giving you one more warning: next time you'll get a fine." }, accept: ["warning", "caution", "alert"], drill: { jp: "De waarschuwing kwam te laat", en: "The warning came too late" }, hint: "WAAR-skhuu-wing. waarschuwen (u70) → de waarschuwing. Plural waarschuwingen." },
        { id: "nl-u71l4-vertaling", type: "vocab", front: "de vertaling", reading: "devertaling", meaning: "translation", example: { jp: "Ik lees het boek in een Engelse vertaling, want mijn Nederlands is nog niet goed genoeg.", en: "I'm reading the book in an English translation, because my Dutch isn't good enough yet." }, accept: ["translation", "translated version", "rendering"], drill: { jp: "De vertaling klopt niet", en: "The translation isn't right" }, hint: "ver-TAA-ling. vertalen (u38) → de vertaling. Plural vertalingen." },
        { id: "nl-u71l4-betaling", type: "vocab", front: "de betaling", reading: "debetaling", meaning: "payment", example: { jp: "De betaling is gelukt; u krijgt het pakketje morgen.", en: "The payment went through; you'll get the parcel tomorrow." }, accept: ["payment", "paying", "instalment"], drill: { jp: "De betaling is nog niet binnen", en: "The payment hasn't come in yet" }, hint: "be-TAA-ling. betalen (u18) → de betaling. In a webshop: betaling mislukt = payment failed." },
        { id: "nl-u71l4-ontmoeting", type: "vocab", front: "de ontmoeting", reading: "deontmoeting", meaning: "meeting (encounter)", example: { jp: "Het was een leuke ontmoeting; ik hoop dat we elkaar snel weer zien.", en: "It was a nice meeting; I hope we see each other again soon." }, accept: ["encounter", "meeting (between people)", "get-together"], drill: { jp: "De ontmoeting duurde maar kort", en: "The meeting was only short" }, hint: "ont-MOO-ting. ontmoeten (u38) → de ontmoeting: people meeting. A planned work meeting is de vergadering (u24)." },
      ],
    },
  ],
};
