// NL Unit 29 — Verbindingswoorden ("Connecting words") — A2
// Slot u29, theme: the words that link clauses and ideas. A1 already owns dus,
// toch, maar, want, omdat, dat, als and of, so this unit carries the rest of the
// allocation (daarom, bovendien, eigenlijk, trouwens, ten eerste, tenslotte,
// ook al, behalve, zonder, in plaats van) and refills with daardoor/doordat,
// namelijk, dankzij, anders, daarnaast, bijvoorbeeld, zelfs, kortom, ondanks,
// echter, vanwege, volgens, in elk geval.
// WORD ORDER IS THE POINT: each hint says whether the word inverts (daarom,
// bovendien… + verb second), sends the verb to the end (doordat), or neither
// (kortom, trouwens + comma). ook al keeps the verb right after it.
// tenslotte (one word) = "after all"; ten slotte (two words) = "finally" lives in
// its hint, never as a second card — the two fold to one reading.
// Conventions are declared in nl/unit1.js. lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT29 = {
  id: "nl-u29",
  lang: "nl",
  title: "Verbindingswoorden",
  order: 29,
  stage: "a2",
  lessons: [
    {
      id: "nl-u29l1",
      unit: 29,
      lesson: 1,
      title: "Reasons and results",
      cefr: "A2",
      dominantMode: "recognize",
      canDo: "Link a cause to its result — daarom, daardoor, doordat, namelijk, dankzij — and warn with anders.",
      items: [
        { id: "nl-u29l1-daarom", type: "vocab", front: "daarom", reading: "daarom", meaning: "that's why (therefore)", example: { jp: "Ik ben ziek, daarom blijf ik thuis.", en: "I'm ill, that's why I'm staying home." }, accept: ["therefore", "for that reason", "so (that's why)"], drill: { jp: "Daarom kom ik niet mee.", en: "That's why I'm not coming along." }, hint: "daa-ROM, stress on rom. Like dus, but daarom always inverts: daarom BLIJF ik (verb second). daar + om = 'for that'. Waarom? — Daarom! = Why? — Because!" },
        { id: "nl-u29l1-daardoor", type: "vocab", front: "daardoor", reading: "daardoor", meaning: "because of that (as a result)", example: { jp: "Er was vertraging, en daardoor was ik te laat.", en: "There was a delay, and because of that I was late." }, accept: ["as a result", "consequently", "hence"], drill: { jp: "Daardoor kon ik niet slapen.", en: "Because of that I couldn't sleep." }, hint: "daar-DOOR. A cause that simply happened, not a choice: de trein had vertraging, daardoor… For a decision someone made, use daarom. Inverts like daarom: daardoor WAS ik…" },
        { id: "nl-u29l1-doordat", type: "vocab", front: "doordat", reading: "doordat", meaning: "because (of a cause)", example: { jp: "Doordat de trein vertraging had, kwam ik te laat.", en: "Because the train was delayed, I arrived late." }, accept: ["due to the fact that", "owing to the fact that", "as a result of the fact that"], drill: { jp: "Ik kwam laat doordat het regende.", en: "I was late because it was raining." }, hint: "door-DAT. Like omdat it sends the verb to the END: doordat het regende. But doordat gives a cause, omdat a reason: doordat het regende (no one chose it), omdat ik moe was. In speech many people use omdat for both." },
        { id: "nl-u29l1-namelijk", type: "vocab", front: "namelijk", reading: "namelijk", meaning: "you see (namely)", example: { jp: "Ik kom niet, ik ben namelijk ziek.", en: "I'm not coming — I'm ill, you see." }, accept: ["namely", "as it happens", "that is to say"], drill: { jp: "Hij is namelijk mijn broer.", en: "He's my brother, you see." }, hint: "NAA-me-lek. Gives the explanation AFTER the fact, and sits after the verb, never first: ik ben namelijk ziek. In writing it also introduces a list: twee talen, namelijk Engels en Nederlands." },
        { id: "nl-u29l1-dankzij", type: "vocab", front: "dankzij", reading: "dankzij", meaning: "thanks to", example: { jp: "Dankzij Sanne heb ik een nieuwe baan.", en: "Thanks to Sanne I have a new job." }, accept: ["owing to", "because of (good)", "with the help of"], drill: { jp: "Dankzij jou ben ik op tijd.", en: "Thanks to you I'm on time." }, hint: "DANK-zay: dank + zij. Only for a GOOD result — a bad one takes door: door de regen. Followed by a noun or pronoun, not a clause: dankzij jou." },
        { id: "nl-u29l1-anders", type: "vocab", front: "anders", reading: "anders", meaning: "otherwise (or else)", example: { jp: "Neem een jas mee, anders krijg je het koud.", en: "Take a coat, otherwise you'll get cold." }, accept: ["or else", "if not", "different (anders)"], drill: { jp: "Anders is het te laat.", en: "Otherwise it's too late." }, hint: "AN-ders. Two jobs: 'otherwise', followed straight by the verb (anders KRIJG je het koud), and 'different' (het is hier anders = it's different here). Related to ander (other)." },
      ],
    },
    {
      id: "nl-u29l2",
      unit: 29,
      lesson: 2,
      title: "Adding points and summing up",
      cefr: "A2",
      dominantMode: "produce",
      canDo: "Build a small argument: ten eerste…, bovendien…, daarnaast…, bijvoorbeeld…, kortom…",
      items: [
        { id: "nl-u29l2-bovendien", type: "vocab", front: "bovendien", reading: "bovendien", meaning: "moreover", example: { jp: "Het huis is te duur, en bovendien is het te klein.", en: "The house is too expensive, and moreover it's too small." }, accept: ["besides", "what's more", "furthermore"], drill: { jp: "Bovendien is het gratis.", en: "What's more, it's free." }, hint: "bo-ven-DEEN. Adds a stronger point — 'and on top of that'. Fronted, it inverts: bovendien IS het… Built on boven (above)." },
        { id: "nl-u29l2-daarnaast", type: "vocab", front: "daarnaast", reading: "daarnaast", meaning: "in addition", example: { jp: "Ik werk drie dagen, en daarnaast studeer ik.", en: "I work three days, and in addition I study." }, accept: ["additionally", "besides that", "on top of that"], drill: { jp: "Daarnaast werk ik in een winkel.", en: "In addition I work in a shop." }, hint: "daar-NAAST: daar + naast (next to). Literally 'next to that' — adds one more fact, more neutral than bovendien. Inverts: daarnaast STUDEER ik." },
        { id: "nl-u29l2-teneerste", type: "vocab", front: "ten eerste", reading: "teneerste", meaning: "firstly", example: { jp: "Ten eerste is het te duur, en bovendien is het te klein.", en: "Firstly it's too expensive, and moreover it's too small." }, accept: ["first of all", "in the first place", "to begin with"], drill: { jp: "Ten eerste ben ik moe.", en: "Firstly, I'm tired." }, hint: "ten AYR-stuh. A frozen old case form: ten eerste, ten tweede, ten derde = firstly, secondly, thirdly. Counts as one place, so it inverts: ten eerste IS het…" },
        { id: "nl-u29l2-bijvoorbeeld", type: "vocab", front: "bijvoorbeeld", reading: "bijvoorbeeld", meaning: "for example", example: { jp: "Ik spreek twee talen, bijvoorbeeld Engels en Nederlands.", en: "I speak two languages, for example English and Dutch." }, accept: ["for instance", "e.g.", "such as"], drill: { jp: "Neem bijvoorbeeld de trein.", en: "Take the train, for example." }, hint: "bay-VOOR-baylt: bij + het voorbeeld (example). Written bijv. or bv. In speech it goes almost anywhere: neem bijvoorbeeld de trein." },
        { id: "nl-u29l2-zelfs", type: "vocab", front: "zelfs", reading: "zelfs", meaning: "even (surprisingly)", example: { jp: "Het regent hier vaak, zelfs in de zomer.", en: "It often rains here, even in summer." }, accept: ["even", "right down to", "as far as (even)"], drill: { jp: "Zelfs Daan was op tijd.", en: "Even Daan was on time." }, hint: "ZELFS. Stands right before the surprising part: zelfs in de zomer, zelfs Daan. Do not confuse with Dutch even, which means 'just a moment' (wacht even)." },
        { id: "nl-u29l2-kortom", type: "vocab", front: "kortom", reading: "kortom", meaning: "in short", example: { jp: "Het huis is groot, mooi en goedkoop: kortom, ik wil het kopen.", en: "The house is big, nice and cheap: in short, I want to buy it." }, accept: ["in a word", "to sum up", "in brief"], drill: { jp: "Kortom het was een leuke dag.", en: "In short, it was a nice day." }, hint: "KORT-om: kort (short) + om. Sums up, usually first, followed by a comma — and does NOT invert: kortom, het WAS leuk." },
      ],
    },
    {
      id: "nl-u29l3",
      unit: 29,
      lesson: 3,
      title: "Actually, by the way, even though",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Soften, correct or add a side note — eigenlijk, trouwens, echter — and say you'll do something ook al or ondanks a problem.",
      items: [
        { id: "nl-u29l3-eigenlijk", type: "vocab", front: "eigenlijk", reading: "eigenlijk", meaning: "actually", example: { jp: "Eigenlijk wil ik niet uitgaan, ik ben moe.", en: "Actually I don't want to go out, I'm tired." }, accept: ["in fact", "really (actually)", "to be honest"], drill: { jp: "Wat is dat eigenlijk", en: "What is that, actually?" }, hint: "AY-khe-lek, from eigen (own). Softens or corrects, and is everywhere in speech: eigenlijk wel = actually, yes. Wat doe jij eigenlijk? = what do you actually do?" },
        { id: "nl-u29l3-trouwens", type: "vocab", front: "trouwens", reading: "trouwens", meaning: "by the way", example: { jp: "Trouwens, heb jij Daan nog gezien?", en: "By the way, have you seen Daan?" }, accept: ["incidentally", "anyway", "besides (trouwens)"], drill: { jp: "Ik ben trouwens morgen vrij.", en: "I'm free tomorrow, by the way." }, hint: "TROU-wens, ou = ow. Adds a side note or changes the subject. First, with a comma and no inversion (trouwens, heb jij…), or after the verb: ik ben trouwens vrij." },
        { id: "nl-u29l3-ookal", type: "vocab", front: "ook al", reading: "ookal", meaning: "even though", example: { jp: "Ook al regent het, ik ga fietsen.", en: "Even though it's raining, I'm going cycling." }, accept: ["even if", "although (ook al)", "despite the fact that"], drill: { jp: "Ik kom ook al ben ik moe.", en: "I'm coming even though I'm tired." }, hint: "OOK al. Unlike omdat, it does NOT send the verb to the end — the verb comes straight after: ook al REGENT het, ook al BEN ik moe. And the main clause after it keeps normal order: Ook al regent het, ik ga." },
        { id: "nl-u29l3-ondanks", type: "vocab", front: "ondanks", reading: "ondanks", meaning: "despite", example: { jp: "Ondanks de regen gaan we wandelen.", en: "Despite the rain we're going for a walk." }, accept: ["in spite of", "notwithstanding", "regardless of"], drill: { jp: "Ik werk ondanks de griep.", en: "I'm working despite the flu." }, hint: "ON-danks. Takes a noun: ondanks de regen. For a whole clause use ook al. The opposite feeling of dankzij (thanks to)." },
        { id: "nl-u29l3-echter", type: "vocab", front: "echter", reading: "echter", meaning: "however", example: { jp: "Het hotel is mooi; het is echter heel duur.", en: "The hotel is nice; it is, however, very expensive." }, accept: ["yet", "but (formal)", "nevertheless"], drill: { jp: "Daan kwam echter niet.", en: "Daan, however, did not come." }, hint: "EKH-ter, ch in the throat. Written and formal — in speech you say maar. Usually after the verb, not first: het is echter duur." },
        { id: "nl-u29l3-tenslotte", type: "vocab", front: "tenslotte", reading: "tenslotte", meaning: "after all", example: { jp: "Help Sanne, ze is tenslotte je zus.", en: "Help Sanne — she's your sister, after all." }, accept: ["after all is said", "when all is said and done", "in the end (after all)"], drill: { jp: "Het is tenslotte mijn huis.", en: "It's my house, after all." }, hint: "ten-SLOT-tuh. One word = 'after all', a reason everyone accepts. Two words, ten slotte = 'finally', the last point in a list — same sound, different job." },
      ],
    },
    {
      id: "nl-u29l4",
      unit: 29,
      lesson: 4,
      title: "Except, without, instead of, because of",
      cefr: "A2",
      dominantMode: "produce",
      canDo: "Say what's left out, swapped or happening alongside — behalve, zonder, in plaats van, vanwege — and say whose opinion it is.",
      items: [
        { id: "nl-u29l4-behalve", type: "vocab", front: "behalve", reading: "behalve", meaning: "except", example: { jp: "Ik werk elke dag behalve op zondag.", en: "I work every day except on Sunday." }, accept: ["apart from", "but (except)", "other than"], drill: { jp: "Behalve Bram komt niemand.", en: "Nobody is coming except Bram." }, hint: "be-HAL-vuh. Behalve = except; behalve dat… = apart from the fact that. It can also mean 'besides': behalve Engels spreek ik Nederlands." },
        { id: "nl-u29l4-zonder", type: "vocab", front: "zonder", reading: "zonder", meaning: "without", example: { jp: "Ik drink mijn koffie zonder melk.", en: "I drink my coffee without milk." }, accept: ["minus", "lacking", "with no"], drill: { jp: "Ik ga nooit zonder jas.", en: "I never go without a coat." }, hint: "ZON-der. Before a noun: zonder melk. Before a verb: zonder te + infinitive — zonder te betalen = without paying (Dutch has no -ing here)." },
        { id: "nl-u29l4-inplaatsvan", type: "vocab", front: "in plaats van", reading: "inplaatsvan", meaning: "instead of", example: { jp: "Ik neem thee in plaats van koffie.", en: "I'll have tea instead of coffee." }, accept: ["in place of", "rather than", "in lieu of"], drill: { jp: "Neem de trein in plaats van de auto.", en: "Take the train instead of the car." }, hint: "in PLAATS fan: de plaats = place. Before a verb: in plaats van te + infinitive (in plaats van te werken). Written short as i.p.v." },
        { id: "nl-u29l4-vanwege", type: "vocab", front: "vanwege", reading: "vanwege", meaning: "because of", example: { jp: "Vanwege de regen blijven we vandaag thuis.", en: "Because of the rain we're staying home today." }, accept: ["on account of", "due to", "owing to (vanwege)"], drill: { jp: "De trein is laat vanwege de sneeuw.", en: "The train is late because of the snow." }, hint: "van-WAY-khuh, g in the throat. Takes a noun: vanwege de regen. A neutral cause — dankzij is for good results, ondanks for despite. Before a whole clause use omdat or doordat. Fronted, it inverts: vanwege de regen BLIJVEN we…" },
        { id: "nl-u29l4-volgens", type: "vocab", front: "volgens", reading: "volgens", meaning: "according to", example: { jp: "Volgens Sanne is de bakker hier heel goed.", en: "According to Sanne the baker here is very good." }, accept: ["in the opinion of", "going by", "in the view of"], drill: { jp: "Volgens Daan is de bus vol.", en: "According to Daan the bus is full." }, hint: "VOL-khens, g in the throat. Volgens mij = in my opinion — the everyday way to say 'I think'. Fronted, it inverts: volgens Sanne IS de bakker…" },
        { id: "nl-u29l4-inelkgeval", type: "vocab", front: "in elk geval", reading: "inelkgeval", meaning: "in any case", example: { jp: "Misschien kom ik later, maar in elk geval bel ik je op.", en: "Maybe I'll come later, but in any case I'll call you." }, accept: ["at any rate", "anyway (in any case)", "at least (in elk geval)"], drill: { jp: "Ik kom in elk geval morgen.", en: "I'm coming tomorrow in any case." }, hint: "in ELK khe-val: het geval = case. Also in ieder geval, or colloquial sowieso. Means 'in any case' and 'at least': hij is in elk geval eerlijk. Fronted, it inverts: in elk geval BEL ik…" },
      ],
    },
  ],
};
