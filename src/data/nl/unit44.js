// NL Unit 44 — Sport — A2
// Slot: coverage-a2-5, themed on sport. Football, the match and its result, the very
// Dutch sport of skating (plus running and tennis), and training at the gym. Dutch
// turns sports into verbs — voetballen, schaatsen, tennissen, hardlopen — with no
// spelen needed, and the hints say so. winnen and verliezen are strong verbs: their
// principal parts follow the u39 pattern. sporten (u21) and spelen (u38) are earlier.
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT44 = {
  id: "nl-u44",
  lang: "nl",
  title: "Sport",
  order: 44,
  stage: "a2",
  lessons: [
    {
      id: "nl-u44l1",
      unit: 44,
      lesson: 1,
      title: "Football",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Talk about playing football — the ball, the team, the players and who scored.",
      items: [
        { id: "nl-u44l1-voetballen", type: "vocab", front: "voetballen", reading: "voetballen", meaning: "to play football", example: { jp: "Vroeger voetbalden wij elke dag op het plein.", en: "We used to play football on the square every day." }, accept: ["play soccer", "kick a ball around", "play footie"], drill: { jp: "Wij gaan morgen voetballen", en: "We are going to play football tomorrow" }, hint: "VOOT-bah-luh — oe = oo. Weak: voetbalde, heeft gevoetbald. One verb, no spelen needed. het voetbal is the game itself — followed in oranje by half the country." },
        { id: "nl-u44l1-bal", type: "vocab", front: "de bal", reading: "debal", meaning: "ball", example: { jp: "De kinderen speelden met een rode bal.", en: "The children played with a red ball." }, accept: ["ball", "football (ball)", "soccer ball"], drill: { jp: "De bal is in het water", en: "The ball is in the water" }, hint: "BAHL, short a. A de-word; plural ballen. Careful: a dance ball is het bal — same spelling, het-word." },
        { id: "nl-u44l1-team", type: "vocab", front: "het team", reading: "hetteam", meaning: "team", example: { jp: "Ons team speelde gisteren in Rotterdam.", en: "Our team played in Rotterdam yesterday." }, accept: ["team", "squad", "side (team)"], drill: { jp: "Het team is heel sterk", en: "The team is very strong" }, hint: "TEEM — said as in English. A het-word; plural teams. The more Dutch word is de ploeg; the national team is simply Oranje." },
        { id: "nl-u44l1-speler", type: "vocab", front: "de speler", reading: "despeler", meaning: "player", example: { jp: "De beste speler van het team kwam uit België.", en: "The best player in the team came from Belgium." }, accept: ["player", "team member", "footballer"], drill: { jp: "De speler is moe", en: "The player is tired" }, hint: "SPAY-lur. A de-word; plural spelers. From spelen (to play, unit 38). A female player is de speelster." },
        { id: "nl-u44l1-doelpunt", type: "vocab", front: "het doelpunt", reading: "hetdoelpunt", meaning: "goal (scored)", example: { jp: "Bram heeft gisteren twee doelpunten gemaakt.", en: "Bram scored two goals yesterday." }, accept: ["goal", "score (goal)", "a goal scored"], drill: { jp: "Het doelpunt was heel mooi", en: "The goal was beautiful" }, hint: "DOOL-punt — oe = oo. A het-word; plural doelpunten. het doel is the goal itself (posts and net) and also an aim. een doelpunt maken = to score." },
        { id: "nl-u44l1-scoren", type: "vocab", front: "scoren", reading: "scoren", meaning: "to score", example: { jp: "Ajax scoorde om tien over negen.", en: "Ajax scored at ten past nine." }, accept: ["score a goal", "net (a goal)", "get a goal"], drill: { jp: "Wie gaat er scoren", en: "Who is going to score" }, hint: "SKOH-ruh. Weak: scoorde, heeft gescoord — the English word with Dutch endings. Also outside sport: een goed cijfer scoren = to get a good mark." },
      ],
    },
    {
      id: "nl-u44l2",
      unit: 44,
      lesson: 2,
      title: "The match",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Follow a match: who won, who lost, what the result was, whether it was a draw, and what the referee did.",
      items: [
        { id: "nl-u44l2-wedstrijd", type: "vocab", front: "de wedstrijd", reading: "dewedstrijd", meaning: "match (game)", example: { jp: "De wedstrijd begon om acht uur.", en: "The match started at eight o'clock." }, accept: ["match", "game (sport)", "competition"], drill: { jp: "De wedstrijd is op televisie", en: "The match is on television" }, hint: "WET-strayt — the d's are said t. A de-word; plural wedstrijden. Any contest: a football match, a race, a quiz." },
        { id: "nl-u44l2-winnen", type: "vocab", front: "winnen", reading: "winnen", meaning: "to win", example: { jp: "Ons team heeft de wedstrijd gewonnen.", en: "Our team won the match." }, accept: ["be victorious", "beat (someone)", "come first"], drill: { jp: "Wie gaat er winnen", en: "Who is going to win" }, hint: "WIN-nuh. winnen – won/wonnen – heeft gewonnen: the i → o family of unit 39 (beginnen – begon). winnen van = to beat: Wij hebben van Utrecht gewonnen." },
        { id: "nl-u44l2-verliezen", type: "vocab", front: "verliezen", reading: "verliezen", meaning: "to lose", example: { jp: "Wij verloren de wedstrijd, maar het was leuk.", en: "We lost the match, but it was fun." }, accept: ["be beaten", "lose a game", "mislay"], drill: { jp: "Ik wil niet verliezen", en: "I don't want to lose" }, hint: "fer-LEE-zuh. verliezen – verloor/verloren – heeft verloren: like vriezen – vroor, the z turns into r in the past. Also to lose a thing: Ik ben mijn tas verloren. verliezen van = to lose to." },
        { id: "nl-u44l2-scheidsrechter", type: "vocab", front: "de scheidsrechter", reading: "descheidsrechter", meaning: "referee", example: { jp: "De scheidsrechter gaf de speler een rode kaart.", en: "The referee gave the player a red card." }, accept: ["referee", "umpire", "ref"], drill: { jp: "De scheidsrechter was niet eerlijk", en: "The referee was not fair" }, hint: "SCHAYTS-rech-tur: scheiden (to separate) + de rechter (judge). A de-word; plural scheidsrechters. In speech often just de scheids." },
        { id: "nl-u44l2-gelijk", type: "vocab", front: "gelijk", reading: "gelijk", meaning: "level (equal score)", example: { jp: "Om half tien stond het nog gelijk.", en: "At half past nine the score was still level." }, accept: ["equal", "drawn", "tied"], drill: { jp: "Het is weer gelijk", en: "It's level again" }, hint: "ghuh-LAYK, throaty g. In sport, an equal score: gelijkspelen = to draw. Everywhere else it means equal or alike, and Je hebt gelijk = you're right." },
        { id: "nl-u44l2-uitslag", type: "vocab", front: "de uitslag", reading: "deuitslag", meaning: "result (score)", example: { jp: "De uitslag was goed voor Ajax.", en: "The result was good for Ajax." }, accept: ["result", "final score", "outcome"], drill: { jp: "Wat is de uitslag", en: "What is the result" }, hint: "UYT-slahgh, rounded ui. A de-word; plural uitslagen. The final score of a match, the outcome of an exam or an election — and also a skin rash." },
      ],
    },
    {
      id: "nl-u44l3",
      unit: 44,
      lesson: 3,
      title: "Skating, running, tennis",
      cefr: "A2",
      dominantMode: "recognize",
      canDo: "Talk about the very Dutch sport of skating, about running and tennis, and about who became champion.",
      items: [
        { id: "nl-u44l3-schaats", type: "vocab", front: "de schaats", reading: "deschaats", meaning: "skate (ice skate)", example: { jp: "Opa had nog zijn oude schaatsen van vroeger.", en: "Grandpa still had his old skates from the old days." }, accept: ["skate", "ice skate", "speed skate"], drill: { jp: "De schaats is te klein", en: "The skate is too small" }, hint: "s-CHAHTS, s + throaty ch. A de-word; plural schaatsen. Ice only; the long racing skates are de noren." },
        { id: "nl-u44l3-schaatsen", type: "vocab", front: "schaatsen", reading: "schaatsen", meaning: "to skate", example: { jp: "In de winter schaatsten we op de gracht.", en: "In winter we skated on the canal." }, accept: ["ice-skate", "go skating", "skate on ice"], drill: { jp: "Kun jij goed schaatsen", en: "Can you skate well" }, hint: "s-CHAHT-suh. Weak: schaatste, heeft geschaatst. Spelt like the plural noun de schaatsen — the sentence tells them apart. When the canals freeze, the whole country goes schaatsen." },
        { id: "nl-u44l3-ijsbaan", type: "vocab", front: "de ijsbaan", reading: "deijsbaan", meaning: "ice rink", example: { jp: "Zaterdag waren we op de ijsbaan in Utrecht.", en: "On Saturday we were at the ice rink in Utrecht." }, accept: ["skating rink", "ice track", "rink"], drill: { jp: "De ijsbaan is heel druk", en: "The ice rink is very busy" }, hint: "AYS-bahn, ij as in unit 1. A de-word; plural ijsbanen. het ijs (ice) + de baan (track — also job, unit 20). A field flooded to freeze in winter is a natuurijsbaan." },
        { id: "nl-u44l3-hardlopen", type: "vocab", front: "hardlopen", reading: "hardlopen", meaning: "to run (jog)", example: { jp: "Vroeger liep ik elke ochtend hard.", en: "I used to go running every morning." }, accept: ["jog", "go running", "run (sport)"], drill: { jp: "Ik ga morgen hardlopen", en: "I am going running tomorrow" }, hint: "HART-loh-puh. Works like lopen (unit 7): liep hard, heeft hardgelopen. lopen alone is to walk; running for sport is hardlopen, running to catch a bus is rennen." },
        { id: "nl-u44l3-tennissen", type: "vocab", front: "tennissen", reading: "tennissen", meaning: "to play tennis", example: { jp: "Mijn ouders tennisten elke zaterdag.", en: "My parents played tennis every Saturday." }, accept: ["have a game of tennis", "go playing tennis", "play a tennis match"], drill: { jp: "Wil jij morgen tennissen", en: "Do you want to play tennis tomorrow" }, hint: "TEN-nis-suh. Weak: tenniste, heeft getennist. Like voetballen and hockeyen, the sport itself is the verb. het tennis = the game." },
        { id: "nl-u44l3-kampioen", type: "vocab", front: "de kampioen", reading: "dekampioen", meaning: "champion", example: { jp: "Ons team was vorig jaar kampioen.", en: "Our team were champions last year." }, accept: ["champion", "title winner", "champ"], drill: { jp: "De kampioen is pas twintig", en: "The champion is only twenty" }, hint: "kahm-pee-YOON — oe = oo. A de-word; plural kampioenen. het kampioenschap = the championship; het WK (wereldkampioenschap) = the World Cup." },
      ],
    },
    {
      id: "nl-u44l4",
      unit: 44,
      lesson: 4,
      title: "Training and fitness",
      cefr: "A2",
      dominantMode: "produce",
      canDo: "Talk about going to the gym and staying fit, and about sore muscles, sweat and injuries.",
      items: [
        { id: "nl-u44l4-trainen", type: "vocab", front: "trainen", reading: "trainen", meaning: "to train", example: { jp: "Het team trainde elke dinsdag en donderdag.", en: "The team trained every Tuesday and Thursday." }, accept: ["practise (sport)", "work out", "exercise (train)", "practice (sport)"], drill: { jp: "Ik moet morgen trainen", en: "I have to train tomorrow" }, hint: "TRAY-nuh — English train with Dutch endings: trainde, heeft getraind. de trainer = the coach; de training = a training session." },
        { id: "nl-u44l4-sportschool", type: "vocab", front: "de sportschool", reading: "desportschool", meaning: "gym", example: { jp: "Gisteren ben ik voor het eerst naar de sportschool gegaan.", en: "Yesterday I went to the gym for the first time." }, accept: ["fitness centre", "health club", "gymnasium (fitness)", "fitness center"], drill: { jp: "De sportschool is dichtbij", en: "The gym is nearby" }, hint: "SPORT-skhohl — sch is s + throaty ch. A de-word; plural sportscholen. Not a school: the gym. naar de sportschool gaan = to go to the gym." },
        { id: "nl-u44l4-conditie", type: "vocab", front: "de conditie", reading: "deconditie", meaning: "fitness (stamina)", example: { jp: "Mijn conditie was vroeger veel beter.", en: "My fitness used to be much better." }, accept: ["fitness", "stamina", "physical condition"], drill: { jp: "De conditie van het team is goed", en: "The team's fitness is good" }, hint: "kon-DEE-see — the -tie is said see. A de-word. een goede conditie hebben = to be fit. Also condition in general: in goede conditie." },
        { id: "nl-u44l4-spier", type: "vocab", front: "de spier", reading: "despier", meaning: "muscle", example: { jp: "Mijn spieren deden pijn van het trainen.", en: "My muscles ached from training." }, accept: ["muscle", "sinew", "muscles"], drill: { jp: "De spier in mijn been doet pijn", en: "The muscle in my leg hurts" }, hint: "SPEER. A de-word; plural spieren. de spierpijn = sore muscles, the next-day ache after de sportschool." },
        { id: "nl-u44l4-blessure", type: "vocab", front: "de blessure", reading: "deblessure", meaning: "injury (sports)", example: { jp: "Hij kon niet spelen, want hij had een blessure.", en: "He couldn't play, because he had an injury." }, accept: ["injury", "sports injury", "strain"], drill: { jp: "De blessure is nog niet over", en: "The injury hasn't healed yet" }, hint: "bluh-SUU-ruh, from French. A de-word; plural blessures. A sports injury; hurt in an accident is gewond (unit 25)." },
        { id: "nl-u44l4-zweten", type: "vocab", front: "zweten", reading: "zweten", meaning: "to sweat", example: { jp: "In de sportschool heb ik heel veel gezweet.", en: "I sweated a lot at the gym." }, accept: ["perspire", "sweat", "be sweaty"], drill: { jp: "Bij warm weer zweten we veel", en: "In warm weather we sweat a lot" }, hint: "ZWAY-tuh. Weak: zweette, heeft gezweet. het zweet = the sweat. Ik zweet = I am sweating." },
      ],
    },
  ],
};
