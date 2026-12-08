// NL Unit 51 — Mening en instemming ("Opinion and agreement") — B1
// Slot u51, first B1 unit: giving an opinion, agreeing and disagreeing, for and against.
// vinden (u14), volgens (u29) and de reden (u36) are already carded — used freely here.
// het argument is B2's, so the refills are de stelling, gelijk hebben, terecht, de onzin,
// het voordeel/nadeel, de discussie, bespreken, reageren/de reactie, de kritiek, redelijk.
// eens is carded here (owned) as a word of its own; het eens zijn is the idiom built on it.
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT51 = {
  id: "nl-u51",
  lang: "nl",
  title: "Mening en instemming",
  order: 51,
  stage: "b1",
  lessons: [
    {
      id: "nl-u51l1",
      unit: 51,
      lesson: 1,
      title: "Giving your opinion",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Give and explain your own opinion and name someone else's position: Mijn mening is dat… Ik begrijp het standpunt van Noor.",
      items: [
        { id: "nl-u51l1-mening", type: "vocab", front: "de mening", reading: "demening", meaning: "opinion", example: { jp: "Mijn mening is dat de gemeente meer geld aan de bibliotheek moet geven.", en: "My opinion is that the council should give more money to the library." }, accept: ["view", "what you think", "point of view"], drill: { jp: "Ik deel de mening van Bram", en: "I share Bram's opinion" }, hint: "MAY-ning. Plural: meningen. Van mening zijn = to be of the opinion: ik ben van mening dat… Naar mijn mening = in my opinion (formal); in speech people say volgens mij or ik vind." },
        { id: "nl-u51l1-standpunt", type: "vocab", front: "het standpunt", reading: "hetstandpunt", meaning: "position (stance)", example: { jp: "Het standpunt van de partij is duidelijk, maar ik ben het er niet mee eens.", en: "The party's position is clear, but I don't agree with it." }, accept: ["standpoint", "stance", "position on something"], drill: { jp: "Ik begrijp het standpunt van Noor", en: "I understand Noor's position" }, hint: "STANT-punt. A het-word; plural standpunten. Literally 'stand-point'. Een standpunt innemen = to take a position." },
        { id: "nl-u51l1-opvatting", type: "vocab", front: "de opvatting", reading: "deopvatting", meaning: "view (belief)", example: { jp: "Mijn ouders hebben andere opvattingen over werk dan ik, omdat zij in een andere tijd jong waren.", en: "My parents have different views on work than I do, because they were young in a different time." }, accept: ["belief", "outlook", "conception"], drill: { jp: "De opvatting over geld verandert langzaam", en: "The view of money is changing slowly" }, hint: "OP-vat-ting. Plural: opvattingen. From opvatten = to take (something) a certain way. Deeper than een mening: a whole way of seeing something." },
        { id: "nl-u51l1-persoonlijk", type: "vocab", front: "persoonlijk", reading: "persoonlijk", meaning: "personal (personally)", example: { jp: "Persoonlijk vind ik het een goed idee, maar ik begrijp waarom jij het anders ziet.", en: "Personally I think it's a good idea, but I understand why you see it differently." }, accept: ["personally", "in person", "for my part"], drill: { jp: "Neem het niet persoonlijk", en: "Don't take it personally" }, hint: "per-SOHN-luk — the -lijk ending is said '-luk'. Adjective and adverb in one: een persoonlijke vraag (-e form); persoonlijk vind ik… = personally, I think…" },
        { id: "nl-u51l1-beweren", type: "vocab", front: "beweren", reading: "beweren", meaning: "to claim (assert)", example: { jp: "Daan beweert dat hij nooit te laat komt, maar dat is echt niet waar.", en: "Daan claims he's never late, but that's really not true." }, accept: ["claim", "assert", "maintain"], drill: { jp: "Dat wil ik niet beweren", en: "I wouldn't want to claim that" }, hint: "be-WAY-ren. beweerde, heeft beweerd. Stronger than zeggen: you say it is true and others may doubt it. Een bewering = a claim." },
        { id: "nl-u51l1-stelling", type: "vocab", front: "de stelling", reading: "destelling", meaning: "statement (for debate)", example: { jp: "De leraar geeft een stelling, en daarna zegt iedereen of hij voor of tegen is.", en: "The teacher gives a statement, and then everyone says whether they're for or against." }, accept: ["thesis", "proposition", "motion (debate)"], drill: { jp: "Ik ben het eens met de stelling", en: "I agree with the statement" }, hint: "STEL-ling. Plural: stellingen. A statement to argue about, as in a Dutch debate class; also a point in a thesis. Related verb: stellen = to put, to state." },
      ],
    },
    {
      id: "nl-u51l2",
      unit: 51,
      lesson: 2,
      title: "Agreeing and disagreeing",
      cefr: "B1",
      dominantMode: "produce",
      canDo: "Say that you agree or disagree with someone, that they are right, or that something is nonsense: Ik ben het met je eens. Je hebt gelijk.",
      items: [
        { id: "nl-u51l2-heteenszijn", type: "vocab", front: "het eens zijn", reading: "heteenszijn", meaning: "to agree", example: { jp: "Ik ben het met je eens dat de trein te duur is, maar de bus is ook niet goedkoop.", en: "I agree with you that the train is too expensive, but the bus isn't cheap either." }, accept: ["be in agreement", "see eye to eye", "concur"], drill: { jp: "Ik denk dat we het eens zijn", en: "I think we agree" }, hint: "het AYNS zijn. Always with het: ik ben het met je eens = I agree with you — met goes before the person. Not akkoord (u48), which is 'OK, deal'." },
        { id: "nl-u51l2-hetoneenszijn", type: "vocab", front: "het oneens zijn", reading: "hetoneenszijn", meaning: "to disagree", example: { jp: "Mijn zus en ik zijn het vaak oneens, maar na een uur praten we gewoon weer.", en: "My sister and I often disagree, but after an hour we're just talking again." }, accept: ["not agree", "be in disagreement", "differ in opinion"], drill: { jp: "Ik weet dat jullie het oneens zijn", en: "I know you disagree" }, hint: "het ON-ayns zijn. The mirror of het eens zijn. Ik ben het niet met je eens and ik ben het oneens met je mean the same; the first is more common in speech." },
        { id: "nl-u51l2-eens", type: "vocab", front: "eens", reading: "eens", meaning: "once (some time)", example: { jp: "Als je eens tijd hebt, moet je dat boek lezen, want het is echt spannend.", en: "If you ever have time, you should read that book, because it's really exciting." }, accept: ["sometime", "one day", "just (softener)"], drill: { jp: "Kijk eens naar deze foto", en: "Just have a look at this photo" }, hint: "AYNS. Three uses: once (er was eens = once upon a time), some time (kom eens langs = come by some time) and a softener after a command (kijk eens = just have a look). The same word sits in het eens zijn." },
        { id: "nl-u51l2-gelijkhebben", type: "vocab", front: "gelijk hebben", reading: "gelijkhebben", meaning: "to be right", example: { jp: "Je had gelijk: als we eerder waren vertrokken, hadden we de trein niet gemist.", en: "You were right: if we'd left earlier, we wouldn't have missed the train." }, accept: ["be correct", "have a point", "be in the right"], drill: { jp: "Je kunt niet altijd gelijk hebben", en: "You can't always be right" }, hint: "ghe-LAYK hebben. Dutch HAS right instead of BEING right: jij hebt gelijk. A different use from gelijk = level (u44). The opposite: ongelijk hebben = to be wrong." },
        { id: "nl-u51l2-terecht", type: "vocab", front: "terecht", reading: "terecht", meaning: "rightly (justified)", example: { jp: "De klanten zijn terecht boos, want ze hebben twee weken op hun pakketje gewacht.", en: "The customers are rightly angry, because they've waited two weeks for their parcel." }, accept: ["justified", "with good reason", "justly"], drill: { jp: "Die kritiek is terecht", en: "That criticism is justified" }, hint: "te-REKHT, throat ch. Adjective and adverb: een terechte vraag (-e form). Also 'found again': mijn sleutel is terecht = my key has turned up." },
        { id: "nl-u51l2-onzin", type: "vocab", front: "de onzin", reading: "deonzin", meaning: "nonsense", example: { jp: "Volgens Joost is het klimaat niet aan het veranderen, maar dat is natuurlijk onzin.", en: "According to Joost the climate isn't changing, but that's nonsense, of course." }, accept: ["rubbish", "garbage", "rot"], drill: { jp: "Ik heb genoeg van de onzin", en: "I've had enough of the nonsense" }, hint: "ON-zin. on- (un-) + de zin (sense, u36). Uncountable. Onzin! on its own = Rubbish! Kletskoek is a jokey synonym." },
      ],
    },
    {
      id: "nl-u51l3",
      unit: 51,
      lesson: 3,
      title: "For and against",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Say who is for or against a plan, weigh its pros and cons, and try to win someone over: Het voordeel is… Het nadeel is…",
      items: [
        { id: "nl-u51l3-tegenzijn", type: "vocab", front: "tegen zijn", reading: "tegenzijn", meaning: "to be against", example: { jp: "Veel inwoners zijn tegen het plan, omdat er dan een park verdwijnt.", en: "Many residents are against the plan, because a park would then disappear." }, accept: ["oppose", "be opposed", "object to"], drill: { jp: "Ik weet dat veel mensen tegen zijn", en: "I know that many people are against it" }, hint: "TAY-ghen zijn. Ergens tegen zijn = to be against something; the opposite is ergens voor zijn. Ik ben ertegen = I'm against it." },
        { id: "nl-u51l3-voorstander", type: "vocab", front: "de voorstander", reading: "devoorstander", meaning: "supporter (someone in favour)", example: { jp: "Mijn moeder is een grote voorstander van de fiets, omdat het gezond is en niets kost.", en: "My mother is a big supporter of the bike, because it's healthy and costs nothing." }, accept: ["advocate", "proponent", "backer", "supporter (someone in favor)"], drill: { jp: "De voorstander van het plan spreekt eerst", en: "The supporter of the plan speaks first" }, hint: "VOHR-stan-der. Plural: voorstanders. Voorstander van iets = in favour of something — the person who stands 'for' (voor) it." },
        { id: "nl-u51l3-tegenstander", type: "vocab", front: "de tegenstander", reading: "detegenstander", meaning: "opponent", example: { jp: "De tegenstanders van het plan zeggen dat het te duur is, maar ze hebben geen beter idee.", en: "The opponents of the plan say it's too expensive, but they don't have a better idea." }, accept: ["adversary", "rival", "opposing side"], drill: { jp: "De tegenstander speelt vandaag heel sterk", en: "The opponent is playing very strongly today" }, hint: "TAY-ghen-stan-der. Plural: tegenstanders. Both the other side in sport and someone against an idea." },
        { id: "nl-u51l3-voordeel", type: "vocab", front: "het voordeel", reading: "hetvoordeel", meaning: "advantage", example: { jp: "Het voordeel van thuis werken is dat je geen tijd in de file verliest.", en: "The advantage of working from home is that you don't lose time in traffic jams." }, accept: ["benefit", "plus", "upside"], drill: { jp: "Het voordeel van de trein is duidelijk", en: "The advantage of the train is clear" }, hint: "VOHR-dayl. A het-word; plural voordelen. Literally 'fore-part'. In het voordeel van = in favour of. Voordelig = good value." },
        { id: "nl-u51l3-nadeel", type: "vocab", front: "het nadeel", reading: "hetnadeel", meaning: "disadvantage", example: { jp: "Een nadeel van een grote stad is dat je bijna nooit een rustige plek vindt.", en: "A disadvantage of a big city is that you hardly ever find a quiet spot." }, accept: ["downside", "drawback", "minus"], drill: { jp: "Het nadeel is de hoge prijs", en: "The downside is the high price" }, hint: "NAA-dayl. A het-word; plural nadelen. Voordelen en nadelen = pros and cons. Nadelig = harmful." },
        { id: "nl-u51l3-overtuigen", type: "vocab", front: "overtuigen", reading: "overtuigen", meaning: "to convince", example: { jp: "Bram heeft me overtuigd dat de trein beter is, omdat je onderweg kunt lezen.", en: "Bram has convinced me that the train is better, because you can read on the way." }, accept: ["persuade", "win over", "talk into"], drill: { jp: "Hij probeert de klant te overtuigen", en: "He's trying to convince the customer" }, hint: "o-ver-TUY-ghen, with the ui of u1. Not separable: ik overtuig, overtuigde, heeft overtuigd. Overtuigd = convinced: ik ben er niet van overtuigd = I'm not convinced." },
      ],
    },
    {
      id: "nl-u51l4",
      unit: 51,
      lesson: 4,
      title: "Talking it through",
      cefr: "B1",
      dominantMode: "recognize",
      canDo: "Take part in a discussion: talk a point over, react to what others say and judge whether criticism is reasonable.",
      items: [
        { id: "nl-u51l4-discussie", type: "vocab", front: "de discussie", reading: "dediscussie", meaning: "discussion (debate)", example: { jp: "Na de film hadden we een lange discussie over de vraag of het verhaal echt kon gebeuren.", en: "After the film we had a long discussion about whether the story could really happen." }, accept: ["debate", "discussion", "exchange of views"], drill: { jp: "De discussie duurt al twee uur", en: "The discussion has been going on for two hours" }, hint: "dis-KUS-see. Plural: discussies. Unlike English, a discussie is often a real argument, with disagreement: geen discussie! = no arguing!" },
        { id: "nl-u51l4-bespreken", type: "vocab", front: "bespreken", reading: "bespreken", meaning: "to discuss (talk over)", example: { jp: "Laten we het morgen in de vergadering bespreken, want nu is er te weinig tijd.", en: "Let's discuss it tomorrow in the meeting, because there's too little time now." }, accept: ["talk over", "talk about", "go over"], drill: { jp: "We moeten het plan nog bespreken", en: "We still have to discuss the plan" }, hint: "be-SPRAY-ken. Not separable: ik bespreek, besprak, heeft besproken. Takes a direct object — iets bespreken, no 'over'. Also: to book (a table, a seat)." },
        { id: "nl-u51l4-reageren", type: "vocab", front: "reageren", reading: "reageren", meaning: "to react (respond)", example: { jp: "Toen ik mijn mening gaf, reageerde mijn baas rustig, hoewel hij het niet met me eens was.", en: "When I gave my opinion, my boss reacted calmly, although he didn't agree with me." }, accept: ["respond", "reply", "answer back"], drill: { jp: "Hoe reageren jouw ouders op het nieuws", en: "How are your parents reacting to the news" }, hint: "ray-aa-GHAY-ren. reageerde, heeft gereageerd. Reageren op iets = to react to something (op, not 'to'). Also: to reply to a message or a post." },
        { id: "nl-u51l4-reactie", type: "vocab", front: "de reactie", reading: "dereactie", meaning: "reaction (response)", example: { jp: "Ik heb de gemeente een e-mail gestuurd, maar ik heb nog geen reactie gekregen.", en: "I sent the council an email, but I haven't had a response yet." }, accept: ["response", "reply", "feedback"], drill: { jp: "De reactie van mijn moeder was grappig", en: "My mother's reaction was funny" }, hint: "ray-AK-see — -tie is said 'see' or 'tsee'. Plural: reacties. Also the comments under an online article: de reacties lezen." },
        { id: "nl-u51l4-kritiek", type: "vocab", front: "de kritiek", reading: "dekritiek", meaning: "criticism", example: { jp: "Er was veel kritiek op het restaurant, maar ik vond het eten prima.", en: "There was a lot of criticism of the restaurant, but I thought the food was fine." }, accept: ["critique", "censure", "negative feedback"], drill: { jp: "De kritiek van de leraar was eerlijk", en: "The teacher's criticism was fair" }, hint: "kree-TEEK, stress at the end. Uncountable in this sense. Kritiek op iets = criticism of something (op!). Kritisch = critical." },
        { id: "nl-u51l4-redelijk", type: "vocab", front: "redelijk", reading: "redelijk", meaning: "reasonable", example: { jp: "De prijs is redelijk, omdat alles met de hand is gemaakt.", en: "The price is reasonable, because everything is made by hand." }, accept: ["fair", "sensible", "decent"], drill: { jp: "Dat is een redelijk voorstel", en: "That's a reasonable proposal" }, hint: "RAY-de-luk. From de rede (reason). -e form: een redelijke vraag — but een redelijk voorstel, because voorstel is a het-word. As an adverb it means 'fairly': redelijk goed." },
      ],
    },
  ],
};
