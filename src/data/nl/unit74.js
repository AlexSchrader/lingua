// NL Unit 74 — Kleine woorden die nog ontbraken ("Small words still missing") — B1
// Slot u74, the first B1 coverage unit: words the core inventory measured as missing
// after A2. The object pronouns mij, jou, hem and hen had never been carded (examples
// leaned on the unstressed me/je/ze); erg, open, weg, per and horen were measured gaps.
// The refill is other high-frequency words no theme owned: zichzelf, halen, tonen,
// merken, bestaan, beide, hard, zacht, stil, eindelijk, opnieuw, opeens, nergens,
// vanzelf, allang. alleen and dicht are A2's (u50, u27). ergens (u54) and inmiddels
// (u59) went to the lower slots.
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT74 = {
  id: "nl-u74",
  lang: "nl",
  title: "Kleine woorden die nog ontbraken",
  order: 74,
  stage: "b1",
  lessons: [
    {
      id: "nl-u74l1",
      unit: 74,
      lesson: 1,
      title: "Object pronouns: mij, jou, hem, hen",
      cefr: "B1",
      dominantMode: "produce",
      canDo: "Say who something happens to — Kun je mij helpen? Ik heb hem gebeld. Ik denk aan hen. — and choose the stressed or the short form.",
      items: [
        { id: "nl-u74l1-mij", type: "vocab", front: "mij", reading: "mij", meaning: "me (object)", example: { jp: "Kun je mij helpen? Ja, ik help je graag.", en: "Can you help me? Yes, I'm happy to help you." }, accept: ["me", "for me", "with me"], drill: { jp: "Geef mij maar thee", en: "I'll have tea, please" }, hint: "MAY. The object form of ik: hij ziet mij. Unstressed it is me (muh): hij ziet me. After a preposition: met mij, voor mij. Volgens mij = I think." },
        { id: "nl-u74l1-jou", type: "vocab", front: "jou", reading: "jou", meaning: "you (object, informal)", example: { jp: "Ik heb jou gisteren gezien, maar jij zag mij niet.", en: "I saw you yesterday, but you didn't see me." }, accept: ["you", "for you", "with you"], drill: { jp: "Dit cadeau is voor jou", en: "This present is for you" }, hint: "YOW. The stressed object form of jij: ik bel jou, niet Daan. Unstressed it is je: ik bel je. Not jouw (your) — same sound, different job." },
        { id: "nl-u74l1-hem", type: "vocab", front: "hem", reading: "hem", meaning: "him", example: { jp: "Ken je Bram? Ik zie hem elke dag in de trein, maar ik praat nooit met hem.", en: "Do you know Bram? I see him every day on the train, but I never talk to him." }, accept: ["to him", "for him", "it (a de-word)"], drill: { jp: "Ik heb hem gebeld", en: "I called him" }, hint: "HEM. The object form of hij. Also 'it' for a de-word: de sleutel? Ik heb hem! Unstressed often written 'm." },
        { id: "nl-u74l1-hen", type: "vocab", front: "hen", reading: "hen", meaning: "them (object)", example: { jp: "Mijn ouders wonen in Utrecht. Ik bezoek hen elke zondag.", en: "My parents live in Utrecht. I visit them every Sunday." }, accept: ["them", "for them", "with them"], drill: { jp: "Ik denk vaak aan hen", en: "I often think of them" }, hint: "HEN. 'Them' for people, after a verb or a preposition: met hen, voor hen. Hun (u4) = their. In speech most people simply say ze." },
        { id: "nl-u74l1-zichzelf", type: "vocab", front: "zichzelf", reading: "zichzelf", meaning: "himself (herself, themselves)", example: { jp: "Lotte kijkt in de spiegel en lacht naar zichzelf.", en: "Lotte looks in the mirror and smiles at herself." }, accept: ["himself", "herself", "itself", "oneself", "themselves"], drill: { jp: "Hij denkt alleen aan zichzelf", en: "He only thinks of himself" }, hint: "zikh-ZELF. zich + zelf (u50): the stressed 'himself/herself/themselves'. Mezelf, jezelf and onszelf work the same way. Jezelf zijn = to be yourself." },
        { id: "nl-u74l1-horen", type: "vocab", front: "horen", reading: "horen", meaning: "to hear", example: { jp: "Hoor je dat? Ik hoor muziek bij de buren.", en: "Do you hear that? I can hear music at the neighbours'." }, accept: ["hear", "belong (horen bij)", "be supposed to"], drill: { jp: "Ik kan je niet goed horen", en: "I can't hear you well" }, hint: "HOH-ren. Regular: hoorde, heeft gehoord. Hearing (horen) vs listening (luisteren, u38). Also: dat hoort zo = that's how it should be; horen bij = belong to." },
      ],
    },
    {
      id: "nl-u74l2",
      unit: 74,
      lesson: 2,
      title: "Open, gone, fetch, show",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Say that something is open or gone, go and fetch it, show it to someone, notice it — and say that something exists.",
      items: [
        { id: "nl-u74l2-open", type: "vocab", front: "open", reading: "open", meaning: "open (not closed)", example: { jp: "Is de supermarkt op zondag open? Ja, maar de bakker is dicht.", en: "Is the supermarket open on Sunday? Yes, but the baker's is closed." }, accept: ["opened", "not shut", "not closed"], drill: { jp: "Het raam staat open", en: "The window is open" }, hint: "OH-pen. The opposite of dicht (u27): de deur staat open. It never takes an -e: een open deur. The verb is openen or opendoen." },
        { id: "nl-u74l2-weg", type: "vocab", front: "weg", reading: "weg", meaning: "away (gone)", example: { jp: "Mijn fiets is weg! Hij stond hier gisteren nog.", en: "My bike is gone! It was still here yesterday." }, accept: ["away", "gone", "off", "lost"], drill: { jp: "Ik ga morgen weg", en: "I'm leaving tomorrow" }, hint: "WEKH. Weg zijn = be gone; weggaan = leave. Not de weg (u23, road): this weg never takes an article." },
        { id: "nl-u74l2-halen", type: "vocab", front: "halen", reading: "halen", meaning: "to fetch (go and get)", example: { jp: "Ik haal even brood bij de bakker. Zal ik ook melk halen?", en: "I'm just getting bread at the baker's. Shall I get milk too?" }, accept: ["fetch", "get", "go and get", "collect"], drill: { jp: "Kun jij de kinderen halen", en: "Can you pick up the children" }, hint: "HAA-len. Regular: haalde, heeft gehaald. Go and get something and bring it back. Also: de trein halen = catch the train; een tien halen = get a ten." },
        { id: "nl-u74l2-tonen", type: "vocab", front: "tonen", reading: "tonen", meaning: "to show", example: { jp: "Bij de deur moet je je kaartje tonen.", en: "At the door you have to show your ticket." }, accept: ["show", "display", "present (show)"], drill: { jp: "Ik wil u iets tonen", en: "I want to show you something" }, hint: "TOH-nen. Regular: toonde, heeft getoond. A bit formal; in speech: laten zien (ik laat het je zien)." },
        { id: "nl-u74l2-merken", type: "vocab", front: "merken", reading: "merken", meaning: "to notice", example: { jp: "Ik merkte pas thuis dat mijn portemonnee weg was.", en: "I only noticed at home that my wallet was gone." }, accept: ["notice", "sense", "realise", "realize"], drill: { jp: "Je zult het snel merken", en: "You'll notice it soon" }, hint: "MER-ken. Regular: merkte, heeft gemerkt. Noticing something happen. Het merk (u27, brand) is another word; opmerken (u70) = remark." },
        { id: "nl-u74l2-bestaan", type: "vocab", front: "bestaan", reading: "bestaan", meaning: "to exist", example: { jp: "Bestaat dat woord echt? Ja, het bestaat, maar je hoort het niet vaak.", en: "Does that word really exist? Yes, it exists, but you don't hear it often." }, accept: ["exist", "be (exist)", "consist (of)"], drill: { jp: "Die winkels bestaan niet meer", en: "Those shops don't exist any more" }, hint: "be-STAAN. Irregular like staan: bestond, heeft bestaan. Bestaan uit = consist of: het team bestaat uit vijf mensen." },
      ],
    },
    {
      id: "nl-u74l3",
      unit: 74,
      lesson: 3,
      title: "How much and how loud",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Say how strongly or loudly — erg koud, hard regenen, zacht praten, stil zijn — and give a rate: twee euro per kilo.",
      items: [
        { id: "nl-u74l3-erg", type: "vocab", front: "erg", reading: "erg", meaning: "very (awfully); bad", example: { jp: "Het was erg druk in de stad, dus ik ben te laat. Sorry! Dat is niet erg.", en: "It was very busy in town, so I'm late. Sorry! — That's OK." }, accept: ["very", "awfully", "really", "bad"], drill: { jp: "Het is erg koud vandaag", en: "It's very cold today" }, hint: "ERKH. Before an adjective = very, a bit stronger than heel (u10): erg mooi. On its own = bad: dat is niet erg = that's OK, no problem." },
        { id: "nl-u74l3-per", type: "vocab", front: "per", reading: "per", meaning: "each (per unit)", example: { jp: "De appels kosten twee euro per kilo, en de trein kost tien euro per persoon.", en: "The apples cost two euros a kilo, and the train costs ten euros per person." }, accept: ["each", "for each", "for every"], drill: { jp: "Ik werk vier dagen per week", en: "I work four days a week" }, hint: "PER, as in English: per week, per persoon. Also 'by': per post, per e-mail." },
        { id: "nl-u74l3-beide", type: "vocab", front: "beide", reading: "beide", meaning: "both (before a noun)", example: { jp: "Beide kinderen spreken Nederlands en Engels.", en: "Both children speak Dutch and English." }, accept: ["both", "the two", "both of the"], drill: { jp: "Ik ken beide zussen", en: "I know both sisters" }, hint: "BAY-de. Before a noun: beide kinderen. After the verb you say allebei (u50): ze spreken allebei Nederlands." },
        { id: "nl-u74l3-hard", type: "vocab", front: "hard", reading: "hard", meaning: "hard (loud, fast)", example: { jp: "Praat niet zo hard, het kind slaapt. Daan werkt hard, maar hij rijdt ook te hard.", en: "Don't talk so loud, the child is asleep. Daan works hard, but he also drives too fast." }, accept: ["loud", "loudly", "fast (too fast)", "firm"], drill: { jp: "Het regent hard vandaag", en: "It's raining hard today" }, hint: "HART, final d = t. Three senses: hard (not soft), loud (praat niet zo hard), fast (te hard rijden). -e form: een harde stoel." },
        { id: "nl-u74l3-zacht", type: "vocab", front: "zacht", reading: "zacht", meaning: "soft (quiet, gentle)", example: { jp: "Het bed is lekker zacht. Kun je wat zachter praten?", en: "The bed is nice and soft. Could you talk a bit more quietly?" }, accept: ["soft", "quiet", "gentle", "mild"], drill: { jp: "De muziek staat te zacht", en: "The music is too quiet" }, hint: "ZAKHT, ch = the throat sound. The opposite of hard in every sense: zacht praten = speak quietly; een zachte winter = a mild winter." },
        { id: "nl-u74l3-stil", type: "vocab", front: "stil", reading: "stil", meaning: "silent (still)", example: { jp: "Het is erg stil in huis nu de kinderen op school zijn.", en: "It's very quiet in the house now the children are at school." }, accept: ["silent", "still", "quiet (no sound)"], drill: { jp: "De kinderen zijn eindelijk stil", en: "The children are finally quiet" }, hint: "STIL. No sound, no movement: stil zitten = sit still. Stil! = quiet! -e form: een stille straat." },
      ],
    },
    {
      id: "nl-u74l4",
      unit: 74,
      lesson: 4,
      title: "Finally, suddenly, by itself",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Tell when and how something happened — eindelijk, opeens, opnieuw, vanzelf, allang — and say you can find it nowhere.",
      items: [
        { id: "nl-u74l4-eindelijk", type: "vocab", front: "eindelijk", reading: "eindelijk", meaning: "finally (at last)", example: { jp: "Na drie uur wachten kwam de trein eindelijk. Eindelijk weekend!", en: "After three hours of waiting the train finally came. Weekend at last!" }, accept: ["finally", "at last", "at long last"], drill: { jp: "Ik heb eindelijk een baan", en: "I've finally got a job" }, hint: "AYN-de-luk (het einde, u50). At last, after waiting: eindelijk! Uiteindelijk = in the end, without the waiting." },
        { id: "nl-u74l4-opnieuw", type: "vocab", front: "opnieuw", reading: "opnieuw", meaning: "again (anew, from scratch)", example: { jp: "De computer deed het niet, dus ik moest alles opnieuw doen.", en: "The computer wasn't working, so I had to do everything again." }, accept: ["anew", "from scratch", "once more", "over again"], drill: { jp: "Probeer het opnieuw", en: "Try again" }, hint: "op-NIEUW, ieuw = ee + w. Starting over: opnieuw beginnen. Weer (u12) is the everyday 'again'." },
        { id: "nl-u74l4-opeens", type: "vocab", front: "opeens", reading: "opeens", meaning: "suddenly (all at once)", example: { jp: "We zaten rustig op het terras en opeens begon het te regenen.", en: "We were sitting quietly on the terrace and suddenly it started to rain." }, accept: ["suddenly", "all of a sudden", "all at once"], drill: { jp: "Opeens was het licht uit", en: "Suddenly the light went out" }, hint: "op-AYNS, the same as ineens. First in the sentence it pushes the verb second: opeens begon het. Plotseling (u59) is the more written word." },
        { id: "nl-u74l4-nergens", type: "vocab", front: "nergens", reading: "nergens", meaning: "nowhere (not anywhere)", example: { jp: "Ik heb overal gezocht, maar ik kan mijn bril nergens vinden.", en: "I've looked everywhere, but I can't find my glasses anywhere." }, accept: ["nowhere", "not anywhere", "no place"], drill: { jp: "Dat slaat nergens op", en: "That makes no sense" }, hint: "NER-khens. The no-word for places, as niets (u12) is for things. Nergens op slaan = to make no sense at all." },
        { id: "nl-u74l4-vanzelf", type: "vocab", front: "vanzelf", reading: "vanzelf", meaning: "by itself (automatically)", example: { jp: "De deur gaat vanzelf dicht. Dat spreekt vanzelf.", en: "The door closes by itself. That goes without saying." }, accept: ["by itself", "automatically", "of its own accord"], drill: { jp: "De pijn gaat vanzelf weg", en: "The pain will go away by itself" }, hint: "van-ZELF (zelf, u50). Without anyone's help: het gaat vanzelf. Dat spreekt vanzelf = that goes without saying." },
        { id: "nl-u74l4-allang", type: "vocab", front: "allang", reading: "allang", meaning: "long since (for ages)", example: { jp: "Weet je dat Bram gaat verhuizen? Ja, dat weet ik allang.", en: "Do you know Bram is moving? Yes, I've known that for ages." }, accept: ["long since", "for ages", "long ago", "a long time already"], drill: { jp: "De trein is allang weg", en: "The train left ages ago" }, hint: "al-LANG, stress on lang. al (u12) + lang: true for a long time already — often with a touch of 'obviously': dat weet ik allang!" },
      ],
    },
  ],
};
