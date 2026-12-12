// NL Unit 90 — Systemen en abstractie ("Systems and abstraction") — B2
// Slot u90: systems and their parts, how things work, structure and pattern,
// abstract thinking. het verband (u52), concreet (u62), de factor (u52), het principe
// (u58), het niveau (u53), de fase (u56) are already carded — used freely.
// Refills: het element, het geheel, bestaan uit, de schakel, de werking, de
// wisselwerking, het patroon, het model, de categorie, indelen, het concept,
// het aspect, complex, fundamenteel, het verschijnsel.
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT90 = {
  id: "nl-u90",
  lang: "nl",
  title: "Systemen en abstractie",
  order: 90,
  stage: "b2",
  lessons: [
    {
      id: "nl-u90l1",
      unit: 90,
      lesson: 1,
      title: "Systems and their parts",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Describe what a system is made of and how the parts make up a whole: Het systeem bestaat uit drie onderdelen.",
      items: [
        { id: "nl-u90l1-systeem", type: "vocab", front: "het systeem", reading: "hetsysteem", meaning: "system", example: { jp: "Het Nederlandse systeem van zorgverzekeringen is ingewikkeld, maar de meeste mensen begrijpen het na een paar jaar wel.", en: "The Dutch health-insurance system is complicated, but most people do understand it after a few years." }, accept: ["setup", "scheme", "arrangement (system)"], drill: { jp: "Het systeem werkt niet meer", en: "The system doesn't work any more" }, hint: "sis-TAYM, stress at the end — the y is an i. A het-word; plural systemen. Also a computer system: het systeem ligt eruit = the system is down." },
        { id: "nl-u90l1-onderdeel", type: "vocab", front: "het onderdeel", reading: "hetonderdeel", meaning: "part (component)", example: { jp: "Als één onderdeel van de machine kapot is, staat de hele fabriek stil.", en: "If one part of the machine is broken, the whole factory comes to a standstill." }, accept: ["component", "spare part", "section (of a whole)"], drill: { jp: "Het onderdeel kost twintig euro", en: "The part costs twenty euros" }, hint: "ON-der-deel. A het-word, like het deel (u50); plural onderdelen. A part that belongs to a bigger thing: a machine, a programme, an exam. Een onderdeel van = a part of." },
        { id: "nl-u90l1-element", type: "vocab", front: "het element", reading: "hetelement", meaning: "element", example: { jp: "Humor is een belangrijk element van zijn lessen, waardoor de studenten beter luisteren.", en: "Humour is an important element of his lessons, which makes the students listen better." }, accept: ["constituent", "building block", "basic part"], drill: { jp: "Het element water speelt hier mee", en: "The element of water plays a part here" }, hint: "ay-le-MENT, stress at the end. A het-word; plural elementen. Also the chemical elements and the weather: weer en wind, de elementen." },
        { id: "nl-u90l1-geheel", type: "vocab", front: "het geheel", reading: "hetgeheel", meaning: "whole (entity)", example: { jp: "Elk deel van het plan is goed, maar als geheel werkt het nog niet.", en: "Each part of the plan is good, but as a whole it doesn't work yet." }, accept: ["entirety", "totality", "the whole thing"], drill: { jp: "Het geheel is meer dan de delen", en: "The whole is more than the parts" }, hint: "khe-HAYL. A het-word; plural gehelen (rare). Als geheel = as a whole; in het geheel niet = not at all. As an adverb geheel means 'completely' — a formal helemaal." },
        { id: "nl-u90l1-bestaanuit", type: "vocab", front: "bestaan uit", reading: "bestaanuit", meaning: "to consist of", example: { jp: "Het team bestaat uit vijf mensen, die allemaal in een andere stad wonen.", en: "The team consists of five people, who all live in a different city." }, accept: ["be made up of", "comprise", "be composed of"], drill: { jp: "De groep zal bestaan uit tien studenten", en: "The group will consist of ten students" }, hint: "be-STAAN uit. bestaan (u74) = to exist; with uit = to consist of. Irregular: bestond, heeft bestaan. Not separable: het bestaat uit drie delen." },
        { id: "nl-u90l1-schakel", type: "vocab", front: "de schakel", reading: "deschakel", meaning: "link (in a chain)", example: { jp: "De markt is een belangrijke schakel tussen de boer en de klant, want daar komen ze elkaar tegen.", en: "The market is an important link between the farmer and the customer, because that's where they meet." }, accept: ["chain link", "connecting part", "missing link"], drill: { jp: "Wie is de schakel tussen die twee", en: "Who is the link between those two" }, hint: "SKHAA-kel — sch is s + throat ch. Plural: schakels. One ring of a chain, and figuratively anything that connects. De zwakke schakel = the weak link; de ontbrekende schakel = the missing link." },
      ],
    },
    {
      id: "nl-u90l2",
      unit: 90,
      lesson: 2,
      title: "How it works",
      cefr: "B2",
      dominantMode: "produce",
      canDo: "Explain how a process runs, what mechanism drives it and how its parts affect each other.",
      items: [
        { id: "nl-u90l2-proces", type: "vocab", front: "het proces", reading: "hetproces", meaning: "process", example: { jp: "Een taal leren is een langzaam proces, dus je moet niet boos worden als het niet meteen lukt.", en: "Learning a language is a slow process, so don't get angry if it doesn't work straight away." }, accept: ["procedure", "course of events", "trial (court case)"], drill: { jp: "Het proces duurt een paar weken", en: "The process takes a few weeks" }, hint: "pro-SES, stress at the end. A het-word; plural processen. Also a court case: een proces tegen iemand = a trial against someone." },
        { id: "nl-u90l2-mechanisme", type: "vocab", front: "het mechanisme", reading: "hetmechanisme", meaning: "mechanism", example: { jp: "Niemand begrijpt nog precies welk mechanisme ervoor zorgt dat we dromen.", en: "Nobody yet understands exactly which mechanism makes us dream." }, accept: ["workings", "machinery", "inner workings"], drill: { jp: "Het mechanisme is niet zo moeilijk", en: "The mechanism isn't that difficult" }, hint: "may-kha-NIS-me — the ch is the throat sound, not a k. A het-word; plural mechanismen. Used of machines, the body and society alike." },
        { id: "nl-u90l2-werking", type: "vocab", front: "de werking", reading: "dewerking", meaning: "functioning (operation)", example: { jp: "Laat de verkoper het eerst uitleggen, zodat je de werking van het apparaat begrijpt.", en: "Have the shop assistant explain it first, so that you understand how the device works." }, accept: ["mode of operation", "working", "action (how it works)"], drill: { jp: "De werking van het medicijn is bekend", en: "How the medicine works is known" }, hint: "WER-king. Plural: werkingen (rare). From werken (u3). In werking = in operation; buiten werking = out of order — you'll see that on lifts and machines." },
        { id: "nl-u90l2-functioneren", type: "vocab", front: "functioneren", reading: "functioneren", meaning: "to function", example: { jp: "Zonder genoeg slaap functioneer ik niet goed, dus ik ga vroeg naar bed.", en: "Without enough sleep I don't function well, so I go to bed early." }, accept: ["run properly", "be in working order", "work properly"], drill: { jp: "Het team moet beter functioneren", en: "The team has to function better" }, hint: "funk-syo-NAY-ren. Regular: functioneerde, heeft gefunctioneerd. Used of people as well as machines: hoe functioneer je op je werk? Het functioneringsgesprek is the yearly job-review talk." },
        { id: "nl-u90l2-wisselwerking", type: "vocab", front: "de wisselwerking", reading: "dewisselwerking", meaning: "interaction", example: { jp: "Er is een wisselwerking tussen stress en slaap: wie slecht slaapt, krijgt meer stress, en andersom.", en: "There's an interaction between stress and sleep: if you sleep badly you get more stress, and the other way round." }, accept: ["interplay", "mutual influence", "two-way effect"], drill: { jp: "De wisselwerking tussen die twee is groot", en: "The interplay between the two is big" }, hint: "WIS-sel-wer-king. Plural: wisselwerkingen. wisselen (to switch, exchange) + de werking: things working on each other, both ways." },
        { id: "nl-u90l2-samenhang", type: "vocab", front: "de samenhang", reading: "desamenhang", meaning: "coherence (connection)", example: { jp: "Je verhaal heeft goede ideeën, maar er is weinig samenhang tussen de delen.", en: "Your story has good ideas, but there's little coherence between the parts." }, accept: ["cohesion", "interconnection", "consistency"], drill: { jp: "Ik mis de samenhang in dit verhaal", en: "I miss the coherence in this story" }, hint: "SAA-men-hang. No plural in normal use. samen (together) + hangen: how the parts hang together. In samenhang met = in connection with." },
      ],
    },
    {
      id: "nl-u90l3",
      unit: 90,
      lesson: 3,
      title: "Structure and pattern",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Describe how something is organised, spot a pattern and sort things into categories.",
      items: [
        { id: "nl-u90l3-structuur", type: "vocab", front: "de structuur", reading: "destructuur", meaning: "structure", example: { jp: "Het bedrijf heeft een vlakke structuur: er zijn weinig bazen en iedereen mag zijn mening geven.", en: "The company has a flat structure: there are few bosses and everyone can give their opinion." }, accept: ["make-up", "construction", "layout"], drill: { jp: "De structuur van het verhaal is duidelijk", en: "The structure of the story is clear" }, hint: "struk-TUUR, stress at the end. Plural: structuren. Also routine: kinderen hebben structuur nodig = children need structure." },
        { id: "nl-u90l3-patroon", type: "vocab", front: "het patroon", reading: "hetpatroon", meaning: "pattern", example: { jp: "Als je je uitgaven een maand bijhoudt, zie je vaak een duidelijk patroon.", en: "If you keep track of your spending for a month, you often see a clear pattern." }, accept: ["regularity", "recurring design", "motif"], drill: { jp: "Ik zie het patroon nu ook", en: "I see the pattern now too" }, hint: "pa-TROHN, stress at the end. A het-word; plural patronen. Also a sewing pattern and the print on fabric." },
        { id: "nl-u90l3-model", type: "vocab", front: "het model", reading: "hetmodel", meaning: "model", example: { jp: "Met dit model kunnen we zien hoeveel mensen er volgend jaar de trein zullen nemen.", en: "With this model we can see how many people will take the train next year." }, accept: ["representation", "prototype", "mock-up"], drill: { jp: "Het model klopt niet met de werkelijkheid", en: "The model doesn't match reality" }, hint: "mo-DEL, stress at the end. A het-word; plural modellen. A theory, a scale copy, a product version (het nieuwste model) or a person on a catwalk." },
        { id: "nl-u90l3-kader", type: "vocab", front: "het kader", reading: "hetkader", meaning: "framework", example: { jp: "In het kader van het onderzoek hebben we honderd gezinnen gesproken.", en: "As part of the research we spoke to a hundred families." }, accept: ["frame", "frame of reference", "scope (framework)"], drill: { jp: "Het kader is nog niet duidelijk", en: "The framework isn't clear yet" }, hint: "KAA-der. A het-word; plural kaders. In het kader van = as part of (very common in official texts). Also a box in a newspaper and, for a party or a company, its core staff." },
        { id: "nl-u90l3-categorie", type: "vocab", front: "de categorie", reading: "decategorie", meaning: "category", example: { jp: "In welke categorie valt een tomaat eigenlijk: groente of fruit?", en: "What category does a tomato actually fall into: vegetable or fruit?" }, accept: ["type", "division", "bracket (category)"], drill: { jp: "Dit bericht hoort in de categorie werk", en: "This message belongs in the work category" }, hint: "ka-te-kho-REE, stress at the end. Plural: categorieën — the trema (u1) again. In een categorie vallen = to fall into a category." },
        { id: "nl-u90l3-indelen", type: "vocab", front: "indelen", reading: "indelen", meaning: "to divide up (classify)", example: { jp: "De leraar deelt de klas in groepjes in, zodat iedereen aan een eigen onderwerp kan werken.", en: "The teacher divides the class into small groups, so that everyone can work on their own topic." }, accept: ["classify", "categorise", "categorize", "break down (into parts)"], drill: { jp: "We moeten de dag goed indelen", en: "We have to plan the day well" }, hint: "IN-day-len. Separable: ik deel in, deelde in, heeft ingedeeld. delen (u38) + in. Also to plan your time: je dag indelen. De indeling = the layout (of a house)." },
      ],
    },
    {
      id: "nl-u90l4",
      unit: 90,
      lesson: 4,
      title: "Thinking in the abstract",
      cefr: "B2",
      dominantMode: "produce",
      canDo: "Talk about ideas rather than things: name a concept, an aspect of a problem and a phenomenon, and say how fundamental it is.",
      items: [
        { id: "nl-u90l4-abstract", type: "vocab", front: "abstract", reading: "abstract", meaning: "abstract (not concrete)", example: { jp: "Vrijheid is een abstract begrip, dus geef liever een concreet voorbeeld.", en: "Freedom is an abstract notion, so you'd better give a concrete example." }, accept: ["theoretical", "conceptual", "intangible"], drill: { jp: "Dat is me te abstract", en: "That's too abstract for me" }, hint: "ap-STRAKT — the b is said p. -e form abstracte. The opposite of concreet (u62). Abstracte kunst = abstract art." },
        { id: "nl-u90l4-concept", type: "vocab", front: "het concept", reading: "hetconcept", meaning: "concept", example: { jp: "Het concept van de winkel is duidelijk: je betaalt alleen voor wat je zelf meeneemt.", en: "The shop's concept is clear: you only pay for what you take with you." }, accept: ["notion", "conception", "draft (version)"], drill: { jp: "Ik stuur je het concept morgen", en: "I'll send you the draft tomorrow" }, hint: "kon-SEPT. A het-word; plural concepten. Watch the second sense: in an office het concept is a DRAFT — een conceptversie, de conceptbrief." },
        { id: "nl-u90l4-aspect", type: "vocab", front: "het aspect", reading: "hetaspect", meaning: "aspect", example: { jp: "Over dat aspect hebben we nog niet nagedacht, terwijl het misschien het belangrijkste is.", en: "We haven't thought about that aspect yet, while it may be the most important one." }, accept: ["facet", "particular angle", "angle (aspect)"], drill: { jp: "Je vergeet het aspect geld", en: "You're forgetting the money aspect" }, hint: "as-PEKT, stress at the end. A het-word; plural aspecten. Formal; in speech people often say de kant: de financiële kant." },
        { id: "nl-u90l4-complex", type: "vocab", front: "complex", reading: "complex", meaning: "complex (intricate)", example: { jp: "Het probleem is complexer dan het lijkt, omdat iedereen er iets anders van vindt.", en: "The problem is more complex than it seems, because everyone thinks something different about it." }, accept: ["intricate", "involved (many-sided)", "multi-layered"], drill: { jp: "De situatie is erg complex", en: "The situation is very complex" }, hint: "kom-PLEKS, stress at the end. -e form complexe. More formal than ingewikkeld (u60). As a het-noun: het complex = a building complex, or a hang-up." },
        { id: "nl-u90l4-fundamenteel", type: "vocab", front: "fundamenteel", reading: "fundamenteel", meaning: "fundamental", example: { jp: "Dit is geen klein verschil van mening, maar een fundamenteel probleem in hoe we samenwerken.", en: "This isn't a small difference of opinion, but a fundamental problem in how we work together." }, accept: ["underlying", "profound", "essential (basic)"], drill: { jp: "Er is iets fundamenteel mis", en: "Something is fundamentally wrong" }, hint: "fun-da-men-TAYL, stress at the end. -e form fundamentele (one e: the syllable is open). Also an adverb: fundamenteel anders = fundamentally different." },
        { id: "nl-u90l4-verschijnsel", type: "vocab", front: "het verschijnsel", reading: "hetverschijnsel", meaning: "phenomenon", example: { jp: "Dat kinderen steeds later het huis uit gaan, is een verschijnsel dat je in heel Europa ziet.", en: "Children leaving home later and later is a phenomenon you see all over Europe." }, accept: ["manifestation", "observable event", "occurrence"], drill: { jp: "Het verschijnsel is niet nieuw", en: "The phenomenon isn't new" }, hint: "ver-SKHAYN-sel. A het-word; plural verschijnselen or verschijnsels. From verschijnen, to appear: something that shows itself. Also a symptom: de verschijnselen van griep." },
      ],
    },
  ],
};
