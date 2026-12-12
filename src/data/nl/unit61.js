// NL Unit 61 — Wat mag en wat moet ("What's allowed and what's required") — B1
// Slot u61 (rules-permission). Permission, bans and exceptions; duty and
// obligation; breaking the rules and what follows; the rules of daily life.
// de regel, verboden, de boete (u32) and de afspraak (u20) were already carded —
// used, not re-carded. "het recht hebben" is NOT carded: het recht is u58's card,
// and recht hebben op is the same noun in a phrase (taught in u58's hint).
// mogen/moeten (u13) are the everyday pair; this unit adds the formal register
// (toestaan, verbieden, verplicht, naleven). hoeven now lives in A1/A2 and is used freely.
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT61 = {
  id: "nl-u61",
  lang: "nl",
  title: "Wat mag en wat moet",
  order: 61,
  stage: "b1",
  lessons: [
    {
      id: "nl-u61l1",
      unit: 61,
      lesson: 1,
      title: "Allowed, banned and the exceptions",
      cefr: "B1",
      dominantMode: "recognize",
      canDo: "Ask for permission, say something is banned or allowed, and ask whether an exception is possible.",
      items: [
        { id: "nl-u61l1-toestaan", type: "vocab", front: "toestaan", reading: "toestaan", meaning: "to allow (permit)", example: { jp: "Mijn ouders stonden niet toe dat ik alleen op vakantie ging, omdat ik nog te jong was.", en: "My parents didn't allow me to go on holiday alone, because I was still too young." }, accept: ["permit", "let", "authorize"], drill: { jp: "De school wil dat niet toestaan", en: "The school won't allow that" }, hint: "TOO-staan, oe = 'oo'. Separable and irregular like staan: stond toe, heeft toegestaan. Toegestaan = allowed (on signs: niet toegestaan). The formal twin of mogen and laten." },
        { id: "nl-u61l1-toestemming", type: "vocab", front: "de toestemming", reading: "detoestemming", meaning: "permission", example: { jp: "Kinderen hebben toestemming van hun ouders nodig, als ze met de klas naar het buitenland gaan.", en: "Children need their parents' permission if they go abroad with their class." }, accept: ["consent", "approval", "authorization"], drill: { jp: "De toestemming kwam pas na een week", en: "Permission only came after a week" }, hint: "TOO-stem-ming. Plural rare. Toestemming vragen / geven / krijgen. Zonder toestemming = without permission." },
        { id: "nl-u61l1-verbod", type: "vocab", front: "het verbod", reading: "hetverbod", meaning: "ban (prohibition)", example: { jp: "Er is een verbod op vuurwerk in veel steden, maar toch gebruiken veel mensen het.", en: "There's a ban on fireworks in many cities, but lots of people still use them." }, accept: ["prohibition", "ban", "embargo"], drill: { jp: "Het verbod begint volgende week", en: "The ban starts next week" }, hint: "ver-BOT — the final d sounds t. A het-word; plural verboden. Een verbod OP iets. Same root as verboden (u32), the word on every 'no entry' sign." },
        { id: "nl-u61l1-uitzondering", type: "vocab", front: "de uitzondering", reading: "deuitzondering", meaning: "exception", example: { jp: "Normaal mogen honden niet naar binnen, maar voor jouw hond maken we een uitzondering.", en: "Normally dogs aren't allowed inside, but we'll make an exception for your dog." }, accept: ["special case", "exemption", "anomaly"], drill: { jp: "De uitzondering bevestigt de regel", en: "The exception proves the rule" }, hint: "UYT-zon-de-ring — ui as in u1. Plural: uitzonderingen. Een uitzondering maken = to make an exception. Zonder uitzondering = without exception." },
        { id: "nl-u61l1-verbieden", type: "vocab", front: "verbieden", reading: "verbieden", meaning: "to forbid (prohibit)", example: { jp: "De school verbiedt telefoons in de klas, maar in de pauze mogen ze wel.", en: "The school bans phones in class, but they're allowed at break time." }, accept: ["forbid", "prohibit", "outlaw", "not allow"], drill: { jp: "De gemeente wil vuurwerk verbieden", en: "The council wants to ban fireworks" }, hint: "ver-BEE-den, ie = 'ee'. Irregular: verbood, heeft verboden — and that participle is the verboden (u32) on every 'no entry' sign. The noun is het verbod. Iemand iets verbieden = to forbid someone something." },
        { id: "nl-u61l1-officieel", type: "vocab", front: "officieel", reading: "officieel", meaning: "official", example: { jp: "De uitslag is nog niet officieel, maar iedereen weet al wie er gewonnen heeft.", en: "The result isn't official yet, but everyone already knows who won." }, accept: ["officially", "authorized", "formal (official)"], drill: { jp: "Het is nu officieel", en: "It's official now" }, hint: "oh-fee-SYAYL — the c is an s. -e form with a trema: een officiële brief. Officieel is 'official' as an adjective; an official (person) is een ambtenaar." },
      ],
    },
    {
      id: "nl-u61l2",
      unit: 61,
      lesson: 2,
      title: "Duty and obligation",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Say what is compulsory, what someone demands and which rules apply to whom.",
      items: [
        { id: "nl-u61l2-verplicht", type: "vocab", front: "verplicht", reading: "verplicht", meaning: "compulsory", example: { jp: "In Nederland is school verplicht voor alle kinderen, ook als hun ouders dat niet willen.", en: "In the Netherlands school is compulsory for all children, even if their parents don't want it." }, accept: ["mandatory", "obligatory", "required"], drill: { jp: "Dit vak is niet verplicht", en: "This subject isn't compulsory" }, hint: "ver-PLIKHT. -e form: een verplichte cursus. Verplicht zijn om… te… = to be obliged to… Niet verplicht = optional. Related noun: de plicht." },
        { id: "nl-u61l2-plicht", type: "vocab", front: "de plicht", reading: "deplicht", meaning: "duty (obligation)", example: { jp: "Het is je plicht om te helpen als iemand gewond is, ook als je het druk hebt.", en: "It's your duty to help if someone is injured, even if you're busy." }, accept: ["obligation", "responsibility (duty)", "task (duty)"], drill: { jp: "De plicht roept", en: "Duty calls" }, hint: "PLIKHT. Plural: plichten. Rechten en plichten = rights and duties. De plicht roept = duty calls." },
        { id: "nl-u61l2-eisen", type: "vocab", front: "eisen", reading: "eisen", meaning: "to demand", example: { jp: "De klanten eisen hun geld terug, omdat het concert op het laatste moment is afgezegd.", en: "The customers are demanding their money back, because the concert was cancelled at the last moment." }, accept: ["require", "insist on", "claim (demand)"], drill: { jp: "Je kunt niet alles eisen", en: "You can't demand everything" }, hint: "AY-sen. eiste, heeft geëist — note the trema. Stronger than vragen: you eisen what you see as your right. Noun: de eis." },
        { id: "nl-u61l2-eis", type: "vocab", front: "de eis", reading: "deeis", meaning: "requirement (demand)", example: { jp: "Een van de eisen voor deze baan is dat je goed Engels spreekt.", en: "One of the requirements for this job is that you speak good English." }, accept: ["demand", "criterion", "condition (requirement)"], drill: { jp: "De eis was te hoog voor ons", en: "The requirement was too high for us" }, hint: "AYS. Plural: eisen. Eisen stellen = to set requirements. Aan de eisen voldoen = to meet the requirements. From the verb eisen." },
        { id: "nl-u61l2-naleven", type: "vocab", front: "naleven", reading: "naleven", meaning: "to comply with (observe)", example: { jp: "Als bedrijven de regels niet naleven, krijgen ze een boete.", en: "If companies don't comply with the rules, they get a fine." }, accept: ["obey", "abide by", "observe (rules)"], drill: { jp: "We moeten de afspraken naleven", en: "We have to keep to the agreements" }, hint: "NAA-lay-ven. Separable: hij leeft de regels na, leefde na, heeft nageleefd. Formal — used for rules, laws and agreements. Everyday Dutch says zich aan de regels houden." },
        { id: "nl-u61l2-gelden", type: "vocab", front: "gelden", reading: "gelden", meaning: "to apply (be valid)", example: { jp: "Deze korting geldt alleen vandaag, dus je moet snel zijn.", en: "This discount only applies today, so you have to be quick." }, accept: ["be valid", "hold (apply)", "count (apply)"], drill: { jp: "Deze regels gelden ook voor jullie", en: "These rules apply to you too" }, hint: "KHEL-den — throat g. Irregular: gold, heeft gegolden. Geldt voor = applies to. Dat geldt ook voor mij = the same goes for me. Nothing to do with het geld." },
      ],
    },
    {
      id: "nl-u61l3",
      unit: 61,
      lesson: 3,
      title: "Breaking the rules",
      cefr: "B1",
      dominantMode: "recognize",
      canDo: "Understand what counts as an offence and what the punishment is, in the news and in daily life.",
      items: [
        { id: "nl-u61l3-overtreden", type: "vocab", front: "overtreden", reading: "overtreden", meaning: "to break (a rule)", example: { jp: "Wie de regels overtreedt, moet een boete betalen, ook als hij het niet wist.", en: "Anyone who breaks the rules has to pay a fine, even if they didn't know." }, accept: ["violate", "infringe", "breach"], drill: { jp: "Hij wilde de wet niet overtreden", en: "He didn't want to break the law" }, hint: "oh-ver-TRAY-den — stress on TRAY, NOT separable: overtrad, heeft overtreden. For laws and rules; a promise you break is breken. Noun: de overtreding." },
        { id: "nl-u61l3-overtreding", type: "vocab", front: "de overtreding", reading: "deovertreding", meaning: "offence (violation)", example: { jp: "Door rood fietsen is een overtreding, en de politie geeft daar vaak boetes voor.", en: "Cycling through a red light is an offence, and the police often give fines for it." }, accept: ["violation", "infringement", "breach", "offense (violation)"], drill: { jp: "De overtreding kostte Daan honderd euro", en: "The offence cost Daan a hundred euros" }, hint: "oh-ver-TRAY-ding. Plural: overtredingen. A minor offence — parking, a red light. A serious crime is een misdrijf." },
        { id: "nl-u61l3-straf", type: "vocab", front: "de straf", reading: "destraf", meaning: "punishment (penalty)", example: { jp: "Als straf mocht Bram een week niet op zijn telefoon, omdat hij had gelogen.", en: "As a punishment Bram wasn't allowed on his phone for a week, because he had lied." }, accept: ["penalty", "sentence", "consequence (punishment)"], drill: { jp: "De straf was te zwaar", en: "The punishment was too harsh" }, hint: "STRAF. Plural: straffen. Een straf krijgen / geven. Een strafschop = a penalty kick. Verb: straffen." },
        { id: "nl-u61l3-straffen", type: "vocab", front: "straffen", reading: "straffen", meaning: "to punish", example: { jp: "Ouders straffen hun kinderen tegenwoordig minder dan vroeger, maar ze praten er meer over.", en: "Parents punish their children less than they used to, but they talk about it more." }, accept: ["penalize", "discipline", "sanction"], drill: { jp: "De leraar gaat de klas straffen", en: "The teacher is going to punish the class" }, hint: "STRAF-fen. strafte, heeft gestraft. Iemand straffen VOOR iets. Noun: de straf; strafbaar = punishable." },
        { id: "nl-u61l3-illegaal", type: "vocab", front: "illegaal", reading: "illegaal", meaning: "illegal", example: { jp: "Het is illegaal om zonder kaartje te reizen, maar sommige mensen doen het toch.", en: "It's illegal to travel without a ticket, but some people do it anyway." }, accept: ["unlawful", "against the law", "illicit"], drill: { jp: "Dat feest was helemaal illegaal", en: "That party was completely illegal" }, hint: "il-lay-KHAAL — stress at the end. -e form: illegale downloads. Opposite: legaal. Of people without papers, prefer ongedocumenteerd." },
        { id: "nl-u61l3-strafbaar", type: "vocab", front: "strafbaar", reading: "strafbaar", meaning: "punishable (a crime)", example: { jp: "Discriminatie is strafbaar, want in de wet staat dat iedereen gelijk is.", en: "Discrimination is a criminal offence, because the law says everyone is equal." }, accept: ["criminal", "an offence", "against the law (punishable)", "an offense"], drill: { jp: "Liegen tegen de politie is strafbaar", en: "Lying to the police is a criminal offence" }, hint: "STRAF-baar. -baar = '-able', so: punishable. Strafbaar zijn = to be a criminal offence. The same -baar as in dankbaar (u57)." },
      ],
    },
    {
      id: "nl-u61l4",
      unit: 61,
      lesson: 4,
      title: "Rules in daily life",
      cefr: "B1",
      dominantMode: "produce",
      canDo: "Explain the conditions, checks and regulations that apply at a campsite, a museum or work.",
      items: [
        { id: "nl-u61l4-voorwaarde", type: "vocab", front: "de voorwaarde", reading: "devoorwaarde", meaning: "condition (requirement)", example: { jp: "Je mag mee, op voorwaarde dat je om tien uur thuis bent.", en: "You can come along, on condition that you're home by ten." }, accept: ["condition", "term", "proviso", "prerequisite"], drill: { jp: "Ik ken de voorwaarde niet", en: "I don't know the condition" }, hint: "VOHR-waar-de. Plural: voorwaarden — algemene voorwaarden = terms and conditions. Op voorwaarde dat… = on condition that… (verb at the end)." },
        { id: "nl-u61l4-toegang", type: "vocab", front: "de toegang", reading: "detoegang", meaning: "access (entry)", example: { jp: "De toegang tot het museum is gratis, maar voor de tentoonstelling moet je betalen.", en: "Admission to the museum is free, but you have to pay for the exhibition." }, accept: ["entry", "admission", "entrance"], drill: { jp: "De toegang kost tien euro", en: "Entry costs ten euros" }, hint: "TOO-khang, oe = 'oo'. A de-word, no plural. Toegang TOT iets. Geen toegang = no entry (on signs). Gratis toegang = free admission." },
        { id: "nl-u61l4-controle", type: "vocab", front: "de controle", reading: "decontrole", meaning: "check (inspection)", example: { jp: "Bij de deur is er een controle, dus vergeet je kaartje niet.", en: "There's a check at the door, so don't forget your ticket." }, accept: ["inspection", "control", "check-up"], drill: { jp: "De controle duurde heel lang", en: "The check took a very long time" }, hint: "kon-TRAW-le. Plural: controles. Onder controle = under control. The verb is controleren (u56)." },
        { id: "nl-u61l4-wettelijk", type: "vocab", front: "wettelijk", reading: "wettelijk", meaning: "legal (by law)", example: { jp: "Je hebt wettelijk recht op vakantie, dus je baas mag dat niet weigeren.", en: "You have a legal right to holiday, so your boss isn't allowed to refuse it." }, accept: ["statutory", "by law", "legally"], drill: { jp: "Dat is wettelijk niet toegestaan", en: "That isn't allowed by law" }, hint: "WET-te-luk. From de wet (law, u32) + -elijk. -e form: de wettelijke regels. Wettelijk verplicht = required by law." },
        { id: "nl-u61l4-maatregel", type: "vocab", front: "de maatregel", reading: "demaatregel", meaning: "measure (step taken)", example: { jp: "De regering neemt nieuwe maatregelen, omdat het aantal zieken snel stijgt.", en: "The government is taking new measures, because the number of sick people is rising fast." }, accept: ["precaution", "step (measure)", "action (measure)"], drill: { jp: "De maatregel geldt voor heel Nederland", en: "The measure applies to the whole of the Netherlands" }, hint: "MAAT-ray-khel. Plural: maatregelen. Built from de maat (measure) + de regel (rule). Maatregelen NEMEN = to take measures — never maken." },
        { id: "nl-u61l4-reglement", type: "vocab", front: "het reglement", reading: "hetreglement", meaning: "regulations (rules)", example: { jp: "Volgens het reglement mag je geen honden meenemen, maar de baas van de camping vindt het prima.", en: "According to the regulations you can't bring dogs, but the owner of the campsite is fine with it." }, accept: ["rules", "rulebook", "code of conduct"], drill: { jp: "Het reglement staat op de website", en: "The regulations are on the website" }, hint: "ray-khle-MENT — throat g. A het-word; plural reglementen. The written rules of a club, school, competition or campsite. In everyday talk: de regels (u32)." },
      ],
    },
  ],
};
