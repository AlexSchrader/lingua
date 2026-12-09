// NL Unit 12 — De zin: volgorde, vragen en ontkenning ("The sentence: order, questions, negation") — A1
// Slot: grammar-1 (block 2). Grammar has no item type, so the cards are the
// FUNCTION WORDS; the examples carry the pattern and each hint states the rule
// in one line. Conventions: nl/unit1.js header (binding), rule 5 above all.
//   l1  V2 — a fronted adverb pushes the subject behind the verb:
//       "Vaak loop ik naar het station", "Misschien regent het morgen".
//   l2  Questions — yes/no by inversion, w-words first, then the verb;
//       with jij after the verb the -t drops ("Waarom leer jij…?").
//       er (there is), nog, al and the tag toch.
//   l3  Negation — geen for een-nouns and bare nouns, niet for everything else,
//       placed late; wel as the positive answer to niet/geen.
//   l4  Linking — maar/want keep main-clause order (coordinating);
//       omdat/dat/als send the finite verb to the END (subordinating);
//       dus may invert. want/omdat are drilled as a minimal pair.
// Fillers beyond the allocation: misschien, weer (again), hoeveel, toch, wel,
// niets, niemand, helemaal, als, dus.
// Present tense is person-marked (ik werk / jij werkt / wij werken): taught in the
// examples and hints of the verbs, never as cards.
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT12 = {
  id: "nl-u12",
  lang: "nl",
  title: "De zin: volgorde, vragen en ontkenning",
  order: 12,
  stage: "a1",
  lessons: [
    {
      id: "nl-u12l1",
      unit: 12,
      lesson: 1,
      title: "Verb second: often, always, never, maybe, again",
      cefr: "A1",
      dominantMode: "produce",
      canDo: "Start a sentence with a time or frequency word and keep the verb second: Vaak loop ik naar het station. Say you do something again or over again.",
      items: [
        { id: "nl-u12l1-ook", type: "vocab", front: "ook", reading: "ook", meaning: "also", example: { jp: "Ik spreek Nederlands en ook Engels.", en: "I speak Dutch and also English." }, accept: ["too (also)", "as well", "likewise"], drill: { jp: "Sanne komt ook", en: "Sanne is coming too" }, hint: "Long oo: ohk. Ik ook = me too; Ik ook niet = me neither. 'Too much' is te, never ook." },
        { id: "nl-u12l1-altijd", type: "vocab", front: "altijd", reading: "altijd", meaning: "always", example: { jp: "Ik drink altijd koffie met melk.", en: "I always drink coffee with milk." }, accept: ["all the time", "forever", "always"], drill: { jp: "Het regent hier altijd", en: "It always rains here" }, hint: "AL-tayt: al (all) + tijd (time). It sits right after the verb: Ik drink altijd… — not before it as in English." },
        { id: "nl-u12l1-nooit", type: "vocab", front: "nooit", reading: "nooit", meaning: "never", example: { jp: "Hij drinkt nooit koffie.", en: "He never drinks coffee." }, accept: ["not ever", "at no time", "never ever"], drill: { jp: "Wij zijn nooit moe", en: "We are never tired" }, hint: "oo + i glide: noyt. Goes where niet goes, after the verb: Hij drinkt nooit koffie." },
        { id: "nl-u12l1-vaak", type: "vocab", front: "vaak", reading: "vaak", meaning: "often", example: { jp: "Vaak loop ik naar het station.", en: "I often walk to the station." }, accept: ["frequently", "a lot (often)", "many times"], drill: { jp: "Hoe vaak eet jij soep", en: "How often do you eat soup" }, hint: "Long aa, v close to f: vaak. Put it first and the subject moves behind the verb: Vaak loop ik — never 'Vaak ik loop'. Hoe vaak? = how often?" },
        { id: "nl-u12l1-misschien", type: "vocab", front: "misschien", reading: "misschien", meaning: "maybe", example: { jp: "Misschien regent het morgen.", en: "Maybe it will rain tomorrow." }, accept: ["perhaps", "possibly", "might"], drill: { jp: "Misschien is hij ziek", en: "Maybe he is ill" }, hint: "sch = s + throaty ch: mis-SKHEEN. Fronted, it takes the first slot, so the verb follows at once: Misschien is hij ziek." },
        { id: "nl-u12l1-weer", type: "vocab", front: "weer", reading: "weer", meaning: "again", example: { jp: "Het regent weer!", en: "It is raining again!" }, accept: ["once more", "another time", "back (again)"], drill: { jp: "Wij gaan weer naar Utrecht", en: "We are going to Utrecht again" }, hint: "Long ee + r: vayr — spelled like het weer (weather, unit 8). Without het it means again. Het regent weer! is the Dutch national sigh." },
        { id: "nl-u12l1-opnieuw", type: "vocab", front: "opnieuw", reading: "opnieuw", meaning: "anew (again, from scratch)", example: { jp: "Het is niet goed, dus ik doe het opnieuw.", en: "It isn't right, so I'm doing it again." }, accept: ["from scratch", "once more", "over again"], drill: { jp: "Sanne leert de taal opnieuw", en: "Sanne is learning the language again" }, hint: "op-NEEW — ieuw = ee + w. Starting over, from the beginning: opnieuw beginnen. Weer (this lesson) is the everyday 'again'; opnieuw means doing it over." },
      ],
    },
    {
      id: "nl-u12l2",
      unit: 12,
      lesson: 2,
      title: "Questions: why, how much, how long, there is, still, already",
      cefr: "A1",
      dominantMode: "produce",
      canDo: "Ask yes/no questions by putting the verb first, ask why, how many and how long, and say what there is: Is er nog koffie?",
      items: [
        { id: "nl-u12l2-waarom", type: "vocab", front: "waarom", reading: "waarom", meaning: "why", example: { jp: "Waarom leer jij Nederlands?", en: "Why are you learning Dutch?" }, accept: ["for what reason", "how come", "what for"], drill: { jp: "Waarom is hij moe", en: "Why is he tired" }, hint: "waar + om: WAAR-om. The question word first, then the verb: Waarom leer jij…? (jij after the verb: no -t). Answer with omdat or want (coming in lesson 4)." },
        { id: "nl-u12l2-hoeveel", type: "vocab", front: "hoeveel", reading: "hoeveel", meaning: "how much", example: { jp: "Hoeveel kinderen heb je?", en: "How many children do you have?" }, accept: ["how many", "what amount", "what number of"], drill: { jp: "Hoeveel uur werk jij", en: "How many hours do you work" }, hint: "hoe + veel (much): hoo-VAYL. One word for both how much and how many. Note heb je, werk jij: with je/jij after the verb the -t drops." },
        { id: "nl-u12l2-er", type: "vocab", front: "er", reading: "er", meaning: "there (unstressed)", example: { jp: "Er is koffie en thee.", en: "There is coffee and tea." }, accept: ["there is", "there are", "there (er)"], drill: { jp: "Er is een markt", en: "There is a market" }, hint: "A weak 'ur'. Er is / er zijn = there is / there are. In a question er follows the verb: Is er koffie? Stressed 'there' (pointing) is daar." },
        { id: "nl-u12l2-nog", type: "vocab", front: "nog", reading: "nog", meaning: "still (yet)", example: { jp: "Is er nog koffie?", en: "Is there any coffee left?" }, accept: ["yet", "another", "more"], drill: { jp: "Ik ben nog moe", en: "I am still tired" }, hint: "Short o, final g = ch: nokh. Three jobs: still (Ik ben nog moe), more/another (nog een koffie), and nog niet = not yet." },
        { id: "nl-u12l2-al", type: "vocab", front: "al", reading: "al", meaning: "already", example: { jp: "Is het al vijf uur?", en: "Is it five o'clock already?" }, accept: ["by now", "yet (already)", "as early as"], drill: { jp: "Daan is al in Utrecht", en: "Daan is already in Utrecht" }, hint: "Short a: al. Is het al…? = is it already…? The opposite is nog niet (not yet)." },
        { id: "nl-u12l2-toch", type: "vocab", front: "toch", reading: "toch", meaning: "anyway", example: { jp: "Het regent, maar ik loop toch.", en: "It is raining, but I am walking anyway." }, accept: ["still (anyway)", "after all", "right?", "though"], drill: { jp: "Jij komt toch morgen", en: "You are coming tomorrow, right" }, hint: "Short o + throaty ch: tokh. Two jobs: 'anyway, despite that' and, in a question, 'right?' — asking someone to agree. Very Dutch; learn it from the examples." },
        { id: "nl-u12l2-voorbij", type: "vocab", front: "voorbij", reading: "voorbij", meaning: "over (finished)", example: { jp: "De winter is al voorbij.", en: "Winter is already over." }, accept: ["over", "finished", "past", "gone by"], drill: { jp: "Is de vakantie nu voorbij", en: "Is the holiday over now" }, hint: "voor-BAY — ij = 'ay', stress at the end. Two uses: over/finished (de zomer is voorbij) and past/by (de bus rijdt voorbij = the bus drives past)." },
        { id: "nl-u12l2-hoelang", type: "vocab", front: "hoelang", reading: "hoelang", meaning: "how long (time)", example: { jp: "Hoelang woon jij al in Utrecht?", en: "How long have you lived in Utrecht?" }, accept: ["how long", "for how long", "how much time"], drill: { jp: "Hoelang is de vakantie", en: "How long is the holiday" }, hint: "hoo-LANG, stress on lang. Also written hoe lang. With al and the present it means 'how long have you…': Hoelang woon je hier al? — Dutch uses the present where English says 'have lived'." },
      ],
    },
    {
      id: "nl-u12l3",
      unit: 12,
      lesson: 3,
      title: "Saying no: niet, geen, wel, nothing, nobody",
      cefr: "A1",
      dominantMode: "produce",
      canDo: "Make any sentence negative with niet or geen in the right place, contradict a negative with wel, and say it doesn't matter: Dat is niet erg.",
      items: [
        { id: "nl-u12l3-niet", type: "vocab", front: "niet", reading: "niet", meaning: "not", example: { jp: "Ik werk vandaag niet. Ik zie de kerk niet.", en: "I am not working today. I don't see the church." }, accept: ["don't", "doesn't", "isn't"], drill: { jp: "Het is niet koud", en: "It is not cold" }, hint: "Long ie: neet. Negates verbs, adjectives, names and de/het-nouns, and sits LATE — after the time word: Ik werk vandaag niet. After a definite object: Ik zie de kerk niet. Before an adjective: niet koud." },
        { id: "nl-u12l3-geen", type: "vocab", front: "geen", reading: "geen", meaning: "no (not a)", example: { jp: "Ik heb geen fiets.", en: "I do not have a bike." }, accept: ["not a", "not any", "none"], drill: { jp: "Wij hebben geen melk", en: "We have no milk" }, hint: "Long ee: khayn. geen replaces een or 'no article': een fiets → geen fiets, melk → geen melk. Everything else takes niet." },
        { id: "nl-u12l3-wel", type: "vocab", front: "wel", reading: "wel", meaning: "indeed (positive contrast)", example: { jp: "Ik drink geen koffie, maar wel thee.", en: "I do not drink coffee, but I do drink tea." }, accept: ["do (emphatic)", "certainly", "all right"], drill: { jp: "Hij is wel aardig", en: "He is actually nice" }, hint: "Short e: wel. The positive twin of niet/geen — it answers or contrasts a negative: Je bent niet moe! — Ik ben wel moe! Het gaat wel = it's all right." },
        { id: "nl-u12l3-niets", type: "vocab", front: "niets", reading: "niets", meaning: "nothing", example: { jp: "Ik eet vandaag niets.", en: "I am eating nothing today." }, accept: ["not anything", "nil", "zilch"], drill: { jp: "Wij doen niets", en: "We are doing nothing" }, hint: "Long ie: neets. Everyday speech says niks. It is already negative — no niet or geen with it." },
        { id: "nl-u12l3-niemand", type: "vocab", front: "niemand", reading: "niemand", meaning: "nobody", example: { jp: "Er is niemand in het museum.", en: "There is nobody in the museum." }, accept: ["no one", "not anybody", "not a soul"], drill: { jp: "Niemand spreekt Engels", en: "Nobody speaks English" }, hint: "NEE-mant: nie + mand; iemand is somebody. Takes the hij-form of the verb: niemand spreekt." },
        { id: "nl-u12l3-helemaal", type: "vocab", front: "helemaal", reading: "helemaal", meaning: "completely", example: { jp: "Ik ben helemaal niet moe.", en: "I am not tired at all." }, accept: ["totally", "entirely", "(not) at all"], drill: { jp: "Het huis is helemaal leeg", en: "The house is completely empty" }, hint: "HAY-le-maal. helemaal niet = not at all; helemaal geen = none at all. As a one-word reply, Helemaal! = Totally!" },
        { id: "nl-u12l3-erg", type: "vocab", front: "erg", reading: "erg", meaning: "very (awfully); bad", example: { jp: "Sorry, ik ben te laat! — Dat is niet erg.", en: "Sorry, I'm late! — That's OK." }, accept: ["awfully", "really", "bad", "terribly"], drill: { jp: "Het is erg koud", en: "It is very cold" }, hint: "ERKH — the g at the end is the throat sound. Before an adjective = very, a bit stronger than heel: erg koud. On its own = bad: dat is niet erg = never mind, no problem." },
      ],
    },
    {
      id: "nl-u12l4",
      unit: 12,
      lesson: 4,
      title: "Linking: but, because, that, if, so",
      cefr: "A1",
      dominantMode: "produce",
      canDo: "Join two sentences and get the word order right: want keeps it, omdat sends the verb to the end — …want ik ben moe / …omdat ik moe ben.",
      items: [
        { id: "nl-u12l4-maar", type: "vocab", front: "maar", reading: "maar", meaning: "but", example: { jp: "Het is koud, maar het is droog.", en: "It is cold, but it is dry." }, accept: ["only (just)", "yet (but)", "but", "however"], drill: { jp: "Het is duur maar lekker", en: "It is expensive but tasty" }, hint: "Long aa: maar. Coordinating — the clause after it keeps normal order: …maar het is droog. Also softens a command: Kom maar! = Come on in!" },
        { id: "nl-u12l4-want", type: "vocab", front: "want", reading: "want", meaning: "for (because)", example: { jp: "Ik ga naar huis, want ik ben moe.", en: "I am going home, because I am tired." }, accept: ["because (want)", "since", "as"], drill: { jp: "Ik eet want ik heb honger", en: "I am eating because I am hungry" }, hint: "Short a: want — not English 'want'. A coordinating 'because': NO change after it, …want ik ben moe. Compare omdat, which sends the verb to the end." },
        { id: "nl-u12l4-omdat", type: "vocab", front: "omdat", reading: "omdat", meaning: "because", example: { jp: "Ik ga naar huis, omdat ik moe ben.", en: "I am going home because I am tired." }, accept: ["as (reason)", "since (reason)", "because of the fact that"], drill: { jp: "Ik eet omdat ik honger heb", en: "I am eating because I am hungry" }, hint: "OM-dat. Subordinating: the finite verb goes to the END of its clause — …omdat ik moe ben. Same meaning as want; the order is the lesson." },
        { id: "nl-u12l4-dat", type: "vocab", front: "dat", reading: "dat", meaning: "that (conjunction)", example: { jp: "Ik zie dat het regent.", en: "I see that it is raining." }, accept: ["which (het-words)", "the fact that", "that one (het-words)"], drill: { jp: "Het is goed dat jij komt", en: "It is good that you are coming" }, hint: "Short a. Joins a clause and sends its verb to the end: …dat het regent. English can drop 'that'; Dutch never drops dat. Also points at het-words: dat huis (coming in unit 14)." },
        { id: "nl-u12l4-als", type: "vocab", front: "als", reading: "als", meaning: "if", example: { jp: "Als het koud is, drink ik thee.", en: "If it is cold, I drink tea." }, accept: ["when (als)", "whenever", "in case"], drill: { jp: "Wij gaan als het droog is", en: "We go if it is dry" }, hint: "Short a: als. 'If' and 'when(ever)': verb to the end of the als-clause. Starting with it, the main verb comes next: Als het koud is, drink ik thee." },
        { id: "nl-u12l4-dus", type: "vocab", front: "dus", reading: "dus", meaning: "so (therefore)", example: { jp: "Ik ben ziek, dus werk ik vandaag niet.", en: "I am ill, so I am not working today." }, accept: ["therefore", "thus", "hence"], drill: { jp: "Ik heb honger dus ik eet", en: "I am hungry so I am eating" }, hint: "Short u: duss. Written Dutch inverts after it (dus werk ik); speech often keeps normal order (dus ik werk). Both are heard." },
      ],
    },
  ],
};
