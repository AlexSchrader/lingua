// NL Unit 70 — Passief en indirecte rede ("The passive and reported speech") — B1
// Slot u70, Grammar 7. The passive is worden + participle for something being done
// (het wordt gebouwd) and zijn + participle for the finished state (het is gemeld);
// the doer, if named, comes with door. Reported speech is dat/of + verb-final with the
// tense shifted back (Ze zei dat ze moe was). `worden` is carded in A1/A2 and used
// freely; its slot here is de woordvoerder, the voice behind most passive news lines.
// The other cards are the reporting verbs a B1 reader meets in news, notices and
// conversation; the examples carry the passive and the dat/of clauses.
// beweren is u51's and bevestigen, antwoorden, herhalen and uitleggen are A2's — used,
// not re-carded. door (u45) is the agent preposition.
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT70 = {
  id: "nl-u70",
  lang: "nl",
  title: "Passief en indirecte rede",
  order: 70,
  stage: "b1",
  lessons: [
    {
      id: "nl-u70l1",
      unit: 70,
      lesson: 1,
      title: "The passive: worden + participle",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Say what is being done without saying who does it — het wordt aangekondigd, men zegt dat… — and add the doer with door.",
      items: [
        { id: "nl-u70l1-woordvoerder", type: "vocab", front: "de woordvoerder", reading: "dewoordvoerder", meaning: "spokesperson", example: { jp: "Volgens een woordvoerder van de politie wordt de weg morgen weer geopend.", en: "According to a police spokesperson, the road will be reopened tomorrow." }, accept: ["spokesman", "spokeswoman", "press officer"], drill: { jp: "De woordvoerder wilde niets zeggen", en: "The spokesperson wouldn't say anything" }, hint: "WOHRT-voor-der, oe = 'oo'. Plural: woordvoerders. het woord + voeren (to lead, to carry): the one who speaks for a company, the police or a minister. News lines with a woordvoerder are full of the passive: er wordt onderzocht = it is being looked into." },
        { id: "nl-u70l1-men", type: "vocab", front: "men", reading: "men", meaning: "one (people in general)", example: { jp: "Men zegt dat het morgen gaat regenen. Dat werd vanochtend ook op het nieuws gezegd.", en: "They say it's going to rain tomorrow. That was also said on the news this morning." }, accept: ["one", "people", "they (in general)", "you (generic)"], drill: { jp: "In Nederland eet men veel kaas", en: "In the Netherlands people eat a lot of cheese" }, hint: "MEN, spelled like English 'men' but it means 'one' — always with a singular verb: men zegt. Formal; in speech je or ze: ze zeggen dat… An active way round the passive." },
        { id: "nl-u70l1-aankondigen", type: "vocab", front: "aankondigen", reading: "aankondigen", meaning: "to announce", example: { jp: "Op het perron wordt de vertraging aangekondigd: de trein komt twintig minuten later.", en: "On the platform the delay is announced: the train is coming twenty minutes later." }, accept: ["announce", "make public", "declare (publicly)"], drill: { jp: "Ze willen het morgen aankondigen", en: "They want to announce it tomorrow" }, hint: "AAN-kon-di-khen, separable: ik kondig aan, kondigde aan, heeft aangekondigd. Passive: het wordt aangekondigd = it is (being) announced." },
        { id: "nl-u70l1-informeren", type: "vocab", front: "informeren", reading: "informeren", meaning: "to inform", example: { jp: "De klanten worden met een e-mail geïnformeerd over de nieuwe prijzen.", en: "Customers are being informed of the new prices by email." }, accept: ["inform", "keep informed", "let know"], drill: { jp: "Wij zullen u snel informeren", en: "We will inform you soon" }, hint: "in-for-MAY-ren. Perfect heeft geïnformeerd — the trema of u1 splits ge|ï. Informeren naar = to ask after: ik informeer naar de prijs." },
        { id: "nl-u70l1-waarschuwen", type: "vocab", front: "waarschuwen", reading: "waarschuwen", meaning: "to warn", example: { jp: "Iedereen werd gewaarschuwd voor het slechte weer, maar niemand bleef thuis.", en: "Everyone was warned about the bad weather, but nobody stayed at home." }, accept: ["warn", "caution", "alert"], drill: { jp: "Ik wil je even waarschuwen", en: "I just want to warn you" }, hint: "WAAR-skhuu-wen — sch is s + the throat sound. Regular: waarschuwde, heeft gewaarschuwd. Waarschuwen voor = warn about: ik waarschuw je voor de hond." },
        { id: "nl-u70l1-melden", type: "vocab", front: "melden", reading: "melden", meaning: "to report (to someone in charge)", example: { jp: "Het ongeluk werd meteen bij de politie gemeld.", en: "The accident was reported to the police straight away." }, accept: ["report", "notify", "inform (officially)"], drill: { jp: "Je moet het bij de baas melden", en: "You have to report it to the boss" }, hint: "MEL-den. Regular: meldde, heeft gemeld. Melden bij = report to. Zich ziek melden (u25) is the same verb with zich." },
      ],
    },
    {
      id: "nl-u70l2",
      unit: 70,
      lesson: 2,
      title: "Done and official: is + participle",
      cefr: "B1",
      dominantMode: "recognize",
      canDo: "Read notices that say what has been done — het is gemeld, dat wordt nagevraagd, ons is meegedeeld dat… — and pass a message on.",
      items: [
        { id: "nl-u70l2-verklaren", type: "vocab", front: "verklaren", reading: "verklaren", meaning: "to declare (explain why)", example: { jp: "De minister heeft verklaard dat de nieuwe wet klaar is. Hoe verklaar je dat het nu pas gebeurt?", en: "The minister has declared that the new law is ready. How do you explain that it's only happening now?" }, accept: ["declare", "explain (account for)", "state officially"], drill: { jp: "Kun jij dat verklaren", en: "Can you explain that" }, hint: "ver-KLAA-ren. Regular: verklaarde, heeft verklaard. Two senses: declare officially, and explain WHY something is so (uitleggen = explain HOW)." },
        { id: "nl-u70l2-vermelden", type: "vocab", front: "vermelden", reading: "vermelden", meaning: "to mention (in writing)", example: { jp: "De prijs wordt niet op de website vermeld, maar hij staat wel in de brief.", en: "The price isn't mentioned on the website, but it is in the letter." }, accept: ["mention", "state", "list (in writing)"], drill: { jp: "Vergeet niet je naam te vermelden", en: "Don't forget to put your name" }, hint: "ver-MEL-den. Regular: vermeldde, heeft vermeld. Formal, mostly about texts: staat vermeld = is stated. In speech: noemen." },
        { id: "nl-u70l2-meedelen", type: "vocab", front: "meedelen", reading: "meedelen", meaning: "to notify (tell officially)", example: { jp: "Ons is meegedeeld dat de vergadering is verzet.", en: "We have been informed that the meeting has been moved." }, accept: ["notify", "inform", "tell (officially)"], drill: { jp: "De directeur wil iets meedelen", en: "The director has an announcement" }, hint: "MAY-day-len, separable: ik deel mee, deelde mee, heeft meegedeeld. Formal, from offices and schools; een mededeling = an announcement." },
        { id: "nl-u70l2-doorgeven", type: "vocab", front: "doorgeven", reading: "doorgeven", meaning: "to pass on (a message)", example: { jp: "Het bericht is al aan de baas doorgegeven. Geef jij het nummer aan Sanne door?", en: "The message has already been passed on to the boss. Will you pass the number on to Sanne?" }, accept: ["pass on", "forward", "relay"], drill: { jp: "Kun je dit aan Daan doorgeven", en: "Can you pass this on to Daan" }, hint: "DOHR-khay-ven, separable: ik geef door, gaf door, heeft doorgegeven. Also at table: geef het zout even door." },
        { id: "nl-u70l2-navragen", type: "vocab", front: "navragen", reading: "navragen", meaning: "to inquire (look into)", example: { jp: "Dat moet nog worden nagevraagd. Ik vraag het morgen bij de receptie na.", en: "That still needs to be looked into. I'll ask at reception tomorrow." }, accept: ["inquire", "check (by asking)", "find out", "look into"], drill: { jp: "Ik zal het voor je navragen", en: "I'll find out for you" }, hint: "NAA-vraa-khen, separable: ik vraag na, vroeg na, heeft nagevraagd. Asking around to check a fact — not vragen naar (ask for)." },
        { id: "nl-u70l2-erkennen", type: "vocab", front: "erkennen", reading: "erkennen", meaning: "to acknowledge (officially)", example: { jp: "Het probleem is nu door de gemeente erkend, en de buren zijn blij.", en: "The problem has now been acknowledged by the council, and the neighbours are happy." }, accept: ["acknowledge", "recognise (officially)", "admit (formally)", "recognize (officially)"], drill: { jp: "Wij erkennen onze fout", en: "We acknowledge our mistake" }, hint: "er-KEN-nen, built on kennen. Regular: erkende, heeft erkend. Not herkennen = to recognise a face." },
      ],
    },
    {
      id: "nl-u70l3",
      unit: 70,
      lesson: 3,
      title: "Reported speech: dat, of and the verb at the end",
      cefr: "B1",
      dominantMode: "produce",
      canDo: "Report what someone said or asked — Hij gaf toe dat hij het vergeten was. Ze vroeg of we naar huis gingen. — shifting the tense back.",
      items: [
        { id: "nl-u70l3-blijken", type: "vocab", front: "blijken", reading: "blijken", meaning: "to turn out (prove)", example: { jp: "Het bleek dat de trein al vertrokken was. Uit het onderzoek blijkt dat we te weinig slapen.", en: "It turned out that the train had already left. The research shows that we sleep too little." }, accept: ["turn out", "prove (to be)", "appear (from evidence)"], drill: { jp: "Dat zal nog moeten blijken", en: "That remains to be seen" }, hint: "BLAY-ken. Irregular: bleek/bleken, perfect is gebleken. Het blijkt dat… = it turns out that…; uit X blijkt = X shows." },
        { id: "nl-u70l3-toegeven", type: "vocab", front: "toegeven", reading: "toegeven", meaning: "to admit (concede)", example: { jp: "Daan gaf toe dat hij het vergeten was. Ik moet toegeven dat hij eerlijk is.", en: "Daan admitted that he had forgotten it. I have to admit that he's honest." }, accept: ["admit", "concede", "give in"], drill: { jp: "Hij wil het niet toegeven", en: "He won't admit it" }, hint: "TOO-khay-ven, separable: ik geef toe, gaf toe, heeft toegegeven. Reported: 'ik ben het vergeten' → hij gaf toe dat hij het vergeten was." },
        { id: "nl-u70l3-ontkennen", type: "vocab", front: "ontkennen", reading: "ontkennen", meaning: "to deny", example: { jp: "De minister ontkende dat hij iets van het plan wist.", en: "The minister denied that he knew anything about the plan." }, accept: ["deny", "refuse to admit", "contradict"], drill: { jp: "Hij blijft het ontkennen", en: "He keeps denying it" }, hint: "ont-KEN-nen. Regular: ontkende, heeft ontkend. The opposite of toegeven. Tense shift: 'ik weet niets' → hij ontkende dat hij iets wist." },
        { id: "nl-u70l3-benadrukken", type: "vocab", front: "benadrukken", reading: "benadrukken", meaning: "to emphasise (stress)", example: { jp: "De dokter benadrukte dat ik genoeg water moest drinken.", en: "The doctor stressed that I had to drink enough water." }, accept: ["emphasise", "stress", "underline", "to emphasize (stress)", "emphasize"], drill: { jp: "Ik wil dit graag benadrukken", en: "I'd like to emphasise this" }, hint: "be-NAA-druk-ken (de nadruk = emphasis). Regular: benadrukte, heeft benadrukt. Tense shift: 'je moet' → dat ik moest." },
        { id: "nl-u70l3-opmerken", type: "vocab", front: "opmerken", reading: "opmerken", meaning: "to remark (notice)", example: { jp: "Fleur merkte op dat het al laat was, en ze vroeg of we naar huis gingen.", en: "Fleur remarked that it was already late, and she asked whether we were going home." }, accept: ["remark", "observe", "point out", "notice"], drill: { jp: "Mag ik iets opmerken", en: "May I make a remark" }, hint: "OP-mer-ken, separable: ik merk op, merkte op, heeft opgemerkt. Say in passing — or notice: niemand had het opgemerkt. A yes/no question is reported with of." },
        { id: "nl-u70l3-toevoegen", type: "vocab", front: "toevoegen", reading: "toevoegen", meaning: "to add (say more)", example: { jp: "Hij zei dat hij kwam, en hij voegde eraan toe dat hij wat later zou zijn.", en: "He said he was coming, and he added that he would be a bit later." }, accept: ["add", "say in addition", "put in"], drill: { jp: "Wil je nog iets toevoegen", en: "Do you want to add anything" }, hint: "TOO-voo-khen, separable: ik voeg toe, voegde toe, heeft toegevoegd. Reporting: eraan toevoegen dat… In the kitchen: zout toevoegen." },
      ],
    },
    {
      id: "nl-u70l4",
      unit: 70,
      lesson: 4,
      title: "How it was said — and whether to believe it",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Say how something was said — whispered, shouted, sworn — and signal doubt about a claim: zogenaamd ziek, aldus de minister.",
      items: [
        { id: "nl-u70l4-fluisteren", type: "vocab", front: "fluisteren", reading: "fluisteren", meaning: "to whisper", example: { jp: "Waarom fluister je? Ze fluisterde dat het kind al sliep.", en: "Why are you whispering? She whispered that the child was already asleep." }, accept: ["whisper", "murmur", "speak softly"], drill: { jp: "In de bibliotheek moet je fluisteren", en: "In the library you have to whisper" }, hint: "FLUY-ste-ren, ui as in huis. Regular: fluisterde, heeft gefluisterd." },
        { id: "nl-u70l4-schreeuwen", type: "vocab", front: "schreeuwen", reading: "schreeuwen", meaning: "to shout (yell)", example: { jp: "Hij schreeuwde dat iedereen naar buiten moest gaan.", en: "He shouted that everyone had to go outside." }, accept: ["shout", "scream", "yell"], drill: { jp: "De kinderen schreeuwen in de tuin", en: "The children are shouting in the garden" }, hint: "SKHRAY-wen — sch is s + the throat sound, eeuw is ay + w. Regular: schreeuwde, heeft geschreeuwd. Roepen (u39) = call out; schreeuwen is louder, often angry." },
        { id: "nl-u70l4-mompelen", type: "vocab", front: "mompelen", reading: "mompelen", meaning: "to mumble (mutter)", example: { jp: "Daan mompelde dat hij er niets van wist, maar niemand begreep wat hij zei.", en: "Daan mumbled that he didn't know anything about it, but nobody understood what he said." }, accept: ["mumble", "mutter", "murmur (unclearly)"], drill: { jp: "Je moet niet zo mompelen", en: "You shouldn't mumble like that" }, hint: "MOM-pe-len. Regular: mompelde, heeft gemompeld. Saying something unclearly, half to yourself — fluisteren is soft but clear." },
        { id: "nl-u70l4-zweren", type: "vocab", front: "zweren", reading: "zweren", meaning: "to swear (on oath)", example: { jp: "Hij zweert dat hij niets gezien heeft, maar niemand gelooft het.", en: "He swears he didn't see anything, but nobody believes it." }, accept: ["swear", "vow", "promise (solemnly)"], drill: { jp: "Wil je dat zweren", en: "Will you swear to that" }, hint: "ZWAY-ren. Irregular: zwoer/zwoeren, perfect heeft gezworen. Swearing that something is true — bad language is vloeken." },
        { id: "nl-u70l4-zogenaamd", type: "vocab", front: "zogenaamd", reading: "zogenaamd", meaning: "so-called (supposedly)", example: { jp: "Daan was zogenaamd ziek, maar gisteren zat hij gewoon op het terras.", en: "Daan was supposedly ill, but yesterday he was just sitting on the terrace." }, accept: ["so-called", "supposedly", "allegedly"], drill: { jp: "Dat is zogenaamd gratis", en: "That's supposedly free" }, hint: "zoh-khe-NAAMT. Signals doubt: zogenaamd ziek = 'ill', and you don't believe it. -e form: de zogenaamde expert." },
        { id: "nl-u70l4-aldus", type: "vocab", front: "aldus", reading: "aldus", meaning: "thus (as stated by)", example: { jp: "Het wordt een koude winter, aldus de minister.", en: "It's going to be a cold winter, according to the minister." }, accept: ["thus", "according to", "so said"], drill: { jp: "Het is gratis aldus de website", en: "It's free, according to the website" }, hint: "AL-dus. Newspaper style: after a quote it names who said it. Also 'thus, in this way'. In speech: volgens (u29)." },
      ],
    },
  ],
};
