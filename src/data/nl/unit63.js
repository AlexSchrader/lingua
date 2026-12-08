// NL Unit 63 — Ervaring en herinnering ("Experience and memory") — B1
// Slot u63, theme: remembering, living through things, childhood, then-vs-now.
// de ervaring (u24), vroeger / het verleden (u28), vergeten (u39) and ooit (u14) were
// carded in A1/A2: used freely here, not re-carded. Refills stay in theme:
// het geheugen, herkennen, terugdenken, beleven, het hoogtepunt, de tiener, het fotoalbum, sindsdien…
// het heimwee (u57), de gebeurtenis (u52), de indruk (u54), inmiddels and
// ouderwets (u59) went to lower slots first; de indruk and inmiddels are used freely.
// opgroeien and het leven belong to u76 — deliberately kept out of the examples.
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT63 = {
  id: "nl-u63",
  lang: "nl",
  title: "Ervaring en herinnering",
  order: 63,
  stage: "b1",
  lessons: [
    {
      id: "nl-u63l1",
      unit: 63,
      lesson: 1,
      title: "Remembering and forgetting",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Say what you remember, what you recognise and what you can't keep in your head: Ik herinner me dat…, Ik kan geen namen onthouden.",
      items: [
        { id: "nl-u63l1-zichherinneren", type: "vocab", front: "zich herinneren", reading: "zichherinneren", meaning: "to remember (recall the past)", example: { jp: "Ik herinner me nog goed dat we elke zomer naar zee gingen.", en: "I still remember well that we went to the seaside every summer." }, accept: ["recall", "recollect", "call to mind"], drill: { jp: "Hij kan zich herinneren waar het huis stond", en: "He can remember where the house stood" }, hint: "zikh her-IN-ne-ren — throat ch in zich. Reflexive: ik herinner me, jij herinnert je, hij herinnert zich; past herinnerde, perfect heeft zich herinnerd. What you recall is an object or a dat-clause. Keeping something in your head is onthouden." },
        { id: "nl-u63l1-herinnering", type: "vocab", front: "de herinnering", reading: "deherinnering", meaning: "memory (of an event)", example: { jp: "Ik heb mooie herinneringen aan mijn opa, want hij vertelde altijd grappige verhalen.", en: "I have lovely memories of my grandpa, because he always told funny stories." }, accept: ["recollection", "reminiscence", "remembrance"], drill: { jp: "De herinnering aan die dag is mooi", en: "The memory of that day is lovely" }, hint: "her-IN-ne-ring. Plural: herinneringen. A memory OF something is een herinnering AAN: herinneringen aan mijn jeugd. The ability to remember is het geheugen." },
        { id: "nl-u63l1-onthouden", type: "vocab", front: "onthouden", reading: "onthouden", meaning: "to remember (keep in mind)", example: { jp: "Kun je mijn nummer onthouden, of zal ik het je even sturen?", en: "Can you remember my number, or shall I just send it to you?" }, accept: ["memorise", "retain", "keep in mind"], drill: { jp: "Ik kan geen namen onthouden", en: "I can't remember names" }, hint: "ont-HOW-den, stress on HOU; ou = 'ow'. Inseparable, so no ge-: past onthield, perfect heeft onthouden. onthouden = keep in your head (a name, a number); zich herinneren = call back the past." },
        { id: "nl-u63l1-geheugen", type: "vocab", front: "het geheugen", reading: "hetgeheugen", meaning: "memory (ability to remember)", example: { jp: "Mijn oma is negentig, maar haar geheugen is nog heel goed.", en: "My grandma is ninety, but her memory is still very good." }, accept: ["memory capacity", "power of recall", "retention"], drill: { jp: "Het geheugen van mijn opa is slecht", en: "My grandpa's memory is bad" }, hint: "khe-HEU-khen — throat g twice, eu of u1. A het-word; plural geheugens (rare). The faculty: een goed geheugen hebben. One memory of an event is een herinnering. Also a computer's memory." },
        { id: "nl-u63l1-herkennen", type: "vocab", front: "herkennen", reading: "herkennen", meaning: "to recognise", example: { jp: "Na al die jaren herken ik Daan bijna niet, want hij heeft nu een baard.", en: "After all those years I hardly recognise Daan, because he has a beard now." }, accept: ["recognize", "identify", "know by sight"], drill: { jp: "Ze kan de straat niet meer herkennen", en: "She can't recognise the street any more" }, hint: "her-KEN-nen. Inseparable: herkende, heeft herkend (no ge-). Built on kennen (u13): kennen = know, herkennen = know again when you see or hear it." },
        { id: "nl-u63l1-terugdenken", type: "vocab", front: "terugdenken", reading: "terugdenken", meaning: "to think back (on)", example: { jp: "Als ik aan mijn tijd in Utrecht terugdenk, moet ik altijd lachen.", en: "When I think back on my time in Utrecht, I always have to laugh." }, accept: ["look back", "reminisce", "cast your mind back"], drill: { jp: "Ze wil niet meer terugdenken aan vroeger", en: "She doesn't want to think back on the past any more" }, hint: "te-RUKH-den-ken — throat g at the end of terug. Separable: ik denk terug, dacht terug, heb teruggedacht. Always AAN: terugdenken aan je jeugd." },
      ],
    },
    {
      id: "nl-u63l2",
      unit: 63,
      lesson: 2,
      title: "Things you have lived through",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Tell someone what you went through or experienced and how impressive it was: Ik heb veel meegemaakt. Het was indrukwekkend.",
      items: [
        { id: "nl-u63l2-meemaken", type: "vocab", front: "meemaken", reading: "meemaken", meaning: "to go through (live through)", example: { jp: "Mijn oma heeft veel meegemaakt, maar ze is altijd vrolijk gebleven.", en: "My grandma has been through a lot, but she has always stayed cheerful." }, accept: ["live through", "undergo", "witness"], drill: { jp: "Dat wil ik nooit meer meemaken", en: "I never want to go through that again" }, hint: "MAY-maa-ken, stress on mee. Separable: ik maak mee, maakte mee, heb meegemaakt. For things that happen TO you, often hard ones: Wat heb jij allemaal meegemaakt?" },
        { id: "nl-u63l2-beleven", type: "vocab", front: "beleven", reading: "beleven", meaning: "to experience (enjoy firsthand)", example: { jp: "Op die reis hebben we veel leuke dingen beleefd, hoewel het elke dag regende.", en: "On that trip we experienced lots of fun things, although it rained every day." }, accept: ["have an adventure", "enjoy firsthand", "experience firsthand"], drill: { jp: "Kinderen willen graag iets nieuws beleven", en: "Children love to experience something new" }, hint: "be-LAY-ven. Inseparable: beleefde, heeft beleefd — and that participle is spelled exactly like beleefd = polite (u31). beleven is for adventures and good times; meemaken for what happens to you, good or bad." },
        { id: "nl-u63l2-hoogtepunt", type: "vocab", front: "het hoogtepunt", reading: "hethoogtepunt", meaning: "highlight (high point)", example: { jp: "Het hoogtepunt van de reis was de dag in de bergen, omdat het uitzicht zo mooi was.", en: "The highlight of the trip was the day in the mountains, because the view was so beautiful." }, accept: ["high point", "peak", "best moment"], drill: { jp: "Het hoogtepunt van de avond was het concert", en: "The highlight of the evening was the concert" }, hint: "HOHKH-te-punt — hoog (u10) + -te + punt, throat g said 'kh'. A het-word; plural hoogtepunten. The low point is het dieptepunt." },
        { id: "nl-u63l2-avontuur", type: "vocab", front: "het avontuur", reading: "hetavontuur", meaning: "adventure", example: { jp: "De reis door Afrika was een groot avontuur, want we wisten nooit waar we zouden slapen.", en: "The trip through Africa was a big adventure, because we never knew where we would sleep." }, accept: ["escapade", "exploit", "daring experience"], drill: { jp: "Het avontuur begint morgen vroeg", en: "The adventure starts early tomorrow" }, hint: "aa-von-TUUR, stress at the end; uu is a long, rounded ee. A het-word; plural avonturen. Avontuurlijk = adventurous." },
        { id: "nl-u63l2-indrukwekkend", type: "vocab", front: "indrukwekkend", reading: "indrukwekkend", meaning: "impressive", example: { jp: "Het concert was indrukwekkend, hoewel Sanne de muziek eerst saai vond.", en: "The concert was impressive, although Sanne found the music boring at first." }, accept: ["striking", "awe-inspiring", "remarkable"], drill: { jp: "Het uitzicht was echt indrukwekkend", en: "The view was truly impressive" }, hint: "in-druk-WEK-kent — final d said t. -e form: een indrukwekkende reis. de indruk (u54) + wekken (to arouse): something that leaves an impression." },
        { id: "nl-u63l2-ervaren", type: "vocab", front: "ervaren", reading: "ervaren", meaning: "experienced (skilled)", example: { jp: "Omdat Bram een ervaren kok is, mag hij zelf het menu kiezen.", en: "Because Bram is an experienced cook, he gets to choose the menu himself." }, accept: ["seasoned", "skilled", "practised"], drill: { jp: "Onze nieuwe collega is heel ervaren", en: "Our new colleague is very experienced" }, hint: "er-VAA-ren, stress on VAA. Ends in -en, so it takes no extra -e: een ervaren kok, de ervaren kok. Related to de ervaring (u24). The same word is also the verb 'to experience': dat heb ik zelf ervaren." },
      ],
    },
    {
      id: "nl-u63l3",
      unit: 63,
      lesson: 3,
      title: "Childhood and generations",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Talk about your childhood and how life was for older generations: In mijn jeugd…, Op jouw leeftijd…",
      items: [
        { id: "nl-u63l3-jeugd", type: "vocab", front: "de jeugd", reading: "dejeugd", meaning: "youth (childhood)", example: { jp: "In mijn jeugd speelden we altijd buiten, omdat we nog geen telefoon hadden.", en: "In my childhood we always played outside, because we didn't have phones yet." }, accept: ["childhood", "young days", "adolescence"], drill: { jp: "De jeugd van mijn moeder was zwaar", en: "My mother's childhood was hard" }, hint: "YEUKHT — eu of u1, final gd said 'kht'. No plural. Two senses: your childhood (in mijn jeugd) and young people as a group (de jeugd van tegenwoordig)." },
        { id: "nl-u63l3-leeftijd", type: "vocab", front: "de leeftijd", reading: "deleeftijd", meaning: "age (of a person)", example: { jp: "Op jouw leeftijd werkte ik al, maar toen was dat heel normaal.", en: "At your age I was already working, but back then that was quite normal." }, accept: ["years of age", "how old someone is", "time of life"], drill: { jp: "Wat is de leeftijd van je opa", en: "What is your grandpa's age" }, hint: "LAYF-tayt — ee then ij. Plural: leeftijden. Op jonge leeftijd = at a young age. In speech you ask Hoe oud ben je?; de leeftijd is the noun for forms and statements." },
        { id: "nl-u63l3-generatie", type: "vocab", front: "de generatie", reading: "degeneratie", meaning: "generation", example: { jp: "De generatie van mijn opa had weinig vrije tijd, omdat iedereen altijd moest werken.", en: "My grandpa's generation had little free time, because everyone always had to work." }, accept: ["age group", "peer group", "cohort"], drill: { jp: "De generatie van mijn kinderen leest weinig", en: "My children's generation reads little" }, hint: "khay-ne-RAA-tsee — throat g, -tie said 'tsee'. Plural: generaties. Van generatie op generatie = from generation to generation." },
        { id: "nl-u63l3-fotoalbum", type: "vocab", front: "het fotoalbum", reading: "hetfotoalbum", meaning: "photo album", example: { jp: "Als we bij oma zijn, kijken we altijd in het oude fotoalbum, omdat ze dan verhalen over vroeger vertelt.", en: "When we're at grandma's, we always look in the old photo album, because then she tells stories about the old days." }, accept: ["album", "picture album", "book of photos"], drill: { jp: "Het fotoalbum is van mijn opa", en: "The photo album is my grandpa's" }, hint: "FOH-toh-al-bum. A het-word, like het album; plural fotoalbums. de foto (u23) + het album. Now that photos live on phones, a paper fotoalbum feels nostalgisch." },
        { id: "nl-u63l3-nostalgisch", type: "vocab", front: "nostalgisch", reading: "nostalgisch", meaning: "nostalgic", example: { jp: "Als ik door mijn oude dorp loop, voel ik me altijd een beetje nostalgisch.", en: "When I walk through my old village, I always feel a bit nostalgic." }, accept: ["wistful", "sentimental about the past", "longing for the past"], drill: { jp: "Opa is vandaag heel nostalgisch", en: "Grandpa is very nostalgic today" }, hint: "nos-TAL-khees — throat g, final -isch said 'ees', never 'ish'. -e form: nostalgische muziek. De nostalgie = nostalgia." },
        { id: "nl-u63l3-tiener", type: "vocab", front: "de tiener", reading: "detiener", meaning: "teenager (age 13 to 19)", example: { jp: "Als tiener was ik heel verlegen, maar nu praat ik makkelijk met vreemde mensen.", en: "As a teenager I was very shy, but now I talk easily with strangers." }, accept: ["teen", "teenager", "young person"], drill: { jp: "De tiener zit de hele dag binnen", en: "The teenager sits inside all day" }, hint: "TEE-ner — ie = 'ee'. Plural: tieners. From the -tien numbers (dertien to negentien), just like English teen. Als tiener = as a teenager; de puberteit = puberty." },
      ],
    },
    {
      id: "nl-u63l4",
      unit: 63,
      lesson: 4,
      title: "Then and now",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Place memories in time and contrast then with now: destijds, voorheen, sindsdien, jarenlang — and say what you kept.",
      items: [
        { id: "nl-u63l4-destijds", type: "vocab", front: "destijds", reading: "destijds", meaning: "at the time (back then)", example: { jp: "Destijds woonden we in een klein dorp, maar inmiddels wonen we al twintig jaar in Utrecht.", en: "Back then we lived in a small village, but by now we've been living in Utrecht for twenty years." }, accept: ["back then", "in those days", "at that time"], drill: { jp: "Ik was destijds nog student", en: "At the time I was still a student" }, hint: "des-TAYTS, ij of u1. A little formal; in talk people often say toen or in die tijd. It points at one specific past period: destijds wist niemand dat." },
        { id: "nl-u63l4-voorheen", type: "vocab", front: "voorheen", reading: "voorheen", meaning: "previously (formerly)", example: { jp: "Voorheen was dit een kerk, maar nu is het een museum.", en: "This used to be a church, but now it's a museum." }, accept: ["formerly", "earlier on", "in former times"], drill: { jp: "Voorheen werkte ze bij de bank", en: "She previously worked at the bank" }, hint: "vohr-HAYN, stress at the end. Formal and written — signs and letters (voorheen: Hotel Centraal). In ordinary speech: vroeger (u28)." },
        { id: "nl-u63l4-sindsdien", type: "vocab", front: "sindsdien", reading: "sindsdien", meaning: "since then", example: { jp: "Twee jaar geleden ben ik naar Utrecht verhuisd, en sindsdien fiets ik elke dag naar mijn werk.", en: "Two years ago I moved to Utrecht, and since then I've cycled to work every day." }, accept: ["ever since", "from then on", "after that"], drill: { jp: "Sindsdien heb ik haar niet gezien", en: "I haven't seen her since then" }, hint: "sints-DEEN — final d said t, ie = 'ee'. An adverb that stands alone: from that moment up to now. sinds (u36) needs something after it: sinds 2020, sinds ik hier woon." },
        { id: "nl-u63l4-jarenlang", type: "vocab", front: "jarenlang", reading: "jarenlang", meaning: "for years", example: { jp: "Hij heeft jarenlang in Rotterdam gewoond, dus hij kent de stad als zijn broekzak.", en: "He lived in Rotterdam for years, so he knows the city like the back of his hand." }, accept: ["for many years", "year after year", "for years on end"], drill: { jp: "Ze hebben jarenlang samen gewerkt", en: "They worked together for years" }, hint: "YAA-ren-lang. Built like urenlang, dagenlang, wekenlang (hours, days, weeks on end). Als je broekzak kennen = know like the back of your hand (literally: your trouser pocket)." },
        { id: "nl-u63l4-dagboek", type: "vocab", front: "het dagboek", reading: "hetdagboek", meaning: "diary", example: { jp: "Vroeger schreef ik elke avond in mijn dagboek, zodat ik later alles nog zou weten.", en: "I used to write in my diary every evening, so that later I would still know everything." }, accept: ["journal", "daily journal", "personal journal"], drill: { jp: "Het dagboek ligt in de kast", en: "The diary is in the cupboard" }, hint: "DAKH-book — the g of dag said 'kh', oe = 'oo'. A het-word, like het boek; plural dagboeken. Een dagboek bijhouden = keep a diary. An appointments diary is de agenda (u48)." },
        { id: "nl-u63l4-bewaren", type: "vocab", front: "bewaren", reading: "bewaren", meaning: "to keep (preserve)", example: { jp: "Mijn moeder bewaart al mijn oude rapporten, want voor haar zijn het mooie herinneringen.", en: "My mother keeps all my old school reports, because to her they're lovely memories." }, accept: ["store", "preserve", "hold on to"], drill: { jp: "Je moet het bonnetje goed bewaren", en: "You have to keep the receipt safe" }, hint: "be-WAA-ren. Regular: bewaarde, heeft bewaard. Keep something safe for later: brieven, een bonnetje, een geheim. To keep doing something is blijven (u14)." },
      ],
    },
  ],
};
