// NL Unit 124 — Bijvoeglijke naamwoorden voor B2 ("Adjectives for B2") — B2
// Slot u124: presence and visibility, enough or not, fit for purpose, and simple
// vs thorough vs usual.
// Already carded and used freely: ingewikkeld (u60), haalbaar (u62), nodig (u18),
// genoeg (u18), belangrijk (u14), normaal (u50), bijzonder (u53).
// ⚠️ voldoende (allocated here) was carded first by u91 — the lower slot keeps it;
// it is used freely here. Its partner onvoldoende stays on this unit.
// Refills: zichtbaar, onzichtbaar, merkbaar, noodzakelijk, onmisbaar, gebrekkig,
// overvloedig, bruikbaar, zinvol, gedetailleerd, beknopt, grondig, gebruikelijk,
// ongebruikelijk.
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT124 = {
  id: "nl-u124",
  lang: "nl",
  title: "Bijvoeglijke naamwoorden voor B2",
  order: 124,
  stage: "b2",
  lessons: [
    {
      id: "nl-u124l1",
      unit: 124,
      lesson: 1,
      title: "There or not, seen or not",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Say who was present or absent, and whether something is visible, invisible, striking or only just noticeable.",
      items: [
        { id: "nl-u124l1-aanwezig", type: "vocab", front: "aanwezig", reading: "aanwezig", meaning: "present (in attendance)", example: { jp: "Bijna alle collega's waren aanwezig, zodat we eindelijk een besluit konden nemen.", en: "Almost all the colleagues were present, so we could finally make a decision." }, accept: ["in attendance", "attending", "on hand"], drill: { jp: "Was iedereen gisteren aanwezig", en: "Was everyone present yesterday" }, hint: "aan-WAY-zukh — the g is the throat sound. Opposite: afwezig. Also 'available': er is genoeg geld aanwezig. De aanwezigheid = presence, attendance." },
        { id: "nl-u124l1-afwezig", type: "vocab", front: "afwezig", reading: "afwezig", meaning: "absent", example: { jp: "Ze was de hele les afwezig, alsof ze met haar hoofd heel ergens anders zat.", en: "She was absent-minded the whole lesson, as if her head were somewhere else entirely." }, accept: ["not present", "absent-minded", "missing (absent)"], drill: { jp: "De directeur is vandaag afwezig", en: "The director is absent today" }, hint: "af-WAY-zukh. Both 'not there' and 'absent-minded': een afwezige blik. De afwezigheid = absence." },
        { id: "nl-u124l1-opvallend", type: "vocab", front: "opvallend", reading: "opvallend", meaning: "striking (conspicuous)", example: { jp: "Opvallend genoeg kwam er niemand van de gemeente naar de vergadering over het nieuwe plan.", en: "Strikingly enough, nobody from the council came to the meeting about the new plan." }, accept: ["striking", "conspicuous", "eye-catching"], drill: { jp: "Haar jas is erg opvallend", en: "Her coat is very eye-catching" }, hint: "op-VAL-lent — final d = t. From opvallen (to stand out). -e form: een opvallende kleur. Opvallend genoeg = remarkably enough." },
        { id: "nl-u124l1-zichtbaar", type: "vocab", front: "zichtbaar", reading: "zichtbaar", meaning: "visible", example: { jp: "De gevolgen van de droogte zijn overal zichtbaar: het gras is geel en de rivier staat laag.", en: "The consequences of the drought are visible everywhere: the grass is yellow and the river is low." }, accept: ["in view", "to be seen", "apparent"], drill: { jp: "De berg is vandaag goed zichtbaar", en: "The mountain is clearly visible today" }, hint: "ZIKHT-baar. het zicht (sight) + -baar (-able). -e form: zichtbare schade. Opposite: onzichtbaar." },
        { id: "nl-u124l1-onzichtbaar", type: "vocab", front: "onzichtbaar", reading: "onzichtbaar", meaning: "invisible", example: { jp: "Veel werk in de zorg is onzichtbaar, maar zonder dat werk zou alles stoppen.", en: "A lot of work in care is invisible, but without that work everything would stop." }, accept: ["unseen", "not visible", "hidden from view"], drill: { jp: "Het gevaar is vaak onzichtbaar", en: "The danger is often invisible" }, hint: "ON-zikht-baar — stress on on-. on- + zichtbaar, like English in-. -e form: een onzichtbare grens." },
        { id: "nl-u124l1-merkbaar", type: "vocab", front: "merkbaar", reading: "merkbaar", meaning: "noticeable (perceptible)", example: { jp: "Sinds de nieuwe regels is het in het centrum merkbaar rustiger op straat.", en: "Since the new rules it has been noticeably quieter on the streets in the center." }, accept: ["noticeable", "perceptible", "noticeably"], drill: { jp: "Het verschil is duidelijk merkbaar", en: "The difference is clearly noticeable" }, hint: "MERK-baar. From merken (to notice) + -baar. Often an adverb: merkbaar beter = noticeably better." },
      ],
    },
    {
      id: "nl-u124l2",
      unit: 124,
      lesson: 2,
      title: "Enough, too little, too much",
      cefr: "B2",
      dominantMode: "produce",
      canDo: "Say whether something is necessary, indispensable, superfluous, insufficient, deficient or more than enough.",
      items: [
        { id: "nl-u124l2-onvoldoende", type: "vocab", front: "onvoldoende", reading: "onvoldoende", meaning: "insufficient", example: { jp: "Het bewijs was onvoldoende, dus de verdachte mocht na twee dagen weer naar huis.", en: "The evidence was insufficient, so the suspect was allowed to go home again after two days." }, accept: ["inadequate", "not enough", "failing mark"], drill: { jp: "Mijn cijfer was helaas onvoldoende", en: "Unfortunately my mark was a fail" }, hint: "ON-vol-doon-de — oe = oo. on- + voldoende (u91). Also a noun: een onvoldoende = a fail mark, under 5.5 out of 10." },
        { id: "nl-u124l2-noodzakelijk", type: "vocab", front: "noodzakelijk", reading: "noodzakelijk", meaning: "necessary (formal)", example: { jp: "Is het echt noodzakelijk om voor zo'n korte reis het vliegtuig te nemen?", en: "Is it really necessary to take the plane for such a short trip?" }, accept: ["necessary", "essential", "required"], drill: { jp: "Een nieuwe auto is niet noodzakelijk", en: "A new car isn't necessary" }, hint: "noht-ZAA-ke-luk. The formal nodig (u18): de noodzaak (necessity) + -elijk. Het noodzakelijke = what is needed." },
        { id: "nl-u124l2-overbodig", type: "vocab", front: "overbodig", reading: "overbodig", meaning: "superfluous", example: { jp: "Met het nieuwe systeem werden veel formulieren opeens overbodig.", en: "With the new system a lot of forms suddenly became superfluous." }, accept: ["unnecessary", "redundant", "needless"], drill: { jp: "Die vergadering was echt overbodig", en: "That meeting was really unnecessary" }, hint: "o-ver-BOH-dukh. -e form: overbodige kosten. Overbodig worden = to become redundant, also of jobs." },
        { id: "nl-u124l2-onmisbaar", type: "vocab", front: "onmisbaar", reading: "onmisbaar", meaning: "indispensable", example: { jp: "Voor veel oude mensen in het dorp is de bus onmisbaar, omdat ze zelf niet meer kunnen rijden.", en: "For many older people in the village the bus is indispensable, because they can no longer drive themselves." }, accept: ["vital", "irreplaceable", "essential (can't do without)"], drill: { jp: "Jij bent onmisbaar voor het team", en: "You're indispensable to the team" }, hint: "on-MIS-baar. on- + missen (to miss) + -baar: 'un-miss-able'. -e form: een onmisbare hulp." },
        { id: "nl-u124l2-gebrekkig", type: "vocab", front: "gebrekkig", reading: "gebrekkig", meaning: "deficient (flawed)", example: { jp: "Hij sprak gebrekkig Engels, maar met handen en voeten kwamen we er toch uit.", en: "He spoke broken English, but with hands and feet we managed in the end." }, accept: ["faulty", "flawed", "imperfect"], drill: { jp: "Zijn uitleg was nogal gebrekkig", en: "His explanation was rather poor" }, hint: "khe-BREK-kukh. From het gebrek (lack, defect). -e form: gebrekkige informatie. In gebrekkig Nederlands = in broken Dutch." },
        { id: "nl-u124l2-overvloedig", type: "vocab", front: "overvloedig", reading: "overvloedig", meaning: "abundant (plentiful)", example: { jp: "Na al die regen is er nu overvloedig water, en de boeren zijn eindelijk weer tevreden.", en: "After all that rain there is now abundant water, and the farmers are finally satisfied again." }, accept: ["abundant", "plentiful", "ample"], drill: { jp: "Het eten was overvloedig en lekker", en: "The food was plentiful and tasty" }, hint: "o-ver-VLOO-dukh — oe = oo. From de overvloed (abundance): over + vloeien (to flow). -e form: een overvloedige maaltijd." },
      ],
    },
    {
      id: "nl-u124l3",
      unit: 124,
      lesson: 3,
      title: "Fit for purpose",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Judge whether something is suitable, useful, valuable, usable or worthwhile.",
      items: [
        { id: "nl-u124l3-geschikt", type: "vocab", front: "geschikt", reading: "geschikt", meaning: "suitable", example: { jp: "Dit huis is niet geschikt voor een gezin met kleine kinderen, want de trap is erg gevaarlijk.", en: "This house isn't suitable for a family with small children, because the stairs are very dangerous." }, accept: ["appropriate", "fitting", "suited"], drill: { jp: "Hij is geschikt voor deze baan", en: "He is suitable for this job" }, hint: "khe-SKHIKT — sch = s + the throat sound. Geschikt voor = suitable for. Of a person also 'decent, nice': een geschikte vent." },
        { id: "nl-u124l3-ongeschikt", type: "vocab", front: "ongeschikt", reading: "ongeschikt", meaning: "unsuitable", example: { jp: "De film is ongeschikt voor kinderen onder de twaalf, omdat er veel in gevochten wordt en je veel bloed ziet.", en: "The film is unsuitable for children under twelve, because there's a lot of fighting in it and you see a lot of blood." }, accept: ["unfit", "inappropriate", "not suited"], drill: { jp: "Deze schoenen zijn ongeschikt voor sneeuw", en: "These shoes are unsuitable for snow" }, hint: "ON-khe-skhikt — stress on on-. on- + geschikt. Ongeschikt voor = unsuitable for." },
        { id: "nl-u124l3-nuttig", type: "vocab", front: "nuttig", reading: "nuttig", meaning: "useful", example: { jp: "Het was een nuttige cursus: wat ik daar geleerd heb, gebruik ik bijna elke dag.", en: "It was a useful course: I use what I learned there almost every day." }, accept: ["of use", "handy", "beneficial"], drill: { jp: "Dit boek is erg nuttig", en: "This book is very useful" }, hint: "NUT-tukh. From het nut (use, benefit). -e form: een nuttige tip. Opposite: nutteloos (useless)." },
        { id: "nl-u124l3-waardevol", type: "vocab", front: "waardevol", reading: "waardevol", meaning: "valuable", example: { jp: "Haar advies was waardevol, omdat ze zelf precies hetzelfde had meegemaakt.", en: "Her advice was valuable, because she had been through exactly the same thing herself." }, accept: ["precious", "of great value", "valued"], drill: { jp: "Dit schilderij is heel waardevol", en: "This painting is very valuable" }, hint: "WAAR-de-vol. de waarde (value) + vol (full). -e form: waardevolle spullen. For objects AND for experiences." },
        { id: "nl-u124l3-bruikbaar", type: "vocab", front: "bruikbaar", reading: "bruikbaar", meaning: "usable", example: { jp: "Van de honderd ideeën waren er maar een paar echt bruikbaar.", en: "Of the hundred ideas only a few were really usable." }, accept: ["serviceable", "workable", "practical (usable)"], drill: { jp: "Het oude apparaat is nog bruikbaar", en: "The old device is still usable" }, hint: "BRUYK-baar — ui as in u1. From gebruiken + -baar. -e form: bruikbare informatie. Opposite: onbruikbaar." },
        { id: "nl-u124l3-zinvol", type: "vocab", front: "zinvol", reading: "zinvol", meaning: "meaningful (worthwhile)", example: { jp: "Werken als vrijwilliger voelt zinvol, omdat je meteen ziet dat je iemand helpt.", en: "Working as a volunteer feels meaningful, because you can see straight away that you're helping someone." }, accept: ["meaningful", "worthwhile", "sensible"], drill: { jp: "Is dit gesprek nog zinvol", en: "Is this conversation still worthwhile" }, hint: "ZIN-vol. de zin (sense, meaning) + vol. Opposite: zinloos (pointless). -e form: een zinvolle discussie." },
      ],
    },
    {
      id: "nl-u124l4",
      unit: 124,
      lesson: 4,
      title: "Simple, detailed, thorough, usual",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Describe a piece of work as simple, detailed, concise or thorough, and say whether something is usual or unusual.",
      items: [
        { id: "nl-u124l4-eenvoudig", type: "vocab", front: "eenvoudig", reading: "eenvoudig", meaning: "simple (uncomplicated)", example: { jp: "De oplossing was eenvoudiger dan we dachten: we moesten de computer alleen opnieuw aanzetten.", en: "The solution was simpler than we thought: we only had to switch the computer on again." }, accept: ["plain", "straightforward", "simply"], drill: { jp: "Het recept is heel eenvoudig", en: "The recipe is very simple" }, hint: "ayn-VOW-dukh — ou = ow. Literally 'one-fold'. Also plain, modest: een eenvoudig leven. Eenvoudig gezegd = simply put." },
        { id: "nl-u124l4-gedetailleerd", type: "vocab", front: "gedetailleerd", reading: "gedetailleerd", meaning: "detailed", example: { jp: "De politie wilde heel gedetailleerd weten wat ze had gezien, tot de kleur van zijn schoenen aan toe.", en: "The police wanted to know in great detail what she had seen, right down to the color of his shoes." }, accept: ["in detail", "elaborate", "fine-grained"], drill: { jp: "Het plan is erg gedetailleerd", en: "The plan is very detailed" }, hint: "khe-day-ta-YEERT — French: ll sounds like y, final d = t. -e form: een gedetailleerde kaart. From het detail." },
        { id: "nl-u124l4-beknopt", type: "vocab", front: "beknopt", reading: "beknopt", meaning: "concise", example: { jp: "Houd je antwoord beknopt, want we hebben maar tien minuten voor alle vragen.", en: "Keep your answer concise, because we only have ten minutes for all the questions." }, accept: ["succinct", "brief (concise)", "to the point"], drill: { jp: "Zijn uitleg was beknopt maar duidelijk", en: "His explanation was concise but clear" }, hint: "be-KNOPT — say the k! -e form: een beknopte uitleg. Formal; in speech people often just say kort." },
        { id: "nl-u124l4-grondig", type: "vocab", front: "grondig", reading: "grondig", meaning: "thorough", example: { jp: "Voordat we het huis kochten, hebben we het grondig laten controleren.", en: "Before we bought the house, we had it thoroughly checked." }, accept: ["thoroughly", "in depth", "meticulous"], drill: { jp: "Ik heb alles grondig gecontroleerd", en: "I've checked everything thoroughly" }, hint: "KHRON-dukh. From de grond (ground): to the bottom of things. -e form: een grondige schoonmaak." },
        { id: "nl-u124l4-gebruikelijk", type: "vocab", front: "gebruikelijk", reading: "gebruikelijk", meaning: "customary (usual)", example: { jp: "Zoals gebruikelijk begon de vergadering tien minuten te laat, omdat de directeur nog aan de telefoon zat.", en: "As usual the meeting started ten minutes late, because the director was still on the phone." }, accept: ["usual", "customary", "common practice"], drill: { jp: "Dat is hier heel gebruikelijk", en: "That is very customary here" }, hint: "khe-BRUY-ke-luk — ui as in u1. From het gebruik (custom, use). Zoals gebruikelijk = as usual. -e form: de gebruikelijke prijs." },
        { id: "nl-u124l4-ongebruikelijk", type: "vocab", front: "ongebruikelijk", reading: "ongebruikelijk", meaning: "unusual", example: { jp: "Het is ongebruikelijk dat de trein hier te laat is, dus er is vast iets aan de hand.", en: "It's unusual for the train to be late here, so something must be going on." }, accept: ["uncommon", "atypical", "out of the ordinary"], drill: { jp: "Dit weer is erg ongebruikelijk", en: "This weather is very unusual" }, hint: "ON-khe-bruy-ke-luk — stress on on-. on- + gebruikelijk. A bit formal; in speech you also hear raar or apart." },
      ],
    },
  ],
};
