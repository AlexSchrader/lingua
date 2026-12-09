// NL Unit 85 — Nood en veiligheid ("Emergencies and safety") — B1
// Slot u85, coverage strand: fire, first aid, crime and staying safe — what to do
// and say when something goes wrong. de ambulance and het ongeluk are u25's,
// waarschuwen is u70's and roken u67's: all used, none re-carded. Refills:
// de rook, de rookmelder, blussen, het vuur, het noodnummer, ademen,
// reanimeren, de diefstal, de getuige, de verdachte, de sirene, het gevaar…
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT85 = {
  id: "nl-u85",
  lang: "nl",
  title: "Nood en veiligheid",
  order: 85,
  stage: "b1",
  lessons: [
    {
      id: "nl-u85l1",
      unit: 85,
      lesson: 1,
      title: "Fire: smoke, alarms and getting out",
      cefr: "B1",
      dominantMode: "recognize",
      canDo: "Recognise a fire, know what the smoke alarm is for, and tell a small fire from one that needs the fire brigade.",
      items: [
        { id: "nl-u85l1-brand", type: "vocab", front: "de brand", reading: "debrand", meaning: "fire (blaze)", example: { jp: "Er was gisteren brand in een flat in Rotterdam, maar gelukkig is niemand gewond.", en: "There was a fire in a block of flats in Rotterdam yesterday, but luckily nobody was hurt." }, accept: ["blaze", "building fire", "house fire"], drill: { jp: "De brand begon in de keuken", en: "The fire started in the kitchen" }, hint: "BRANT, final d said t. Plural: branden. Brand! = Fire! (the shout). In brand staan = to be on fire. A campfire or a fire in the hearth is het vuur." },
        { id: "nl-u85l1-brandweer", type: "vocab", front: "de brandweer", reading: "debrandweer", meaning: "fire brigade", example: { jp: "De brandweer was binnen tien minuten bij het huis, maar de keuken was al helemaal zwart.", en: "The fire brigade was at the house within ten minutes, but the kitchen was already completely black." }, accept: ["fire service", "fire department", "firefighters"], drill: { jp: "Bel meteen de brandweer", en: "Call the fire brigade straight away" }, hint: "BRANT-wayr. No plural: de brandweer is the service; one person is een brandweerman or brandweervrouw. Most Dutch firefighters are volunteers." },
        { id: "nl-u85l1-rook", type: "vocab", front: "de rook", reading: "derook", meaning: "smoke", example: { jp: "Als je rook ziet, moet je meteen naar buiten gaan en de deur sluiten.", en: "If you see smoke, you must go outside immediately and close the door." }, accept: ["fumes", "cloud of smoke", "smoke from a fire"], drill: { jp: "De rook is heel zwart", en: "The smoke is very black" }, hint: "ROHK. No plural. Waar rook is, is vuur = there's no smoke without fire. The verb roken (u67) = to smoke." },
        { id: "nl-u85l1-rookmelder", type: "vocab", front: "de rookmelder", reading: "derookmelder", meaning: "smoke alarm", example: { jp: "Sinds 2022 moet er op elke verdieping een rookmelder hangen, ook als je het huis huurt.", en: "Since 2022 there has to be a smoke alarm on every floor, even if you rent the house." }, accept: ["smoke detector", "fire alarm (smoke)", "smoke sensor"], drill: { jp: "De rookmelder doet het niet meer", en: "The smoke alarm doesn't work any more" }, hint: "ROHK-mel-der. Plural: rookmelders. de rook + melden (to report, u70). Test it once a month: hold the button until it beeps." },
        { id: "nl-u85l1-blussen", type: "vocab", front: "blussen", reading: "blussen", meaning: "to put out (a fire)", example: { jp: "Probeer een brandende pan nooit met water te blussen, want dan wordt de brand alleen maar groter.", en: "Never try to put out a burning pan with water, because then the fire only gets bigger." }, accept: ["extinguish", "douse", "put out"], drill: { jp: "Ze konden de brand niet blussen", en: "They couldn't put out the fire" }, hint: "BLUS-sen. bluste, heeft geblust. de blusser (het blusapparaat) = fire extinguisher. A pan fire? Lid on, heat off — never water." },
        { id: "nl-u85l1-vuur", type: "vocab", front: "het vuur", reading: "hetvuur", meaning: "fire (flames)", example: { jp: "Op het strand maken we 's avonds een klein vuur, maar dat mag niet overal.", en: "On the beach we make a small fire in the evening, but that's not allowed everywhere." }, accept: ["flames", "campfire", "open fire"], drill: { jp: "Het vuur is bijna uit", en: "The fire has nearly gone out" }, hint: "VUUR, uu a long rounded ee. A het-word; plural vuren (rare). Het vuur is fire itself, the flames; de brand is a fire that destroys something — so in an emergency you shout Brand!, never Vuur! Heb je vuur? = have you got a light?" },
      ],
    },
    {
      id: "nl-u85l2",
      unit: 85,
      lesson: 2,
      title: "Accidents and first aid",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Call 112, check whether someone is breathing, and help a victim until the ambulance arrives.",
      items: [
        { id: "nl-u85l2-noodnummer", type: "vocab", front: "het noodnummer", reading: "hetnoodnummer", meaning: "emergency number", example: { jp: "Het noodnummer is 112, en je mag het alleen gebruiken als het echt nodig is.", en: "The emergency number is 112, and you may only use it when it's really necessary." }, accept: ["emergency phone number", "emergency line", "number for emergencies"], drill: { jp: "Wat is het noodnummer hier", en: "What's the emergency number here" }, hint: "NOHT-num-mer. A het-word; plural noodnummers. 112 everywhere in the EU. For the police when it's not urgent: 0900-8844." },
        { id: "nl-u85l2-redden", type: "vocab", front: "redden", reading: "redden", meaning: "to rescue (save)", example: { jp: "Een man sprong in de gracht en redde het kind, terwijl iemand anders de politie waarschuwde.", en: "A man jumped into the canal and saved the child, while someone else alerted the police." }, accept: ["save (a life)", "pull to safety", "come to the rescue"], drill: { jp: "De brandweer kon iedereen redden", en: "The fire brigade managed to save everyone" }, hint: "RED-den. redde, heeft gered. Saving money is sparen (u27). Zich redden = to manage, to cope: ik red me wel = I'll manage." },
        { id: "nl-u85l2-bewusteloos", type: "vocab", front: "bewusteloos", reading: "bewusteloos", meaning: "unconscious", example: { jp: "Als iemand bewusteloos is, moet je eerst kijken of hij nog ademt.", en: "If someone is unconscious, you first have to check whether they're still breathing." }, accept: ["passed out", "knocked out", "out cold"], drill: { jp: "De fietser lag bewusteloos op straat", en: "The cyclist lay unconscious in the street" }, hint: "be-WUS-te-lohs. -e form: een bewusteloze man (s becomes z). bewust (conscious, aware) + -loos (-less)." },
        { id: "nl-u85l2-ademen", type: "vocab", front: "ademen", reading: "ademen", meaning: "to breathe", example: { jp: "Het kind ademde heel snel en zwaar, dus we zijn meteen naar de huisarts gegaan.", en: "The child was breathing very fast and heavily, so we went straight to the GP." }, accept: ["draw breath", "inhale and exhale", "breathe in and out"], drill: { jp: "Hij kan bijna niet ademen", en: "He can hardly breathe" }, hint: "AA-de-men. ademde, heeft geademd. de adem = breath: buiten adem = out of breath. Diep ademhalen = to take a deep breath." },
        { id: "nl-u85l2-reanimeren", type: "vocab", front: "reanimeren", reading: "reanimeren", meaning: "to resuscitate (do CPR)", example: { jp: "Mijn buurman heeft een cursus gedaan, zodat hij kan reanimeren als dat ooit nodig is.", en: "My neighbour took a course so that he can do CPR if it's ever needed." }, accept: ["give CPR", "revive", "perform resuscitation"], drill: { jp: "Wie van jullie kan reanimeren", en: "Which of you can do CPR" }, hint: "ray-aa-nee-MAY-ren. reanimeerde, heeft gereanimeerd. Thousands of Dutch volunteers get a text alert (HartslagNu) to come and reanimeren nearby, with an AED." },
        { id: "nl-u85l2-slachtoffer", type: "vocab", front: "het slachtoffer", reading: "hetslachtoffer", meaning: "victim", example: { jp: "Bij het ongeluk op de snelweg waren twee slachtoffers, en die zijn naar het ziekenhuis gebracht.", en: "There were two victims in the accident on the motorway, and they were taken to hospital." }, accept: ["casualty", "injured person", "person affected"], drill: { jp: "Het slachtoffer ligt in het ziekenhuis", en: "The victim is in hospital" }, hint: "SLAKHT-of-fer, ch in the throat. A het-word even for a person; plural slachtoffers. For accidents and crime alike: slachtoffer van diefstal." },
      ],
    },
    {
      id: "nl-u85l3",
      unit: 85,
      lesson: 3,
      title: "Crime: theft, burglary and reporting it",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Report a theft or a break-in to the police and describe what a witness saw.",
      items: [
        { id: "nl-u85l3-dief", type: "vocab", front: "de dief", reading: "dedief", meaning: "thief", example: { jp: "Een dief heeft mijn fiets gestolen, terwijl die gewoon op slot stond.", en: "A thief stole my bike, even though it was locked." }, accept: ["robber", "crook", "pickpocket"], drill: { jp: "De dief rende weg met de tas", en: "The thief ran off with the bag" }, hint: "DEEF, final f. Plural: dieven. What a dief does is stelen (u39): stal, heeft gestolen. Houd de dief! = Stop thief!" },
        { id: "nl-u85l3-inbreken", type: "vocab", front: "inbreken", reading: "inbreken", meaning: "to break in (burgle)", example: { jp: "Terwijl wij op vakantie waren, hebben ze bij de buren ingebroken en de laptop meegenomen.", en: "While we were on holiday, someone broke into the neighbours' house and took the laptop." }, accept: ["burgle", "break into", "commit a burglary"], drill: { jp: "Ze wilden bij ons inbreken", en: "They wanted to break into our house" }, hint: "IN-bray-ken, separable: ze breken in, ze hebben ingebroken. breken (u25) + in. de inbraak = burglary; de inbreker = burglar. Bij iemand inbreken = to burgle someone's home." },
        { id: "nl-u85l3-diefstal", type: "vocab", front: "de diefstal", reading: "dediefstal", meaning: "theft", example: { jp: "Na een diefstal betaalt de verzekering alleen als je eerst aangifte doet bij de politie.", en: "After a theft the insurance only pays out if you first report it to the police." }, accept: ["stealing", "robbery", "larceny"], drill: { jp: "De diefstal gebeurde om drie uur", en: "The theft happened at three o'clock" }, hint: "DEEF-stal. Plural: diefstallen. de dief + -stal (from stelen). Fietsdiefstal = bike theft — extremely common in Dutch cities; use two locks." },
        { id: "nl-u85l3-aangifte", type: "vocab", front: "de aangifte", reading: "deaangifte", meaning: "report (to the police)", example: { jp: "Je kunt online aangifte doen, maar voor sommige dingen moet je echt naar de politie.", en: "You can report it online, but for some things you really have to go to the police." }, accept: ["police report", "official report", "declaration"], drill: { jp: "De aangifte duurde een uur", en: "Making the report took an hour" }, hint: "AAN-khif-te. Plural: aangiftes. Aangifte doen = to report a crime. Also de belastingaangifte = tax return, due every spring." },
        { id: "nl-u85l3-getuige", type: "vocab", front: "de getuige", reading: "degetuige", meaning: "witness", example: { jp: "De politie zoekt getuigen die het ongeluk hebben gezien, want de bestuurder is niet gestopt.", en: "The police are looking for witnesses who saw the accident, because the driver didn't stop." }, accept: ["eyewitness", "bystander (witness)", "person who saw it"], drill: { jp: "De getuige wil niet praten", en: "The witness doesn't want to talk" }, hint: "khe-TUY-khe, two throat g's and the ui of huis. Plural: getuigen. At a wedding the getuigen sign as witnesses too." },
        { id: "nl-u85l3-verdachte", type: "vocab", front: "de verdachte", reading: "deverdachte", meaning: "suspect", example: { jp: "De politie heeft een verdachte gevonden, maar ze weten nog niet zeker of hij het heeft gedaan.", en: "The police have found a suspect, but they're not yet sure whether he did it." }, accept: ["accused (suspect)", "person suspected", "suspected person"], drill: { jp: "De verdachte zegt niets", en: "The suspect says nothing" }, hint: "ver-DAKH-te. Plural: verdachten. From verdenken = to suspect; verdacht = suspicious. Dutch news shortens a suspect's surname: Jan V." },
      ],
    },
    {
      id: "nl-u85l4",
      unit: 85,
      lesson: 4,
      title: "Staying safe: alarms, sirens and danger",
      cefr: "B1",
      dominantMode: "produce",
      canDo: "Understand alarms and the monthly siren test, and talk about what makes a place safe or dangerous.",
      items: [
        { id: "nl-u85l4-alarm", type: "vocab", front: "het alarm", reading: "hetalarm", meaning: "alarm", example: { jp: "Het alarm ging om drie uur 's nachts af, maar er was niemand in het huis.", en: "The alarm went off at three in the morning, but there was nobody in the house." }, accept: ["alarm system", "warning signal", "burglar alarm"], drill: { jp: "Zet het alarm aan", en: "Switch the alarm on" }, hint: "aa-LARM. A het-word; plural alarmen. Afgaan = to go off: het alarm gaat af. Alarm slaan = to raise the alarm." },
        { id: "nl-u85l4-sirene", type: "vocab", front: "de sirene", reading: "desirene", meaning: "siren", example: { jp: "Als je op de eerste maandag van de maand om twaalf uur de sirene hoort, hoef je niet bang te zijn: er is dan geen gevaar.", en: "If you hear the siren at twelve o'clock on the first Monday of the month, you needn't be afraid: there's no danger then." }, accept: ["warning siren", "air-raid siren", "emergency siren"], drill: { jp: "De sirene gaat elke maand", en: "The siren goes off every month" }, hint: "see-RAY-ne. Plural: sirenes. Tested on the first Monday of every month at noon. A real warning also comes as an NL-Alert text on your phone." },
        { id: "nl-u85l4-gevaar", type: "vocab", front: "het gevaar", reading: "hetgevaar", meaning: "danger", example: { jp: "Bij gevaar gaat de sirene, en dan moet je naar binnen gaan en de ramen sluiten.", en: "In case of danger the siren goes off, and then you have to go inside and close the windows." }, accept: ["peril", "hazard", "threat"], drill: { jp: "Het gevaar is nog niet weg", en: "The danger hasn't gone yet" }, hint: "khe-VAAR. A het-word; plural gevaren. In gevaar = in danger. Levensgevaarlijk = life-threatening." },
        { id: "nl-u85l4-gevaarlijk", type: "vocab", front: "gevaarlijk", reading: "gevaarlijk", meaning: "dangerous", example: { jp: "Fietsen zonder licht is in het donker gevaarlijk, en je kunt er ook een boete voor krijgen.", en: "Cycling without lights in the dark is dangerous, and you can get a fine for it too." }, accept: ["unsafe", "hazardous", "risky"], drill: { jp: "Deze weg is erg gevaarlijk", en: "This road is very dangerous" }, hint: "khe-VAAR-luk, -lijk said -luk. -e form: een gevaarlijke weg. From het gevaar (danger) + -lijk." },
        { id: "nl-u85l4-veiligheid", type: "vocab", front: "de veiligheid", reading: "deveiligheid", meaning: "safety", example: { jp: "Voor de veiligheid van de kinderen mogen auto's niet door deze straat rijden.", en: "For the children's safety, cars aren't allowed to drive through this street." }, accept: ["security", "safeness", "protection (safety)"], drill: { jp: "De veiligheid van iedereen is belangrijk", en: "Everyone's safety is important" }, hint: "VAY-lekh-hayt. veilig (safe) + -heid. No plural. Op een veilige plek = in a safe place." },
        { id: "nl-u85l4-bewaker", type: "vocab", front: "de bewaker", reading: "debewaker", meaning: "security guard", example: { jp: "Bij de deur van de supermarkt staat een bewaker, omdat er vaak wordt gestolen.", en: "There's a security guard at the door of the supermarket, because things often get stolen." }, accept: ["guard", "watchman", "security officer"], drill: { jp: "De bewaker controleert alle tassen", en: "The security guard checks all the bags" }, hint: "be-WAA-ker. Plural: bewakers. From bewaken = to guard. de beveiliging = security (the service)." },
      ],
    },
  ],
};
