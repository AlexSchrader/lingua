// NL Unit 82 — Rechten op het werk ("Rights at work") — B1
// Slot u82, coverage strand: being employed in the Netherlands — hiring, the
// contract, pay, leave, unions and dismissal. `zich ziek melden` is u25's and
// `het salaris` u24's: both used, not re-carded. `de cao` lives in the vakbond
// hint (an abbreviation makes a poor card). Lower B1 slots took aannemen (u54),
// de werkdruk (u56), tijdelijk (u59), het loon and het pensioen (u66), so the
// refills are de vacature, het sollicitatiegesprek, het minimumloon, de opslag,
// de ondernemingsraad, gepensioneerd…
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT82 = {
  id: "nl-u82",
  lang: "nl",
  title: "Rechten op het werk",
  order: 82,
  stage: "b1",
  lessons: [
    {
      id: "nl-u82l1",
      unit: 82,
      lesson: 1,
      title: "Getting hired: interview, contract, probation",
      cefr: "B1",
      dominantMode: "recognize",
      canDo: "Read a job ad, get through an interview and talk about the employer, the contract and the probation period.",
      items: [
        { id: "nl-u82l1-vacature", type: "vocab", front: "de vacature", reading: "devacature", meaning: "vacancy (job opening)", example: { jp: "Ik heb op drie vacatures gesolliciteerd, maar ik heb nog niets gehoord.", en: "I've applied for three vacancies, but I haven't heard anything yet." }, accept: ["job opening", "open position", "job ad"], drill: { jp: "De vacature staat op de website", en: "The vacancy is on the website" }, hint: "vaa-kaa-TUU-re. Plural: vacatures. Solliciteren op een vacature = to apply for a vacancy — op, not voor." },
        { id: "nl-u82l1-sollicitatiegesprek", type: "vocab", front: "het sollicitatiegesprek", reading: "hetsollicitatiegesprek", meaning: "job interview", example: { jp: "Bij het sollicitatiegesprek vroegen ze waarom ik bij hen wilde werken, en ik wist even niets te zeggen.", en: "At the job interview they asked why I wanted to work for them, and for a moment I didn't know what to say." }, accept: ["interview for a job", "employment interview", "hiring interview"], drill: { jp: "Het sollicitatiegesprek is morgen om tien uur", en: "The job interview is tomorrow at ten" }, hint: "so-lee-SEE-taa-tsee-khe-sprek. A het-word (het gesprek, u24); plural sollicitatiegesprekken. From solliciteren (u24). Dutch interviewers are direct: expect to be asked about your weak points." },
        { id: "nl-u82l1-werkgever", type: "vocab", front: "de werkgever", reading: "dewerkgever", meaning: "employer", example: { jp: "Mijn werkgever betaalt de trein, want ik woon ver van kantoor.", en: "My employer pays for the train, because I live far from the office." }, accept: ["employing company", "the firm you work for", "employing organisation"], drill: { jp: "De werkgever moet het salaris betalen", en: "The employer has to pay the salary" }, hint: "WERK-khay-ver — werk + geven: the one who GIVES work. Plural: werkgevers. The opposite is de werknemer, the one who TAKES it." },
        { id: "nl-u82l1-werknemer", type: "vocab", front: "de werknemer", reading: "dewerknemer", meaning: "employee", example: { jp: "Een werknemer die ziek is, krijgt in Nederland toch het grootste deel van zijn salaris.", en: "An employee who is ill still gets most of their salary in the Netherlands." }, accept: ["worker (employed)", "member of staff", "staff member"], drill: { jp: "De werknemer heeft recht op vakantie", en: "The employee is entitled to holiday" }, hint: "WERK-nay-mer — werk + nemen (to take). Plural: werknemers. Een werknemer is in loondienst (on the payroll), unlike a freelancer, een zzp'er." },
        { id: "nl-u82l1-arbeidscontract", type: "vocab", front: "het arbeidscontract", reading: "hetarbeidscontract", meaning: "employment contract", example: { jp: "Lees je arbeidscontract goed voordat je het ondertekent, want daarna is het te laat.", en: "Read your employment contract carefully before you sign it, because afterwards it's too late." }, accept: ["work contract", "job contract", "contract of employment"], drill: { jp: "Het arbeidscontract ligt op tafel", en: "The employment contract is on the table" }, hint: "AR-bayts-con-tract. A het-word (het contract); plural arbeidscontracten. de arbeid = labour (formal). The s in the middle is a linking s." },
        { id: "nl-u82l1-proeftijd", type: "vocab", front: "de proeftijd", reading: "deproeftijd", meaning: "probation period", example: { jp: "Tijdens de proeftijd kunnen jij en je werkgever het contract zonder reden opzeggen.", en: "During the probation period you and your employer can end the contract without giving a reason." }, accept: ["trial period", "probationary period", "probation"], drill: { jp: "De proeftijd duurt een maand", en: "The probation period lasts a month" }, hint: "PROOF-tayt, oe = 'oo'. Plural: proeftijden. de proef (test) + de tijd. By law at most one or two months, depending on how long the contract is." },
      ],
    },
    {
      id: "nl-u82l2",
      unit: 82,
      lesson: 2,
      title: "Pay, rises and working hours",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Check your payslip and talk about the minimum wage, a pay rise, holiday pay, overtime and your working hours.",
      items: [
        { id: "nl-u82l2-minimumloon", type: "vocab", front: "het minimumloon", reading: "hetminimumloon", meaning: "minimum wage", example: { jp: "Het minimumloon stijgt elk jaar een beetje, maar voor veel gezinnen is het nog steeds te weinig.", en: "The minimum wage goes up a little every year, but for many families it's still too little." }, accept: ["legal minimum wage", "lowest legal pay", "statutory minimum wage"], drill: { jp: "Hij verdient het minimumloon", en: "He earns the minimum wage" }, hint: "MEE-nee-mum-lohn. A het-word (het loon, u66), no plural. Set by law per hour and raised twice a year. Under 21 you get a lower youth rate, het jeugdloon." },
        { id: "nl-u82l2-opslag", type: "vocab", front: "de opslag", reading: "deopslag", meaning: "pay rise", example: { jp: "Na een goed jaar vroeg Lotte om opslag, en haar baas zei meteen ja.", en: "After a good year Lotte asked for a pay rise, and her boss said yes straight away." }, accept: ["raise", "salary increase", "pay increase"], drill: { jp: "De opslag was hoger dan ik dacht", en: "The pay rise was higher than I thought" }, hint: "OP-slakh, final g said like ch. Om opslag vragen = to ask for a raise, usually without an article. Also = storage, and the verb opslaan (u33) = to save, to store." },
        { id: "nl-u82l2-loonstrookje", type: "vocab", front: "het loonstrookje", reading: "hetloonstrookje", meaning: "payslip", example: { jp: "Op je loonstrookje zie je precies hoeveel belasting je hebt betaald.", en: "On your payslip you can see exactly how much tax you've paid." }, accept: ["pay stub", "salary slip", "wage slip"], drill: { jp: "Het loonstrookje klopt niet", en: "The payslip isn't right" }, hint: "LOHN-strohk-ye. A het-word, a lexicalised diminutive (de strook = strip); plural loonstrookjes. Usually a PDF in an app now, but the word stayed." },
        { id: "nl-u82l2-vakantiegeld", type: "vocab", front: "het vakantiegeld", reading: "hetvakantiegeld", meaning: "holiday pay", example: { jp: "In de lente krijgen de meeste werknemers vakantiegeld, dus dan boeken veel mensen een reis.", en: "In spring most employees get their holiday pay, so that's when lots of people book a trip." }, accept: ["holiday allowance", "vacation pay", "holiday bonus"], drill: { jp: "Wanneer krijg ik het vakantiegeld", en: "When do I get the holiday pay" }, hint: "vaa-KAN-see-khelt. A het-word, no plural. By law at least 8% of your yearly wage, paid once a year, usually in May or June." },
        { id: "nl-u82l2-overuren", type: "vocab", front: "de overuren", reading: "deoveruren", meaning: "overtime", example: { jp: "Deze maand heb ik veel overuren gemaakt, omdat twee collega's ziek waren.", en: "This month I've worked a lot of overtime, because two colleagues were ill." }, accept: ["overtime hours", "extra hours", "hours of overtime"], drill: { jp: "De overuren worden niet betaald", en: "The overtime isn't paid" }, hint: "O-ver-uu-ren. The plural of het overuur, and almost always used in the plural. Overuren maken = to work overtime; whether you're paid for them is in your contract or the cao." },
        { id: "nl-u82l2-werktijden", type: "vocab", front: "de werktijden", reading: "dewerktijden", meaning: "working hours", example: { jp: "Mijn werktijden zijn flexibel, dus ik kan de kinderen zelf naar school brengen.", en: "My working hours are flexible, so I can take the children to school myself." }, accept: ["work hours", "hours of work", "work schedule"], drill: { jp: "De werktijden staan in het contract", en: "The working hours are in the contract" }, hint: "WERK-tay-den. The plural of de werktijd, nearly always plural. Flexibele werktijden = flexible hours; vaste werktijden = fixed hours." },

      ],
    },
    {
      id: "nl-u82l3",
      unit: 82,
      lesson: 3,
      title: "Leave, conditions and having a say",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Ask for leave, talk about working conditions, the company doctor and the works council, and say that someone has retired.",
      items: [
        { id: "nl-u82l3-verlof", type: "vocab", front: "het verlof", reading: "hetverlof", meaning: "leave (time off work)", example: { jp: "Ik heb een week verlof genomen, omdat mijn moeder in het ziekenhuis ligt.", en: "I've taken a week's leave, because my mother is in hospital." }, accept: ["time off", "leave of absence", "days off"], drill: { jp: "Het verlof is niet betaald", en: "The leave isn't paid" }, hint: "fer-LOF, v ≈ f. A het-word; plural verloven (rare). Verlof opnemen = to take leave. Also for soldiers: met verlof = on leave." },
        { id: "nl-u82l3-zwangerschapsverlof", type: "vocab", front: "het zwangerschapsverlof", reading: "hetzwangerschapsverlof", meaning: "maternity leave", example: { jp: "Mijn collega gaat volgende maand met zwangerschapsverlof, dus ik doe een deel van haar werk.", en: "My colleague is going on maternity leave next month, so I'll be doing part of her work." }, accept: ["pregnancy leave", "leave for pregnancy", "maternity break"], drill: { jp: "Het zwangerschapsverlof begint volgende week", en: "The maternity leave starts next week" }, hint: "ZWANG-er-skhaps-fer-lof. de zwangerschap (pregnancy, from zwanger) + het verlof, with a linking s. In NL at least 16 weeks, paid. A partner gets geboorteverlof." },
        { id: "nl-u82l3-arbeidsomstandigheden", type: "vocab", front: "de arbeidsomstandigheden", reading: "dearbeidsomstandigheden", meaning: "working conditions", example: { jp: "De arbeidsomstandigheden in de fabriek zijn verbeterd, sinds de vakbond met de directeur heeft gepraat.", en: "The working conditions in the factory have improved since the union talked to the director." }, accept: ["conditions at work", "work conditions", "conditions of employment"], drill: { jp: "De arbeidsomstandigheden zijn hier slecht", en: "The working conditions here are bad" }, hint: "AR-bayts-om-stan-dekh-hay-den. Plural of de omstandigheid (circumstance), nearly always plural. Long, but you'll meet it in every contract and news item about work." },
        { id: "nl-u82l3-bedrijfsarts", type: "vocab", front: "de bedrijfsarts", reading: "debedrijfsarts", meaning: "company doctor", example: { jp: "Als je langer dan een paar weken ziek bent, moet je met de bedrijfsarts praten.", en: "If you're ill for longer than a few weeks, you have to talk to the company doctor." }, accept: ["occupational doctor", "occupational health doctor", "works doctor"], drill: { jp: "Morgen heb ik een afspraak met de bedrijfsarts", en: "Tomorrow I have an appointment with the company doctor" }, hint: "be-DRAYFS-arts. het bedrijf (company, u24) + de arts (doctor). Plural: bedrijfsartsen. Advises you and your employer when you're off sick — your boss may NOT ask what's wrong with you." },
        { id: "nl-u82l3-ondernemingsraad", type: "vocab", front: "de ondernemingsraad", reading: "deondernemingsraad", meaning: "works council", example: { jp: "De ondernemingsraad moet het eens zijn met de nieuwe werktijden, omdat die voor alle werknemers gelden.", en: "The works council has to agree to the new working hours, because they apply to all employees." }, accept: ["employee council", "staff council", "workers' council"], drill: { jp: "De ondernemingsraad praat met de directeur", en: "The works council is talking to the director" }, hint: "on-der-NAY-mings-raat, final d said t. Plural: ondernemingsraden. Shortened to de OR (oh-ER). Every company with 50 or more staff must have one, elected by the employees." },
        { id: "nl-u82l3-gepensioneerd", type: "vocab", front: "gepensioneerd", reading: "gepensioneerd", meaning: "retired", example: { jp: "Sinds mijn vader gepensioneerd is, werkt hij elke dag in de tuin en zorgt hij voor zijn kleinkinderen.", en: "Since my father retired, he works in the garden every day and looks after his grandchildren." }, accept: ["in retirement", "pensioned off", "no longer working (retired)"], drill: { jp: "Mijn opa is al tien jaar gepensioneerd", en: "My grandpa has been retired for ten years" }, hint: "khe-pen-shoo-NAYRT. -e form: een gepensioneerde leraar. From het pensioen (u66): met pensioen gaan = to retire. A retired person is een gepensioneerde." },
      ],
    },
    {
      id: "nl-u82l4",
      unit: 82,
      lesson: 4,
      title: "Unions, strikes and dismissal",
      cefr: "B1",
      dominantMode: "produce",
      canDo: "Talk about a strike, a union deal, being fired or resigning, and living on benefit until you find work.",
      items: [
        { id: "nl-u82l4-vakbond", type: "vocab", front: "de vakbond", reading: "devakbond", meaning: "trade union", example: { jp: "De vakbond heeft met de werkgevers afgesproken dat de lonen volgend jaar stijgen.", en: "The union has agreed with the employers that wages will go up next year." }, accept: ["labour union", "union (workers)", "workers' union"], drill: { jp: "De vakbond wil hogere lonen", en: "The union wants higher wages" }, hint: "VAK-bont, final d said t. Plural: vakbonden. The biggest is de FNV. The deal a union makes for a whole sector is de cao (collectieve arbeidsovereenkomst) — say it see-aa-OH." },
        { id: "nl-u82l4-staking", type: "vocab", front: "de staking", reading: "destaking", meaning: "strike (walkout)", example: { jp: "Door de staking rijden er vandaag bijna geen treinen, dus veel mensen werken thuis.", en: "Because of the strike there are hardly any trains today, so lots of people are working from home." }, accept: ["walkout", "industrial action", "work stoppage"], drill: { jp: "De staking duurt twee dagen", en: "The strike lasts two days" }, hint: "STAA-king. Plural: stakingen. From staken. Dutch strikes are usually short and announced well in advance." },
        { id: "nl-u82l4-staken", type: "vocab", front: "staken", reading: "staken", meaning: "to go on strike", example: { jp: "De leraren staken, omdat ze vinden dat de klassen te groot zijn.", en: "The teachers are on strike, because they think the classes are too big." }, accept: ["strike", "walk out", "stop work (protest)"], drill: { jp: "Wij gaan volgende week staken", en: "We're going on strike next week" }, hint: "STAA-ken. staakte, heeft gestaakt. Formally also = to stop: het vuren staken = to cease fire. Don't confuse with steken (to stab, to stick)." },
        { id: "nl-u82l4-ontslag", type: "vocab", front: "het ontslag", reading: "hetontslag", meaning: "dismissal", example: { jp: "Na tien jaar bij hetzelfde bedrijf heeft Joost zelf ontslag genomen, omdat hij iets anders wilde.", en: "After ten years at the same company Joost resigned, because he wanted something different." }, accept: ["being fired", "the sack", "resignation"], drill: { jp: "Het ontslag kwam als een verrassing", en: "The dismissal came as a surprise" }, hint: "ont-SLAKH. A het-word. Ontslag krijgen = to be fired; ontslag nemen = to resign. An employer usually needs permission from the UWV or a judge first." },
        { id: "nl-u82l4-ontslaan", type: "vocab", front: "ontslaan", reading: "ontslaan", meaning: "to fire (dismiss)", example: { jp: "Het bedrijf moet twintig mensen ontslaan, omdat er te weinig geld is.", en: "The company has to let twenty people go, because there's too little money." }, accept: ["dismiss", "sack", "lay off"], drill: { jp: "Ze kunnen jou niet ontslaan", en: "They can't fire you" }, hint: "ont-SLAAN, conjugated like slaan (u39): ontsloeg, heeft ontslagen. Not separable — ont- never splits off: ze ontslaan hem." },
        { id: "nl-u82l4-uitkering", type: "vocab", front: "de uitkering", reading: "deuitkering", meaning: "benefit (payment)", example: { jp: "Toen hij werkloos werd, kreeg hij een uitkering totdat hij een nieuwe baan vond.", en: "When he became unemployed, he got benefit until he found a new job." }, accept: ["welfare payment", "social security payment", "unemployment benefit"], drill: { jp: "De uitkering komt elke maand", en: "The benefit comes every month" }, hint: "OWT-kay-ring, with the ui of huis. Plural: uitkeringen. From uitkeren = to pay out. Een WW-uitkering = unemployment benefit, paid by the UWV." },
      ],
    },
  ],
};
