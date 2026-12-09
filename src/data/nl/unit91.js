// NL Unit 91 — Mate en nuance ("Degree and nuance") — B2
// Slot u91: small amounts and rough figures, strong degree, partly/mostly, extent.
// enigszins, nogal, behoorlijk, tamelijk, nauwelijks, hoogstens, minstens (u53/u73)
// are already carded — used freely, and every gloss here is kept apart from theirs.
// Refills: amper, slechts, ruim, lang niet, enorm, flink, volstrekt, dermate,
// voornamelijk, overwegend, zo goed als, volledig, voldoende, ruimschoots, des te.
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT91 = {
  id: "nl-u91",
  lang: "nl",
  title: "Mate en nuance",
  order: 91,
  stage: "b2",
  lessons: [
    {
      id: "nl-u91l1",
      unit: 91,
      lesson: 1,
      title: "A little, barely, well over",
      cefr: "B2",
      dominantMode: "recognize",
      canDo: "Shade an amount up or down: barely, merely, well over, not nearly — Het was lang niet zo duur als ik dacht.",
      items: [
        { id: "nl-u91l1-ietwat", type: "vocab", front: "ietwat", reading: "ietwat", meaning: "slightly (a tad)", example: { jp: "De film was ietwat lang, maar het verhaal was zo goed dat niemand zich verveelde.", en: "The film was a tad long, but the story was so good that nobody got bored." }, accept: ["a tad", "mildly", "marginally"], drill: { jp: "Ik ben vandaag ietwat moe", en: "I'm slightly tired today" }, hint: "IET-wat. Formal and a little old-fashioned; in speech people say een beetje or enigszins (u53). Only before an adjective or adverb: ietwat vreemd." },
        { id: "nl-u91l1-relatief", type: "vocab", front: "relatief", reading: "relatief", meaning: "relatively", example: { jp: "Huizen zijn hier relatief goedkoop, als je ze vergelijkt met de prijzen in Amsterdam.", en: "Houses are relatively cheap here, if you compare them with the prices in Amsterdam." }, accept: ["comparatively", "relative", "in relative terms"], drill: { jp: "Het was relatief rustig op straat", en: "It was relatively quiet in the street" }, hint: "ray-la-TEEF, stress at the end. Also an adjective: -e form relatieve, the f turning to v. Alles is relatief = it's all relative." },
        { id: "nl-u91l1-amper", type: "vocab", front: "amper", reading: "amper", meaning: "barely (scarcely)", example: { jp: "Ik heb vannacht amper geslapen, omdat de buren tot drie uur feest hadden.", en: "I barely slept last night, because the neighbours had a party until three o'clock." }, accept: ["scarcely", "only barely", "hardly at all"], drill: { jp: "We hadden amper tijd om te eten", en: "We barely had time to eat" }, hint: "AM-per. Spoken and slightly informal; nauwelijks (u53) means much the same and is more neutral. Before a number: amper twee jaar = barely two years." },
        { id: "nl-u91l1-slechts", type: "vocab", front: "slechts", reading: "slechts", meaning: "merely (only)", example: { jp: "Slechts tien procent van de studenten haalde het examen in één keer, terwijl dat vorig jaar nog de helft was.", en: "Only ten per cent of the students passed the exam first time, while last year it was still half." }, accept: ["only (formal)", "no more than", "a mere"], drill: { jp: "Het kaartje kost slechts vijf euro", en: "The ticket costs only five euros" }, hint: "SLEKHTS. Formal; in speech people say maar or alleen. Not slecht (bad, u22): the -s turns it into 'only'." },
        { id: "nl-u91l1-ruim", type: "vocab", front: "ruim", reading: "ruim", meaning: "spacious (also: well over)", example: { jp: "Het nieuwe huis is veel ruimer dan ons oude, en het station is op ruim tien minuten lopen.", en: "The new house is much roomier than our old one, and the station is a good ten minutes' walk away." }, accept: ["roomy", "well over", "ample"], drill: { jp: "De kamer is licht en ruim", en: "The room is light and spacious" }, hint: "RUIM, the ui of u1. -e form ruime. Two uses: spacious (een ruim huis) and, before a number, 'well over': ruim honderd mensen. Opruimen (to tidy up) is built on it." },
        { id: "nl-u91l1-langniet", type: "vocab", front: "lang niet", reading: "langniet", meaning: "far from (not nearly)", example: { jp: "Het examen was lang niet zo moeilijk als ik dacht, dus ik had me minder zorgen hoeven maken.", en: "The exam was nowhere near as hard as I thought, so I needn't have worried so much." }, accept: ["not nearly", "nowhere near", "by no means"], drill: { jp: "Dat is lang niet slecht", en: "That's not bad at all" }, hint: "lang NEET. Literally 'long not'. Lang niet zo… als = not nearly as… as. Lang niet slecht! = not bad at all — a typically Dutch understatement for 'good'." },
      ],
    },
    {
      id: "nl-u91l2",
      unit: 91,
      lesson: 2,
      title: "Very much so",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Turn the degree up in formal and spoken Dutch: uiterst, aanzienlijk, enorm, flink, volstrekt, dermate … dat.",
      items: [
        { id: "nl-u91l2-uiterst", type: "vocab", front: "uiterst", reading: "uiterst", meaning: "extremely", example: { jp: "De situatie is uiterst gevaarlijk, dus de politie vraagt iedereen binnen te blijven.", en: "The situation is extremely dangerous, so the police are asking everyone to stay indoors." }, accept: ["exceedingly", "highly (extremely)", "utmost"], drill: { jp: "Hij was uiterst beleefd tegen ons", en: "He was extremely polite to us" }, hint: "UI-terst. Formal 'extremely' before an adjective: uiterst belangrijk. As an adjective: de uiterste datum = the final deadline; je uiterste best doen = to do your very best." },
        { id: "nl-u91l2-aanzienlijk", type: "vocab", front: "aanzienlijk", reading: "aanzienlijk", meaning: "considerable (significant)", example: { jp: "Het project is aanzienlijk duurder geworden dan gepland, waardoor de gemeente nu moet bezuinigen.", en: "The project has become considerably more expensive than planned, which means the council now has to cut back." }, accept: ["significant", "substantial", "sizeable", "sizable"], drill: { jp: "Het verschil is aanzienlijk", en: "The difference is considerable" }, hint: "aan-ZEEN-luk. -e form aanzienlijke. From aanzien (to look at): big enough to be noticed. Formal; behoorlijk (u53) is the everyday word." },
        { id: "nl-u91l2-enorm", type: "vocab", front: "enorm", reading: "enorm", meaning: "enormous (huge)", example: { jp: "Er stond een enorme rij voor het museum, dus we zijn maar een kopje koffie gaan drinken.", en: "There was a huge queue outside the museum, so we went for a cup of coffee instead." }, accept: ["immense", "tremendous", "vast"], drill: { jp: "Het verschil was enorm", en: "The difference was enormous" }, hint: "ay-NORM, stress at the end. -e form enorme. In speech also an adverb meaning 'really': enorm leuk, enorm druk." },
        { id: "nl-u91l2-flink", type: "vocab", front: "flink", reading: "flink", meaning: "hefty (a good deal)", example: { jp: "Het is flink gaan regenen, dus we nemen de bus in plaats van de fiets.", en: "It's started raining hard, so we're taking the bus instead of the bike." }, accept: ["quite a bit", "good-sized", "a good amount"], drill: { jp: "Dat is een flink stuk lopen", en: "That's quite a long walk" }, hint: "FLINK. -e form flinke: een flinke wandeling. As an adverb: flink duurder = a lot more expensive. Said to a child it means brave: wat flink van je!" },
        { id: "nl-u91l2-volstrekt", type: "vocab", front: "volstrekt", reading: "volstrekt", meaning: "utterly (absolutely)", example: { jp: "Wat hij over mij zegt, is volstrekt onjuist, en dat kan ik ook bewijzen.", en: "What he says about me is utterly untrue, and I can prove it too." }, accept: ["absolutely", "totally", "wholly"], drill: { jp: "Dat is volstrekt niet waar", en: "That is absolutely not true" }, hint: "vol-STREKT. Formal, and mostly before negative words: volstrekt onjuist, volstrekt niet. In speech: helemaal (u12)." },
        { id: "nl-u91l2-dermate", type: "vocab", front: "dermate", reading: "dermate", meaning: "to such a degree", example: { jp: "Het onderzoek was dermate slecht dat niemand de conclusie nog geloofde.", en: "The research was so poor that nobody believed the conclusion any more." }, accept: ["so much (that)", "to such an extent", "so very"], drill: { jp: "Het regende dermate hard dat we bleven", en: "It rained so hard that we stayed" }, hint: "der-MAA-te. Formal: dermate … dat = so … that, always followed by a dat-clause. In speech people simply say zo … dat." },
      ],
    },
    {
      id: "nl-u91l3",
      unit: 91,
      lesson: 3,
      title: "Partly, mostly, nearly",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Say how much of something holds: partly, largely, mainly, predominantly, virtually or as good as.",
      items: [
        { id: "nl-u91l3-deels", type: "vocab", front: "deels", reading: "deels", meaning: "partly", example: { jp: "Het probleem komt deels door het weer en deels door een slechte planning.", en: "The problem is partly down to the weather and partly to bad planning." }, accept: ["in part", "partially", "to some degree (partly)"], drill: { jp: "Dat is maar deels waar", en: "That's only partly true" }, hint: "DAYLS. het deel (u50) + -s. Often in pairs: deels… deels… = partly… partly… Gedeeltelijk means the same and is more formal." },
        { id: "nl-u91l3-grotendeels", type: "vocab", front: "grotendeels", reading: "grotendeels", meaning: "largely (for the most part)", example: { jp: "Het werk is grotendeels klaar, maar we moeten de keuken nog schilderen.", en: "The work is largely finished, but we still have to paint the kitchen." }, accept: ["mostly", "for the most part", "in large part"], drill: { jp: "Ik ben het grotendeels met je eens", en: "I largely agree with you" }, hint: "GROH-ten-dayls. groot + deel + -s: for the greater part. Ik ben het grotendeels met je eens = I largely agree with you." },
        { id: "nl-u91l3-voornamelijk", type: "vocab", front: "voornamelijk", reading: "voornamelijk", meaning: "mainly (chiefly)", example: { jp: "In deze buurt wonen voornamelijk studenten, dus het is er 's avonds best druk.", en: "Mainly students live in this neighbourhood, so it's quite busy in the evenings." }, accept: ["chiefly", "primarily", "principally"], drill: { jp: "Ik eet voornamelijk groente", en: "I mainly eat vegetables" }, hint: "vohr-NAA-me-luk. Formal; in speech: vooral (u53). An adverb only — no -e form." },
        { id: "nl-u91l3-overwegend", type: "vocab", front: "overwegend", reading: "overwegend", meaning: "predominantly", example: { jp: "Morgen is het overwegend droog, maar in het zuiden kan het in de middag gaan regenen.", en: "Tomorrow will be mainly dry, but in the south it may start raining in the afternoon." }, accept: ["mostly (on balance)", "by and large", "preponderantly"], drill: { jp: "Het publiek was overwegend tevreden", en: "The audience was predominantly satisfied" }, hint: "o-ver-WAY-ghent. Literally 'outweighing'. The weather-forecast word: overwegend droog, overwegend bewolkt." },
        { id: "nl-u91l3-vrijwel", type: "vocab", front: "vrijwel", reading: "vrijwel", meaning: "virtually (practically)", example: { jp: "Vrijwel iedereen in Nederland heeft een fiets, maar lang niet iedereen gebruikt hem elke dag.", en: "Virtually everyone in the Netherlands has a bike, but far from everyone uses it every day." }, accept: ["practically", "all but", "nearly (practically)"], drill: { jp: "Vrijwel niemand wist het", en: "Hardly anyone knew" }, hint: "VRAY-wel. vrij + wel. Vrijwel altijd = nearly always; vrijwel niemand = hardly anyone. A bit more formal than bijna (u50)." },
        { id: "nl-u91l3-zogoedals", type: "vocab", front: "zo goed als", reading: "zogoedals", meaning: "as good as (nearly)", example: { jp: "Het huis is zo goed als verkocht: we wachten alleen nog op de handtekening.", en: "The house is as good as sold: we're only waiting for the signature." }, accept: ["pretty much", "just about", "well-nigh"], drill: { jp: "Mijn fiets is zo goed als nieuw", en: "My bike is as good as new" }, hint: "zo GHOOT als. Three words, one meaning: nearly, as good as. Zo goed als nieuw = as good as new; zo goed als klaar = just about done." },
      ],
    },
    {
      id: "nl-u91l4",
      unit: 91,
      lesson: 4,
      title: "To what extent",
      cefr: "B2",
      dominantMode: "produce",
      canDo: "Ask and say to what extent something is true, and whether it is complete, enough or more than enough: In hoeverre klopt dat?",
      items: [
        { id: "nl-u91l4-mate", type: "vocab", front: "de mate", reading: "demate", meaning: "degree (extent)", example: { jp: "De mate waarin je stress hebt, hangt ook af van hoeveel je slaapt.", en: "The degree to which you feel stress also depends on how much you sleep." }, accept: ["intensity (degree)", "proportion (degree)", "how far (extent)"], drill: { jp: "Het hangt af van de mate van stress", en: "It depends on the level of stress" }, hint: "de MAA-te. No plural here. Almost always in fixed phrases: in grote mate (to a large extent), in zekere mate (to some extent), de mate waarin (the extent to which). Not de maat (size)." },
        { id: "nl-u91l4-inhoeverre", type: "vocab", front: "in hoeverre", reading: "inhoeverre", meaning: "to what extent", example: { jp: "Het is nog niet duidelijk in hoeverre de nieuwe regels echt helpen.", en: "It isn't clear yet to what extent the new rules really help." }, accept: ["how far", "to what degree", "in what measure"], drill: { jp: "Ik weet niet in hoeverre dat klopt", en: "I don't know to what extent that's right" }, hint: "in hoo-VER-re. Opens an indirect question, so the verb goes to the end: in hoeverre dat klopt. Formal; in speech: hoe ver or hoeveel." },
        { id: "nl-u91l4-volledig", type: "vocab", front: "volledig", reading: "volledig", meaning: "complete (full)", example: { jp: "Na een maand rust was ze volledig beter, en nu sport ze weer drie keer per week.", en: "After a month's rest she had fully recovered, and now she does sport three times a week again." }, accept: ["entire", "fully", "in full"], drill: { jp: "Het formulier is nog niet volledig", en: "The form isn't complete yet" }, hint: "vol-LAY-dukh. -e form volledige: een volledige baan = a full-time job. As an adverb: volledig mee eens = completely agree. More formal than helemaal (u12)." },
        { id: "nl-u91l4-voldoende", type: "vocab", front: "voldoende", reading: "voldoende", meaning: "sufficient", example: { jp: "Er is voldoende eten voor iedereen, dus neem nog wat.", en: "There's enough food for everyone, so have some more." }, accept: ["adequate", "satisfactory", "pass mark"], drill: { jp: "Ik heb een voldoende voor Engels", en: "I got a pass in English" }, hint: "vol-DOEN-de. A formal genoeg (u18). At Dutch schools een voldoende is a pass mark — 6 or higher out of 10; een onvoldoende is a fail." },
        { id: "nl-u91l4-ruimschoots", type: "vocab", front: "ruimschoots", reading: "ruimschoots", meaning: "amply (by a wide margin)", example: { jp: "We waren ruimschoots op tijd, dus we hebben nog rustig koffie gedronken.", en: "We were in plenty of time, so we had a coffee at our leisure." }, accept: ["by a wide margin", "with room to spare", "more than enough"], drill: { jp: "Er is ruimschoots genoeg plek", en: "There's more than enough room" }, hint: "RUIM-skhoots. Built on ruim (this unit): with plenty to spare. Ruimschoots op tijd, ruimschoots voldoende." },
        { id: "nl-u91l4-deste", type: "vocab", front: "des te", reading: "deste", meaning: "all the (more, better)", example: { jp: "Hoe meer je oefent, des te makkelijker het wordt.", en: "The more you practise, the easier it gets." }, accept: ["so much the", "all the more", "all the better"], drill: { jp: "Als het lukt is dat des te beter", en: "If it works, all the better" }, hint: "DES te. An old genitive that survives in hoe…, des te…: the more…, the more… In speech often hoe…, hoe…: hoe eerder, hoe beter. Des te beter! = all the better!" },
      ],
    },
  ],
};
