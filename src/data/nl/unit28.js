// NL Unit 28 — Tijd en hoe vaak ("Time and how often") — A2
// Slot u28, theme: time adverbs and frequency. Every allocated word is carded, plus
// `volgende` (next), which the reconciliation gave to u28.
// Lexeme notes: `straks` is a word in its own right — A1's `tot straks` is a
// greeting phrase. `later` and `vroeger` are carded as the lexicalised time
// adverbs ("at a later time", "in the past"), not as comparatives of laat/vroeg;
// their hints name the link. `volgende` is headworded with its -e, matching A1's
// `vorige`. Refill: vanochtend/vanavond/vannacht, overmorgen/eergisteren, duren,
// telkens, tegelijk, ondertussen, het verleden, de toekomst.
// Conventions are declared in nl/unit1.js. lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT28 = {
  id: "nl-u28",
  lang: "nl",
  title: "Tijd en hoe vaak",
  order: 28,
  stage: "a2",
  lessons: [
    {
      id: "nl-u28l1",
      unit: 28,
      lesson: 1,
      title: "Right away, in a bit, soon — and on time",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Say when something will happen — meteen, straks, later, binnenkort — and whether you'll be on time.",
      items: [
        { id: "nl-u28l1-meteen", type: "vocab", front: "meteen", reading: "meteen", meaning: "immediately", example: { jp: "Ik ben moe, dus ik ga meteen naar bed.", en: "I'm tired, so I'm going straight to bed." }, accept: ["at once", "right away", "straight away"], drill: { jp: "Kom meteen naar huis.", en: "Come home right away." }, hint: "muh-TAYN, stress on the end. Ik kom meteen = I'm coming right away. The same as direct, which you will also hear." },
        { id: "nl-u28l1-straks", type: "vocab", front: "straks", reading: "straks", meaning: "in a bit (later today)", example: { jp: "Ik bel je straks op, want ik zit nu in de trein.", en: "I'll call you in a bit, because I'm on the train now." }, accept: ["in a while", "shortly", "in a little while"], drill: { jp: "Wij eten straks samen.", en: "We're eating together in a bit." }, hint: "STRAKS. Later TODAY, usually within a few hours — tot straks (u2) = see you in a bit. For another day, use later or binnenkort." },
        { id: "nl-u28l1-later", type: "vocab", front: "later", reading: "later", meaning: "at a later time", example: { jp: "Ik heb nu geen tijd, ik doe het later.", en: "I don't have time now, I'll do it later." }, accept: ["afterwards", "later on", "some other time"], drill: { jp: "Ik bel je later op.", en: "I'll call you later." }, hint: "LAA-ter, long aa. Built on laat (late), and it can be any time in the future — straks is only today. Tot later! = see you later." },
        { id: "nl-u28l1-binnenkort", type: "vocab", front: "binnenkort", reading: "binnenkort", meaning: "soon (before long)", example: { jp: "Binnenkort gaan we naar Utrecht verhuizen.", en: "We're moving to Utrecht soon." }, accept: ["soon", "shortly", "before long"], drill: { jp: "Ik kom binnenkort weer terug.", en: "I'll come back again soon." }, hint: "BIN-nen-kort: binnen (within) + kort (short). Days or weeks away — further off than straks. Tot binnenkort! = see you soon. Fronted, it inverts: Binnenkort GAAN we…" },
        { id: "nl-u28l1-optijd", type: "vocab", front: "op tijd", reading: "optijd", meaning: "on time", example: { jp: "De trein is vandaag niet op tijd, er is vertraging.", en: "The train isn't on time today, there's a delay." }, accept: ["in time", "punctual", "not late"], drill: { jp: "Ik ben altijd op tijd.", en: "I am always on time." }, hint: "op TAYT. Op tijd = on time or in time; te laat = too late. In the Netherlands being five minutes late to an appointment is noticed." },
        { id: "nl-u28l1-volgende", type: "vocab", front: "volgende", reading: "volgende", meaning: "next", example: { jp: "De volgende trein naar Rotterdam gaat om acht uur.", en: "The next train to Rotterdam leaves at eight." }, accept: ["following", "the next one", "coming"], drill: { jp: "Volgende week ga ik naar Utrecht.", en: "Next week I'm going to Utrecht." }, hint: "VOL-khen-duh, the g in the throat. Carded with its -e because that is how you meet it: de volgende trein, volgende week. Before a het-word with no article the -e drops: volgend jaar. Opposite: vorige." },
      ],
    },
    {
      id: "nl-u28l2",
      unit: 28,
      lesson: 2,
      title: "The past and the future",
      cefr: "A2",
      dominantMode: "recognize",
      canDo: "Compare how things were and how they will be: Vroeger woonde ik in Rotterdam; in de toekomst wil ik…",
      items: [
        { id: "nl-u28l2-vroeger", type: "vocab", front: "vroeger", reading: "vroeger", meaning: "in the past (formerly)", example: { jp: "Vroeger woonde ik in Rotterdam, nu woon ik in Utrecht.", en: "I used to live in Rotterdam, now I live in Utrecht." }, accept: ["formerly", "in the old days", "used to"], drill: { jp: "Vroeger had ik een hond.", en: "I used to have a dog." }, hint: "VROO-kher. Built on vroeg (early). As a time word it carries English 'used to': vroeger fietste ik veel = I used to cycle a lot. Fronted, it inverts: Vroeger WOONDE ik…" },
        { id: "nl-u28l2-onlangs", type: "vocab", front: "onlangs", reading: "onlangs", meaning: "recently", example: { jp: "Ik heb onlangs een nieuwe fiets gekocht.", en: "I recently bought a new bike." }, accept: ["lately", "not long ago", "of late"], drill: { jp: "Ik was onlangs in Amsterdam.", en: "I was in Amsterdam recently." }, hint: "ON-langs. A little formal; in speech people also say laatst or kortgeleden. It goes with a past tense: ik heb onlangs… / ik was onlangs…" },
        { id: "nl-u28l2-verleden", type: "vocab", front: "het verleden", reading: "hetverleden", meaning: "past (time gone by)", example: { jp: "In het verleden was dit plein een markt.", en: "In the past this square was a market." }, accept: ["the past", "bygone days", "history (personal past)"], drill: { jp: "Dat is nu het verleden.", en: "That's in the past now." }, hint: "ver-LAY-den. A het-word, no plural. In het verleden = in the past, a little more formal than vroeger. De verleden tijd = the past tense." },
        { id: "nl-u28l2-toekomst", type: "vocab", front: "de toekomst", reading: "detoekomst", meaning: "future", example: { jp: "In de toekomst wil ik in een groot huis wonen.", en: "In the future I want to live in a big house." }, accept: ["the future", "time to come", "days ahead"], drill: { jp: "Ik denk vaak aan de toekomst.", en: "I often think about the future." }, hint: "TOO-komst: toe + komst (coming) — the time that is coming. A de-word, no plural here. In de toekomst = in the future; denken aan de toekomst = think about the future." },
        { id: "nl-u28l2-eeuw", type: "vocab", front: "de eeuw", reading: "deeeuw", meaning: "century", example: { jp: "Deze kerk staat hier al een eeuw.", en: "This church has stood here for a century." }, accept: ["hundred years", "age (century)", "era"], drill: { jp: "Dit huis is uit de eeuw van Rembrandt.", en: "This house is from Rembrandt's century." }, hint: "AYW — long ee + w, one syllable. Plural: eeuwen. De twintigste eeuw = the 20th century; eeuwen geleden = centuries ago. Staat hier al een eeuw: Dutch uses the present + al for 'has been … for'." },
        { id: "nl-u28l2-ondertussen", type: "vocab", front: "ondertussen", reading: "ondertussen", meaning: "meanwhile", example: { jp: "Sanne kookt, en ondertussen kijk ik het nieuws.", en: "Sanne cooks, and meanwhile I watch the news." }, accept: ["in the meantime", "in the meanwhile", "by now"], drill: { jp: "Ondertussen is het al laat.", en: "By now it's already late." }, hint: "on-der-TUS-sen. Two uses: 'meanwhile' (two things at once) and 'by now' (ondertussen is het al tien uur). Fronted, it inverts: ondertussen KIJK ik… Also: intussen." },
      ],
    },
    {
      id: "nl-u28l3",
      unit: 28,
      lesson: 3,
      title: "How often",
      cefr: "A2",
      dominantMode: "produce",
      canDo: "Say how often you do something — zelden, af en toe, telkens — and that something keeps happening.",
      items: [
        { id: "nl-u28l3-zelden", type: "vocab", front: "zelden", reading: "zelden", meaning: "rarely", example: { jp: "Ik kijk zelden televisie, want ik heb geen tijd.", en: "I rarely watch television, because I don't have time." }, accept: ["seldom", "hardly ever", "not often"], drill: { jp: "Daan is zelden ziek.", en: "Daan is rarely ill." }, hint: "ZEL-den. The scale: nooit – zelden – af en toe – soms – vaak – altijd. Like nooit it sits after the verb: ik kom hier zelden." },
        { id: "nl-u28l3-afentoe", type: "vocab", front: "af en toe", reading: "afentoe", meaning: "now and then", example: { jp: "Af en toe eet ik vlees, maar niet vaak.", en: "Now and then I eat meat, but not often." }, accept: ["now and again", "occasionally", "from time to time"], drill: { jp: "Wij zwemmen af en toe samen.", en: "We go swimming together now and then." }, hint: "AF en TOO. A fixed phrase that works as one adverb: ik zie haar af en toe. Fronted, the whole phrase counts as one place: Af en toe EET ik…" },
        { id: "nl-u28l3-steeds", type: "vocab", front: "steeds", reading: "steeds", meaning: "constantly (all the time)", example: { jp: "Ik woon nog steeds in Utrecht, al tien jaar.", en: "I still live in Utrecht, for ten years now." }, accept: ["all the time", "continually", "still (nog steeds)"], drill: { jp: "Het regent hier steeds.", en: "It rains here all the time." }, hint: "STAYTS. Three uses: steeds = all the time (het regent steeds); nog steeds = still (ik woon nog steeds hier); steeds + a comparative = more and more (steeds beter)." },
        { id: "nl-u28l3-telkens", type: "vocab", front: "telkens", reading: "telkens", meaning: "every time", example: { jp: "Telkens als ik bij Sanne kom, drinken we thee.", en: "Every time I visit Sanne, we drink tea." }, accept: ["each time", "time and again", "repeatedly"], drill: { jp: "Hij is telkens te laat.", en: "He is late every time." }, hint: "TEL-kens. Every single time, again and again. Telkens als = every time that — the als-clause sends its verb to the end: telkens als ik bij Sanne KOM. Close to steeds, but telkens counts the separate occasions." },
        { id: "nl-u28l3-tegelijk", type: "vocab", front: "tegelijk", reading: "tegelijk", meaning: "at the same time", example: { jp: "Ik kan niet lezen en tegelijk televisie kijken.", en: "I can't read and watch television at the same time." }, accept: ["simultaneously", "at one time", "in one go"], drill: { jp: "Wij komen tegelijk aan.", en: "We arrive at the same time." }, hint: "tuh-khuh-LAYK, g in the throat. Longer form, same meaning: tegelijkertijd. Twee dingen tegelijk doen = do two things at once." },
        { id: "nl-u28l3-moment", type: "vocab", front: "het moment", reading: "hetmoment", meaning: "moment", example: { jp: "Op dit moment heb ik geen tijd.", en: "At the moment I don't have time." }, accept: ["instant", "a moment", "second (moment)"], drill: { jp: "Dit is het moment.", en: "This is the moment." }, hint: "mo-MENT, stress on the end. A het-word; plural: momenten. Op dit moment = right now. Een moment, alstublieft = one moment, please — on the phone or at the counter." },
      ],
    },
    {
      id: "nl-u28l4",
      unit: 28,
      lesson: 4,
      title: "This morning, tonight, the day after tomorrow",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Pin a day part or a day to now — vanochtend, vanavond, eergisteren, overmorgen — and say how long something takes.",
      items: [
        { id: "nl-u28l4-vanochtend", type: "vocab", front: "vanochtend", reading: "vanochtend", meaning: "this morning", example: { jp: "Vanochtend was ik heel moe.", en: "This morning I was very tired." }, accept: ["earlier this morning", "today in the morning", "this a.m."], drill: { jp: "Ik heb vanochtend niet ontbeten.", en: "I didn't have breakfast this morning." }, hint: "van-OKH-tent: van + ochtend, ch in the throat. Vanmorgen means exactly the same. The set: vanochtend, vanmiddag, vanavond, vannacht." },
        { id: "nl-u28l4-vanavond", type: "vocab", front: "vanavond", reading: "vanavond", meaning: "this evening", example: { jp: "Wat eten we vanavond?", en: "What are we eating this evening?" }, accept: ["tonight (evening)", "tonite", "later this evening"], drill: { jp: "Ik ga vanavond uit.", en: "I'm going out tonight." }, hint: "van-AA-vont, final d = t. The evening of today, before bed. Tot vanavond! = see you tonight. Late at night is vannacht." },
        { id: "nl-u28l4-vannacht", type: "vocab", front: "vannacht", reading: "vannacht", meaning: "last night (in the night)", example: { jp: "Vannacht heb ik niet goed geslapen.", en: "I didn't sleep well last night." }, accept: ["tonight (in the night)", "during the night", "overnight"], drill: { jp: "Het gaat vannacht regenen.", en: "It's going to rain tonight." }, hint: "van-NAKHT. The tense tells you which night: vannacht heb ik geslapen = last night; vannacht gaat het regenen = tonight. The early evening is vanavond." },
        { id: "nl-u28l4-overmorgen", type: "vocab", front: "overmorgen", reading: "overmorgen", meaning: "the day after tomorrow", example: { jp: "Morgen werk ik, maar overmorgen ben ik vrij.", en: "Tomorrow I'm working, but the day after tomorrow I'm free." }, accept: ["in two days", "two days from now", "in two days' time"], drill: { jp: "Wij vertrekken overmorgen naar Rotterdam.", en: "We leave for Rotterdam the day after tomorrow." }, hint: "O-ver-mor-khen: over + morgen. One word where English needs five. Its mirror image: eergisteren." },
        { id: "nl-u28l4-eergisteren", type: "vocab", front: "eergisteren", reading: "eergisteren", meaning: "the day before yesterday", example: { jp: "Eergisteren was ik ziek, maar nu gaat het weer goed.", en: "The day before yesterday I was ill, but now I'm fine again." }, accept: ["two days ago", "two days back", "the day before last"], drill: { jp: "Ik heb haar eergisteren gezien.", en: "I saw her the day before yesterday." }, hint: "AYR-khis-te-ren: eer (before) + gisteren. It goes with a past tense: eergisteren was ik…, ik heb haar eergisteren gezien." },
        { id: "nl-u28l4-duren", type: "vocab", front: "duren", reading: "duren", meaning: "to last (take time)", example: { jp: "De reis naar Rotterdam duurt een uur.", en: "The trip to Rotterdam takes an hour." }, accept: ["last", "take (time)", "go on for"], drill: { jp: "Hoe lang gaat het duren", en: "How long is it going to take?" }, hint: "DUU-ren, the Dutch uu. Hoe lang duurt het? = how long does it take? Het duurt even = it takes a while. Perfect: heeft geduurd. Not English 'endure'." },
      ],
    },
  ],
};
