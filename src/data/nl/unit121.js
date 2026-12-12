// NL Unit 121 — Taal en communicatie ("Language and communication") — B2
// Slot u121: sayings and figurative language, phrasing things precisely, living
// with more than one language, getting a message across.
// Already carded and used freely: de betekenis (u58), vertalen (u38), de vertaling
// (u71), het misverstand (u60), de toon (u72), uitleggen (u13), de luisteraar (u64).
// Refills: het gezegde, letterlijk, figuurlijk, de beeldspraak, de woordkeus,
// dubbelzinnig, de grammatica, meertalig, vloeiend, de woordenschat, de tolk,
// communiceren, overbrengen, de lichaamstaal, onderbreken, de spreker, het gebaar.
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT121 = {
  id: "nl-u121",
  lang: "nl",
  title: "Taal en communicatie",
  order: 121,
  stage: "b2",
  lessons: [
    {
      id: "nl-u121l1",
      unit: 121,
      lesson: 1,
      title: "Sayings and figurative language",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Recognise a saying or a figurative expression and say whether something is meant literally or figuratively.",
      items: [
        { id: "nl-u121l1-uitdrukking", type: "vocab", front: "de uitdrukking", reading: "deuitdrukking", meaning: "expression (phrase)", example: { jp: "Als je een uitdrukking letterlijk vertaalt, begrijpt bijna niemand wat je bedoelt.", en: "If you translate an expression literally, almost nobody understands what you mean." }, accept: ["phrase", "idiom", "turn of phrase"], drill: { jp: "Ik ken de uitdrukking niet", en: "I don't know the expression" }, hint: "UYT-druk-king — ui has no English equivalent (unit 1). Plural: uitdrukkingen. Also the look on a face: een vreemde uitdrukking op zijn gezicht. Zich uitdrukken = to express yourself." },
        { id: "nl-u121l1-spreekwoord", type: "vocab", front: "het spreekwoord", reading: "hetspreekwoord", meaning: "proverb", example: { jp: "Mijn oma had voor elke situatie een spreekwoord, ook als niemand begreep wat ze bedoelde.", en: "My grandma had a proverb for every situation, even when nobody understood what she meant." }, accept: ["adage", "maxim", "old saying"], drill: { jp: "Ik begrijp het spreekwoord niet", en: "I don't understand the proverb" }, hint: "SPRAYK-woort — final d = t. A het-word, like het woord; plural spreekwoorden. A full piece of folk wisdom, usually a whole sentence: Oost west, thuis best." },
        { id: "nl-u121l1-gezegde", type: "vocab", front: "het gezegde", reading: "hetgezegde", meaning: "saying (fixed expression)", example: { jp: "Mijn opa gebruikte vaak het gezegde 'de kat uit de boom kijken' als hij nog niet wilde kiezen.", en: "My grandad often used the saying 'watch the cat out of the tree' (wait and see) when he didn't want to choose yet." }, accept: ["saying", "common saying", "byword"], drill: { jp: "Het gezegde kende ik nog niet", en: "I didn't know the saying yet" }, hint: "khe-ZEKH-de. A het-word; plural gezegden. Built on gezegd, the participle of zeggen: 'what is said'. A fixed expression that is not a full sentence and teaches no lesson (de kat uit de boom kijken); het spreekwoord is a whole sentence with a moral. In grammar lessons het gezegde is also the predicate." },
        { id: "nl-u121l1-letterlijk", type: "vocab", front: "letterlijk", reading: "letterlijk", meaning: "literally", example: { jp: "Hij nam mijn woorden letterlijk en dacht dat ik echt naar Australië wilde verhuizen.", en: "He took my words literally and thought I really wanted to move to Australia." }, accept: ["verbatim", "word for word", "to the letter"], drill: { jp: "Je moet het niet letterlijk nemen", en: "You shouldn't take it literally" }, hint: "LET-ter-luk — the -lijk ending is a weak -luk. Adjective too: een letterlijke vertaling. Like English, also used as an intensifier: Ik was letterlijk doodmoe." },
        { id: "nl-u121l1-figuurlijk", type: "vocab", front: "figuurlijk", reading: "figuurlijk", meaning: "figuratively", example: { jp: "Wie zegt dat hij in de wolken is, bedoelt dat figuurlijk: hij is gewoon heel blij.", en: "Anyone who says he is 'in the clouds' means it figuratively: he's simply very happy." }, accept: ["figurative", "metaphorically", "not literally"], drill: { jp: "Ik bedoel het figuurlijk", en: "I mean it figuratively" }, hint: "fie-KHUUR-luk — uu as in u, g in the throat. The opposite of letterlijk. Adjective too: figuurlijk taalgebruik = figurative language." },
        { id: "nl-u121l1-beeldspraak", type: "vocab", front: "de beeldspraak", reading: "debeeldspraak", meaning: "imagery (figurative language)", example: { jp: "Dichters gebruiken veel beeldspraak, waardoor je een gedicht soms twee keer moet lezen.", en: "Poets use a lot of imagery, which means you sometimes have to read a poem twice." }, accept: ["metaphor", "imagery", "figurative language"], drill: { jp: "De beeldspraak in dit boek is mooi", en: "The imagery in this book is beautiful" }, hint: "BAYLT-spraak. A mass noun, no plural. het beeld (image) + de spraak (speech). Een beeld = one metaphor: dat is een mooi beeld." },
      ],
    },
    {
      id: "nl-u121l2",
      unit: 121,
      lesson: 2,
      title: "Putting it into words",
      cefr: "B2",
      dominantMode: "produce",
      canDo: "Rephrase something more precisely, comment on word choice, ask for clarification and point out that a sentence is ambiguous.",
      items: [
        { id: "nl-u121l2-formuleren", type: "vocab", front: "formuleren", reading: "formuleren", meaning: "to formulate (put into words)", example: { jp: "Ik weet wat ik wil zeggen, maar ik vind het moeilijk om het netjes te formuleren.", en: "I know what I want to say, but I find it hard to put it neatly." }, accept: ["formulate", "phrase", "put into words"], drill: { jp: "Kun je dat anders formuleren", en: "Can you phrase that differently" }, hint: "for-muu-LAY-ren. formuleerde, heeft geformuleerd — not separable. Anders formuleren = to rephrase." },
        { id: "nl-u121l2-formulering", type: "vocab", front: "de formulering", reading: "deformulering", meaning: "wording", example: { jp: "Wat je schrijft is prima, maar de formulering is hier en daar wat onbeleefd.", en: "What you write is fine, but the wording is a bit rude here and there." }, accept: ["phrasing", "formulation", "way it is worded"], drill: { jp: "De formulering moet duidelijker", en: "The wording needs to be clearer" }, hint: "for-muu-LAY-ring. Plural: formuleringen. The -ing noun of formuleren: HOW something is said, not what. Een voorzichtige formulering = careful wording." },
        { id: "nl-u121l2-verduidelijken", type: "vocab", front: "verduidelijken", reading: "verduidelijken", meaning: "to clarify (make clearer)", example: { jp: "Mag ik iets verduidelijken? Ik bedoelde niet dat het plan slecht is, alleen dat het te duur is.", en: "May I clarify something? I didn't mean that the plan is bad, only that it's too expensive." }, accept: ["clarify", "elucidate", "make clearer"], drill: { jp: "Kunt u uw vraag verduidelijken", en: "Could you clarify your question" }, hint: "ver-DUY-de-luk-ken. verduidelijkte, heeft verduidelijkt — not separable. Built on duidelijk (clear): 'make clearer'. Ter verduidelijking = for clarity." },
        { id: "nl-u121l2-nuance", type: "vocab", front: "de nuance", reading: "denuance", meaning: "nuance", example: { jp: "In een vertaling gaan vaak nuances verloren, omdat twee talen nooit precies hetzelfde zeggen.", en: "Nuances often get lost in a translation, because two languages never say exactly the same thing." }, accept: ["subtlety", "shade of meaning", "fine distinction"], drill: { jp: "Je mist de nuance in zijn woorden", en: "You're missing the nuance in his words" }, hint: "nuu-AHN-se — French: uu as in u, then a nasal-ish an. Plural: nuances. Nuanceren = to qualify, to add nuance to a claim." },
        { id: "nl-u121l2-woordkeus", type: "vocab", front: "de woordkeus", reading: "dewoordkeus", meaning: "choice of words", example: { jp: "Aan zijn woordkeus merkte je meteen dat hij boos was, ook al bleef hij heel rustig.", en: "You could tell from his choice of words that he was angry, even though he stayed very calm." }, accept: ["word choice", "diction", "selection of words"], drill: { jp: "De woordkeus van de minister viel slecht", en: "The minister's choice of words went down badly" }, hint: "WOORT-keus — eu as in u1. No plural in use. Also spelled de woordkeuze; both are correct. het woord + de keus (choice)." },
        { id: "nl-u121l2-dubbelzinnig", type: "vocab", front: "dubbelzinnig", reading: "dubbelzinnig", meaning: "ambiguous", example: { jp: "Zijn antwoord was zo dubbelzinnig dat niemand wist of hij nu ja of nee bedoelde.", en: "His answer was so ambiguous that nobody knew whether he meant yes or no." }, accept: ["equivocal", "double-edged", "open to two readings"], drill: { jp: "Die zin is erg dubbelzinnig", en: "That sentence is very ambiguous" }, hint: "DUB-bel-zin-nukh. -e form: een dubbelzinnige zin. Literally 'double-sensed': dubbel + de zin (sense). Ondubbelzinnig = unambiguous." },
      ],
    },
    {
      id: "nl-u121l3",
      unit: 121,
      lesson: 3,
      title: "Living with languages",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Talk about your mother tongue, how fluent you are and the grammar and vocabulary you are learning.",
      items: [
        { id: "nl-u121l3-moedertaal", type: "vocab", front: "de moedertaal", reading: "demoedertaal", meaning: "mother tongue", example: { jp: "Mijn moedertaal is Engels, maar tegenwoordig droom ik soms ook in het Nederlands.", en: "My mother tongue is English, but these days I sometimes dream in Dutch too." }, accept: ["native language", "first language", "native tongue"], drill: { jp: "Wat is de moedertaal van Ahmed", en: "What is Ahmed's mother tongue" }, hint: "MOO-der-taal — oe = oo. Plural: moedertalen. Literally 'mother language', as in English. Een moedertaalspreker = a native speaker." },
        { id: "nl-u121l3-grammatica", type: "vocab", front: "de grammatica", reading: "degrammatica", meaning: "grammar", example: { jp: "Wie een nieuwe taal leert, moet niet alleen woorden leren, maar ook de grammatica.", en: "Anyone learning a new language has to learn not just words but the grammar too." }, accept: ["grammar book", "rules of a language", "syntax and morphology"], drill: { jp: "De grammatica is niet zo moeilijk", en: "The grammar isn't that difficult" }, hint: "khra-MA-tie-kaa — g in the throat, stress on ma. Plural: grammatica's. Also the book itself: een grammatica van het Nederlands." },
        { id: "nl-u121l3-meertalig", type: "vocab", front: "meertalig", reading: "meertalig", meaning: "multilingual", example: { jp: "In een meertalig land als België moet je soms in drie talen kunnen werken.", en: "In a multilingual country like Belgium you sometimes have to be able to work in three languages." }, accept: ["polyglot", "speaking several languages", "in many languages"], drill: { jp: "Ze is echt meertalig", en: "She is really multilingual" }, hint: "MAYR-taa-lukh. -e form: een meertalige omgeving. meer (more) + de taal. Belgium has three official languages: Dutch, French and German." },
        { id: "nl-u121l3-vloeiend", type: "vocab", front: "vloeiend", reading: "vloeiend", meaning: "fluent", example: { jp: "Na vijf jaar in Utrecht spreekt ze vloeiend Nederlands, al hoor je nog een klein accent.", en: "After five years in Utrecht she speaks fluent Dutch, though you can still hear a slight accent." }, accept: ["fluently", "flowing", "smooth (speech)"], drill: { jp: "Hij spreekt vloeiend Engels", en: "He speaks fluent English" }, hint: "VLOOI-ent — oei = ooy, final d = t. Literally 'flowing', from vloeien (to flow). No -e before a language name: vloeiend Engels." },
        { id: "nl-u121l3-woordenschat", type: "vocab", front: "de woordenschat", reading: "dewoordenschat", meaning: "vocabulary", example: { jp: "Wie veel leest, krijgt vanzelf een grotere woordenschat dan wie alleen televisie kijkt.", en: "Whoever reads a lot automatically gets a bigger vocabulary than someone who only watches TV." }, accept: ["lexicon", "word stock", "range of words"], drill: { jp: "De woordenschat van kinderen groeit snel", en: "Children's vocabulary grows quickly" }, hint: "WOOR-de-skhat — sch = s + throat sound. No plural. Literally 'word treasure': woorden + de schat (treasure)." },
        { id: "nl-u121l3-tolk", type: "vocab", front: "de tolk", reading: "detolk", meaning: "interpreter", example: { jp: "Bij het gesprek met de dokter was er een tolk, zodat mijn moeder alles kon volgen.", en: "There was an interpreter at the appointment with the doctor, so my mother could follow everything." }, accept: ["translator (spoken)", "oral translator", "language interpreter"], drill: { jp: "De tolk vertaalt alles meteen", en: "The interpreter translates everything straight away" }, hint: "TOLK, short o. Plural: tolken. A tolk translates speech on the spot; een vertaler translates text. Tolken is also the verb: to interpret." },
      ],
    },
    {
      id: "nl-u121l4",
      unit: 121,
      lesson: 4,
      title: "Getting the message across",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Talk about how well people communicate, what body language reveals and why you shouldn't interrupt a speaker.",
      items: [
        { id: "nl-u121l4-communiceren", type: "vocab", front: "communiceren", reading: "communiceren", meaning: "to communicate", example: { jp: "Collega's die goed communiceren, maken minder fouten, omdat iedereen weet wat de ander doet.", en: "Colleagues who communicate well make fewer mistakes, because everyone knows what the others are doing." }, accept: ["communicate", "exchange information", "get in touch"], drill: { jp: "We moeten beter communiceren", en: "We need to communicate better" }, hint: "ko-muu-nie-KAY-ren — double m, and c before i is an s. communiceerde, heeft gecommuniceerd. De communicatie = communication." },
        { id: "nl-u121l4-overbrengen", type: "vocab", front: "overbrengen", reading: "overbrengen", meaning: "to convey (get across)", example: { jp: "Een goede leraar kan een moeilijk onderwerp zo overbrengen dat het opeens logisch klinkt.", en: "A good teacher can get a difficult subject across in a way that suddenly makes it sound logical." }, accept: ["convey", "get across", "put across"], drill: { jp: "Hoe kan ik dit beter overbrengen", en: "How can I get this across better" }, hint: "O-ver-breng-en — stress on over, so it splits: ze brengt het goed over, bracht over, heeft overgebracht. Literally 'bring across'. Een boodschap overbrengen = to get a message across." },
        { id: "nl-u121l4-lichaamstaal", type: "vocab", front: "de lichaamstaal", reading: "delichaamstaal", meaning: "body language", example: { jp: "Zijn woorden waren vriendelijk, maar aan zijn lichaamstaal zag je dat hij geen zin had.", en: "His words were friendly, but you could see from his body language that he didn't feel like it." }, accept: ["nonverbal communication", "posture and gestures", "physical cues"], drill: { jp: "Kijk eens naar de lichaamstaal van anderen", en: "Just look at other people's body language" }, hint: "LIE-khaams-taal. No plural. het lichaam (body) + s + de taal. Lichaamstaal lezen = to read body language." },
        { id: "nl-u121l4-onderbreken", type: "vocab", front: "onderbreken", reading: "onderbreken", meaning: "to interrupt", example: { jp: "Het is onbeleefd om iemand te onderbreken, maar soms moet het wel, anders praat hij een uur door.", en: "It's rude to interrupt someone, but sometimes you have to, otherwise he'll talk for an hour." }, accept: ["interrupt", "cut in", "break off"], drill: { jp: "Je mag de spreker niet onderbreken", en: "You mustn't interrupt the speaker" }, hint: "on-der-BRAY-ken — stress on breek, so NOT separable: hij onderbreekt me, onderbrak, heeft onderbroken. Irregular like breken. De onderbreking = interruption." },
        { id: "nl-u121l4-spreker", type: "vocab", front: "de spreker", reading: "despreker", meaning: "speaker (person)", example: { jp: "De spreker praatte zo snel dat de tolk hem bijna niet kon volgen.", en: "The speaker talked so fast that the interpreter could barely keep up with him." }, accept: ["speaker", "speechmaker", "orator"], drill: { jp: "De spreker begint om acht uur", en: "The speaker starts at eight o'clock" }, hint: "SPRAY-ker. Plural: sprekers. From spreken (to speak) + -er. A loudspeaker is de luidspreker, or de box in everyday speech." },
        { id: "nl-u121l4-gebaar", type: "vocab", front: "het gebaar", reading: "hetgebaar", meaning: "gesture", example: { jp: "Met een klein gebaar maakte ze duidelijk dat we stil moesten zijn.", en: "With a small gesture she made it clear that we had to be quiet." }, accept: ["motion", "signal", "hand movement"], drill: { jp: "Het gebaar was heel vriendelijk bedoeld", en: "The gesture was meant very kindly" }, hint: "khe-BAAR — stress on baar. A het-word; plural gebaren. Figurative too: een mooi gebaar = a kind gesture. De gebarentaal = sign language." },
      ],
    },
  ],
};
