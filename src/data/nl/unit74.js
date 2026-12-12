// NL Unit 74 — Kleine woorden, groot verschil ("Small words, big difference") — B1
// Slot u74, B1 coverage unit: the small, high-frequency words that change what a
// sentence says — who is involved (zichzelf, meerdere, allerlei, zoiets, onderling),
// what exists or is missing (bestaan, ontbreken, vandaar, zomaar), how much (per,
// beide, hard, zowat, niet eens, tenminste) and when (eindelijk, opeens, alweer, allang).
// The object pronouns mij/jou/hem/hen, horen, open, weg, halen, erg, zacht, stil and
// opnieuw were first carded here and now live in A1/A2; they are used freely.
// alleen and dicht are A2's (u50, u27); apart (u42), ineens (u14), minstens (u53)
// and een paar (u47) are the earlier near-neighbours the hints point back to.
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT74 = {
  id: "nl-u74",
  lang: "nl",
  title: "Kleine woorden, groot verschil",
  order: 74,
  stage: "b1",
  lessons: [
    {
      id: "nl-u74l1",
      unit: 74,
      lesson: 1,
      title: "Who and what: oneself, several, all sorts",
      cefr: "B1",
      dominantMode: "produce",
      canDo: "Say who and what is involved — zichzelf, meerdere, allerlei, zoiets — and whether people did it individually or among themselves.",
      items: [
        { id: "nl-u74l1-meerdere", type: "vocab", front: "meerdere", reading: "meerdere", meaning: "several (more than one)", example: { jp: "Er zijn meerdere manieren om naar Utrecht te gaan: met de trein, met de bus of met de fiets.", en: "There are several ways to get to Utrecht: by train, by bus or by bike." }, accept: ["several", "multiple", "a number of"], drill: { jp: "Ik heb meerdere keren gebeld", en: "I called several times" }, hint: "MAYR-de-re. Always plural and never with an article: meerdere mensen, meerdere keren. Just 'more than one' — it can be two or twenty. Een paar (u47) is a few; meerdere sounds a bit more formal." },
        { id: "nl-u74l1-allerlei", type: "vocab", front: "allerlei", reading: "allerlei", meaning: "all kinds of", example: { jp: "Op de markt kun je allerlei dingen kopen: kaas, vis, kleren en zelfs fietsen.", en: "At the market you can buy all kinds of things: cheese, fish, clothes and even bikes." }, accept: ["all sorts of", "various", "every kind of"], drill: { jp: "Ik heb allerlei plannen", en: "I've got all sorts of plans" }, hint: "AL-ler-lay, ei = 'ay', stress on AL. Never changes form: allerlei mensen, allerlei problemen. Van alles (en nog wat) = all sorts of things, the chattier way to say it." },
        { id: "nl-u74l1-zoiets", type: "vocab", front: "zoiets", reading: "zoiets", meaning: "something like that", example: { jp: "Hij heet Joost of Daan of zoiets, ik weet het niet meer precies.", en: "He's called Joost or Daan or something like that, I don't remember exactly." }, accept: ["something like it", "that sort of thing", "such a thing", "similar"], drill: { jp: "Zoiets heb ik nog nooit gezien", en: "I've never seen anything like it" }, hint: "zoh-EETS, stress on IETS. zo + iets (u36). Of zoiets = or something, the vague end of a sentence. With an adjective it adds -s: zoiets moois = something so beautiful." },
        { id: "nl-u74l1-afzonderlijk", type: "vocab", front: "afzonderlijk", reading: "afzonderlijk", meaning: "individually (one at a time)", example: { jp: "De leraar sprak alle leerlingen afzonderlijk, zodat niemand de anderen kon horen.", en: "The teacher spoke to every pupil individually, so that nobody could hear the others." }, accept: ["individually", "one by one", "each on its own"], drill: { jp: "Ik heb ze afzonderlijk gesproken", en: "I spoke to them one at a time" }, hint: "af-ZON-der-luk, -lijk said 'luk'. -e form: de afzonderlijke delen = the separate parts. A bit formal; in speech people say apart (u42) or een voor een." },
        { id: "nl-u74l1-zichzelf", type: "vocab", front: "zichzelf", reading: "zichzelf", meaning: "himself (herself, themselves)", example: { jp: "Lotte kijkt in de spiegel en lacht naar zichzelf.", en: "Lotte looks in the mirror and smiles at herself." }, accept: ["himself", "herself", "itself", "oneself", "themselves"], drill: { jp: "Hij denkt alleen aan zichzelf", en: "He only thinks of himself" }, hint: "zikh-ZELF. zich + zelf (u50): the stressed 'himself/herself/themselves'. Mezelf, jezelf and onszelf work the same way. Jezelf zijn = to be yourself." },
        { id: "nl-u74l1-onderling", type: "vocab", front: "onderling", reading: "onderling", meaning: "among themselves", example: { jp: "De buren hebben het probleem onderling opgelost, zonder de politie te bellen.", en: "The neighbours solved the problem among themselves, without calling the police." }, accept: ["mutually", "between themselves", "among each other"], drill: { jp: "Dat regelen we wel onderling", en: "We'll sort that out between us" }, hint: "ON-der-ling, stress on ON. Between the members of a group, with no outsider involved. -e form: onderlinge afspraken = agreements among themselves. Elkaar (u48) is 'each other'; onderling says nobody else was needed." },
      ],
    },
    {
      id: "nl-u74l2",
      unit: 74,
      lesson: 2,
      title: "Exist, be missing, notice — and say why",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Say that something exists or is missing, show it and notice it — and react with Vandaar! when you see the reason, or Zomaar? when there isn't one.",
      items: [
        { id: "nl-u74l2-ontbreken", type: "vocab", front: "ontbreken", reading: "ontbreken", meaning: "to be missing (lacking)", example: { jp: "Er ontbreekt nog één stoel, want we zijn met acht mensen en er staan er maar zeven.", en: "One chair is still missing, because there are eight of us and there are only seven." }, accept: ["be missing", "lack", "be lacking", "be absent"], drill: { jp: "Koffie mag niet ontbreken", en: "There has to be coffee" }, hint: "ont-BRAY-ken. Irregular like breken: ontbrak, heeft ontbroken. Not separable. Er ontbreekt iets = something is missing. Het ontbreekt me aan tijd = I lack the time. Kwijt (u18) is lost; ontbreken is simply not there." },
        { id: "nl-u74l2-vandaar", type: "vocab", front: "vandaar", reading: "vandaar", meaning: "hence (that's why)", example: { jp: "Bram heeft vannacht maar drie uur geslapen. Vandaar dat hij zo moe is.", en: "Bram only slept three hours last night. That's why he's so tired." }, accept: ["so that's why", "that explains it", "which is why"], drill: { jp: "Vandaar dat het hier zo stil is", en: "That's why it's so quiet here" }, hint: "van-DAAR, stress on DAAR. On its own it's the lightbulb moment: Vandaar! = so that's why! Before a clause it takes dat, and the verb goes to the end: vandaar dat hij moe is." },
        { id: "nl-u74l2-zomaar", type: "vocab", front: "zomaar", reading: "zomaar", meaning: "just like that (for no reason)", example: { jp: "Hij stond zomaar voor de deur, zonder eerst te bellen.", en: "He just turned up at the door, without calling first." }, accept: ["for no reason", "out of the blue", "without warning"], drill: { jp: "Je kunt niet zomaar weggaan", en: "You can't just leave like that" }, hint: "ZOH-maar, stress on ZO. Without a reason, without asking, without warning: zomaar iets kopen = to buy something on a whim. Waarom? — Zomaar! = Why? — No reason!" },
        { id: "nl-u74l2-tonen", type: "vocab", front: "tonen", reading: "tonen", meaning: "to show", example: { jp: "Bij de deur moet je je kaartje tonen.", en: "At the door you have to show your ticket." }, accept: ["show", "display", "present (show)"], drill: { jp: "Ik wil u iets tonen", en: "I want to show you something" }, hint: "TOH-nen. Regular: toonde, heeft getoond. A bit formal; in speech: laten zien (ik laat het je zien)." },
        { id: "nl-u74l2-merken", type: "vocab", front: "merken", reading: "merken", meaning: "to notice", example: { jp: "Ik merkte pas thuis dat mijn portemonnee weg was.", en: "I only noticed at home that my wallet was gone." }, accept: ["notice", "sense", "realise", "realize"], drill: { jp: "Je zult het snel merken", en: "You'll notice it soon" }, hint: "MER-ken. Regular: merkte, heeft gemerkt. Noticing something happen. Het merk (u27, brand) is another word; opmerken (u70) = remark." },
        { id: "nl-u74l2-bestaan", type: "vocab", front: "bestaan", reading: "bestaan", meaning: "to exist", example: { jp: "Bestaat dat woord echt? Ja, het bestaat, maar je hoort het niet vaak.", en: "Does that word really exist? Yes, it exists, but you don't hear it often." }, accept: ["exist", "be (exist)", "consist (of)"], drill: { jp: "Die winkels bestaan niet meer", en: "Those shops don't exist any more" }, hint: "be-STAAN. Irregular like staan: bestond, heeft bestaan. Bestaan uit = consist of: het team bestaat uit vijf mensen." },
      ],
    },
    {
      id: "nl-u74l3",
      unit: 74,
      lesson: 3,
      title: "Per, both, hard — and hedging",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Give a rate (twee euro per kilo), say both and how hard — and hedge what you say with zowat, niet eens and tenminste.",
      items: [
        { id: "nl-u74l3-zowat", type: "vocab", front: "zowat", reading: "zowat", meaning: "just about (roughly)", example: { jp: "Ik heb zowat de hele dag op de bank gelegen, want ik was erg moe.", en: "I lay on the sofa just about the whole day, because I was very tired." }, accept: ["nearly", "practically", "pretty much"], drill: { jp: "Het eten is zowat klaar", en: "The food is just about ready" }, hint: "ZOH-wat, stress on ZO. Spoken and informal: zowat iedereen = just about everyone. In writing you'd use bijna (u50)." },
        { id: "nl-u74l3-per", type: "vocab", front: "per", reading: "per", meaning: "each (per unit)", example: { jp: "De appels kosten twee euro per kilo, en de trein kost tien euro per persoon.", en: "The apples cost two euros a kilo, and the train costs ten euros per person." }, accept: ["each", "for each", "for every"], drill: { jp: "Ik werk vier dagen per week", en: "I work four days a week" }, hint: "PER, as in English: per week, per persoon. Also 'by': per post, per e-mail." },
        { id: "nl-u74l3-beide", type: "vocab", front: "beide", reading: "beide", meaning: "both (before a noun)", example: { jp: "Beide kinderen spreken Nederlands en Engels.", en: "Both children speak Dutch and English." }, accept: ["both", "the two", "both of the"], drill: { jp: "Ik ken beide zussen", en: "I know both sisters" }, hint: "BAY-de. Before a noun: beide kinderen. After the verb you say allebei (u50): ze spreken allebei Nederlands." },
        { id: "nl-u74l3-hard", type: "vocab", front: "hard", reading: "hard", meaning: "hard (loud, fast)", example: { jp: "Praat niet zo hard, het kind slaapt. Daan werkt hard, maar hij rijdt ook te hard.", en: "Don't talk so loud, the child is asleep. Daan works hard, but he also drives too fast." }, accept: ["loud", "loudly", "fast (too fast)", "firm"], drill: { jp: "Het regent hard vandaag", en: "It's raining hard today" }, hint: "HART, final d = t. Three senses: hard (not soft), loud (praat niet zo hard), fast (te hard rijden). -e form: een harde stoel." },
        { id: "nl-u74l3-nieteens", type: "vocab", front: "niet eens", reading: "nieteens", meaning: "not even", example: { jp: "Hij heeft niet eens gebeld om te zeggen dat hij niet kwam.", en: "He didn't even call to say he wasn't coming." }, accept: ["didn't even", "not so much as", "doesn't even"], drill: { jp: "Ik weet niet eens hoe hij heet", en: "I don't even know what he's called" }, hint: "neet AYNS, stress on eens. Here eens (u51) means 'even', not 'once': ik ken hem niet eens = I don't even know him. Zelfs niet (zelfs, u29) says the same thing a little more strongly." },
        { id: "nl-u74l3-tenminste", type: "vocab", front: "tenminste", reading: "tenminste", meaning: "at least (correcting yourself)", example: { jp: "Hij komt morgen, tenminste, dat zei hij gisteren.", en: "He's coming tomorrow — at least, that's what he said yesterday." }, accept: ["at any rate", "anyhow", "if nothing else"], drill: { jp: "Ik heb tenminste een baan", en: "At least I've got a job" }, hint: "ten-MIN-ste. Two uses: correcting yourself (…tenminste, dat zei hij) and finding the bright side (ik heb tenminste een baan). For numbers you use minstens (u53): minstens tien euro." },
      ],
    },
    {
      id: "nl-u74l4",
      unit: 74,
      lesson: 4,
      title: "Finally, suddenly, yet again",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Tell when and how something happened — eindelijk, opeens, alweer, vanzelf, allang — and say you can find it nowhere.",
      items: [
        { id: "nl-u74l4-eindelijk", type: "vocab", front: "eindelijk", reading: "eindelijk", meaning: "finally (at last)", example: { jp: "Na drie uur wachten kwam de trein eindelijk. Eindelijk weekend!", en: "After three hours of waiting the train finally came. Weekend at last!" }, accept: ["finally", "at last", "at long last"], drill: { jp: "Ik heb eindelijk een baan", en: "I've finally got a job" }, hint: "AYN-de-luk (het einde, u50). At last, after waiting: eindelijk! Uiteindelijk = in the end, without the waiting." },
        { id: "nl-u74l4-alweer", type: "vocab", front: "alweer", reading: "alweer", meaning: "yet again (already again)", example: { jp: "Is de trein alweer te laat? Dat is de derde keer deze week!", en: "Is the train late again? That's the third time this week!" }, accept: ["once again", "already again", "again already"], drill: { jp: "Het regent alweer", en: "It's raining again" }, hint: "al-WAYR, stress on WAYR. al (u12) + weer (u12), often with a sigh: alweer! = not again! Also 'already' when time flew: is het alweer vrijdag? = is it Friday already?" },
        { id: "nl-u74l4-opeens", type: "vocab", front: "opeens", reading: "opeens", meaning: "suddenly (unexpectedly)", example: { jp: "We zaten rustig op het terras en opeens begon het te regenen.", en: "We were sitting quietly on the terrace and suddenly it started to rain." }, accept: ["suddenly", "all of a sudden", "unexpectedly"], drill: { jp: "Opeens was het licht uit", en: "Suddenly the light went out" }, hint: "op-AYNS, stress on EENS. The same 'suddenly' as ineens (u14) — but ONLY suddenly: ineens can also mean 'in one go' (alles ineens betalen = pay it all at once), opeens never can. First in the sentence it pushes the verb second: opeens begon het. Plotseling (u59) is the more written word." },
        { id: "nl-u74l4-nergens", type: "vocab", front: "nergens", reading: "nergens", meaning: "nowhere (not anywhere)", example: { jp: "Ik heb overal gezocht, maar ik kan mijn bril nergens vinden.", en: "I've looked everywhere, but I can't find my glasses anywhere." }, accept: ["nowhere", "not anywhere", "no place"], drill: { jp: "Dat slaat nergens op", en: "That makes no sense" }, hint: "NER-khens. The no-word for places, as niets (u12) is for things. Nergens op slaan = to make no sense at all." },
        { id: "nl-u74l4-vanzelf", type: "vocab", front: "vanzelf", reading: "vanzelf", meaning: "by itself (automatically)", example: { jp: "De deur gaat vanzelf dicht. Dat spreekt vanzelf.", en: "The door closes by itself. That goes without saying." }, accept: ["by itself", "automatically", "of its own accord"], drill: { jp: "De pijn gaat vanzelf weg", en: "The pain will go away by itself" }, hint: "van-ZELF (zelf, u50). Without anyone's help: het gaat vanzelf. Dat spreekt vanzelf = that goes without saying." },
        { id: "nl-u74l4-allang", type: "vocab", front: "allang", reading: "allang", meaning: "long since (for ages)", example: { jp: "Weet je dat Bram gaat verhuizen? Ja, dat weet ik allang.", en: "Do you know Bram is moving? Yes, I've known that for ages." }, accept: ["long since", "for ages", "long ago", "a long time already"], drill: { jp: "De trein is allang weg", en: "The train left ages ago" }, hint: "al-LANG, stress on lang. al (u12) + lang: true for a long time already — often with a touch of 'obviously': dat weet ik allang!" },
      ],
    },
  ],
};
