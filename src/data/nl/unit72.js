// NL Unit 72 — U of jij: aanspreken en schrijven ("u or jij: addressing and writing") — B1
// Slot u72, Register 1. Choosing between u and jij (convention 6: Dutch uses jij far
// more readily than German uses du), the formal names and titles that go with u, and
// the fixed frames of a letter or e-mail: Geachte… / Met vriendelijke groet on one side,
// Hoi… / Groetjes or Liefs on the other. `beste` (Beste Sanne,) is the -e form of
// u37's `best`, so it is taught in the hints of geachte and de aanhef, never carded.
// uw is carded in A1/A2 and used freely; tutoyeren takes its card here.
// persoonlijk (u51) and het respect (u58) went to the lower slots; the refills are
// de dame and de beleefdheid.
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT72 = {
  id: "nl-u72",
  lang: "nl",
  title: "U of jij: aanspreken en schrijven",
  order: 72,
  stage: "b1",
  lessons: [
    {
      id: "nl-u72l1",
      unit: 72,
      lesson: 1,
      title: "u or jij: choosing the form",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Choose between u and jij, offer to switch — Zullen we elkaar tutoyeren? — and say when a situation is formal or informal.",
      items: [
        { id: "nl-u72l1-tutoyeren", type: "vocab", front: "tutoyeren", reading: "tutoyeren", meaning: "to address informally (use jij)", example: { jp: "Op mijn werk tutoyeert iedereen elkaar, zelfs de directeur.", en: "At my work everyone says jij to each other, even the director." }, accept: ["say jij to", "use jij", "be on first-name terms"], drill: { jp: "Zullen we elkaar tutoyeren", en: "Shall we say jij to each other" }, hint: "tuu-twaa-YAY-ren — French, the oy said 'twaa'. Regular: tutoyeerde, heeft getutoyeerd. Mag ik je tutoyeren? = may I call you jij? The older person or the boss usually offers it first." },
        { id: "nl-u72l1-aanspreken", type: "vocab", front: "aanspreken", reading: "aanspreken", meaning: "to address (speak to)", example: { jp: "Hoe moet ik de directeur aanspreken? Met u, want ik ken haar nog niet.", en: "How should I address the director? With u, because I don't know her yet." }, accept: ["address", "speak to", "approach (speak to)"], drill: { jp: "Ik wil de klant beleefd aanspreken", en: "I want to address the customer politely" }, hint: "AAN-spray-ken, separable: ik spreek aan, sprak aan, heeft aangesproken. Iemand met u aanspreken = to call someone u; with jij is tutoyeren." },
        { id: "nl-u72l1-aanspreekvorm", type: "vocab", front: "de aanspreekvorm", reading: "deaanspreekvorm", meaning: "form of address", example: { jp: "In Nederland is jij de normale aanspreekvorm, ook op het werk.", en: "In the Netherlands jij is the normal form of address, even at work." }, accept: ["form of address", "way of addressing someone", "address form"], drill: { jp: "De aanspreekvorm in een brief is belangrijk", en: "The form of address in a letter is important" }, hint: "AAN-spraik-vorm (de vorm = form). Plural aanspreekvormen. The choice between u and jij — and between meneer/mevrouw and a first name." },
        { id: "nl-u72l1-formeel", type: "vocab", front: "formeel", reading: "formeel", meaning: "formal", example: { jp: "Op het gemeentehuis is het formeel, dus daar zeg je u.", en: "At the town hall it's formal, so you say u there." }, accept: ["official (in tone)", "stiff (formal)", "ceremonious"], drill: { jp: "De vergadering was heel formeel", en: "The meeting was very formal" }, hint: "for-MAYL, stress at the end. -e form: een formele brief. The opposite is informeel." },
        { id: "nl-u72l1-informeel", type: "vocab", front: "informeel", reading: "informeel", meaning: "informal (casual)", example: { jp: "Met collega's ben je meestal informeel: je zegt jij en je gebruikt de voornaam.", en: "With colleagues you're usually informal: you say jij and use first names." }, accept: ["informal", "casual", "relaxed (in tone)"], drill: { jp: "Het feest is informeel", en: "The party is informal" }, hint: "IN-for-mayl. -e form: een informele mail. Dutch workplaces are famously informal — jij to the boss is normal." },
        { id: "nl-u72l1-onbeleefd", type: "vocab", front: "onbeleefd", reading: "onbeleefd", meaning: "rude (impolite)", example: { jp: "Het is onbeleefd om tijdens het eten op je telefoon te kijken.", en: "It's rude to look at your phone during the meal." }, accept: ["rude", "impolite", "bad-mannered"], drill: { jp: "Dat vind ik onbeleefd", en: "I find that rude" }, hint: "ON-be-layft. on- = un-: beleefd (u31) → onbeleefd. -e form: een onbeleefde vraag." },
      ],
    },
    {
      id: "nl-u72l2",
      unit: 72,
      lesson: 2,
      title: "Names, titles and politeness",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Refer to people formally — de heer Jansen, dames en heren — ask for a first name or surname, and keep an e-mail businesslike.",
      items: [
        { id: "nl-u72l2-heer", type: "vocab", front: "de heer", reading: "deheer", meaning: "gentleman (Mr, formal)", example: { jp: "De heer Jansen is er vandaag niet. Kan ik een bericht doorgeven?", en: "Mr Jansen isn't in today. Can I pass on a message?" }, accept: ["gentleman", "Mr", "sir (in writing)"], drill: { jp: "De heer Jansen wacht bij de receptie", en: "Mr Jansen is waiting at reception" }, hint: "HAYR. Formal 'man', and in writing 'Mr': de heer Jansen, Geachte heer. To his face you say meneer (u2). Plural heren: Dames en heren!" },
        { id: "nl-u72l2-dame", type: "vocab", front: "de dame", reading: "dedame", meaning: "lady", example: { jp: "Dames en heren, welkom! De dame bij de deur is onze directeur.", en: "Ladies and gentlemen, welcome! The lady by the door is our director." }, accept: ["woman (polite)", "madam", "lady (polite word)"], drill: { jp: "De dame met de hond is aardig", en: "The lady with the dog is nice" }, hint: "DAA-me. Plural dames: Dames en heren = ladies and gentlemen; on toilet doors Dames / Heren. To her face you say mevrouw (u2)." },
        { id: "nl-u72l2-voornaam", type: "vocab", front: "de voornaam", reading: "devoornaam", meaning: "first name", example: { jp: "Op het werk noemen we elkaar bij de voornaam, ook de directeur.", en: "At work we call each other by first name, even the director." }, accept: ["first name", "given name", "Christian name"], drill: { jp: "Wat is de voornaam van je baas", en: "What is your boss's first name" }, hint: "VOHR-naam (de naam u3). Plural voornamen. Iemand bij de voornaam noemen = to be on first-name terms." },
        { id: "nl-u72l2-achternaam", type: "vocab", front: "de achternaam", reading: "deachternaam", meaning: "surname (last name)", example: { jp: "Mag ik uw achternaam? Hoe schrijft u die?", en: "May I have your surname? How do you spell it?" }, accept: ["surname", "last name", "family name"], drill: { jp: "De achternaam van Sanne is Jansen", en: "Sanne's surname is Jansen" }, hint: "AKH-ter-naam (achter = behind). Plural achternamen. Formal letters and forms use it with meneer/mevrouw: mevrouw Jansen." },
        { id: "nl-u72l2-beleefdheid", type: "vocab", front: "de beleefdheid", reading: "debeleefdheid", meaning: "politeness (courtesy)", example: { jp: "Uit beleefdheid zeg ik u tegen mijn nieuwe collega, ook al is hij jong.", en: "Out of politeness I say u to my new colleague, even though he's young." }, accept: ["politeness", "courtesy", "good manners"], drill: { jp: "Ik mis de beleefdheid van vroeger", en: "I miss the politeness of the old days" }, hint: "be-LAYFT-hayt. beleefd (u31) → de beleefdheid. Uit beleefdheid = out of politeness. Dutch politeness lives in tone and dank je wel, not only in u." },
        { id: "nl-u72l2-zakelijk", type: "vocab", front: "zakelijk", reading: "zakelijk", meaning: "businesslike (professional)", example: { jp: "Zijn e-mail was kort en zakelijk, zonder één vriendelijk woord.", en: "His email was short and businesslike, without a single friendly word." }, accept: ["businesslike", "professional", "matter-of-fact"], drill: { jp: "Het gesprek was heel zakelijk", en: "The conversation was very businesslike" }, hint: "ZAA-ke-luk (de zaak = business). -e form: een zakelijke brief. Zakelijk blijven = keep it professional." },
      ],
    },
    {
      id: "nl-u72l3",
      unit: 72,
      lesson: 3,
      title: "Opening a formal letter or e-mail",
      cefr: "B1",
      dominantMode: "produce",
      canDo: "Open a formal e-mail the right way — Geachte heer Jansen, naar aanleiding van uw brief… — strike the right tone and say what is attached.",
      items: [
        { id: "nl-u72l3-geachte", type: "vocab", front: "geachte", reading: "geachte", meaning: "dear (formal letter opening)", example: { jp: "Geachte heer Jansen, hartelijk dank voor uw brief.", en: "Dear Mr Jansen, many thanks for your letter." }, accept: ["dear (formal)", "esteemed", "respected"], drill: { jp: "Geachte heer of mevrouw", en: "Dear Sir or Madam" }, hint: "khe-AKH-te. Only in letter openings: Geachte heer Jansen, Geachte mevrouw. Less formal: Beste Sanne (beste = the -e form of best)." },
        { id: "nl-u72l3-aanhef", type: "vocab", front: "de aanhef", reading: "deaanhef", meaning: "salutation (opening line)", example: { jp: "Als je de naam niet weet, is de aanhef: Geachte heer of mevrouw.", en: "If you don't know the name, the salutation is: Dear Sir or Madam." }, accept: ["salutation", "greeting (in a letter)", "opening (of a letter)"], drill: { jp: "De aanhef van je e-mail is te formeel", en: "Your email's opening is too formal" }, hint: "AAN-hef. The 'Dear …' line. Formal: Geachte…; neutral: Beste…; friends: Hoi… or Lieve…" },
        { id: "nl-u72l3-hartelijk", type: "vocab", front: "hartelijk", reading: "hartelijk", meaning: "cordial (heartfelt)", example: { jp: "Hartelijk dank voor de uitnodiging; we komen graag.", en: "Many thanks for the invitation; we'd love to come." }, accept: ["warm (friendly)", "heartfelt", "hearty", "cordial"], drill: { jp: "De buren zijn heel hartelijk", en: "The neighbours are very warm" }, hint: "HAR-te-luk (het hart = heart). Hartelijk dank = many thanks; hartelijke groeten = warm regards; hartelijk gefeliciteerd = congratulations." },
        { id: "nl-u72l3-bijlage", type: "vocab", front: "de bijlage", reading: "debijlage", meaning: "attachment (enclosure)", example: { jp: "In de bijlage vindt u de foto's van het huis.", en: "Please find attached the photos of the house." }, accept: ["attachment", "enclosure", "appendix"], drill: { jp: "De bijlage is te groot", en: "The attachment is too big" }, hint: "BAY-laa-khe. Plural bijlagen. In de bijlage vindt u… = please find attached. The forgotten bijlage is the classic second e-mail." },
        { id: "nl-u72l3-toon", type: "vocab", front: "de toon", reading: "detoon", meaning: "tone", example: { jp: "Ik vond de toon van zijn bericht een beetje onbeleefd.", en: "I found the tone of his message a bit rude." }, accept: ["tone of voice", "manner (of speaking)", "register (tone)"], drill: { jp: "De toon was vriendelijk maar formeel", en: "The tone was friendly but formal" }, hint: "TOHN. Plural tonen. De juiste toon = the right tone. A singer's toon is the note." },
        { id: "nl-u72l3-naaraanleidingvan", type: "vocab", front: "naar aanleiding van", reading: "naaraanleidingvan", meaning: "with reference to (following)", example: { jp: "Naar aanleiding van uw e-mail stuur ik u de nieuwe prijzen.", en: "Following your email, I'm sending you the new prices." }, accept: ["with reference to", "following", "in response to", "regarding"], drill: { jp: "Ik schrijf naar aanleiding van uw brief", en: "I am writing with reference to your letter" }, hint: "naar AAN-lay-ding van — the standard formal opener, often shortened to n.a.v. De aanleiding (u52) = the occasion, the cause." },
      ],
    },
    {
      id: "nl-u72l4",
      unit: 72,
      lesson: 4,
      title: "Closing a message",
      cefr: "B1",
      dominantMode: "produce",
      canDo: "End a message in the right register — Met vriendelijke groet to an office, Groetjes to a colleague, Liefs to family.",
      items: [
        { id: "nl-u72l4-metvriendelijkegroet", type: "vocab", front: "met vriendelijke groet", reading: "metvriendelijkegroet", meaning: "kind regards", example: { jp: "Ik hoop dat u snel antwoordt. Met vriendelijke groet, Sanne Jansen", en: "I hope you will reply soon. Kind regards, Sanne Jansen" }, accept: ["kind regards", "best regards", "yours sincerely"], drill: { jp: "Onder de e-mail staat met vriendelijke groet", en: "At the bottom of the email it says kind regards" }, hint: "met VREEND-le-ke KHROOT. The standard close of any work e-mail or letter, often mvg. Then a comma and your full name." },
        { id: "nl-u72l4-hoogachtend", type: "vocab", front: "hoogachtend", reading: "hoogachtend", meaning: "yours faithfully", example: { jp: "Hoogachtend schrijf je alleen in een heel formele brief, bijvoorbeeld aan de minister.", en: "You only write 'hoogachtend' in a very formal letter, for example to a minister." }, accept: ["yours faithfully", "respectfully", "with high regard"], drill: { jp: "Mijn opa schreef altijd hoogachtend", en: "My grandpa always signed off 'yours faithfully'" }, hint: "hohkh-AKH-tent (hoog + achten = to esteem highly). The most formal close of all; today rare and old-fashioned outside official letters." },
        { id: "nl-u72l4-groetjes", type: "vocab", front: "groetjes", reading: "groetjes", meaning: "cheers (informal sign-off)", example: { jp: "Tot morgen! Groetjes, Daan", en: "See you tomorrow! Cheers, Daan" }, accept: ["cheers", "regards (informal)", "greetings"], drill: { jp: "Doe de groetjes aan je moeder", en: "Say hi to your mother" }, hint: "KHROOT-yes, a fixed diminutive plural. To friends and colleagues you know: Groetjes, Daan. De groetjes doen aan = to say hi to." },
        { id: "nl-u72l4-liefs", type: "vocab", front: "liefs", reading: "liefs", meaning: "love (sign-off)", example: { jp: "Hoi oma, bedankt voor het mooie cadeau! Liefs, Noor", en: "Hi Grandma, thanks for the lovely present! Love, Noor" }, accept: ["love", "lots of love", "love from"], drill: { jp: "Ik schrijf liefs onder de kaart", en: "I write 'love' at the bottom of the card" }, hint: "LEEFS. Only to family, partners and close friends: Liefs, Noor. Too warm for a colleague — there you write Groetjes." },
        { id: "nl-u72l4-netjes", type: "vocab", front: "netjes", reading: "netjes", meaning: "neat (proper, tidy)", example: { jp: "Schrijf je brief netjes: een duidelijke aanhef en een vriendelijke groet.", en: "Write your letter properly: a clear salutation and a friendly closing." }, accept: ["neat", "tidy", "proper", "properly"], drill: { jp: "Hij is altijd heel netjes", en: "He is always very tidy" }, hint: "NET-yes. After the verb or as an adverb: het huis is netjes, netjes schrijven. Before a noun Dutch uses net: een nette jas." },
        { id: "nl-u72l4-afzender", type: "vocab", front: "de afzender", reading: "deafzender", meaning: "sender", example: { jp: "De afzender van het pakketje is een webwinkel in Utrecht.", en: "The sender of the parcel is an online shop in Utrecht." }, accept: ["sender", "return address", "from (sender)"], drill: { jp: "Ik ken de afzender van die e-mail niet", en: "I don't know the sender of that email" }, hint: "AF-zen-der (afzenden = to send off). Plural afzenders. On an envelope: afzender = from." },
      ],
    },
  ],
};
