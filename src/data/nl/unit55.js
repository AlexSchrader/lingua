// NL Unit 55 — Nieuws en samenleving ("News and society") — B1
// Slot u55: the newspaper and TV news, reporting, politics, society.
// het nieuws (u17), de krant, de verkiezing, de partij, de minister, de regering,
// de samenleving, stemmen (u32) are already carded — used freely.
// de maatschappij sits next to de samenleving (u32): glossed "society (the social system)".
// Refills: de verslaggever, de bron, het journaal, het interview, publiceren, verschijnen,
// de lezer, de politiek, de politicus, de kiezer, de oppositie, het beleid, de oorlog,
// de vrede, de vluchteling. de overheid is left to u79, whose title names it; de media
// is left to the media unit (u64).
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT55 = {
  id: "nl-u55",
  lang: "nl",
  title: "Nieuws en samenleving",
  order: 55,
  stage: "b1",
  lessons: [
    {
      id: "nl-u55l1",
      unit: 55,
      lesson: 1,
      title: "Reading the news",
      cefr: "B1",
      dominantMode: "recognize",
      canDo: "Find your way around a Dutch newspaper or news site and ask where a story comes from: de kop, het artikel, de bron.",
      items: [
        { id: "nl-u55l1-journalist", type: "vocab", front: "de journalist", reading: "dejournalist", meaning: "journalist", example: { jp: "De journalist vroeg de minister iets moeilijks, maar die gaf geen duidelijk antwoord.", en: "The journalist asked the minister something difficult, but she gave no clear answer." }, accept: ["newsman", "member of the press", "news writer"], drill: { jp: "De journalist schrijft over het klimaat", en: "The journalist writes about the climate" }, hint: "zhoor-naa-LIST — the j is said zh, as in French. Plural: journalisten. De journalistiek = journalism." },
        { id: "nl-u55l1-artikel", type: "vocab", front: "het artikel", reading: "hetartikel", meaning: "article", example: { jp: "Ik las een artikel over slapen; er stond in dat veel mensen te weinig slapen.", en: "I read an article about sleep; it said that many people sleep too little." }, accept: ["piece (of writing)", "news story", "item (in a paper)"], drill: { jp: "Het artikel staat op de website", en: "The article is on the website" }, hint: "ar-TEE-kel. A het-word; plural artikelen. Also a grammar 'article' (de, het, een) and a product in a shop." },
        { id: "nl-u55l1-kop", type: "vocab", front: "de kop", reading: "dekop", meaning: "headline", example: { jp: "De kop klonk heel spannend, maar het artikel zelf was nogal saai.", en: "The headline sounded really exciting, but the article itself was rather dull." }, accept: ["heading", "title (of an article)", "banner headline"], drill: { jp: "De kop is veel te lang", en: "The headline is far too long" }, hint: "KOP. Plural: koppen. Also the informal word for head, and a mug: een kop koffie. Het kopje (u47) is its little cousin." },
        { id: "nl-u55l1-verslaggever", type: "vocab", front: "de verslaggever", reading: "deverslaggever", meaning: "reporter", example: { jp: "De verslaggever stond in de regen, terwijl hij vertelde wat er in de stad gebeurde.", en: "The reporter stood in the rain while he told us what was happening in the city." }, accept: ["correspondent", "news reporter", "journalist on the spot"], drill: { jp: "De verslaggever praat met de burgemeester", en: "The reporter is talking to the mayor" }, hint: "ver-SLAKH-khay-ver. Plural: verslaggevers. Literally 'report-giver': het verslag = the report (coming in unit 56). Sport and events have a verslaggever; a journalist can also just write." },
        { id: "nl-u55l1-bron", type: "vocab", front: "de bron", reading: "debron", meaning: "source", example: { jp: "De krant noemt geen bron, dus ik weet niet of het nieuws klopt.", en: "The paper doesn't name a source, so I don't know whether the news is right." }, accept: ["origin (source)", "informant", "spring (of water)"], drill: { jp: "Wat is de bron van dit nieuws", en: "What is the source of this news" }, hint: "BRON. Plural: bronnen. A source of news, and literally a spring of water. Volgens goed ingelichte bronnen = according to well-informed sources." },
        { id: "nl-u55l1-journaal", type: "vocab", front: "het journaal", reading: "hetjournaal", meaning: "TV news (bulletin)", example: { jp: "Mijn opa kijkt elke avond om acht uur naar het journaal, want dan weet hij wat er in de wereld gebeurt.", en: "My grandpa watches the news at eight every evening, because then he knows what's happening in the world." }, accept: ["news bulletin", "newscast", "evening news"], drill: { jp: "Het journaal begint om acht uur", en: "The news starts at eight" }, hint: "zhoor-NAAL, j = zh. A het-word. The NOS Journaal is THE Dutch TV news; het nieuws (u17) is the general word." },
      ],
    },
    {
      id: "nl-u55l2",
      unit: 55,
      lesson: 2,
      title: "Reporting",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Say what the papers report, when something comes out, and how readers reacted: De kranten berichten dat… Het boek verschijnt in maart.",
      items: [
        { id: "nl-u55l2-berichten", type: "vocab", front: "berichten", reading: "berichten", meaning: "to report (news)", example: { jp: "De kranten berichten dat de minister stopt, maar zelf heeft ze nog niets gezegd.", en: "The papers report that the minister is stepping down, but she hasn't said anything herself yet." }, accept: ["report", "inform", "report on"], drill: { jp: "De kranten berichten over de verkiezing", en: "The papers are reporting on the election" }, hint: "be-RIKH-ten. bericht, berichtte, heeft bericht. Formal news language. The same spelling is the plural of het bericht (u33), a message — the sentence tells them apart." },
        { id: "nl-u55l2-actueel", type: "vocab", front: "actueel", reading: "actueel", meaning: "current (topical)", example: { jp: "Het onderwerp is nog steeds actueel, omdat er elk jaar meer mensen in de stad komen wonen.", en: "The topic is still current, because more people come to live in the city every year." }, accept: ["topical", "up to date", "of the moment"], drill: { jp: "Dit nieuws is niet meer actueel", en: "This news is no longer current" }, hint: "ak-tuu-AYL. A false friend: actueel = current, topical — NOT 'actual' (that's echt or werkelijk). -e form: de actuele situatie." },
        { id: "nl-u55l2-interview", type: "vocab", front: "het interview", reading: "hetinterview", meaning: "interview", example: { jp: "In het interview vertelde de zanger dat hij na dit jaar stopt met optreden.", en: "In the interview the singer said he'll stop performing after this year." }, accept: ["Q and A", "talk with a journalist", "sit-down (interview)"], drill: { jp: "Het interview duurde een uur", en: "The interview lasted an hour" }, hint: "IN-ter-vjoo, as in English. A het-word; plural interviews. The verb is interviewen (heeft geïnterviewd)." },
        { id: "nl-u55l2-publiceren", type: "vocab", front: "publiceren", reading: "publiceren", meaning: "to publish", example: { jp: "De krant publiceert het artikel morgen, zodat iedereen het kan lezen.", en: "The paper is publishing the article tomorrow, so that everyone can read it." }, accept: ["bring out", "print (publish)", "put out"], drill: { jp: "Wanneer gaat zij het boek publiceren", en: "When is she going to publish the book" }, hint: "puu-blee-SAY-ren. publiceerde, heeft gepubliceerd. Formal; in speech also uitbrengen, or online zetten. De publicatie = the publication." },
        { id: "nl-u55l2-verschijnen", type: "vocab", front: "verschijnen", reading: "verschijnen", meaning: "to appear (come out)", example: { jp: "Het nieuwe boek verschijnt in maart, maar je kunt het nu al bestellen.", en: "The new book comes out in March, but you can already order it now." }, accept: ["come out", "be released", "show up"], drill: { jp: "De krant zal morgen niet verschijnen", en: "The newspaper won't come out tomorrow" }, hint: "ver-SKHAY-nen. verscheen, is verschenen — with zijn. Two senses: to appear (be seen) and to come out (a book, a newspaper)." },
        { id: "nl-u55l2-lezer", type: "vocab", front: "de lezer", reading: "delezer", meaning: "reader", example: { jp: "Veel lezers reageerden boos op het artikel, omdat het niet klopte.", en: "Many readers reacted angrily to the article, because it wasn't correct." }, accept: ["subscriber", "person who reads", "readership"], drill: { jp: "De lezer wil korte artikelen", en: "The reader wants short articles" }, hint: "LAY-zer. Plural: lezers. lezen (u20) + -er, like de speler from spelen. Beste lezer = Dear reader." },
      ],
    },
    {
      id: "nl-u55l3",
      unit: 55,
      lesson: 3,
      title: "Politics",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Follow a simple political story: who is in parliament, who is in opposition, what the policy is and what voters think.",
      items: [
        { id: "nl-u55l3-parlement", type: "vocab", front: "het parlement", reading: "hetparlement", meaning: "parliament", example: { jp: "Het parlement stemt volgende week over de nieuwe wet, maar de uitslag is nog onzeker.", en: "Parliament votes on the new law next week, but the outcome is still uncertain." }, accept: ["legislature", "the house", "national assembly"], drill: { jp: "Het parlement is het oneens met de minister", en: "Parliament disagrees with the minister" }, hint: "par-le-MENT. A het-word. The Dutch parliament is de Staten-Generaal; the house that matters most is de Tweede Kamer, in Den Haag." },
        { id: "nl-u55l3-politiek", type: "vocab", front: "de politiek", reading: "depolitiek", meaning: "politics", example: { jp: "Mijn vader praat graag over politiek, hoewel hij het bijna nooit met iemand eens is.", en: "My father likes talking about politics, although he hardly ever agrees with anyone." }, accept: ["political life", "the political world", "affairs of state"], drill: { jp: "De politiek moet iets doen", en: "Politicians have to do something" }, hint: "po-lee-TEEK. Uncountable. Also the adjective: een politieke partij (-e form). De politiek = politics, and also 'the politicians' as a group." },
        { id: "nl-u55l3-politicus", type: "vocab", front: "de politicus", reading: "depoliticus", meaning: "politician", example: { jp: "Een goede politicus luistert naar de kiezers, ook als hij het niet met ze eens is.", en: "A good politician listens to the voters, even when he doesn't agree with them." }, accept: ["statesman", "member of parliament", "MP"], drill: { jp: "De politicus belooft veel", en: "The politician promises a lot" }, hint: "po-LEE-tee-kus. Latin plural: politici (po-LEE-tee-see). A woman is de politica (plural politicae), though de politicus is used for women too." },
        { id: "nl-u55l3-kiezer", type: "vocab", front: "de kiezer", reading: "dekiezer", meaning: "voter", example: { jp: "De kiezers zijn boos, omdat de partij veel beloofde maar weinig deed.", en: "The voters are angry, because the party promised a lot but did little." }, accept: ["elector", "constituent", "person who votes"], drill: { jp: "De kiezer heeft gesproken", en: "The voter has spoken" }, hint: "KEE-zer. Plural: kiezers. kiezen (u39) + -er. You stem (u32) for a party; de stem = the vote, and also the voice." },
        { id: "nl-u55l3-oppositie", type: "vocab", front: "de oppositie", reading: "deoppositie", meaning: "opposition (in politics)", example: { jp: "De oppositie vindt het plan te duur, maar de regering wil er toch mee beginnen.", en: "The opposition thinks the plan is too expensive, but the government still wants to start on it." }, accept: ["opposition parties", "the other side", "opposing parties"], drill: { jp: "De oppositie stemt tegen", en: "The opposition votes against" }, hint: "op-po-ZEE-tsee. The parties not in the government. In de oppositie zitten = to be in opposition." },
        { id: "nl-u55l3-beleid", type: "vocab", front: "het beleid", reading: "hetbeleid", meaning: "policy", example: { jp: "Het nieuwe beleid zorgt voor goedkopere huizen, maar er zijn er nog steeds te weinig.", en: "The new policy is bringing cheaper houses, but there are still too few of them." }, accept: ["policies", "course of action", "strategy (policy)"], drill: { jp: "Het beleid van de gemeente verandert", en: "The council's policy is changing" }, hint: "be-LAYT. A het-word, uncountable. Policy as a whole: het beleid van de regering. Een polis is something else — an insurance policy." },
      ],
    },
    {
      id: "nl-u55l4",
      unit: 55,
      lesson: 4,
      title: "Society",
      cefr: "B1",
      dominantMode: "produce",
      canDo: "Talk about society and big events in it — population, protest, war and peace, refugees — in simple, clear sentences.",
      items: [
        { id: "nl-u55l4-bevolking", type: "vocab", front: "de bevolking", reading: "debevolking", meaning: "population", example: { jp: "De bevolking van Nederland groeit nog steeds, waardoor er meer huizen nodig zijn.", en: "The population of the Netherlands is still growing, which means more houses are needed." }, accept: ["inhabitants", "people of a country", "populace"], drill: { jp: "De bevolking is boos op de regering", en: "The population is angry with the government" }, hint: "be-VOL-king. Uncountable. Everyone who lives in a place. Compare de inwoner (u32), one resident." },
        { id: "nl-u55l4-maatschappij", type: "vocab", front: "de maatschappij", reading: "demaatschappij", meaning: "society (the social system)", example: { jp: "In onze maatschappij is werk heel belangrijk, maar niet iedereen kan werken.", en: "In our society work is very important, but not everyone is able to work." }, accept: ["social order", "the system", "company (firm)"], drill: { jp: "De maatschappij verandert heel snel", en: "Society is changing very fast" }, hint: "maat-skhap-PAY. Society as a system. Close to de samenleving (u32), which is more about people living together. Also a company: de verzekeringsmaatschappij = the insurance company." },
        { id: "nl-u55l4-demonstratie", type: "vocab", front: "de demonstratie", reading: "dedemonstratie", meaning: "demonstration (protest)", example: { jp: "Er waren honderden mensen bij de demonstratie, omdat ze vinden dat de regering te weinig voor het klimaat doet.", en: "There were hundreds of people at the demonstration, because they think the government does too little for the climate." }, accept: ["protest", "rally", "march"], drill: { jp: "De demonstratie begint op het plein", en: "The demonstration starts in the square" }, hint: "day-mon-STRAA-tsee. Plural: demonstraties. A protest march — and also a demo of a product. Demonstreren = to demonstrate." },
        { id: "nl-u55l4-oorlog", type: "vocab", front: "de oorlog", reading: "deoorlog", meaning: "war", example: { jp: "Mijn oma was nog een kind toen de oorlog begon, en ze praat er bijna nooit over.", en: "My grandma was still a child when the war began, and she hardly ever talks about it." }, accept: ["warfare", "armed conflict", "conflict (war)"], drill: { jp: "De oorlog duurde vijf jaar", en: "The war lasted five years" }, hint: "OHR-lokh, throat g at the end. Plural: oorlogen. In the Netherlands de oorlog on its own usually means WWII (1940–1945)." },
        { id: "nl-u55l4-vrede", type: "vocab", front: "de vrede", reading: "devrede", meaning: "peace", example: { jp: "Na de oorlog wilde iedereen vooral vrede, zodat ze weer gewoon konden leven.", en: "After the war everyone wanted peace above all, so that they could live normally again." }, accept: ["peacetime", "harmony", "calm (peace)"], drill: { jp: "De vrede duurde niet lang", en: "The peace didn't last long" }, hint: "VRAY-de. Uncountable. Vrede sluiten = to make peace. Laat me met vrede = leave me in peace." },
        { id: "nl-u55l4-vluchteling", type: "vocab", front: "de vluchteling", reading: "devluchteling", meaning: "refugee", example: { jp: "Veel vluchtelingen willen hier werken, maar ze moeten eerst Nederlands leren.", en: "Many refugees want to work here, but they have to learn Dutch first." }, accept: ["asylum seeker", "displaced person", "person who fled"], drill: { jp: "De vluchteling woont nu in Utrecht", en: "The refugee now lives in Utrecht" }, hint: "VLUKH-te-ling. Plural: vluchtelingen. From vluchten = to flee (de vlucht, u23, is also a flight). Een asielzoeker is someone still waiting for a decision." },
      ],
    },
  ],
};
