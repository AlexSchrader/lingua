// NL Unit 62 — Plannen en voornemens ("Plans and intentions") — B1
// Slot u62 (plans-intentions). Saying what you intend, getting ready, weighing
// options and following through. het plan, de agenda, uitstellen (u48), de toekomst
// and binnenkort (u28) were already carded — used here, not re-carded.
// "in ieder geval" is NOT carded: in elk geval (u29) is the same fixed phrase with
// a synonym swapped in, and a second card would give one gloss two right answers.
// The phrase is taught in the eventueel hint instead. de optie fills that slot.
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT62 = {
  id: "nl-u62",
  lang: "nl",
  title: "Plannen en voornemens",
  order: 62,
  stage: "b1",
  lessons: [
    {
      id: "nl-u62l1",
      unit: 62,
      lesson: 1,
      title: "Intentions, wishes and ambition",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Say what you intend to do, what the idea is and what you hope for: Ik ben van plan om volgend jaar te verhuizen.",
      items: [
        { id: "nl-u62l1-vanplanzijn", type: "vocab", front: "van plan zijn", reading: "vanplanzijn", meaning: "to intend (be planning to)", example: { jp: "Ik ben van plan om volgend jaar te verhuizen, maar ik heb het nog niet aan mijn baas verteld.", en: "I'm planning to move next year, but I haven't told my boss yet." }, accept: ["intend", "plan to", "mean to"], drill: { jp: "Weet jij wat ze van plan zijn", en: "Do you know what they're planning" }, hint: "van PLAN zayn. Ik ben van plan om… te… = I intend to… Wat ben je van plan? = What are you up to? Built on het plan (u48), but the phrase is its own card." },
        { id: "nl-u62l1-bedoeling", type: "vocab", front: "de bedoeling", reading: "debedoeling", meaning: "intention (the idea)", example: { jp: "Het is de bedoeling dat iedereen iets te eten meeneemt, zodat we samen kunnen delen.", en: "The idea is that everyone brings something to eat, so that we can share." }, accept: ["intention", "purpose (intention)", "aim (intention)"], drill: { jp: "De bedoeling was goed", en: "The intention was good" }, hint: "be-DOO-ling, oe = 'oo'. From bedoelen (u50). Het is de bedoeling dat… = the idea is that… / you're supposed to… Dat is niet de bedoeling = that's not how it's meant to go." },
        { id: "nl-u62l1-voornemen", type: "vocab", front: "het voornemen", reading: "hetvoornemen", meaning: "resolution (intention)", example: { jp: "Mijn voornemen voor het nieuwe jaar is meer sporten, maar ik weet niet of het gaat lukken.", en: "My resolution for the new year is to do more sport, but I don't know if it'll work out." }, accept: ["resolve", "plan (resolution)", "new year's resolution"], drill: { jp: "Het voornemen hield maar een week", en: "The resolution only lasted a week" }, hint: "VOHR-nay-men. A het-word with its own plural, voornemens — goede voornemens = New Year's resolutions. A real noun, not just the verb zich voornemen used as one." },
        { id: "nl-u62l1-zichvoornemen", type: "vocab", front: "zich voornemen", reading: "zichvoornemen", meaning: "to resolve (to do)", example: { jp: "Ik heb me voorgenomen om minder op mijn telefoon te kijken, omdat ik slecht slaap.", en: "I've resolved to look at my phone less, because I'm sleeping badly." }, accept: ["make up one's mind", "set oneself (a goal)", "decide (to do)"], drill: { jp: "Bram moet zich voornemen om te sporten", en: "Bram has to resolve to exercise" }, hint: "VOHR-nay-men. Reflexive and separable: ik neem me voor, nam me voor, heb me voorgenomen. Zich voornemen om… te… = to resolve to… Noun: het voornemen." },
        { id: "nl-u62l1-wens", type: "vocab", front: "de wens", reading: "dewens", meaning: "wish", example: { jp: "Haar grootste wens is een eigen huis, maar de huizen zijn op dit moment te duur.", en: "Her greatest wish is a house of her own, but houses are too expensive at the moment." }, accept: ["desire", "hope (wish)", "want (wish)"], drill: { jp: "De wens van de klant is duidelijk", en: "The customer's wish is clear" }, hint: "WENS. Plural: wensen — beste wensen = best wishes. From wensen (u37). Een wens doen = to make a wish." },
        { id: "nl-u62l1-ambitie", type: "vocab", front: "de ambitie", reading: "deambitie", meaning: "ambition", example: { jp: "Hij heeft weinig ambitie op zijn werk, want hij vindt zijn vrije tijd belangrijker.", en: "He has little ambition at work, because he finds his free time more important." }, accept: ["aspiration", "drive (ambition)", "goal (ambition)"], drill: { jp: "De ambitie van Fleur is groot", en: "Fleur's ambition is great" }, hint: "am-BEE-tsee — -tie is said tsee. Plural: ambities. Ambitieus = ambitious. Positive in Dutch too, though a lot of it can meet a dry 'doe maar normaal'." },
      ],
    },
    {
      id: "nl-u62l2",
      unit: 62,
      lesson: 2,
      title: "Getting ready",
      cefr: "B1",
      dominantMode: "recognize",
      canDo: "Talk about preparing and organising something — a party, a trip, an interview — and keeping track of it.",
      items: [
        { id: "nl-u62l2-voorbereiden", type: "vocab", front: "voorbereiden", reading: "voorbereiden", meaning: "to prepare", example: { jp: "Ik moet me goed voorbereiden op het gesprek, want het is een belangrijke baan.", en: "I have to prepare well for the interview, because it's an important job." }, accept: ["get ready", "prepare for", "make ready"], drill: { jp: "Ik moet de les nog voorbereiden", en: "I still have to prepare the lesson" }, hint: "VOHR-be-ray-den. Separable: ik bereid voor, bereidde voor, heeft voorbereid. Zich voorbereiden OP iets = to prepare (yourself) for something." },
        { id: "nl-u62l2-voorbereiding", type: "vocab", front: "de voorbereiding", reading: "devoorbereiding", meaning: "preparation", example: { jp: "De voorbereiding van de bruiloft kostte maanden, maar het feest was perfect.", en: "Preparing the wedding took months, but the party was perfect." }, accept: ["preparations", "groundwork", "getting ready"], drill: { jp: "De voorbereiding duurt een week", en: "The preparation takes a week" }, hint: "VOHR-be-ray-ding. Plural: voorbereidingen, often used in the plural: de voorbereidingen zijn begonnen. From voorbereiden." },
        { id: "nl-u62l2-organiseren", type: "vocab", front: "organiseren", reading: "organiseren", meaning: "to organise", example: { jp: "We organiseren een feest voor de buren, zodat iedereen elkaar beter leert kennen.", en: "We're organising a party for the neighbours, so that everyone gets to know each other better." }, accept: ["arrange", "set up", "put together"], drill: { jp: "Wie gaat de reis organiseren", en: "Who's going to organise the trip" }, hint: "or-kha-nee-ZAY-ren. organiseerde, heeft georganiseerd. De organisatie = the organisation. Goed georganiseerd = well organised." },
        { id: "nl-u62l2-planning", type: "vocab", front: "de planning", reading: "deplanning", meaning: "schedule (planning)", example: { jp: "Volgens de planning is het project in de zomer klaar, maar ik denk dat het langer duurt.", en: "According to the schedule the project will be finished in the summer, but I think it will take longer." }, accept: ["timetable", "timeline", "plan (schedule)"], drill: { jp: "De planning is helemaal veranderd", en: "The schedule has completely changed" }, hint: "PLEN-ning — said the English way. A de-word. Both the act of planning and the schedule that results: volgens de planning = on schedule. The verb is plannen (u56)." },
        { id: "nl-u62l2-uitzoeken", type: "vocab", front: "uitzoeken", reading: "uitzoeken", meaning: "to find out (sort out)", example: { jp: "Ik weet niet hoe laat de trein gaat, maar ik ga het vanavond uitzoeken.", en: "I don't know what time the train goes, but I'll find out tonight." }, accept: ["figure out", "look into", "pick out"], drill: { jp: "Dat moet ik nog even uitzoeken", en: "I still need to look into that" }, hint: "UIT-zoo-ken, oe = 'oo'. Separable: ik zoek het uit, zocht uit, heeft uitgezocht. Two senses: find out by digging, and pick out: een cadeau uitzoeken." },
        { id: "nl-u62l2-overzicht", type: "vocab", front: "het overzicht", reading: "hetoverzicht", meaning: "overview", example: { jp: "Ik maak eerst een overzicht van alles wat we nodig hebben, zodat we niets vergeten.", en: "First I'll make an overview of everything we need, so that we don't forget anything." }, accept: ["summary", "outline", "survey (overview)"], drill: { jp: "Het overzicht staat op de website", en: "The overview is on the website" }, hint: "OH-ver-zikht. A het-word; plural overzichten. Looks like 'oversight' but means OVERVIEW. Het overzicht kwijt zijn = to lose track." },
      ],
    },
    {
      id: "nl-u62l3",
      unit: 62,
      lesson: 3,
      title: "Weighing it up and deciding",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Weigh up your options out loud, say what's feasible and announce a decision: We hebben twee opties….",
      items: [
        { id: "nl-u62l3-overwegen", type: "vocab", front: "overwegen", reading: "overwegen", meaning: "to consider", example: { jp: "Ik overweeg om een andere baan te zoeken, omdat ik niet meer tevreden ben.", en: "I'm considering looking for another job, because I'm not satisfied any more." }, accept: ["weigh up", "contemplate", "think about (consider)"], drill: { jp: "Wij overwegen een hond te nemen", en: "We're considering getting a dog" }, hint: "oh-ver-WAY-khen — stress on WAY, NOT separable. Irregular: overwoog, heeft overwogen. Noun: de overweging. De overweg (a level crossing) is a different word." },
        { id: "nl-u62l3-nadenken", type: "vocab", front: "nadenken", reading: "nadenken", meaning: "to think (reflect)", example: { jp: "Ik moet er even over nadenken, want het is een grote beslissing.", en: "I need to think about it for a bit, because it's a big decision." }, accept: ["reflect", "ponder", "think it over"], drill: { jp: "Wil je er nog over nadenken", en: "Do you want to think about it some more" }, hint: "NAA-den-ken. Separable and irregular: ik denk na, dacht na, heeft nagedacht. Nadenken OVER iets. Denk er goed over na = think it over carefully." },
        { id: "nl-u62l3-beslissing", type: "vocab", front: "de beslissing", reading: "debeslissing", meaning: "decision", example: { jp: "Het was een moeilijke beslissing, maar ik denk dat we de goede keuze hebben gemaakt.", en: "It was a difficult decision, but I think we made the right choice." }, accept: ["ruling", "verdict", "choice (decision)"], drill: { jp: "De beslissing valt morgen", en: "The decision will be made tomorrow" }, hint: "be-SLIS-sing. Plural: beslissingen. Een beslissing NEMEN = to make a decision — not maken. From beslissen, a twin of besluiten (u36)." },
        { id: "nl-u62l3-optie", type: "vocab", front: "de optie", reading: "deoptie", meaning: "option", example: { jp: "We hebben twee opties: we gaan met de trein, of we huren een auto.", en: "We have two options: we go by train, or we rent a car." }, accept: ["choice (option)", "possibility (option)", "alternative (option)"], drill: { jp: "De optie met de trein is goedkoper", en: "The train option is cheaper" }, hint: "OP-see — -tie is said see or tsee. Plural: opties. Geen optie = out of the question: opgeven is geen optie." },
        { id: "nl-u62l3-eventueel", type: "vocab", front: "eventueel", reading: "eventueel", meaning: "possibly (if needed)", example: { jp: "We kunnen eventueel ook morgen komen, als dat beter uitkomt.", en: "We could possibly come tomorrow instead, if that suits you better." }, accept: ["if necessary", "potentially", "optionally"], drill: { jp: "Eventueel kun je ook later komen", en: "If need be you can come later" }, hint: "ay-ven-tuu-AYL. A false friend: possibly, if need be — NOT 'eventually' (that is uiteindelijk, u52). -e form: eventuele vragen = any questions. In ieder geval = in elk geval (u29) = in any case." },
        { id: "nl-u62l3-haalbaar", type: "vocab", front: "haalbaar", reading: "haalbaar", meaning: "feasible", example: { jp: "Het plan is mooi, maar ik weet niet of het haalbaar is, want we hebben weinig tijd.", en: "The plan is nice, but I don't know if it's feasible, because we have little time." }, accept: ["achievable", "doable", "realistic"], drill: { jp: "Dat is niet haalbaar binnen een week", en: "That isn't feasible within a week" }, hint: "HAAL-baar. From halen (to fetch, to make it) + -baar (-able): something you can 'get'. -e form: een haalbare planning." },
      ],
    },
    {
      id: "nl-u62l4",
      unit: 62,
      lesson: 4,
      title: "Aiming high and following through",
      cefr: "B1",
      dominantMode: "produce",
      canDo: "Say what you're aiming for, what you promise and what you'll wait and see about: We streven naar….",
      items: [
        { id: "nl-u62l4-streven", type: "vocab", front: "streven", reading: "streven", meaning: "to strive", example: { jp: "We streven naar een school waar ieder kind zich thuis voelt.", en: "We strive for a school where every child feels at home." }, accept: ["aspire", "endeavour", "aim (strive)"], drill: { jp: "Wij streven naar minder afval", en: "We're aiming for less waste" }, hint: "STRAY-ven. streefde, heeft gestreefd. Always NAAR: streven naar iets. Also a noun, het streven = the aim. Formal — the verb of mission statements." },
        { id: "nl-u62l4-bereiken", type: "vocab", front: "bereiken", reading: "bereiken", meaning: "to reach (achieve)", example: { jp: "Als je je doel wilt bereiken, moet je elke dag een klein beetje oefenen.", en: "If you want to reach your goal, you have to practise a little every day." }, accept: ["achieve", "attain", "reach"], drill: { jp: "Wij willen veel bereiken", en: "We want to achieve a lot" }, hint: "be-RAY-ken. bereikte, heeft bereikt. Both reaching a place (Utrecht bereiken) and achieving (veel bereiken). Bereikbaar = reachable, by phone or by bus." },
        { id: "nl-u62l4-belofte", type: "vocab", front: "de belofte", reading: "debelofte", meaning: "promise", example: { jp: "Hij heeft zijn belofte gehouden, want hij kwam precies op tijd.", en: "He kept his promise, because he came exactly on time." }, accept: ["pledge", "vow", "commitment"], drill: { jp: "De belofte is snel gemaakt", en: "A promise is quickly made" }, hint: "be-LOF-te. Plural: beloftes or beloften. Een belofte doen / houden / breken. From beloven (u36). Saying: belofte maakt schuld = a promise is a debt." },
        { id: "nl-u62l4-afwachten", type: "vocab", front: "afwachten", reading: "afwachten", meaning: "to wait and see", example: { jp: "We weten de uitslag nog niet, dus we moeten gewoon afwachten.", en: "We don't know the result yet, so we just have to wait and see." }, accept: ["await", "wait for", "see what happens"], drill: { jp: "Het is nu even afwachten", en: "Now it's a matter of waiting" }, hint: "AF-wakh-ten. Separable: ik wacht af, wachtte af, heeft afgewacht. More passive than wachten: you wait to see how things turn out. Afwachten en thee drinken = sit tight and see." },
        { id: "nl-u62l4-concreet", type: "vocab", front: "concreet", reading: "concreet", meaning: "concrete (specific)", example: { jp: "Je idee is goed, maar je moet het concreet maken, anders weet niemand wat hij moet doen.", en: "Your idea is good, but you have to make it concrete, otherwise nobody knows what to do." }, accept: ["specific", "tangible", "definite"], drill: { jp: "Het plan is nog niet concreet", en: "The plan isn't concrete yet" }, hint: "kon-KRAYT. -e form: concrete afspraken. Concreet gezegd = to put it concretely. Building concrete is beton — never concreet." },
        { id: "nl-u62l4-dromen", type: "vocab", front: "dromen", reading: "dromen", meaning: "to dream", example: { jp: "Ik droom ervan om ooit in Italië te wonen, maar eerst moet ik genoeg sparen.", en: "I dream of living in Italy one day, but first I have to save enough." }, accept: ["daydream", "fantasise", "imagine (dream)"], drill: { jp: "Kinderen dromen over hun toekomst", en: "Children dream about their future" }, hint: "DROH-men. droomde, heeft gedroomd. Dromen VAN or OVER iets; ervan dromen om… te… = to dream of doing… Noun: de droom (u37). Droom zacht = sweet dreams." },
      ],
    },
  ],
};
