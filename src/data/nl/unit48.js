// NL Unit 48 — Afspraken maken ("Making arrangements") — A2
// Slot u48, coverage strand. A1 already owns de afspraak (u20), afspreken (u13) and
// de datum (this unit, l2): used freely here, never re-carded. This unit is everything AROUND
// the appointment — inviting, checking the diary, cancelling and moving, confirming.
// Separable verbs (langskomen, uitkomen, afzeggen, uitstellen, terugbellen) follow
// the unit1 drill rule: the front appears whole after a modal or at clause end.
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT48 = {
  id: "nl-u48",
  lang: "nl",
  title: "Afspraken maken",
  order: 48,
  stage: "a2",
  lessons: [
    {
      id: "nl-u48l1",
      unit: 48,
      lesson: 1,
      title: "Inviting and suggesting",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Invite someone, make a suggestion and agree to a plan: Ik heb een voorstel — Akkoord!",
      items: [
        { id: "nl-u48l1-uitnodiging", type: "vocab", front: "de uitnodiging", reading: "deuitnodiging", meaning: "invitation", example: { jp: "Bedankt voor de uitnodiging, ik kom graag.", en: "Thanks for the invitation, I'd love to come." }, accept: ["invite", "invitation card", "party invitation"], drill: { jp: "De uitnodiging is voor zaterdag", en: "The invitation is for Saturday" }, hint: "UYT-noh-duh-khing. From uitnodigen (to invite). Every -ing noun is a de-word; plural uitnodigingen." },
        { id: "nl-u48l1-voorstel", type: "vocab", front: "het voorstel", reading: "hetvoorstel", meaning: "suggestion (proposal)", example: { jp: "Ik heb een voorstel: we eten samen bij ons thuis.", en: "I have a suggestion: we eat together at our place." }, accept: ["proposal", "proposition", "offer"], drill: { jp: "Het voorstel van Daan is goed", en: "Daan's suggestion is good" }, hint: "VOHR-stel. A het-word; plural voorstellen. The verb voorstellen = to suggest — and also to introduce: mag ik mijn zus voorstellen?" },
        { id: "nl-u48l1-plan", type: "vocab", front: "het plan", reading: "hetplan", meaning: "plan", example: { jp: "Wat zijn jullie plannen voor het weekend?", en: "What are your plans for the weekend?" }, accept: ["scheme", "intention", "arrangement"], drill: { jp: "Het plan voor zaterdag is klaar", en: "The plan for Saturday is ready" }, hint: "PLAN, short a. A het-word; plural plannen (n doubles). Van plan zijn = to intend: ik ben van plan om te verhuizen." },
        { id: "nl-u48l1-kennismaken", type: "vocab", front: "kennismaken", reading: "kennismaken", meaning: "to get acquainted (meet)", example: { jp: "Morgen maak ik kennis met mijn nieuwe collega's.", en: "Tomorrow I'm meeting my new colleagues." }, accept: ["meet", "get acquainted", "be introduced"], drill: { jp: "Ik wil graag met je kennismaken", en: "I'd like to get to know you" }, hint: "KEN-nis-maa-ken: de kennis (acquaintance) + maken. Separable: ik maak kennis met Bram, ik heb kennisgemaakt. Leuk kennis te maken! = Nice to meet you!" },
        { id: "nl-u48l1-langskomen", type: "vocab", front: "langskomen", reading: "langskomen", meaning: "to drop by", example: { jp: "Kom morgen maar langs, ik ben thuis.", en: "Just drop by tomorrow, I'm at home." }, accept: ["drop in", "come round", "stop by", "pop over"], drill: { jp: "Ik wil morgen bij jou langskomen", en: "I want to drop by your place tomorrow" }, hint: "LANGS-koh-men: langs (u45) + komen. Separable: ik kom langs, ik ben langsgekomen. Kom gerust langs = feel free to drop by." },
        { id: "nl-u48l1-akkoord", type: "vocab", front: "akkoord", reading: "akkoord", meaning: "agreed (OK)", example: { jp: "Zaterdag om acht uur? — Akkoord!", en: "Saturday at eight? — Agreed!" }, accept: ["OK", "deal", "all right", "fine by me"], drill: { jp: "Ik ga akkoord met het plan", en: "I agree with the plan" }, hint: "ak-KOHRT, stress at the end. Akkoord gaan met = to agree to. Het akkoord is also a noun: an agreement, or a chord in music." },
      ],
    },
    {
      id: "nl-u48l2",
      unit: 48,
      lesson: 2,
      title: "Checking your diary",
      cefr: "A2",
      dominantMode: "recognize",
      canDo: "Check your diary and the date, and say whether a day suits you: Dinsdag komt niet goed uit, maar woensdag wel.",
      items: [
        { id: "nl-u48l2-agenda", type: "vocab", front: "de agenda", reading: "deagenda", meaning: "diary (planner)", example: { jp: "Ik kijk in mijn agenda: dinsdag kan ik.", en: "I'll look in my diary: Tuesday works for me." }, accept: ["planner", "schedule", "calendar"], drill: { jp: "De agenda van de baas is vol", en: "The boss's diary is full" }, hint: "aa-KHEN-da, throat g. First of all your diary or planner — paper or on your phone. Plural: agenda's. Also the agenda of a meeting." },
        { id: "nl-u48l2-beschikbaar", type: "vocab", front: "beschikbaar", reading: "beschikbaar", meaning: "available", example: { jp: "De dokter is vandaag niet beschikbaar.", en: "The doctor isn't available today." }, accept: ["free (available)", "at hand", "obtainable"], drill: { jp: "Ben jij maandag beschikbaar", en: "Are you available on Monday" }, hint: "be-SKHIK-baar. -baar is the Dutch '-able'. For people (free to meet) and things (in stock): niet meer beschikbaar = no longer available." },
        { id: "nl-u48l2-uitkomen", type: "vocab", front: "uitkomen", reading: "uitkomen", meaning: "to suit (be convenient)", example: { jp: "Dinsdag komt niet goed uit, maar woensdag wel.", en: "Tuesday isn't convenient, but Wednesday is." }, accept: ["be convenient", "work for", "come out"], drill: { jp: "Dat zou heel goed uitkomen", en: "That would suit me very well" }, hint: "UYT-koh-men. Separable: het komt (goed) uit, het kwam uit, het is uitgekomen. Also literally 'to come out' and 'to come true': mijn droom komt uit." },
        { id: "nl-u48l2-lukken", type: "vocab", front: "lukken", reading: "lukken", meaning: "to work out (succeed)", example: { jp: "Lukt het jou om zaterdag te komen?", en: "Can you manage to come on Saturday?" }, accept: ["succeed", "manage", "come off"], drill: { jp: "Ik denk dat het gaat lukken", en: "I think it's going to work out" }, hint: "LUK-ken, short u. Impersonal — the thing succeeds, not you: het lukt (mij) = I manage. lukte, is gelukt. Gelukt! = Done it!" },
        { id: "nl-u48l2-vrijhouden", type: "vocab", front: "vrijhouden", reading: "vrijhouden", meaning: "to keep free (a date)", example: { jp: "Kun je zaterdag vrijhouden voor mijn verjaardag?", en: "Can you keep Saturday free for my birthday?" }, accept: ["keep free", "keep clear", "save the date"], drill: { jp: "Ik moet vrijdag vrijhouden voor oma", en: "I have to keep Friday free for Grandma" }, hint: "VRAY-how-den: vrij (u20) + houden (to keep). Separable: ik houd zaterdag vrij, ik heb het vrijgehouden. houden is strong: hield, gehouden." },
        { id: "nl-u48l2-tijdstip", type: "vocab", front: "het tijdstip", reading: "hettijdstip", meaning: "point in time (set time)", example: { jp: "Welk tijdstip komt jou het best uit?", en: "What time suits you best?" }, accept: ["time of day", "set time", "appointed time"], drill: { jp: "Het tijdstip is nog niet bekend", en: "The time hasn't been fixed yet" }, hint: "TAYT-stip: tijd + stip (dot). A het-word; plural tijdstippen. A bit formal; in speech people just ask Hoe laat?" },
        { id: "nl-u48l2-datum", type: "vocab", front: "de datum", reading: "dedatum", meaning: "date (calendar)", example: { jp: "Wat is de datum vandaag?", en: "What is the date today?" }, accept: ["calendar date", "day of the month", "the date today"], drill: { jp: "Zie jij de datum", en: "Can you see the date" }, hint: "DAA-tum, from Latin. Plural data or datums. The Dutch write the day first: 8 december, 8-12." },
      ],
    },
    {
      id: "nl-u48l3",
      unit: 48,
      lesson: 3,
      title: "Cancelling and moving a plan",
      cefr: "A2",
      dominantMode: "produce",
      canDo: "Cancel or move an appointment politely and give a reason: Ik moet helaas afzeggen. Kunnen we het verzetten?",
      items: [
        { id: "nl-u48l3-afzeggen", type: "vocab", front: "afzeggen", reading: "afzeggen", meaning: "to cancel (call off)", example: { jp: "Ik ben ziek, dus ik zeg de afspraak af.", en: "I'm ill, so I'm cancelling the appointment." }, accept: ["cancel", "call off", "back out"], drill: { jp: "Ik moet de les afzeggen", en: "I have to cancel the lesson" }, hint: "AF-zekh-khen. Separable: ik zeg af, ik zei af, ik heb afgezegd. Said by the person who can't come; an event that is called off wordt afgelast." },
        { id: "nl-u48l3-verzetten", type: "vocab", front: "verzetten", reading: "verzetten", meaning: "to reschedule (move)", example: { jp: "Kunnen we de afspraak naar donderdag verzetten?", en: "Can we move the appointment to Thursday?" }, accept: ["move to another time", "rearrange", "shift"], drill: { jp: "Ik wil de vergadering verzetten", en: "I want to reschedule the meeting" }, hint: "ver-ZET-ten. Inseparable: verzette, heeft verzet. zetten (u45) = put; verzetten = put it on another date. Zich verzetten tegen = to resist." },
        { id: "nl-u48l3-uitstellen", type: "vocab", front: "uitstellen", reading: "uitstellen", meaning: "to postpone (put off)", example: { jp: "Het feest is uitgesteld tot volgende week.", en: "The party has been postponed until next week." }, accept: ["postpone", "put off", "delay", "defer"], drill: { jp: "We moeten de reis uitstellen", en: "We have to postpone the trip" }, hint: "UYT-stel-len. Separable: ik stel uit, ik stelde uit, ik heb uitgesteld. Uitstellen pushes something later; verzetten moves it to a new, set date." },
        { id: "nl-u48l3-helaas", type: "vocab", front: "helaas", reading: "helaas", meaning: "unfortunately", example: { jp: "Ik kan helaas niet komen.", en: "Unfortunately I can't come." }, accept: ["sadly", "alas", "I'm afraid"], drill: { jp: "Helaas is de trein te laat", en: "Unfortunately the train is late" }, hint: "hay-LAAS, stress at the end. The polite softener for bad news. In first position it pushes the verb before the subject: Helaas IS de trein…" },
        { id: "nl-u48l3-zonde", type: "vocab", front: "zonde", reading: "zonde", meaning: "a waste (what a shame)", example: { jp: "Je kunt niet komen? Wat zonde!", en: "You can't come? What a shame!" }, accept: ["shame", "pity", "waste"], drill: { jp: "Het is zonde van het eten", en: "It's a waste of the food" }, hint: "ZON-de. Dat is zonde = that's a shame — especially of something wasted: zonde van het geld = a waste of money. As a noun, de zonde means 'sin'." },
        { id: "nl-u48l3-excuus", type: "vocab", front: "het excuus", reading: "hetexcuus", meaning: "apology (excuse)", example: { jp: "Mijn excuses, ik kan morgen helaas niet komen.", en: "My apologies, I'm afraid I can't come tomorrow." }, accept: ["excuse", "apologies", "pretext"], drill: { jp: "Het excuus van Bram is vreemd", en: "Bram's excuse is strange" }, hint: "eks-KUUS, the long Dutch uu. A het-word; plural excuses. Mijn excuses = my apologies — more formal than sorry (u2). Excuses aanbieden = to apologise." },
      ],
    },
    {
      id: "nl-u48l4",
      unit: 48,
      lesson: 4,
      title: "Confirming",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Confirm an arrangement and check the details: Klopt het dat we om acht uur afspreken? Ik bel je vanavond terug.",
      items: [
        { id: "nl-u48l4-bevestigen", type: "vocab", front: "bevestigen", reading: "bevestigen", meaning: "to confirm", example: { jp: "Kunt u de afspraak met een e-mail bevestigen?", en: "Could you confirm the appointment by email?" }, accept: ["confirm", "verify", "affirm"], drill: { jp: "Ik wil de datum bevestigen", en: "I'd like to confirm the date" }, hint: "be-VES-ti-khen. Inseparable: bevestigde, heeft bevestigd. Also 'to fasten' (a shelf to a wall). De bevestiging = the confirmation." },
        { id: "nl-u48l4-juist", type: "vocab", front: "juist", reading: "juist", meaning: "correct (just right)", example: { jp: "Is dit het juiste adres?", en: "Is this the right address?" }, accept: ["right", "proper", "accurate"], drill: { jp: "Dat antwoord is juist", en: "That answer is correct" }, hint: "YUYST — j = 'y', ui as in huis. -e form: het juiste antwoord, de juiste datum. Juist! = Right! Exactly! As an adverb it also means 'precisely, of all times': juist nu." },
        { id: "nl-u48l4-duidelijk", type: "vocab", front: "duidelijk", reading: "duidelijk", meaning: "clear (understood)", example: { jp: "Is het duidelijk waar we afspreken?", en: "Is it clear where we're meeting?" }, accept: ["obvious", "plain", "understood"], drill: { jp: "Het plan is nu duidelijk", en: "The plan is clear now" }, hint: "DUY-duh-luk, ui as in huis, -lijk said 'luk'. -e form: een duidelijke uitleg. Duidelijk! on its own = Got it!" },
        { id: "nl-u48l4-elkaar", type: "vocab", front: "elkaar", reading: "elkaar", meaning: "each other", example: { jp: "We zien elkaar morgen om tien uur.", en: "We'll see each other tomorrow at ten." }, accept: ["one another", "each other's", "mutually"], drill: { jp: "Wij kennen elkaar al lang", en: "We've known each other for a long time" }, hint: "el-KAAR, stress at the end. Never changes form: we zien elkaar = we will see each other. We spreken elkaar! = Talk soon! — the usual way to end a call." },
        { id: "nl-u48l4-terugbellen", type: "vocab", front: "terugbellen", reading: "terugbellen", meaning: "to call back", example: { jp: "Ik bel je vanavond terug.", en: "I'll call you back this evening." }, accept: ["ring back", "phone back", "return a call"], drill: { jp: "Kan ik u morgen terugbellen", en: "Can I call you back tomorrow" }, hint: "te-RUKH-bel-len: terug (back) + bellen (to ring). Separable: ik bel terug, ik heb teruggebeld. Opbellen (u13) is the first call." },
        { id: "nl-u48l4-nummer", type: "vocab", front: "het nummer", reading: "hetnummer", meaning: "number (phone or house)", example: { jp: "Wat is je nummer? Dan bel ik je terug.", en: "What's your number? Then I'll call you back." }, accept: ["phone number", "house number", "track (song)"], drill: { jp: "Ik heb het nummer van de dokter", en: "I have the doctor's number" }, hint: "NUM-mer, short u. A het-word; plural nummers. A number you dial or read on a door: het telefoonnummer, het huisnummer. How MANY is het aantal (u47). Also a song: een nieuw nummer." },
      ],
    },
  ],
};
