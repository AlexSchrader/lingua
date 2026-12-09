// NL Unit 10 — Beschrijven ("Describing") — A1
// Slot: describing (block 2). Size, looks, price, speed, effort — 22 adjectives
// plus heel (very) and te (too). Conventions: nl/unit1.js header (binding).
// Every adjective is carded in its BASE form and drilled PREDICATIVELY
// ("Het huis is groot"), per header rule 3, so the drill always contains the front.
// The -e form before a noun is shown in each hint and in the examples
// (een grote stad · een nieuwe fiets · een laag land) — the rule itself is u14.
// Fillers beyond the allocation: hoog, laag, jong, aardig, druk, rustig, vol, leeg.
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT10 = {
  id: "nl-u10",
  lang: "nl",
  title: "Beschrijven",
  order: 10,
  stage: "a1",
  lessons: [
    {
      id: "nl-u10l1",
      unit: 10,
      lesson: 1,
      title: "Big, small, long, short, high, low, wide, narrow",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Say how big, long, high or wide something is: Rotterdam is een grote stad, de kerk is hoog, de straat is smal.",
      items: [
        { id: "nl-u10l1-groot", type: "vocab", front: "groot", reading: "groot", meaning: "big", example: { jp: "Rotterdam is een grote stad.", en: "Rotterdam is a big city." }, accept: ["large", "great", "tall (person)"], drill: { jp: "Het huis is groot", en: "The house is big" }, hint: "Throaty g, long oo: khroht. One o drops before -e: een grote stad, but een groot huis. groter, grootst. Said of a person it means tall." },
        { id: "nl-u10l1-klein", type: "vocab", front: "klein", reading: "klein", meaning: "small", example: { jp: "Mijn zus is klein en mijn broer is groot.", en: "My sister is short and my brother is tall." }, accept: ["little", "tiny", "short (person)"], drill: { jp: "Het museum is klein", en: "The museum is small" }, hint: "ei = 'ay': klayn. een kleine stad, een klein huis. Of a person it means short." },
        { id: "nl-u10l1-lang", type: "vocab", front: "lang", reading: "lang", meaning: "long", example: { jp: "Daan is heel lang.", en: "Daan is very tall." }, accept: ["tall", "lengthy", "for a long time"], drill: { jp: "Het weekend is lang", en: "The weekend is long" }, hint: "Short a, ng as in 'sing': lahng. Also tall, for people. een lange straat, een lang weekend." },
        { id: "nl-u10l1-kort", type: "vocab", front: "kort", reading: "kort", meaning: "short", example: { jp: "In de winter is de dag kort.", en: "In winter the day is short." }, accept: ["brief", "not long", "concise"], drill: { jp: "Mijn naam is kort", en: "My name is short" }, hint: "Short o: kort. Short in length or time — a short person is klein. een korte dag." },
        { id: "nl-u10l1-hoog", type: "vocab", front: "hoog", reading: "hoog", meaning: "high", example: { jp: "De kerk in Utrecht is heel hoog.", en: "The church in Utrecht is very tall." }, accept: ["tall (building)", "lofty", "elevated"], drill: { jp: "De brug is hoog", en: "The bridge is high" }, hint: "Long oo, final g = ch: hohkh. Buildings are hoog, people are lang. een hoge kerk." },
        { id: "nl-u10l1-laag", type: "vocab", front: "laag", reading: "laag", meaning: "low", example: { jp: "Nederland is een laag land.", en: "The Netherlands is a low country." }, accept: ["not high", "low-lying", "down low"], drill: { jp: "Het huis is laag", en: "The house is low" }, hint: "Long aa + ch: laakh. The country's name says it: neder = low, so Nederland = the low land. een lage brug, een laag land." },
        { id: "nl-u10l1-breed", type: "vocab", front: "breed", reading: "breed", meaning: "wide", example: { jp: "De straat is lang en breed.", en: "The street is long and wide." }, accept: ["broad", "wide-ranging", "expansive"], drill: { jp: "De brug is breed", en: "The bridge is wide" }, hint: "BRAYT — final d = t. -e form: een brede straat. Opposite: smal. Abstract too: een brede interesse = a broad interest." },
        { id: "nl-u10l1-smal", type: "vocab", front: "smal", reading: "smal", meaning: "narrow", example: { jp: "In Amsterdam zijn de huizen hoog en smal.", en: "In Amsterdam the houses are tall and narrow." }, accept: ["slender", "not wide", "constricted"], drill: { jp: "De gracht is smal", en: "The canal is narrow" }, hint: "SMAL, short a. -e form: een smalle weg (double l). Opposite of breed. A false friend: it does NOT mean 'small' — that is klein." },
      ],
    },
    {
      id: "nl-u10l2",
      unit: 10,
      lesson: 2,
      title: "Beautiful, ugly, new, young, fun, kind, sweet",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Say what something or someone is like: Wat een mooi weer! Mevrouw de Vries is heel aardig. Wat een lief kind!",
      items: [
        { id: "nl-u10l2-mooi", type: "vocab", front: "mooi", reading: "mooi", meaning: "beautiful", example: { jp: "Wat een mooi weer!", en: "What lovely weather!" }, accept: ["pretty", "lovely", "handsome"], drill: { jp: "De gracht is mooi", en: "The canal is beautiful" }, hint: "oo + i glide: moy. Also 'nice' for weather: mooi weer. een mooie stad." },
        { id: "nl-u10l2-lelijk", type: "vocab", front: "lelijk", reading: "lelijk", meaning: "ugly", example: { jp: "Het station is groot en lelijk.", en: "The station is big and ugly." }, accept: ["hideous", "unattractive", "not pretty"], drill: { jp: "Mijn fiets is lelijk", en: "My bike is ugly" }, hint: "LAY-luk — the ending -lijk is always said -luk, never 'like'. een lelijke straat." },
        { id: "nl-u10l2-nieuw", type: "vocab", front: "nieuw", reading: "nieuw", meaning: "new", example: { jp: "Ik heb een nieuwe fiets.", en: "I have a new bike." }, accept: ["brand-new", "recent", "new"], drill: { jp: "Het museum is nieuw", en: "The museum is new" }, hint: "ie + uw glide: neew. een nieuwe fiets, een nieuw huis." },
        { id: "nl-u10l2-jong", type: "vocab", front: "jong", reading: "jong", meaning: "young", example: { jp: "Opa is oud en Noor is jong.", en: "Grandpa is old and Noor is young." }, accept: ["youthful", "juvenile", "not old"], drill: { jp: "Jullie zijn jong", en: "You are young" }, hint: "j = y, ng as in 'sing': yong. een jonge vrouw. Opposite of oud." },
        { id: "nl-u10l2-leuk", type: "vocab", front: "leuk", reading: "leuk", meaning: "fun", example: { jp: "Het weekend was leuk!", en: "The weekend was fun!" }, accept: ["nice", "enjoyable", "cool"], drill: { jp: "Leren is leuk", en: "Learning is fun" }, hint: "eu = rounded 'ay' (French peu): luhk. The all-purpose Dutch thumbs-up — leuk! een leuke stad." },
        { id: "nl-u10l2-aardig", type: "vocab", front: "aardig", reading: "aardig", meaning: "kind (friendly)", example: { jp: "Mevrouw de Vries is heel aardig.", en: "Mrs de Vries is very kind." }, accept: ["friendly", "nice (person)", "pleasant"], drill: { jp: "Jouw vader is aardig", en: "Your father is kind" }, hint: "AAR-dukh — the ending -ig is said -ukh. Said of people. Also 'fairly': aardig goed = pretty good. een aardige man." },
        { id: "nl-u10l2-geweldig", type: "vocab", front: "geweldig", reading: "geweldig", meaning: "great (wonderful)", example: { jp: "Het museum is geweldig!", en: "The museum is great!" }, accept: ["great", "wonderful", "amazing", "fantastic"], drill: { jp: "Het weer is geweldig vandaag", en: "The weather is great today" }, hint: "khuh-WEL-dukh — throaty g, -ig = 'ukh'. Much stronger than leuk or mooi. -e form: een geweldige dag." },
        { id: "nl-u10l2-lief", type: "vocab", front: "lief", reading: "lief", meaning: "sweet (kind, lovable)", example: { jp: "Wat een lief kind!", en: "What a sweet child!" }, accept: ["dear", "kind-hearted", "lovable"], drill: { jp: "Jouw moeder is lief", en: "Your mother is sweet" }, hint: "LEEF, ie = ee; the f becomes v in the -e form: lieve. Warm and affectionate — for children, partners, pets. Lieve Sanne at the top of a letter = Dear Sanne. Wees lief! = be good! (to a child). Sweet to taste is zoet." },
      ],
    },
    {
      id: "nl-u10l3",
      unit: 10,
      lesson: 3,
      title: "Expensive, cheap, fast, slow, busy, calm, quiet",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Say whether something is expensive or cheap, fast or slow, busy, calm or silent, and ask someone to speak slowly: Spreek langzaam, alsjeblieft.",
      items: [
        { id: "nl-u10l3-duur", type: "vocab", front: "duur", reading: "duur", meaning: "expensive", example: { jp: "Koffie in het centrum is duur.", en: "Coffee in the centre is expensive." }, accept: ["costly", "dear", "pricey"], drill: { jp: "Het bier is duur", en: "The beer is expensive" }, hint: "uu = French u (say ee with rounded lips): dür. One u drops before -e: een dure fiets." },
        { id: "nl-u10l3-goedkoop", type: "vocab", front: "goedkoop", reading: "goedkoop", meaning: "cheap", example: { jp: "De markt is goedkoop.", en: "The market is cheap." }, accept: ["inexpensive", "low-priced", "cheap"], drill: { jp: "Het brood is goedkoop", en: "The bread is cheap" }, hint: "goed + koop, a good buy: khoot-KOHP. The proverb: goedkoop is duurkoop — buy cheap, buy twice. een goedkope fiets." },
        { id: "nl-u10l3-snel", type: "vocab", front: "snel", reading: "snel", meaning: "fast", example: { jp: "Mijn fiets is snel.", en: "My bike is fast." }, accept: ["quick", "quickly", "rapid"], drill: { jp: "Zij loopt heel snel", en: "She walks very fast" }, hint: "Short e: snel. Also the adverb, no change: Zij loopt snel. The l doubles before -e: een snelle fiets." },
        { id: "nl-u10l3-langzaam", type: "vocab", front: "langzaam", reading: "langzaam", meaning: "slow", example: { jp: "Spreek langzaam, alsjeblieft.", en: "Speak slowly, please." }, accept: ["slowly", "unhurried", "sluggish"], drill: { jp: "Mijn opa loopt langzaam", en: "My grandpa walks slowly" }, hint: "lang + zaam: LAHNG-zaam. Your most useful sentence: Spreek langzaam, alsjeblieft. een langzame fiets." },
        { id: "nl-u10l3-druk", type: "vocab", front: "druk", reading: "druk", meaning: "busy", example: { jp: "Zaterdag is de markt heel druk.", en: "On Saturday the market is very busy." }, accept: ["crowded", "hectic", "lively"], drill: { jp: "Ik heb het druk", en: "I am busy" }, hint: "Short u, as in 'hurt' but clipped: druk. A place is druk (crowded); a person says Ik heb het druk (I have it busy). een drukke straat." },
        { id: "nl-u10l3-rustig", type: "vocab", front: "rustig", reading: "rustig", meaning: "calm", example: { jp: "Zondag is de stad rustig.", en: "On Sunday the city is quiet." }, accept: ["quiet", "peaceful", "relaxed"], drill: { jp: "Mijn straat is rustig", en: "My street is quiet" }, hint: "RUS-tukh: rust = rest. Rustig aan! = take it easy. een rustige straat. Opposite of druk." },
        { id: "nl-u10l3-populair", type: "vocab", front: "populair", reading: "populair", meaning: "popular", example: { jp: "De markt is heel populair.", en: "The market is very popular." }, accept: ["popular", "well-liked", "in demand", "liked"], drill: { jp: "Het museum is populair in de zomer", en: "The museum is popular in summer" }, hint: "po-pu-LAIR — stress at the end, ai as in English 'air'. From French. -e form: een populaire winkel." },
        { id: "nl-u10l3-stil", type: "vocab", front: "stil", reading: "stil", meaning: "silent (still)", example: { jp: "In de kerk is het stil.", en: "It is quiet in the church." }, accept: ["silent", "still", "quiet (no sound)"], drill: { jp: "De kinderen zijn stil", en: "The children are quiet" }, hint: "STIL, short i. No sound, no movement: stil zitten = sit still. Stil! = quiet! -e form: een stille straat. Rustig is calm; stil is silent." },
      ],
    },
    {
      id: "nl-u10l4",
      unit: 10,
      lesson: 4,
      title: "Easy, difficult, very, too, full, empty",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Say something is easy or hard, turn it up with heel or te — heel koud, te duur — and say a place is full or empty.",
      items: [
        { id: "nl-u10l4-makkelijk", type: "vocab", front: "makkelijk", reading: "makkelijk", meaning: "easy", example: { jp: "Is Nederlands makkelijk?", en: "Is Dutch easy?" }, accept: ["simple", "not hard", "easily"], drill: { jp: "Engels is makkelijk", en: "English is easy" }, hint: "MAK-kuh-luk — -lijk is -luk again. The formal spelling is gemakkelijk. een makkelijke taal." },
        { id: "nl-u10l4-moeilijk", type: "vocab", front: "moeilijk", reading: "moeilijk", meaning: "difficult", example: { jp: "Nederlands spreken is moeilijk.", en: "Speaking Dutch is difficult." }, accept: ["hard", "tough", "not easy"], drill: { jp: "De taal is moeilijk", en: "The language is difficult" }, hint: "oei = 'ooy': MOOY-luk. een moeilijke taal. Opposite of makkelijk." },
        { id: "nl-u10l4-heel", type: "vocab", front: "heel", reading: "heel", meaning: "very", example: { jp: "Het is heel koud vandaag.", en: "It is very cold today." }, accept: ["really", "so", "extremely"], drill: { jp: "Het is heel druk", en: "It is very busy" }, hint: "Long ee: hayl. heel goed = very good. Before a noun it also means 'whole': de hele dag = the whole day (one e drops before -e)." },
        { id: "nl-u10l4-te", type: "vocab", front: "te", reading: "te", meaning: "too (excessively)", example: { jp: "De koffie is te warm.", en: "The coffee is too hot." }, accept: ["too much", "overly", "excessively"], drill: { jp: "Het museum is te duur", en: "The museum is too expensive" }, hint: "Short: tuh. te duur = too expensive. 'Too' meaning 'also' is ook (coming in unit 12), never te. te also marks an infinitive later on — a different job." },
        { id: "nl-u10l4-vol", type: "vocab", front: "vol", reading: "vol", meaning: "full", example: { jp: "Zaterdag is de supermarkt vol.", en: "On Saturday the supermarket is full." }, accept: ["filled", "packed", "full up"], drill: { jp: "Het station is vol", en: "The station is full" }, hint: "Short o, v close to f: vol. The l doubles before -e: een volle trein. After a meal: Ik zit vol = I'm full." },
        { id: "nl-u10l4-leeg", type: "vocab", front: "leeg", reading: "leeg", meaning: "empty", example: { jp: "Het huis is leeg.", en: "The house is empty." }, accept: ["vacant", "bare", "not full"], drill: { jp: "De straat is leeg", en: "The street is empty" }, hint: "Long ee, final g = ch: laykh. One e drops before -e: een lege straat. Opposite of vol." },
        { id: "nl-u10l4-interessant", type: "vocab", front: "interessant", reading: "interessant", meaning: "interesting", example: { jp: "Utrecht is een interessante stad.", en: "Utrecht is an interesting city." }, accept: ["interesting", "fascinating", "of interest", "engaging"], drill: { jp: "De markt is heel interessant", en: "The market is very interesting" }, hint: "in-te-re-SANT — stress on the LAST syllable, unlike English. -e form: een interessante stad." },
        { id: "nl-u10l4-raar", type: "vocab", front: "raar", reading: "raar", meaning: "weird (odd)", example: { jp: "Het weer is raar vandaag.", en: "The weather is weird today." }, accept: ["weird", "odd", "strange", "peculiar"], drill: { jp: "Daan is een beetje raar", en: "Daan is a bit odd" }, hint: "Long aa, rolled r: raar. -e form: een rare man. The everyday word for odd; vreemd (coming in unit 14) leans more to strange or foreign." },
      ],
    },
  ],
};
