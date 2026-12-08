// NL Unit 32 — Samenleving en dagelijks leven ("Society and daily life") — A2
// Slot u32, theme: the town hall, the police and the law, government and
// elections, and society. Every allocated word is carded (het nieuws is A1's;
// de mening is B1's). Refill: de burgemeester, het gemeentehuis, de regel,
// de agent, de boete, verboden, de minister, de koning, de verkiezing,
// de partij, de mens, iedereen, de samenleving, de vrijwilliger.
// `de mens` and `iedereen` were never carded in A1 and are high-frequency; they
// sit here because "people" and "everyone" are what a society unit is about.
// Facts in hints (112, Koningsdag 27 April, appointed mayors, Wednesday
// elections, registering within five days of moving) are current Dutch practice.
// Conventions are declared in nl/unit1.js. lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT32 = {
  id: "nl-u32",
  lang: "nl",
  title: "Samenleving en dagelijks leven",
  order: 32,
  stage: "a2",
  lessons: [
    {
      id: "nl-u32l1",
      unit: 32,
      lesson: 1,
      title: "Your town and neighbourhood",
      cefr: "A2",
      dominantMode: "recognize",
      canDo: "Deal with your municipality — register a new address at the gemeente, find the town hall — and talk about your neighbourhood.",
      items: [
        { id: "nl-u32l1-gemeente", type: "vocab", front: "de gemeente", reading: "degemeente", meaning: "municipality (town council)", example: { jp: "Als je verhuist, moet je het nieuwe adres aan de gemeente geven.", en: "When you move, you have to give the new address to the municipality." }, accept: ["local council", "council", "local authority"], drill: { jp: "De gemeente haalt het afval op.", en: "The council collects the rubbish." }, hint: "khe-MAYN-tuh. Plural: gemeenten or gemeentes. Both the town and its council. After a move you register your new address there within five days." },
        { id: "nl-u32l1-burgemeester", type: "vocab", front: "de burgemeester", reading: "deburgemeester", meaning: "mayor", example: { jp: "De burgemeester komt vandaag naar onze school.", en: "The mayor is coming to our school today." }, accept: ["burgomaster", "lord mayor", "town mayor"], drill: { jp: "Wie is de burgemeester hier", en: "Who is the mayor here?" }, hint: "BUR-khuh-may-ster: de burger (citizen) + de meester (master). Plural: burgemeesters. In the Netherlands the mayor is appointed by the government, not elected." },
        { id: "nl-u32l1-gemeentehuis", type: "vocab", front: "het gemeentehuis", reading: "hetgemeentehuis", meaning: "town hall", example: { jp: "Voor een nieuw paspoort ga je naar het gemeentehuis.", en: "For a new passport you go to the town hall." }, accept: ["city hall", "council offices", "municipal building"], drill: { jp: "Het gemeentehuis is op het plein.", en: "The town hall is on the square." }, hint: "khe-MAYN-tuh-huis. A het-word because huis is. Plural: gemeentehuizen. In big cities it is het stadhuis. Passports are collected there, by appointment." },
        { id: "nl-u32l1-inwoner", type: "vocab", front: "de inwoner", reading: "deinwoner", meaning: "inhabitant", example: { jp: "De inwoners van onze buurt zijn heel vriendelijk.", en: "The people who live in our neighbourhood are very friendly." }, accept: ["resident", "local", "citizen (inhabitant)"], drill: { jp: "De inwoner heeft een vraag.", en: "The resident has a question." }, hint: "IN-woh-ner: in + wonen + -er, one who lives in. Plural: inwoners. Nederland heeft bijna achttien miljoen inwoners." },
        { id: "nl-u32l1-buurt", type: "vocab", front: "de buurt", reading: "debuurt", meaning: "neighbourhood", example: { jp: "Er is een goede supermarkt in de buurt.", en: "There's a good supermarket nearby." }, accept: ["neighborhood", "area (local)", "vicinity"], drill: { jp: "De buurt is rustig en mooi.", en: "The neighbourhood is quiet and nice." }, hint: "BUURT, the Dutch uu. Plural: buurten. In de buurt = nearby: is er een apotheek in de buurt? The people in it are de buren." },
        { id: "nl-u32l1-regel", type: "vocab", front: "de regel", reading: "deregel", meaning: "rule", example: { jp: "Op school zijn er veel regels.", en: "There are a lot of rules at school." }, accept: ["regulation", "guideline", "line (of text)"], drill: { jp: "Ik ken de regel niet.", en: "I don't know the rule." }, hint: "RAY-khel, g in the throat. Plural: regels. Also a line of text: de eerste regel. In de regel = as a rule, usually." },
      ],
    },
    {
      id: "nl-u32l2",
      unit: 32,
      lesson: 2,
      title: "The police and the law",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Know when to call the police, understand a sign that says verboden, and what happens if you get a boete.",
      items: [
        { id: "nl-u32l2-politie", type: "vocab", front: "de politie", reading: "depolitie", meaning: "police", example: { jp: "Als er een probleem is, kun je de politie opbellen.", en: "If there's a problem, you can call the police." }, accept: ["police force", "cops", "law enforcement"], drill: { jp: "De politie komt meteen.", en: "The police are coming right away." }, hint: "po-LEET-see — this t is said like s. Singular, with a singular verb: de politie KOMT. Emergency: 112; non-urgent: 0900-8844." },
        { id: "nl-u32l2-agent", type: "vocab", front: "de agent", reading: "deagent", meaning: "police officer", example: { jp: "De agent vraagt mijn paspoort.", en: "The police officer asks for my passport." }, accept: ["policeman", "policewoman", "cop"], drill: { jp: "De agent helpt de toerist.", en: "The officer is helping the tourist." }, hint: "a-KHENT, with the throat g. Plural: agenten. Short for politieagent. Een geheim agent = a secret agent." },
        { id: "nl-u32l2-wet", type: "vocab", front: "de wet", reading: "dewet", meaning: "law", example: { jp: "Volgens de wet moet een fiets een lamp hebben.", en: "By law a bike has to have a light." }, accept: ["statute", "legislation", "act (law)"], drill: { jp: "De wet is voor iedereen.", en: "The law is for everyone." }, hint: "WET, short e. Plural: wetten. Volgens de wet = by law; tegen de wet = against the law. Law as a subject you study is rechten." },
        { id: "nl-u32l2-boete", type: "vocab", front: "de boete", reading: "deboete", meaning: "fine (penalty)", example: { jp: "Zonder kaartje in de trein krijg je een boete.", en: "Without a ticket on the train you get a fine." }, accept: ["penalty", "ticket (fine)", "parking ticket"], drill: { jp: "Ik moet de boete betalen.", en: "I have to pay the fine." }, hint: "BOO-tuh. Plural: boetes. Een boete krijgen = to be fined. Cycling without lights at night gets you one too." },
        { id: "nl-u32l2-verboden", type: "vocab", front: "verboden", reading: "verboden", meaning: "forbidden", example: { jp: "Fietsen is hier verboden.", en: "Cycling is forbidden here." }, accept: ["prohibited", "not allowed", "banned"], drill: { jp: "Dit is echt verboden.", en: "This is really not allowed." }, hint: "ver-BOH-den: the participle of verbieden (to forbid) — verbood, heeft verboden. On signs: verboden toegang = no entry. In speech: dat mag niet." },
        { id: "nl-u32l2-probleem", type: "vocab", front: "het probleem", reading: "hetprobleem", meaning: "problem", example: { jp: "Het probleem is dat de bus te laat komt.", en: "The problem is that the bus is late." }, accept: ["issue", "trouble", "difficulty"], drill: { jp: "Wat is het probleem", en: "What is the problem?" }, hint: "pro-BLAYM. A het-word; plural: problemen. Geen probleem! = no problem — also a reply to dank je wel. Een probleem oplossen = solve a problem." },
      ],
    },
    {
      id: "nl-u32l3",
      unit: 32,
      lesson: 3,
      title: "Government and elections",
      cefr: "A2",
      dominantMode: "recognize",
      canDo: "Follow the basics of Dutch politics — the government in Den Haag, the king, the parties — and say who you'll vote for.",
      items: [
        { id: "nl-u32l3-regering", type: "vocab", front: "de regering", reading: "deregering", meaning: "government", example: { jp: "De regering zit in Den Haag, niet in Amsterdam.", en: "The government sits in The Hague, not in Amsterdam." }, accept: ["cabinet", "administration", "executive"], drill: { jp: "De regering wil nieuwe wetten.", en: "The government wants new laws." }, hint: "re-KHAY-ring. Plural: regeringen. Amsterdam is the capital, but the government and parliament sit in Den Haag. Also: het kabinet." },
        { id: "nl-u32l3-minister", type: "vocab", front: "de minister", reading: "deminister", meaning: "minister (government)", example: { jp: "De minister spreekt vandaag op televisie.", en: "The minister is speaking on television today." }, accept: ["secretary (government)", "cabinet member", "member of the cabinet"], drill: { jp: "De minister komt naar Utrecht.", en: "The minister is coming to Utrecht." }, hint: "mi-NIS-ter. Plural: ministers. De minister-president = the prime minister. A woman minister is also de minister." },
        { id: "nl-u32l3-koning", type: "vocab", front: "de koning", reading: "dekoning", meaning: "king", example: { jp: "Op 27 april is Koningsdag, de verjaardag van de koning.", en: "On 27 April it's King's Day, the king's birthday." }, accept: ["monarch", "sovereign", "ruler (king)"], drill: { jp: "De koning woont in Den Haag.", en: "The king lives in The Hague." }, hint: "KOH-ning. Plural: koningen. The queen is de koningin. Koningsdag, 27 April, is his birthday: orange clothes and street markets everywhere." },
        { id: "nl-u32l3-stemmen", type: "vocab", front: "stemmen", reading: "stemmen", meaning: "to vote", example: { jp: "In Nederland stemmen we op een woensdag.", en: "In the Netherlands we vote on a Wednesday." }, accept: ["vote", "cast a vote", "go to the polls"], drill: { jp: "Ik ga morgen stemmen.", en: "I'm going to vote tomorrow." }, hint: "STEM-men. Stemmen op = vote for: ik stem op die partij. From de stem (voice, vote). Perfect: heeft gestemd. Voting age is 18." },
        { id: "nl-u32l3-verkiezing", type: "vocab", front: "de verkiezing", reading: "deverkiezing", meaning: "election", example: { jp: "Volgende maand is er een verkiezing voor de gemeente.", en: "Next month there's a municipal election." }, accept: ["poll (vote)", "ballot", "the vote"], drill: { jp: "De verkiezing is volgende week.", en: "The election is next week." }, hint: "ver-KEE-zing, from kiezen (to choose). Usually plural: de verkiezingen = the elections. You vote in a school, a church or a station — with a red pencil." },
        { id: "nl-u32l3-partij", type: "vocab", front: "de partij", reading: "departij", meaning: "political party", example: { jp: "Op welke partij stem jij?", en: "Which party are you voting for?" }, accept: ["party (politics)", "faction", "political group"], drill: { jp: "Ik stem op de partij van Daan.", en: "I'm voting for Daan's party." }, hint: "par-TAY (ij). Plural: partijen. A political party, or a side in a game (een partij schaak). A party with friends is something else: het feest." },
      ],
    },
    {
      id: "nl-u32l4",
      unit: 32,
      lesson: 4,
      title: "People, papers and taxes",
      cefr: "A2",
      dominantMode: "produce",
      canDo: "Talk about society in simple terms — people, everyone, taxes, the newspaper, volunteering.",
      items: [
        { id: "nl-u32l4-krant", type: "vocab", front: "de krant", reading: "dekrant", meaning: "newspaper", example: { jp: "Mijn vader leest elke ochtend de krant.", en: "My father reads the paper every morning." }, accept: ["paper (news)", "daily paper", "the papers"], drill: { jp: "Ik lees de krant online.", en: "I read the newspaper online." }, hint: "KRANT. Plural: kranten. In de krant staan = to be in the paper. Big national papers: de Volkskrant, NRC, het AD." },
        { id: "nl-u32l4-belasting", type: "vocab", front: "de belasting", reading: "debelasting", meaning: "tax", example: { jp: "Van mijn salaris gaat veel naar de belasting.", en: "A lot of my salary goes to tax." }, accept: ["taxes", "taxation", "duty (tax)"], drill: { jp: "De belasting is hier hoog.", en: "Taxes are high here." }, hint: "be-LAS-ting. Plural: belastingen. De Belastingdienst = the tax office, and every spring you fill in de belastingaangifte (tax return)." },
        { id: "nl-u32l4-mens", type: "vocab", front: "de mens", reading: "demens", meaning: "human being (person)", example: { jp: "Er wonen veel mensen in deze buurt.", en: "A lot of people live in this neighbourhood." }, accept: ["person", "human", "people (de mensen)"], drill: { jp: "De mens is een dier.", en: "The human being is an animal." }, hint: "MENS. Plural: mensen — the everyday word for 'people'. Not de man (man): de mens is any human being." },
        { id: "nl-u32l4-iedereen", type: "vocab", front: "iedereen", reading: "iedereen", meaning: "everyone", example: { jp: "Iedereen in de klas spreekt Engels.", en: "Everyone in the class speaks English." }, accept: ["everybody", "all (people)", "each person"], drill: { jp: "Iedereen moet belasting betalen.", en: "Everyone has to pay tax." }, hint: "ee-de-RAYN: ieder (each) + een. Takes a singular verb, like English: iedereen IS, iedereen KOMT. Opposite: niemand." },
        { id: "nl-u32l4-samenleving", type: "vocab", front: "de samenleving", reading: "desamenleving", meaning: "society", example: { jp: "Een vrijwilliger doet veel voor de samenleving.", en: "A volunteer does a lot for society." }, accept: ["community", "the public", "social order"], drill: { jp: "De samenleving heeft regels nodig.", en: "Society needs rules." }, hint: "SAA-men-lay-ving: samen (together) + leven (to live). Plural: samenlevingen. The everyday word for society; de maatschappij is a slightly more formal near-synonym." },
        { id: "nl-u32l4-vrijwilliger", type: "vocab", front: "de vrijwilliger", reading: "devrijwilliger", meaning: "volunteer", example: { jp: "Mijn oma werkt twee dagen in de week als vrijwilliger in het ziekenhuis.", en: "My grandma works as a volunteer in the hospital two days a week." }, accept: ["unpaid helper", "volunteer worker", "helper (unpaid)"], drill: { jp: "De vrijwilliger helpt de kinderen.", en: "The volunteer is helping the children." }, hint: "vray-WIL-le-kher: vrij (free) + willig (willing). Plural: vrijwilligers. Lots of Dutch people do vrijwilligerswerk — at the sports club, the school, the food bank." },
      ],
    },
  ],
};
