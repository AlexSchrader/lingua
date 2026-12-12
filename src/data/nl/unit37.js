// NL Unit 37 — Vergelijken en wensen ("Comparing and wishing") — A2
// Slot: grammar-5 (block 2): comparison, the conditional zou, wishes/preference.
//   l1  -er … dan: meer, minder, beter (irregular), weinig, zwaar, vergelijken.
//       `dan` is u17 ("then"); its THAN sense is taught in these hints.
//   l2  Equality: zo … als, net zo … als, hetzelfde (als), het verschil, zoals.
//   l3  The most and the rather: meest, best, liever (← graag), de voorkeur, even.
//   l4  Wishes and zou + infinitive: hopen, wensen, de droom, het geluk, jammer, rijk.
// `zou` is NOT a card: it is the past of zullen (u13), and an inflected form of a
// taught verb is never carded. The conditional lives in the examples and hints
// (Als ik rijk was, zou ik…; Wat zou jij wensen?). `kunnen` is u13.
// Suppletive comparatives (beter, best, meer, meest, minder, liever) ARE carded,
// as in de/no (besser, mehr, lieber · bedre, mer, best): they are new words to
// learn, not a regular ending. Conventions: nl/unit1.js header (binding).
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT37 = {
  id: "nl-u37",
  lang: "nl",
  title: "Vergelijken en wensen",
  order: 37,
  stage: "a2",
  lessons: [
    {
      id: "nl-u37l1",
      unit: 37,
      lesson: 1,
      title: "More, less, better: comparing with dan",
      cefr: "A2",
      dominantMode: "produce",
      canDo: "Compare two things with -er … dan, meer, minder and beter: Jouw Nederlands is beter dan mijn Engels.",
      items: [
        { id: "nl-u37l1-meer", type: "vocab", front: "meer", reading: "meer", meaning: "more", example: { jp: "Ik wil meer tijd voor mijn familie.", en: "I want more time for my family." }, accept: ["extra", "additional", "more of it"], drill: { jp: "Hij werkt meer dan ik", en: "He works more than me" }, hint: "MAYR, long ee. Comparative of veel: veel – meer – meest. meer dan = more than — dan (unit 17: then) also means THAN. Niet meer = no longer." },
        { id: "nl-u37l1-minder", type: "vocab", front: "minder", reading: "minder", meaning: "less", example: { jp: "Ik eet minder vlees dan vroeger.", en: "I eat less meat than I used to." }, accept: ["fewer", "not as much", "less than"], drill: { jp: "Ik wil minder werken", en: "I want to work less" }, hint: "MIN-der. Comparative of weinig: weinig – minder – minst. Dutch uses minder for both less and fewer: minder mensen." },
        { id: "nl-u37l1-weinig", type: "vocab", front: "weinig", reading: "weinig", meaning: "little (not much)", example: { jp: "Op zondag zijn er weinig mensen in de stad.", en: "On Sundays there are few people in town." }, accept: ["few", "not much", "not many"], drill: { jp: "Ik heb weinig tijd", en: "I have little time" }, hint: "WAY-nukh, ei as in unit 1, throaty final g. The opposite of veel: weinig geld = little money, weinig mensen = few people. Een beetje (a little) sounds positive; weinig means 'not much'." },
        { id: "nl-u37l1-zwaar", type: "vocab", front: "zwaar", reading: "zwaar", meaning: "heavy", example: { jp: "Mijn koffer is zwaarder dan jouw koffer.", en: "My suitcase is heavier than your suitcase." }, accept: ["hard (tough)", "weighty", "tough"], drill: { jp: "De tas is heel zwaar", en: "The bag is very heavy" }, hint: "ZWAAR, long aa. Adjective: een zware tas. Comparison adds -er, and after an r it is -der: zwaar – zwaarder – zwaarst. Also hard, tough: een zware dag." },
        { id: "nl-u37l1-beter", type: "vocab", front: "beter", reading: "beter", meaning: "better", example: { jp: "Jouw Nederlands is beter dan mijn Engels.", en: "Your Dutch is better than my English." }, accept: ["superior", "improved", "preferable"], drill: { jp: "Gaat het beter met je", en: "Are you feeling better" }, hint: "BAY-ter. Irregular comparative of goed: goed – beter – best. With dan: beter dan ik = better than me. Regular adjectives just add -er: groot – groter, snel – sneller." },
        { id: "nl-u37l1-vergelijken", type: "vocab", front: "vergelijken", reading: "vergelijken", meaning: "to compare", example: { jp: "Je kunt Utrecht niet met Amsterdam vergelijken.", en: "You can't compare Utrecht with Amsterdam." }, accept: ["to contrast", "to liken", "to weigh up"], drill: { jp: "Ik wil de prijzen vergelijken", en: "I want to compare the prices" }, hint: "ver-khuh-LAY-kuh. Strong verb, no ge-: vergeleek – vergeleken. Vergelijken met = compare with. Gelijk = equal." },
      ],
    },
    {
      id: "nl-u37l2",
      unit: 37,
      lesson: 2,
      title: "As … as, the same, different",
      cefr: "A2",
      dominantMode: "produce",
      canDo: "Say two things are just as big, the same or different, and point to one like it: Fleur is net zo oud als ik. Ik wil ook zo'n fiets.",
      items: [
        { id: "nl-u37l2-zo", type: "vocab", front: "zo", reading: "zo", meaning: "so (this much; like this)", example: { jp: "Daan is zo groot als zijn vader.", en: "Daan is as tall as his father." }, accept: ["such (so)", "as (zo … als)", "this way"], drill: { jp: "Het is zo koud vandaag", en: "It is so cold today" }, hint: "ZOH, long o. Three jobs: so (zo koud = so cold), as … as (zo groot als = as tall as), and like this (Doe het zo). Not dus (so = therefore)." },
        { id: "nl-u37l2-net", type: "vocab", front: "net", reading: "net", meaning: "just (exactly; a moment ago)", example: { jp: "Fleur is net zo oud als ik.", en: "Fleur is just as old as me." }, accept: ["exactly", "just now", "neat (tidy)"], drill: { jp: "Ik ben net thuis", en: "I've just got home" }, hint: "NET, short e. Net zo … als = just as … as. Also just (a moment ago): Ik ben net thuis. As an adjective: neat, respectable — een nette jas." },
        { id: "nl-u37l2-hetzelfde", type: "vocab", front: "hetzelfde", reading: "hetzelfde", meaning: "the same (thing)", example: { jp: "Wij hebben hetzelfde shirt gekocht!", en: "We bought the same shirt!" }, accept: ["same", "the same thing", "the very same"], drill: { jp: "Het is niet hetzelfde", en: "It is not the same" }, hint: "het-ZELF-duh, one word. Alone or before a het-noun: hetzelfde (hetzelfde shirt; Dat is hetzelfde). Before a de-noun: dezelfde (dezelfde jas). Hetzelfde als = the same as." },
        { id: "nl-u37l2-verschil", type: "vocab", front: "het verschil", reading: "hetverschil", meaning: "difference", example: { jp: "Ik zie geen verschil: voor mij is het hetzelfde.", en: "I don't see any difference: for me it's the same." }, accept: ["differences", "contrast", "gap (difference)"], drill: { jp: "Het verschil is heel klein", en: "The difference is very small" }, hint: "ver-SKHIL, sch = s + throaty ch. A het-word; plural verschillen. Het verschil tussen A en B = the difference between A and B." },
        { id: "nl-u37l2-verschillend", type: "vocab", front: "verschillend", reading: "verschillend", meaning: "different (various)", example: { jp: "Mijn broer en ik zijn heel verschillend.", en: "My brother and I are very different." }, accept: ["various", "differing", "distinct"], drill: { jp: "De kleuren zijn heel verschillend", en: "The colours are very different" }, hint: "ver-SKHIL-lunt, final d = t. Adjective from het verschil: verschillende kleuren = different/various colours. 'Different from' is anders dan." },
        { id: "nl-u37l2-zoals", type: "vocab", front: "zoals", reading: "zoals", meaning: "like (such as)", example: { jp: "Ik wil koken zoals mijn oma.", en: "I want to cook like my grandma." }, accept: ["such as", "the way (like)", "as (in the way)"], drill: { jp: "Doe het zoals ik", en: "Do it like me" }, hint: "ZOH-als: zo + als. 'Like' when comparing how: zoals mijn oma. Before a list: such as — fruit zoals appels. Not als (if)." },
        { id: "nl-u37l2-zon", type: "vocab", front: "zo'n", reading: "zon", meaning: "such a (one like that)", example: { jp: "Ik wil ook zo'n fiets!", en: "I want a bike like that too!" }, accept: ["such a", "one like that", "that kind of"], drill: { jp: "Zo'n huis is heel duur", en: "A house like that is very expensive" }, hint: "ZON — short for zo een, and said like zon (sun). Such a, one like that: zo'n mooie dag = such a nice day. Before a number it means 'about': zo'n tien euro = about ten euros." },
      ],
    },
    {
      id: "nl-u37l3",
      unit: 37,
      lesson: 3,
      title: "The most, the best, rather",
      cefr: "A2",
      dominantMode: "produce",
      canDo: "Say what is best, who does something the most, and what you would rather have: Ik drink liever thee dan koffie.",
      items: [
        { id: "nl-u37l3-meest", type: "vocab", front: "meest", reading: "meest", meaning: "most", example: { jp: "Van alle kinderen leest Fleur het meest.", en: "Of all the children, Fleur reads the most." }, accept: ["the most", "most of all", "mostly (meest)"], drill: { jp: "Wie werkt het meest", en: "Who works the most" }, hint: "MAYST. Superlative of veel: veel – meer – meest. Het meest = (the) most: Wie werkt het meest? De meeste mensen = most people." },
        { id: "nl-u37l3-best", type: "vocab", front: "best", reading: "best", meaning: "best (the very best)", example: { jp: "Dit is het beste brood van de stad.", en: "This is the best bread in town." }, accept: ["the best", "finest", "top (best)"], drill: { jp: "Wie zingt het best", en: "Who sings best" }, hint: "BEST. Superlative of goed: goed – beter – best. Before a noun it takes -e: het beste brood, de beste koffie. Beste Sanne = Dear Sanne, at the top of a letter." },
        { id: "nl-u37l3-liever", type: "vocab", front: "liever", reading: "liever", meaning: "rather (preferably)", example: { jp: "Ik drink liever thee dan koffie.", en: "I'd rather drink tea than coffee." }, accept: ["preferably", "sooner (rather)", "prefer to"], drill: { jp: "Ik blijf liever thuis", en: "I'd rather stay at home" }, hint: "LEE-ver, ie = ee. Comparative of graag (unit 6): graag – liever – het liefst. Liever … dan = rather … than. Ik zou liever… = I would rather…" },
        { id: "nl-u37l3-voorkeur", type: "vocab", front: "de voorkeur", reading: "devoorkeur", meaning: "preference", example: { jp: "Ik heb een voorkeur voor de trein, want die is sneller dan de auto.", en: "I have a preference for the train, because it's faster than the car." }, accept: ["preferences", "first choice", "liking (preference)"], drill: { jp: "Ik geef de voorkeur aan thee", en: "I prefer tea" }, hint: "VOOR-keur, eu as in leuk. A de-word; plural voorkeuren. De voorkeur geven aan = to prefer (formal); in everyday speech you say liever." },
        { id: "nl-u37l3-even", type: "vocab", front: "even", reading: "even", meaning: "equally (just as)", example: { jp: "Mijn kamer is even groot als jouw kamer.", en: "My room is just as big as your room." }, accept: ["just as", "for a moment", "as (even … als)"], drill: { jp: "Mag ik even iets vragen", en: "Can I just ask something" }, hint: "AY-vuh — NOT English 'even'. Most often 'just, for a moment', softening a request: Mag ik even…? Kom even hier. Its second job is 'equally': even groot als = just as big as." },
        { id: "nl-u37l3-keuze", type: "vocab", front: "de keuze", reading: "dekeuze", meaning: "choice", example: { jp: "Je hebt de keuze: thee of koffie.", en: "You have the choice: tea or coffee." }, accept: ["choices", "selection", "choice", "option"], drill: { jp: "De keuze is moeilijk", en: "The choice is difficult" }, hint: "KEU-zuh, eu as in leuk. A de-word; plural keuzes. Een keuze maken = to make a choice. From kiezen (to choose)." },
      ],
    },
    {
      id: "nl-u37l4",
      unit: 37,
      lesson: 4,
      title: "Hopes, wishes and would (zou)",
      cefr: "A2",
      dominantMode: "produce",
      canDo: "Say what you hope and wish, and what you would do if things were different: Als ik rijk was, zou ik een groot huis kopen.",
      items: [
        { id: "nl-u37l4-hopen", type: "vocab", front: "hopen", reading: "hopen", meaning: "to hope", example: { jp: "Ik hoop dat het morgen niet regent.", en: "I hope it doesn't rain tomorrow." }, accept: ["to hope for", "to be hopeful", "to trust (hope)"], drill: { jp: "Wij hopen op mooi weer", en: "We are hoping for nice weather" }, hint: "HOH-puh, long o. Weak verb: hoopte – gehoopt. Hopen dat… (verb to the end), or hopen op = hope for. Dat zou ik hopen = I would hope so." },
        { id: "nl-u37l4-wensen", type: "vocab", front: "wensen", reading: "wensen", meaning: "to wish", example: { jp: "Ik wens je veel geluk met je examen.", en: "I wish you lots of luck with your exam." }, accept: ["to wish for", "to desire", "to want (wish)"], drill: { jp: "Wat zou jij wensen", en: "What would you wish for" }, hint: "WEN-suh. Weak verb: wenste – gewenst. Iemand iets wensen = to wish someone something. Zou + infinitive at the end = would: Wat zou jij wensen?" },
        { id: "nl-u37l4-droom", type: "vocab", front: "de droom", reading: "dedroom", meaning: "dream", example: { jp: "Het is mijn droom om in Italië te wonen, maar dat zou te duur zijn.", en: "It's my dream to live in Italy, but that would be too expensive." }, accept: ["dreams", "daydream", "ambition (dream)"], drill: { jp: "De droom was heel mooi", en: "The dream was very beautiful" }, hint: "DROHM, long o. A de-word; plural dromen. Dromen = to dream. Welterusten en droom zacht = sleep well and sweet dreams." },
        { id: "nl-u37l4-geluk", type: "vocab", front: "het geluk", reading: "hetgeluk", meaning: "luck (happiness)", example: { jp: "Geld is niet alles; geluk is belangrijker.", en: "Money isn't everything; happiness is more important." }, accept: ["happiness", "good fortune", "good luck"], drill: { jp: "Ik heb het geluk dat ik hier woon", en: "I'm lucky that I live here" }, hint: "khuh-LUK, throaty g, short u. A het-word, no plural. Both luck and happiness: Veel geluk! = good luck! Gelukkig = happy, and also 'luckily'." },
        { id: "nl-u37l4-jammer", type: "vocab", front: "jammer", reading: "jammer", meaning: "a pity (shame)", example: { jp: "Wat jammer dat je niet komt! Het zou veel gezelliger zijn met jou.", en: "What a pity you're not coming! It would be much more fun with you." }, accept: ["too bad", "what a shame", "unfortunate"], drill: { jp: "Dat is heel jammer", en: "That is a real pity" }, hint: "YAM-mer, j = y. Wat jammer! = What a pity! Het is jammer dat… (verb to the end). Predicative or exclamation only, never before a noun." },
        { id: "nl-u37l4-rijk", type: "vocab", front: "rijk", reading: "rijk", meaning: "rich", example: { jp: "Als ik rijk was, zou ik een groot huis kopen.", en: "If I were rich, I would buy a big house." }, accept: ["wealthy", "well-off", "loaded (rich)"], drill: { jp: "Ik zou graag rijk zijn", en: "I would like to be rich" }, hint: "RAYK, ij as in unit 1. Adjective: een rijke man. The pattern: Als ik rijk was, zou ik… = if I were rich, I would… — past was in the als-clause, zou + infinitive in the main clause. Het rijk = empire." },
      ],
    },
  ],
};
