// NL Unit 122 — Tijd en volgorde, verdieping ("Time and sequence, in depth") — B2
// Slot u122: telling events in order, framing time (from now on, for now, just
// now), how often, and how long things last.
// Already carded and used freely: voorheen (u63), inmiddels (u59), zodra, nadat,
// voordat (u36), vervolgens (u108), sindsdien (u63), uiteindelijk (u52), ondertussen, tegelijk,
// steeds, telkens (u28), tijdelijk, voorgoed (u59), de termijn (u79).
// Refills: achtereenvolgens, de volgorde, chronologisch, onmiddellijk, tijdig, alsnog,
// herhaaldelijk, jaarlijks, het tempo, langdurig, kortstondig, gedurende,
// het decennium, verstrijken.
// ⚠️ geregeld (allocated here) is also the participle of regelen (u56); it is carded
// for its lexicalised adverb sense "regularly, quite often". blijvend likewise is
// carded as the adjective "lasting", not as a form of blijven.
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT122 = {
  id: "nl-u122",
  lang: "nl",
  title: "Tijd en volgorde, verdieping",
  order: 122,
  stage: "b2",
  lessons: [
    {
      id: "nl-u122l1",
      unit: 122,
      lesson: 1,
      title: "Telling events in order",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Tell a sequence of events clearly: what happened at first, what came one after the other, and what was going on at the same time.",
      items: [
        { id: "nl-u122l1-aanvankelijk", type: "vocab", front: "aanvankelijk", reading: "aanvankelijk", meaning: "initially", example: { jp: "Aanvankelijk vond ik de stad te druk, maar inmiddels woon ik er heel graag.", en: "Initially I found the city too busy, but by now I really like living there." }, accept: ["at first", "originally", "in the beginning"], drill: { jp: "Aanvankelijk ging alles goed", en: "Initially everything went well" }, hint: "aan-VANG-ke-luk. From de aanvang, a formal word for 'the start'. Unlike eerst (u17), it hints that things changed later: aanvankelijk … maar." },
        { id: "nl-u122l1-achtereenvolgens", type: "vocab", front: "achtereenvolgens", reading: "achtereenvolgens", meaning: "successively (one after the other)", example: { jp: "Het team won achtereenvolgens drie wedstrijden, maar daarna verloor het bijna alles.", en: "The team won three matches in a row, but after that it lost almost everything." }, accept: ["successively", "in succession", "consecutively"], drill: { jp: "Drie sprekers kwamen achtereenvolgens aan het woord", en: "Three speakers took the floor one after the other" }, hint: "akh-ter-ayn-VOL-khens. One after the other, in order: achter (behind) + een + volgen (to follow). Formal; in speech people often say na elkaar." },
        { id: "nl-u122l1-tegelijkertijd", type: "vocab", front: "tegelijkertijd", reading: "tegelijkertijd", meaning: "simultaneously", example: { jp: "Het is een moeilijke periode, maar tegelijkertijd leer ik er ontzettend veel van.", en: "It's a difficult period, but at the same time I'm learning an enormous amount from it." }, accept: ["at the same moment", "concurrently", "yet at the same time"], drill: { jp: "Ze praten allemaal tegelijkertijd", en: "They are all talking at the same time" }, hint: "te-KHE-luk-ker-tayt. A longer tegelijk (u28) — and it adds a contrast sense tegelijk lacks: 'yet, on the other hand'." },
        { id: "nl-u122l1-intussen", type: "vocab", front: "intussen", reading: "intussen", meaning: "in the meantime (more written)", example: { jp: "De gemeente heeft nog steeds geen besluit genomen, en intussen wordt de wachttijd alleen maar langer.", en: "The council still hasn't made a decision, and in the meantime the waiting time just keeps getting longer." }, accept: ["meantime", "in the meantime", "in the interim"], drill: { jp: "Intussen was het donker geworden", en: "Meanwhile it had got dark" }, hint: "in-TUS-sen. Means the same as ondertussen (u28); the difference is register: intussen is shorter and more written, ondertussen more spoken. Also 'by now': Hij is intussen vertrokken." },
        { id: "nl-u122l1-volgorde", type: "vocab", front: "de volgorde", reading: "devolgorde", meaning: "order (sequence)", example: { jp: "Zet de stappen in de juiste volgorde, anders werkt het programma niet.", en: "Put the steps in the right order, otherwise the program won't work." }, accept: ["sequence", "arrangement", "ordering"], drill: { jp: "De volgorde is niet belangrijk", en: "The order isn't important" }, hint: "VOL-khor-de. Plural: volgordes. volgen (to follow) + de orde (order). In willekeurige volgorde = in random order." },
        { id: "nl-u122l1-chronologisch", type: "vocab", front: "chronologisch", reading: "chronologisch", meaning: "chronological", example: { jp: "In dit museum hangen de schilderijen chronologisch, zodat je ziet hoe de stijl verandert.", en: "In this museum the paintings hang in chronological order, so you can see how the style changes." }, accept: ["chronologically", "in date order", "in time order"], drill: { jp: "Vertel het verhaal chronologisch", en: "Tell the story in chronological order" }, hint: "khro-no-LOH-khies — ch is the throat sound, and -isch is said ees (u1). -e form: in chronologische volgorde. Greek chronos (time), as in English." },
      ],
    },
    {
      id: "nl-u122l2",
      unit: 122,
      lesson: 2,
      title: "From now on, for now, just now",
      cefr: "B2",
      dominantMode: "produce",
      canDo: "Say that something changes from now on, holds for the time being, has just happened or must happen without delay.",
      items: [
        { id: "nl-u122l2-voortaan", type: "vocab", front: "voortaan", reading: "voortaan", meaning: "from now on", example: { jp: "De vergadering begint nu om negen uur, dus voortaan moet iedereen echt op tijd zijn.", en: "The meeting now starts at nine, so from now on everyone really has to be on time." }, accept: ["henceforth", "in future", "from here on"], drill: { jp: "Voortaan fiets ik naar mijn werk", en: "From now on I'll cycle to work" }, hint: "voort-AAN — stress at the end. Only about the future; for 'since then' in the past use sindsdien (u63)." },
        { id: "nl-u122l2-voorlopig", type: "vocab", front: "voorlopig", reading: "voorlopig", meaning: "for the time being", example: { jp: "Er is nog geen nieuwe docent, dus voorlopig geeft de directeur zelf les.", en: "There's no new teacher yet, so for the time being the head is teaching the class herself." }, accept: ["provisionally", "provisional", "for now"], drill: { jp: "Voorlopig blijf ik hier wonen", en: "For the time being I'm staying here" }, hint: "vohr-LOH-pukh. Also an adjective: een voorlopige uitslag = a provisional result. Compare tijdelijk (u59, temporary): voorlopig means 'until we know more'." },
        { id: "nl-u122l2-zojuist", type: "vocab", front: "zojuist", reading: "zojuist", meaning: "just now (a moment ago)", example: { jp: "Ik heb zojuist een e-mail van de bank gekregen, dus ik bel ze straks even terug.", en: "I've just had an email from the bank, so I'll call them back in a bit." }, accept: ["just now", "a moment ago", "just this minute"], drill: { jp: "De trein is zojuist vertrokken", en: "The train has just left" }, hint: "zoh-YUYST — ui as in u1. A more formal net (u37), common in news and announcements: zojuist binnengekomen = just in." },
        { id: "nl-u122l2-onmiddellijk", type: "vocab", front: "onmiddellijk", reading: "onmiddellijk", meaning: "immediately (formal, urgent)", example: { jp: "Bij brand moet u onmiddellijk naar buiten gaan en mag u de lift niet gebruiken.", en: "In case of fire you must go outside immediately and may not use the elevator." }, accept: ["immediate", "instantly", "without delay"], drill: { jp: "Bel onmiddellijk de dokter", en: "Call the doctor immediately" }, hint: "on-MID-del-luk. Stronger and more formal than meteen (u28): the word of instructions and warnings, where meteen is everyday speech. Also an adjective: onmiddellijk gevaar = immediate danger." },
        { id: "nl-u122l2-tijdig", type: "vocab", front: "tijdig", reading: "tijdig", meaning: "in good time (timely)", example: { jp: "Als de dokter het probleem tijdig had gezien, was mijn vader nu niet zo ziek geweest.", en: "If the doctor had spotted the problem in good time, my father wouldn't be so ill now." }, accept: ["timely", "early enough", "in time (early enough)"], drill: { jp: "Betaal de rekening altijd tijdig", en: "Always pay the bill in good time" }, hint: "TAY-dukh — ij as in u1. Written and official. op tijd (u28) = not late; tijdig = early enough to be useful. -e form: een tijdige reactie." },
        { id: "nl-u122l2-alsnog", type: "vocab", front: "alsnog", reading: "alsnog", meaning: "still (after all)", example: { jp: "De trein had vertraging, maar we hebben de film alsnog gehaald.", en: "The train was delayed, but we still made it to the film after all." }, accept: ["belatedly", "later after all", "even so"], drill: { jp: "Hij kreeg alsnog de baan", en: "He got the job after all" }, hint: "als-NOKH. Something that was missed or refused happens later after all: Hij heeft alsnog betaald. Not the same as nog steeds (still, continuing)." },
      ],
    },
    {
      id: "nl-u122l3",
      unit: 122,
      lesson: 3,
      title: "How often, and at what pace",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Say how often something happens — as a rule, regularly, constantly, repeatedly, every year — and at what pace.",
      items: [
        { id: "nl-u122l3-geregeld", type: "vocab", front: "geregeld", reading: "geregeld", meaning: "quite often (not at fixed intervals)", example: { jp: "Ik zie mijn broer geregeld, want hij woont maar twee straten verder.", en: "I see my brother quite often, because he lives only two streets away." }, accept: ["quite often", "fairly often", "frequently", "every so often", "regularly"], drill: { jp: "Dat gebeurt geregeld bij ons", en: "That happens quite often with us" }, hint: "khe-RAY-khelt — final d = t. In form it is the participle of regelen (u56, to arrange), but as an adverb it means 'quite often, now and again' and is a little informal. regelmatig (u21) is 'regularly' in the sense of a steady rhythm or habit (elke week); geregeld only says it happens a fair amount. Het is geregeld = it has been arranged." },
        { id: "nl-u122l3-doorgaans", type: "vocab", front: "doorgaans", reading: "doorgaans", meaning: "as a rule (generally)", example: { jp: "Doorgaans is het hier rustig, maar in de zomer komen er veel toeristen.", en: "As a rule it's quiet here, but in summer a lot of tourists come." }, accept: ["generally", "normally", "as a rule"], drill: { jp: "Doorgaans werk ik thuis", en: "Generally I work from home" }, hint: "DOHR-khaans. More formal than meestal (u17). Always about a habit or a general pattern, never a single event." },
        { id: "nl-u122l3-voortdurend", type: "vocab", front: "voortdurend", reading: "voortdurend", meaning: "continually (without stopping)", example: { jp: "De buren hebben voortdurend ruzie, waardoor we 's nachts slecht slapen.", en: "The neighbors are forever arguing, which means we sleep badly at night." }, accept: ["continually", "continuously", "incessantly"], drill: { jp: "Hij klaagt voortdurend over zijn werk", en: "He complains about his work all the time" }, hint: "voort-DUU-rent — final d = t. From voortduren (to go on, to continue). Adjective too: voortdurende zorgen = constant worries." },
        { id: "nl-u122l3-herhaaldelijk", type: "vocab", front: "herhaaldelijk", reading: "herhaaldelijk", meaning: "repeatedly", example: { jp: "Hij is herhaaldelijk gewaarschuwd, maar toch blijft hij veel te hard rijden.", en: "He has been warned repeatedly, but he still keeps driving much too fast." }, accept: ["again and again", "over and over", "on several occasions"], drill: { jp: "Ik heb het herhaaldelijk gevraagd", en: "I've asked repeatedly" }, hint: "her-HAAL-de-luk. From herhalen (to repeat). Formal, and usually about the past: herhaaldelijk gewaarschuwd, herhaaldelijk gevraagd." },
        { id: "nl-u122l3-jaarlijks", type: "vocab", front: "jaarlijks", reading: "jaarlijks", meaning: "annual (yearly)", example: { jp: "Dit jaar was er geen jaarlijks feest in onze straat, vanwege het slechte weer.", en: "This year there was no annual party in our street, because of the bad weather." }, accept: ["annually", "yearly", "every year"], drill: { jp: "We gaan jaarlijks naar Spanje", en: "We go to Spain every year" }, hint: "YAAR-luks. Built like dagelijks and wekelijks (u21): het jaar + -lijks. -e form: de jaarlijkse vergadering." },
        { id: "nl-u122l3-tempo", type: "vocab", front: "het tempo", reading: "hettempo", meaning: "pace", example: { jp: "Iedereen leert in zijn eigen tempo, dus vergelijk je niet steeds met anderen.", en: "Everyone learns at their own pace, so don't keep comparing yourself with others." }, accept: ["rate", "rhythm", "speed of work"], drill: { jp: "Het tempo is veel te hoog", en: "The pace is far too high" }, hint: "TEM-poh. A het-word; plural tempo's. From Italian, as in music. Tempo maken = to get a move on." },
      ],
    },
    {
      id: "nl-u122l4",
      unit: 122,
      lesson: 4,
      title: "How long it lasts",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Say whether something is lasting, long-term or short-lived, what happened throughout a period, and that a deadline has passed.",
      items: [
        { id: "nl-u122l4-blijvend", type: "vocab", front: "blijvend", reading: "blijvend", meaning: "lasting (permanent)", example: { jp: "Het ongeluk heeft gelukkig geen blijvende schade aan zijn rug veroorzaakt.", en: "Fortunately the accident didn't cause any lasting damage to his back." }, accept: ["permanent", "enduring", "durable"], drill: { jp: "Het effect is niet blijvend", en: "The effect isn't lasting" }, hint: "BLAY-vent — final d = t. From blijven (to stay): what stays. -e form: blijvende schade. Compare voorgoed (u59, for good)." },
        { id: "nl-u122l4-langdurig", type: "vocab", front: "langdurig", reading: "langdurig", meaning: "long-term (prolonged)", example: { jp: "Na een langdurige ziekte gaat hij volgende maand eindelijk weer aan het werk.", en: "After a long illness he's finally going back to work next month." }, accept: ["prolonged", "lengthy", "long-lasting"], drill: { jp: "Het werd een langdurig gesprek", en: "It turned into a lengthy conversation" }, hint: "lang-DUU-rukh. lang + duren (to last, u28). -e form: een langdurige ziekte. Langdurig werkloos = long-term unemployed." },
        { id: "nl-u122l4-kortstondig", type: "vocab", front: "kortstondig", reading: "kortstondig", meaning: "short-lived", example: { jp: "De vrede was kortstondig, want een paar maanden later begon de oorlog opnieuw.", en: "The peace was short-lived, because a few months later the war started again." }, accept: ["brief", "fleeting", "momentary"], drill: { jp: "De pijn was gelukkig kortstondig", en: "Luckily the pain was short-lived" }, hint: "kort-STON-dukh. Formal; the opposite of langdurig. -e form: een kortstondige relatie." },
        { id: "nl-u122l4-gedurende", type: "vocab", front: "gedurende", reading: "gedurende", meaning: "throughout (for the duration of)", example: { jp: "Gedurende de hele vergadering heeft hij geen woord gezegd.", en: "Throughout the whole meeting he didn't say a word." }, accept: ["throughout", "for the duration of", "over the course of"], drill: { jp: "Gedurende de zomer is het museum dicht", en: "The museum is closed throughout the summer" }, hint: "khe-DUU-ren-de. A formal tijdens (u21) that stresses the whole stretch of time: gedurende twee jaar = for two years." },
        { id: "nl-u122l4-decennium", type: "vocab", front: "het decennium", reading: "hetdecennium", meaning: "decade", example: { jp: "In het vorige decennium is het aantal mensen dat thuis werkt sterk gestegen.", en: "In the previous decade the number of people who work from home has risen sharply." }, accept: ["ten years", "ten-year period", "period of ten years"], drill: { jp: "Het decennium begon heel slecht", en: "The decade started very badly" }, hint: "day-SEN-nie-yum — c before e is an s. A het-word; plural decennia (Latin). In everyday speech people often just say tien jaar." },
        { id: "nl-u122l4-verstrijken", type: "vocab", front: "verstrijken", reading: "verstrijken", meaning: "to elapse", example: { jp: "Laat de termijn niet verstrijken, want daarna kun je geen bezwaar meer maken.", en: "Don't let the deadline pass, because after that you can no longer lodge an objection." }, accept: ["elapse", "go by", "run out (time)"], drill: { jp: "De weken lijken sneller te verstrijken", en: "The weeks seem to go by faster" }, hint: "ver-STRAY-ken. Irregular: verstreek, is verstreken — with zijn. Formal, about time and deadlines: de termijn is verstreken = the deadline has passed." },
      ],
    },
  ],
};
