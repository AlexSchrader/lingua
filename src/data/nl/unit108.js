// NL Unit 108 — Grammatica 11: samenhang en voorzichtig beweren ("Cohesion and hedged claims") — B2
// Slot u108, Grammar 11. How a B2 text hangs together: conceding (weliswaar …
// maar), contrasting (niettemin, desondanks, integendeel), rephrasing (met andere
// woorden, oftewel, dat wil zeggen), hedging a claim (het lijkt erop dat, naar
// verluidt, tot op zekere hoogte) and ordering an argument (in de eerste plaats,
// ten tweede, vervolgens, ten slotte, al met al). Grammar has no item type, so the
// cards are the connectives; the examples carry the word order each one triggers —
// most adverbial connectives at the start of a clause cause inversion.
// bovendien, echter, kortom, ten eerste, tenslotte (u29) and voor zover (u54) are
// taught — used, not re-carded. aannemelijk (u88) and twijfelachtig (u89) went to
// lower slots; u108 cards tot op zekere hoogte and ogenschijnlijk in their place.
// ten slotte (two words, "lastly") and tenslotte (u29, "after all") share a reading
// fold — a real spelling contrast, taught in both hints.
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT108 = {
  id: "nl-u108",
  lang: "nl",
  title: "Grammatica 11: samenhang en voorzichtig beweren",
  order: 108,
  stage: "b2",
  lessons: [
    {
      id: "nl-u108l1",
      unit: 108,
      lesson: 1,
      title: "Conceding and contrasting",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Grant a point and still argue the other way — weliswaar … maar, niettemin, desondanks, integendeel — with the word order each one needs.",
      items: [
        { id: "nl-u108l1-weliswaar", type: "vocab", front: "weliswaar", reading: "weliswaar", meaning: "admittedly", example: { jp: "Het plan is weliswaar duur, maar op lange termijn bespaart het de gemeente veel geld.", en: "The plan is admittedly expensive, but in the long run it saves the council a lot of money." }, accept: ["admittedly", "granted", "it is true", "to be sure"], drill: { jp: "Hij is weliswaar jong maar slim", en: "He is admittedly young but clever" }, hint: "WAY-lis-waar — 'well-is-true'. Almost always followed by maar: weliswaar X, maar Y. It concedes a point in order to outweigh it." },
        { id: "nl-u108l1-niettemin", type: "vocab", front: "niettemin", reading: "niettemin", meaning: "nevertheless", example: { jp: "De kans dat het lukt is klein; niettemin wil de onderzoeker het experiment uitvoeren.", en: "The chance that it will work is small; nevertheless the researcher wants to carry out the experiment." }, accept: ["nevertheless", "nonetheless", "even so", "all the same"], drill: { jp: "Niettemin wil ik het proberen", en: "Nevertheless I want to try" }, hint: "NEET-te-min — 'not the less'. Formal; inversion when it comes first: Niettemin WIL ik … In speech: toch (u12)." },
        { id: "nl-u108l1-desondanks", type: "vocab", front: "desondanks", reading: "desondanks", meaning: "despite that", example: { jp: "Het regende de hele dag; desondanks kwamen er duizenden mensen naar het festival.", en: "It rained all day; despite that, thousands of people came to the festival." }, accept: ["despite that", "in spite of this", "regardless", "notwithstanding"], drill: { jp: "Desondanks bleef ze rustig", en: "Despite that she stayed calm" }, hint: "DES-on-danks — des (of that, an old form) + ondanks (u29). It stands alone, without a noun: ondanks de regen …, but: het regende; desondanks …" },
        { id: "nl-u108l1-integendeel", type: "vocab", front: "integendeel", reading: "integendeel", meaning: "on the contrary", example: { jp: "Het werk is niet saai, integendeel: elke dag is er iets nieuws.", en: "The work isn't boring — on the contrary: every day there's something new." }, accept: ["on the contrary", "quite the opposite", "far from it", "contrariwise"], drill: { jp: "Integendeel ik vond het juist leuk", en: "On the contrary I actually liked it" }, hint: "in-TAY-khen-dayl — 'in the opposite part'. Follows a negative statement and flips it: Ben je moe? Integendeel! Often on its own, between commas or before a colon." },
        { id: "nl-u108l1-hoedanook", type: "vocab", front: "hoe dan ook", reading: "hoedanook", meaning: "one way or another (no matter what)", example: { jp: "Ik weet niet of de trein rijdt, maar hoe dan ook moet ik morgen om negen uur in Utrecht zijn.", en: "I don't know if the train is running, but one way or another I have to be in Utrecht at nine tomorrow." }, accept: ["one way or another", "no matter what", "anyhow", "whatever happens"], drill: { jp: "Hoe dan ook kom ik morgen", en: "One way or another I'm coming tomorrow" }, hint: "hoo dan OHK — 'how then also'. Inversion follows: Hoe dan ook GA ik … It also wraps up a ramble: hoe dan ook, ik moet gaan." },
        { id: "nl-u108l1-afgezienvan", type: "vocab", front: "afgezien van", reading: "afgezienvan", meaning: "apart from", example: { jp: "Afgezien van een paar kleine fouten is je scriptie heel goed geschreven.", en: "Apart from a few small mistakes, your thesis is very well written." }, accept: ["apart from", "aside from", "leaving aside", "except for"], drill: { jp: "Afgezien van het weer was het leuk", en: "Apart from the weather it was fun" }, hint: "AF-khe-zeen van — from afzien (to look away from). Followed by a noun, by daarvan, or by het feit dat: afgezien daarvan …, afgezien van het feit dat …" },
      ],
    },
    {
      id: "nl-u108l2",
      unit: 108,
      lesson: 2,
      title: "Saying it another way",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Rephrase, specify and add to a point — met andere woorden, oftewel, dat wil zeggen, met name, overigens, sterker nog.",
      items: [
        { id: "nl-u108l2-metanderewoorden", type: "vocab", front: "met andere woorden", reading: "metanderewoorden", meaning: "in other words", example: { jp: "De premie stijgt en het eigen risico ook; met andere woorden: de zorg wordt voor iedereen duurder.", en: "The premium is going up and so is the excess; in other words, care is getting more expensive for everyone." }, accept: ["in other words", "put differently", "to put it another way"], drill: { jp: "Met andere woorden is het plan mislukt", en: "In other words the plan has failed" }, hint: "met AN-de-re WOR-den. Restates what was just said in plainer terms. Followed by a colon, or by inversion: Met andere woorden IS het …" },
        { id: "nl-u108l2-oftewel", type: "vocab", front: "oftewel", reading: "oftewel", meaning: "or rather (i.e.)", example: { jp: "Hij heeft een burn-out, oftewel: hij is helemaal op en kan maanden niet werken.", en: "He has burnout, in other words he is completely exhausted and can't work for months." }, accept: ["or rather", "i.e.", "also known as", "otherwise known as"], drill: { jp: "Hij is de baas oftewel de directeur", en: "He is the boss or rather the director" }, hint: "OF-te-wel. Introduces another name or a plainer word for the same thing: de SEH, oftewel de spoedeisende hulp. Same as ofwel in this sense." },
        { id: "nl-u108l2-datwilzeggen", type: "vocab", front: "dat wil zeggen", reading: "datwilzeggen", meaning: "that is to say", example: { jp: "De apotheek is in het weekend dicht, dat wil zeggen: op zaterdag en op zondag.", en: "The pharmacy is closed at the weekend, that is to say on Saturday and on Sunday." }, accept: ["that is to say", "that is", "i.e.", "to wit"], drill: { jp: "Ik kom dinsdag dat wil zeggen morgen", en: "I'm coming on Tuesday that is to say tomorrow" }, hint: "dat wil ZEK-khen — literally 'that wants to say'. Abbreviated d.w.z. It makes a statement more precise; met andere woorden makes it simpler." },
        { id: "nl-u108l2-metname", type: "vocab", front: "met name", reading: "metname", meaning: "in particular", example: { jp: "De vergrijzing is een probleem, met name op het platteland, waar veel jonge mensen vertrekken.", en: "The ageing population is a problem, in particular in the countryside, where many young people are leaving." }, accept: ["in particular", "particularly", "notably", "specifically"], drill: { jp: "Met name de ouderen zijn kwetsbaar", en: "The elderly in particular are vulnerable" }, hint: "met NAA-me. False friend: NOT 'by name'. It means 'in particular': met name in de steden. Formal-ish; in speech: vooral (u53)." },
        { id: "nl-u108l2-overigens", type: "vocab", front: "overigens", reading: "overigens", meaning: "incidentally", example: { jp: "De vergadering begint om tien uur; overigens is er vandaag koffie met taart.", en: "The meeting starts at ten; incidentally, there's coffee and cake today." }, accept: ["incidentally", "for that matter", "besides", "as an aside"], drill: { jp: "Dat is overigens niet waar", en: "That incidentally isn't true" }, hint: "OH-ve-ri-khens — the written cousin of trouwens (u29): it adds a side remark. Also 'for the rest': het boek is overigens goed." },
        { id: "nl-u108l2-sterkernog", type: "vocab", front: "sterker nog", reading: "sterkernog", meaning: "what's more (even more so)", example: { jp: "Ik vind het geen slecht idee; sterker nog, ik denk dat het de beste oplossing is.", en: "I don't think it's a bad idea; what's more, I think it's the best solution." }, accept: ["what's more", "even more so", "better still", "more than that"], drill: { jp: "Sterker nog hij kwam zelf", en: "What's more he came himself" }, hint: "STER-ker nokh — 'stronger still'. Adds a point that goes further than the last: Het is niet duur, sterker nog: het is gratis. Normal word order after it, usually with a comma." },
      ],
    },
    {
      id: "nl-u108l3",
      unit: 108,
      lesson: 3,
      title: "Hedging a claim",
      cefr: "B2",
      dominantMode: "recognize",
      canDo: "State something carefully — het lijkt erop dat, naar verluidt, als het ware, mogelijkerwijs, tot op zekere hoogte, ogenschijnlijk — and spot when a text is hedging.",
      items: [
        { id: "nl-u108l3-hetlijkteropdat", type: "vocab", front: "het lijkt erop dat", reading: "hetlijkteropdat", meaning: "it looks as if", example: { jp: "Het lijkt erop dat de wachttijden dit jaar korter worden, maar het is nog te vroeg om dat zeker te weten.", en: "It looks as if waiting times are getting shorter this year, but it's still too early to know for sure." }, accept: ["it looks as if", "it looks like", "it seems that", "it appears that"], drill: { jp: "Het lijkt erop dat hij wint", en: "It looks like he's winning" }, hint: "ut LAYKT e-ROP dat — lijken (to seem) + erop. Verb to the end. A careful way to state a conclusion without claiming certainty." },
        { id: "nl-u108l3-naarverluidt", type: "vocab", front: "naar verluidt", reading: "naarverluidt", meaning: "reportedly", example: { jp: "De minister wil naar verluidt volgende maand stoppen, maar zelf heeft ze nog niets gezegd.", en: "The minister reportedly wants to step down next month, but she hasn't said anything herself yet." }, accept: ["reportedly", "allegedly", "it is said", "so it is said"], drill: { jp: "Het bedrijf is naar verluidt verkocht", en: "The company has reportedly been sold" }, hint: "naar ver-LUIT — from verluiden (to be rumoured), which survives almost only in this phrase. News language: it signals that the journalist has not confirmed it." },
        { id: "nl-u108l3-alshetware", type: "vocab", front: "als het ware", reading: "alshetware", meaning: "as it were", example: { jp: "Mantelzorgers zijn als het ware een tweede systeem, naast de thuiszorg en het ziekenhuis.", en: "Informal carers are, as it were, a second system alongside home care and the hospital." }, accept: ["as it were", "so to speak", "in a manner of speaking", "in a way"], drill: { jp: "Hij is als het ware haar vader", en: "He is her father as it were" }, hint: "als ut WAA-re — ware is the old subjunctive of zijn again, as in ware het niet dat (u106). It softens a bold comparison or metaphor." },
        { id: "nl-u108l3-mogelijkerwijs", type: "vocab", front: "mogelijkerwijs", reading: "mogelijkerwijs", meaning: "possibly (formal)", example: { jp: "De storing is mogelijkerwijs veroorzaakt door de hitte, maar dat wordt nog onderzocht.", en: "The fault was possibly caused by the heat, but that is still being investigated." }, accept: ["possibly", "conceivably", "potentially", "it may be that"], drill: { jp: "Dat is mogelijkerwijs een fout", en: "That is possibly a mistake" }, hint: "moh-khe-le-ker-WAYS — mogelijk (u50) + -erwijs (in a … way). Formal and cautious; in speech: misschien or mogelijk." },
        { id: "nl-u108l3-totopzekerehoogte", type: "vocab", front: "tot op zekere hoogte", reading: "totopzekerehoogte", meaning: "to a certain extent", example: { jp: "Tot op zekere hoogte heeft hij gelijk, maar hij vergeet dat niet iedereen het geld heeft om over te stappen.", en: "To a certain extent he's right, but he forgets that not everyone has the money to switch." }, accept: ["to a certain extent", "to some extent", "to a degree", "up to a point"], drill: { jp: "Ik begrijp het tot op zekere hoogte", en: "I understand it to a certain extent" }, hint: "tot op ZAY-ke-re HOHKH-te — de hoogte = height: 'up to a certain height'. Concedes part of a point. Inversion when it comes first: Tot op zekere hoogte HEEFT hij gelijk." },
        { id: "nl-u108l3-ogenschijnlijk", type: "vocab", front: "ogenschijnlijk", reading: "ogenschijnlijk", meaning: "seemingly", example: { jp: "Ogenschijnlijk is hij heel rustig, maar zijn collega's weten dat hij veel stress heeft.", en: "Seemingly he's very calm, but his colleagues know that he's under a lot of stress." }, accept: ["seemingly", "outwardly", "on the face of it", "on the surface"], drill: { jp: "Het probleem is ogenschijnlijk klein", en: "The problem is seemingly small" }, hint: "oh-khen-SKHAYN-lek — de ogen (eyes) + schijnen (u39, to seem): 'as it seems to the eyes'. Signals that appearance and reality may differ. -e form: een ogenschijnlijke rust." },
      ],
    },
    {
      id: "nl-u108l4",
      unit: 108,
      lesson: 4,
      title: "Ordering an argument",
      cefr: "B2",
      dominantMode: "produce",
      canDo: "Lay out an argument step by step — in de eerste plaats, ten tweede, vervolgens, ten slotte — refer back with zoals gezegd and sum up with al met al.",
      items: [
        { id: "nl-u108l4-indeeersteplaats", type: "vocab", front: "in de eerste plaats", reading: "indeeersteplaats", meaning: "in the first place", example: { jp: "In de eerste plaats is het plan te duur, en in de tweede plaats heeft niemand erom gevraagd.", en: "In the first place the plan is too expensive, and in the second place nobody asked for it." }, accept: ["in the first place", "first of all", "first and foremost", "primarily"], drill: { jp: "In de eerste plaats ben ik moe", en: "In the first place I'm tired" }, hint: "in de AYR-ste PLAATS — de plaats = place. Inversion follows: In de eerste plaats IS het … Weightier than ten eerste (u29): it can also mean 'above all'." },
        { id: "nl-u108l4-tentweede", type: "vocab", front: "ten tweede", reading: "tentweede", meaning: "secondly", example: { jp: "Ten eerste is de wachttijd te lang, en ten tweede moet je de specialist zelf betalen.", en: "Firstly the waiting time is too long, and secondly you have to pay the specialist yourself." }, accept: ["secondly", "second of all", "in the second place"], drill: { jp: "Ten tweede is het te duur", en: "Secondly it is too expensive" }, hint: "ten TWAY-de — like ten eerste (u29); the third point is ten derde. Inversion follows: Ten tweede IS het …" },
        { id: "nl-u108l4-vervolgens", type: "vocab", front: "vervolgens", reading: "vervolgens", meaning: "subsequently (next step)", example: { jp: "Eerst vul je het formulier in, vervolgens stuur je het naar de gemeente, en daarna moet je zes weken wachten.", en: "First you fill in the form, next you send it to the council, and after that you have to wait six weeks." }, accept: ["subsequently", "thereupon", "after which", "next in turn"], drill: { jp: "Vervolgens ging hij naar huis", en: "Then he went home" }, hint: "ver-VOL-khens — from volgen (to follow). The next step in a sequence: eerst …, vervolgens …, ten slotte … Inversion follows." },
        { id: "nl-u108l4-tenslotte", type: "vocab", front: "ten slotte", reading: "tenslotte", meaning: "lastly (final point)", example: { jp: "Ten slotte wil ik nog iets zeggen over de kosten van het onderzoek.", en: "Lastly, I'd like to say something about the costs of the research." }, accept: ["lastly", "last of all", "as a final point", "in conclusion"], drill: { jp: "Ten slotte kwam de directeur aan het woord", en: "Finally the director got to speak" }, hint: "ten SLOT-te — TWO words: the last step or the last point. One word, tenslotte (u29), means 'after all'. Same sound; the spelling carries the difference. Inversion follows." },
        { id: "nl-u108l4-zoalsgezegd", type: "vocab", front: "zoals gezegd", reading: "zoalsgezegd", meaning: "as mentioned", example: { jp: "Zoals gezegd is de steekproef klein, dus we moeten onze conclusies niet te snel trekken.", en: "As mentioned, the sample is small, so we shouldn't draw our conclusions too quickly." }, accept: ["as mentioned", "as I said", "as stated", "as said before"], drill: { jp: "Zoals gezegd ben ik morgen vrij", en: "As I said I'm off tomorrow" }, hint: "ZOH-als khe-ZEKHT — zoals + the participle of zeggen. Points back to something said earlier. Inversion follows: Zoals gezegd BEN ik … Formal variant: zoals eerder vermeld." },
        { id: "nl-u108l4-almetal", type: "vocab", front: "al met al", reading: "almetal", meaning: "all in all", example: { jp: "Het weer was slecht en het hotel was duur, maar al met al hebben we een mooie week gehad.", en: "The weather was bad and the hotel was expensive, but all in all we had a lovely week." }, accept: ["all in all", "overall", "everything considered", "on balance"], drill: { jp: "Al met al was het een goed jaar", en: "All in all it was a good year" }, hint: "al met AL — 'all with all'. Sums up after weighing the pros and cons; inversion follows: Al met al WAS het … Close to kortom (u29), which cuts short rather than weighs up." },
      ],
    },
  ],
};
