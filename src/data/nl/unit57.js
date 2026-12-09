// NL Unit 57 — Gemengde gevoelens ("Mixed feelings") — B1
// Slot u57 (emotion-fine). The finer shades past the A2 basics of u22: relief,
// gratitude, irritation, regret, shame, worry and comfort, said in two-clause
// sentences that give the reason (omdat, toen, maar, hoewel).
// Deviation: teleurgesteld, bezorgd, eenzaam, tevreden (u22) and nieuwsgierig (u31)
// were already carded — used here, refilled with woede, verdriet, heimwee, troosten…
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT57 = {
  id: "nl-u57",
  lang: "nl",
  title: "Gemengde gevoelens",
  order: 57,
  stage: "b1",
  lessons: [
    {
      id: "nl-u57l1",
      unit: 57,
      lesson: 1,
      title: "Relief, gratitude and being moved",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Say that you are relieved, grateful or moved, and why: Ik was opgelucht toen de dokter zei dat alles goed was.",
      items: [
        { id: "nl-u57l1-opgelucht", type: "vocab", front: "opgelucht", reading: "opgelucht", meaning: "relieved", example: { jp: "Ik was echt opgelucht toen de dokter zei dat alles goed was.", en: "I was really relieved when the doctor said everything was fine." }, accept: ["reassured", "at ease", "eased"], drill: { jp: "Daan is opgelucht na het examen", en: "Daan is relieved after the exam" }, hint: "OP-khe-lukht — throat g, ch as in Scottish 'loch'. Literally 'lightened up'. The noun is de opluchting: Wat een opluchting! = What a relief!" },
        { id: "nl-u57l1-dankbaar", type: "vocab", front: "dankbaar", reading: "dankbaar", meaning: "grateful", example: { jp: "Ik ben mijn ouders dankbaar, omdat ze me altijd hebben geholpen.", en: "I'm grateful to my parents, because they have always helped me." }, accept: ["thankful", "appreciative", "obliged"], drill: { jp: "Wij zijn heel dankbaar voor alles", en: "We are very grateful for everything" }, hint: "DANK-baar. Dankbaar VOOR iets (for something); iemand dankbaar zijn = to be grateful TO someone, with no preposition. -e form: een dankbare klant. Noun: de dankbaarheid." },
        { id: "nl-u57l1-ontroerd", type: "vocab", front: "ontroerd", reading: "ontroerd", meaning: "moved (emotionally)", example: { jp: "Oma was zo ontroerd door het lied dat ze begon te huilen.", en: "Grandma was so moved by the song that she started to cry." }, accept: ["touched", "stirred", "affected (moved)"], drill: { jp: "Het publiek was echt ontroerd", en: "The audience was really moved" }, hint: "ont-ROORT — oe = 'oo', and the final d sounds t. Ontroerd DOOR iets. Ontroerend = moving: een ontroerend verhaal. Never 'moved house' — that is verhuizen." },
        { id: "nl-u57l1-waarderen", type: "vocab", front: "waarderen", reading: "waarderen", meaning: "to appreciate (value)", example: { jp: "Ik waardeer het echt dat je gekomen bent, want ik weet dat je het druk hebt.", en: "I really appreciate that you came, because I know you're busy." }, accept: ["appreciate", "value", "esteem"], drill: { jp: "De klanten waarderen het nieuwe menu", en: "The customers appreciate the new menu" }, hint: "waar-DAY-ren, stress on DAY. waardeerde, heeft gewaardeerd. Ik waardeer het (dat…) = I appreciate it (that…). Related: de waarde (value), which comes in u58." },
        { id: "nl-u57l1-enthousiast", type: "vocab", front: "enthousiast", reading: "enthousiast", meaning: "enthusiastic", example: { jp: "Bram was meteen enthousiast toen ik vertelde dat we naar Spanje gingen.", en: "Bram was immediately enthusiastic when I said we were going to Spain." }, accept: ["keen", "eager", "excited"], drill: { jp: "De kinderen zijn heel enthousiast", en: "The children are very enthusiastic" }, hint: "an-too-ZHAST — the th is a plain t, ou = 'oo', si = 'zh'. Enthousiast OVER iets. -e form: een enthousiaste groep." },
        { id: "nl-u57l1-vreugde", type: "vocab", front: "de vreugde", reading: "devreugde", meaning: "joy", example: { jp: "Ze huilde van vreugde toen haar zoon na een jaar weer thuiskwam.", en: "She cried with joy when her son came home again after a year." }, accept: ["delight", "gladness", "elation"], drill: { jp: "De vreugde van de kinderen was groot", en: "The children's joy was great" }, hint: "VREUKH-de — the eu of u1, then a throat g. A de-word, no plural. Van vreugde huilen / springen = to cry / jump for joy. A bit more literary than blij zijn, which is how you'd usually say it." },
      ],
    },
    {
      id: "nl-u57l2",
      unit: 57,
      lesson: 2,
      title: "Irritation, anger and hurt",
      cefr: "B1",
      dominantMode: "recognize",
      canDo: "Say what annoys or hurts you and explain why, without just saying boos: Ik erger me aan collega's die altijd te laat komen.",
      items: [
        { id: "nl-u57l2-geirriteerd", type: "vocab", front: "geïrriteerd", reading: "geirriteerd", meaning: "irritated", example: { jp: "Mijn baas was geïrriteerd, omdat ik weer te laat was voor de vergadering.", en: "My boss was irritated, because I was late for the meeting again." }, accept: ["annoyed", "vexed", "irked"], drill: { jp: "Waarom ben jij zo geïrriteerd", en: "Why are you so irritated" }, hint: "khe-ee-ree-TAYRT — the trema on ï (u1) says: new syllable, ge-ïr. -e form: een geïrriteerde klant. From irriteren. Slightly formal; spoken Dutch also says geërgerd or chagrijnig." },
        { id: "nl-u57l2-ergeren", type: "vocab", front: "zich ergeren", reading: "zichergeren", meaning: "to be annoyed (by)", example: { jp: "Ik erger me aan collega's die altijd te laat komen, maar ik zeg er niets van.", en: "I get annoyed by colleagues who always come late, but I don't say anything about it." }, accept: ["get annoyed", "be irritated", "be bothered"], drill: { jp: "Bram kan zich ergeren aan alles", en: "Bram can get annoyed about anything" }, hint: "ER-khe-ren, throat g. Reflexive: ik erger me, jij ergert je, hij ergert zich; ergerde, heeft zich geërgerd. Always AAN: zich ergeren aan iets. Noun: de ergernis." },
        { id: "nl-u57l2-gefrustreerd", type: "vocab", front: "gefrustreerd", reading: "gefrustreerd", meaning: "frustrated", example: { jp: "Sanne is gefrustreerd, omdat ze al maanden een baan zoekt en niets vindt.", en: "Sanne is frustrated, because she has been looking for a job for months and finds nothing." }, accept: ["exasperated", "fed up", "thwarted"], drill: { jp: "Het team was heel gefrustreerd", en: "The team was very frustrated" }, hint: "khe-fruh-STRAYRT. -e form: een gefrustreerde speler. From frustreren; the noun is de frustratie." },
        { id: "nl-u57l2-woede", type: "vocab", front: "de woede", reading: "dewoede", meaning: "anger (rage)", example: { jp: "In zijn woede zei hij dingen waar hij later spijt van had.", en: "In his anger he said things he later regretted." }, accept: ["rage", "fury", "wrath"], drill: { jp: "De woede in het land is groot", en: "The anger in the country is great" }, hint: "WOO-de, oe = 'oo'. A de-word, no plural. Stronger than being boos (u22): woede is rage. Woedend = furious. Uit woede = out of anger." },
        { id: "nl-u57l2-beledigd", type: "vocab", front: "beledigd", reading: "beledigd", meaning: "offended", example: { jp: "Mijn oma was beledigd, omdat we haar niet hadden uitgenodigd voor het feest.", en: "My grandma was offended, because we hadn't invited her to the party." }, accept: ["insulted", "affronted", "hurt (offended)"], drill: { jp: "Voel jij je beledigd", en: "Do you feel offended" }, hint: "be-LAY-dukht — the final -igd sounds -ukht. From beledigen (to insult); the noun is de belediging. Zich beledigd voelen = to feel offended." },
        { id: "nl-u57l2-kwetsen", type: "vocab", front: "kwetsen", reading: "kwetsen", meaning: "to hurt (feelings)", example: { jp: "Ik wilde je niet kwetsen, maar ik moest eerlijk zijn over wat ik dacht.", en: "I didn't want to hurt you, but I had to be honest about what I thought." }, accept: ["wound", "offend", "upset"], drill: { jp: "Woorden kunnen mensen echt kwetsen", en: "Words can really hurt people" }, hint: "KWET-sen, w ≈ v-ish. kwetste, heeft gekwetst. Hurting someone's FEELINGS; physical hurt is pijn doen. Gekwetst = hurt (emotionally): ik voel me gekwetst." },
      ],
    },
    {
      id: "nl-u57l3",
      unit: 57,
      lesson: 3,
      title: "Regret, shame and sorrow",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Talk about regret, shame and sadness and what caused them: Ik heb spijt dat ik niet naar het feest ben gegaan.",
      items: [
        { id: "nl-u57l3-spijt", type: "vocab", front: "de spijt", reading: "despijt", meaning: "regret", example: { jp: "Ik heb spijt dat ik niet naar het feest ben gegaan, want iedereen zegt dat het leuk was.", en: "I regret not going to the party, because everyone says it was fun." }, accept: ["remorse", "contrition", "regrets"], drill: { jp: "De spijt kwam pas later", en: "The regret only came later" }, hint: "SPAYT, ij as in u1. A de-word, no plural. Spijt hebben VAN iets / spijt hebben dat… = to regret. Het spijt me = I'm sorry (the verb spijten is coming in unit 73). Saying: spijt komt altijd te laat." },
        { id: "nl-u57l3-schamen", type: "vocab", front: "zich schamen", reading: "zichschamen", meaning: "to be ashamed", example: { jp: "Ik schaamde me, omdat ik de verjaardag van mijn beste vriend was vergeten.", en: "I was ashamed, because I had forgotten my best friend's birthday." }, accept: ["feel ashamed", "feel embarrassed", "be embarrassed"], drill: { jp: "Waarom zou Bram zich schamen", en: "Why would Bram be ashamed" }, hint: "SKHAA-men — sch = s + throat g. Reflexive: ik schaam me, hij schaamt zich; schaamde, heeft zich geschaamd. Zich schamen VOOR iets. Je hoeft je niet te schamen = no need to be ashamed." },
        { id: "nl-u57l3-schaamte", type: "vocab", front: "de schaamte", reading: "deschaamte", meaning: "shame", example: { jp: "Uit schaamte zei ze niets, hoewel ze wist dat het niet haar fout was.", en: "Out of shame she said nothing, although she knew it wasn't her fault." }, accept: ["embarrassment", "disgrace", "humiliation"], drill: { jp: "Ik voelde de schaamte meteen", en: "I felt the shame right away" }, hint: "SKHAAM-te. A de-word, no plural. Uit schaamte = out of shame. Plaatsvervangende schaamte = cringing on someone else's behalf — a very Dutch phrase." },
        { id: "nl-u57l3-verdriet", type: "vocab", front: "het verdriet", reading: "hetverdriet", meaning: "grief (sorrow)", example: { jp: "Toen haar hond stierf, had Noor veel verdriet, maar haar vrienden waren er voor haar.", en: "When her dog died, Noor was very sad, but her friends were there for her." }, accept: ["sorrow", "sadness", "heartache"], drill: { jp: "Het verdriet gaat langzaam over", en: "The grief slowly passes" }, hint: "ver-DREET, ie = 'ee'. A het-word, no plural. Verdriet hebben = to be grieving, to be sad. The adjective is verdrietig (u22). Deeper than the sadness of a moment." },
        { id: "nl-u57l3-teleurstelling", type: "vocab", front: "de teleurstelling", reading: "deteleurstelling", meaning: "disappointment", example: { jp: "De film was een grote teleurstelling, omdat iedereen had gezegd dat hij heel goed was.", en: "The film was a big disappointment, because everyone had said it was very good." }, accept: ["letdown", "anticlimax", "setback"], drill: { jp: "De teleurstelling was voor iedereen groot", en: "The disappointment was great for everyone" }, hint: "te-LEUR-stel-ling — eu as in u1. Plural: teleurstellingen. From teleurstellen (to disappoint); the adjective teleurgesteld is u22. Wat een teleurstelling! = What a letdown!" },
        { id: "nl-u57l3-wanhopig", type: "vocab", front: "wanhopig", reading: "wanhopig", meaning: "desperate", example: { jp: "Ze was bijna wanhopig, omdat ze haar paspoort niet kon vinden en het vliegtuig over een uur vertrok.", en: "She was almost desperate, because she couldn't find her passport and the plane left in an hour." }, accept: ["in despair", "hopeless", "despairing"], drill: { jp: "Hij is niet wanhopig maar wel moe", en: "He isn't desperate but he is tired" }, hint: "wan-HOH-pukh. Literally 'without hope' (hopen, u37). -e form: een wanhopige poging. Wanhopig op zoek naar… = desperately looking for…" },
      ],
    },
    {
      id: "nl-u57l4",
      unit: 57,
      lesson: 4,
      title: "Worry, nerves and comfort",
      cefr: "B1",
      dominantMode: "produce",
      canDo: "Say that you or someone else is worried, tense or homesick, and comfort them: Maak je geen zorgen.",
      items: [
        { id: "nl-u57l4-zorgenmaken", type: "vocab", front: "zich zorgen maken", reading: "zichzorgenmaken", meaning: "to worry", example: { jp: "Mijn moeder maakt zich zorgen, omdat ik nog geen nieuwe baan heb gevonden.", en: "My mother is worried, because I haven't found a new job yet." }, accept: ["be worried", "be anxious", "fret"], drill: { jp: "Ouders zullen zich zorgen maken", en: "Parents will worry" }, hint: "ZOR-khen. Ik maak me zorgen, jij maakt je zorgen, hij maakt zich zorgen. Zich zorgen maken OVER iets of iemand. Maak je geen zorgen! = Don't worry! The adjective is bezorgd (u22)." },
        { id: "nl-u57l4-gespannen", type: "vocab", front: "gespannen", reading: "gespannen", meaning: "tense", example: { jp: "Voor het examen was iedereen gespannen, maar daarna gingen we samen iets drinken.", en: "Before the exam everyone was tense, but afterwards we went for a drink together." }, accept: ["on edge", "uptight", "nervy"], drill: { jp: "Het gesprek was heel gespannen", en: "The conversation was very tense" }, hint: "khe-SPAN-nen — the participle of spannen (to pull tight), used as an adjective. For people and for a mood: een gespannen sfeer. Not spannend, which means exciting." },
        { id: "nl-u57l4-gevoelig", type: "vocab", front: "gevoelig", reading: "gevoelig", meaning: "sensitive", example: { jp: "Praat niet over zijn gewicht, want hij is daar heel gevoelig over.", en: "Don't talk about his weight, because he's very sensitive about it." }, accept: ["touchy", "delicate", "easily hurt"], drill: { jp: "Mijn huid is heel gevoelig", en: "My skin is very sensitive" }, hint: "khe-VOO-lukh. From het gevoel (u22). -e form: een gevoelig onderwerp = a sensitive topic. Gevoelig voor = sensitive to. Never 'sensible' — that is verstandig." },
        { id: "nl-u57l4-troosten", type: "vocab", front: "troosten", reading: "troosten", meaning: "to comfort (console)", example: { jp: "Toen Emma huilde, probeerde haar vader haar te troosten, maar ze wilde alleen zijn.", en: "When Emma was crying, her father tried to comfort her, but she wanted to be alone." }, accept: ["console", "soothe", "reassure"], drill: { jp: "Kun jij Daan even troosten", en: "Can you comfort Daan for a moment" }, hint: "TROH-sten. troostte, heeft getroost. Noun: de troost (comfort). Een troostprijs = a consolation prize." },
        { id: "nl-u57l4-heimwee", type: "vocab", front: "het heimwee", reading: "hetheimwee", meaning: "homesickness", example: { jp: "In het begin had Ahmed veel heimwee, maar nu voelt Utrecht als zijn thuis.", en: "At first Ahmed was very homesick, but now Utrecht feels like his home." }, accept: ["homesick", "longing for home", "nostalgia (for home)"], drill: { jp: "Het heimwee kwam in de winter", en: "The homesickness came in winter" }, hint: "HAYM-way — ei and ee as in u1. A het-word, no plural. Heimwee hebben NAAR huis = to be homesick. The opposite pull, wanderlust, is reislust." },
        { id: "nl-u57l4-emotie", type: "vocab", front: "de emotie", reading: "deemotie", meaning: "emotion", example: { jp: "Hij praat niet graag over zijn emoties, maar dat betekent niet dat hij niets voelt.", en: "He doesn't like talking about his emotions, but that doesn't mean he feels nothing." }, accept: ["sentiment", "passion", "feeling (emotion)"], drill: { jp: "Ik begrijp de emotie wel", en: "I do understand the emotion" }, hint: "ay-MOH-tsee — -tie is said tsee, as in situatie. Plural: emoties, the form you meet most. Emotioneel = emotional. Emoties tonen = to show emotions." },
      ],
    },
  ],
};
