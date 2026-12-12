// Unit 20 — ぶんぽう・2 ("Grammar: verbs & particles") — A1 / JLPT N5
// The second grammar unit: the action sentence. Building on U19's copula, this
// teaches the case particles that connect a verb to its nouns — を (object),
// に (destination/time), が (subject), で (place of action), へ (direction),
// から/まで (from/until) — plus a batch of new ～ます verbs to use them on, and the
// invitation/request forms (～ませんか, ～ましょう, ください). Particles are `vocab`
// items whose examples carry the pattern; every example uses only earlier vocab.
// NOTE: naturalness-critical — flagged for the batch native review.
// lang/unit/lesson stamped in index.js.
export const UNIT20 = {
  id: "ja-u20",
  lang: "ja",
  title: "ぶんぽう・2",
  order: 20,
  stage: "a1",
  lessons: [
    // Lesson 1: を — the object particle
    {
      id: "ja-u20l1",
      unit: 20,
      lesson: 1,
      title: "Doing things (を)",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Mark what a verb acts on with を: ほんをよみます. Use it with new everyday verbs.",
      items: [
        { id: "ja-u20l1-wo", type: "vocab", front: "を", reading: "wo", meaning: "object marker", example: { jp: "ほんをよみます。", en: "I read a book." }, accept: ["object particle", "direct object", "accusative"], hint: "を marks the direct OBJECT — the thing the verb acts on: ほん を よみます = read a book. It's read お (o/wo), and this kana is used ONLY as this particle." },
        { id: "ja-u20l1-tsukurimasu", type: "vocab", front: "つくります", reading: "tsukurimasu", meaning: "make (polite form)", example: { jp: "りょうりをつくります。", en: "I make food." }, drill: { jp: "ケーキをつくります。", en: "I make a cake." }, accept: ["to make", "cook", "makes"], hint: "tsu-ku-ri-MA-su — five beats, つ is tsu, tapped r. Dictionary form つくる. ⚠️ It covers cooking, building and composing — ごはんをつくります is cook a meal. The thing made takes を." },
        { id: "ja-u20l1-tsukaimasu", type: "vocab", front: "つかいます", reading: "tsukaimasu", meaning: "use", example: { jp: "ペンをつかいます。", en: "I use a pen." }, drill: { jp: "まいにちはしをつかいます。", en: "I use chopsticks every day." }, accept: ["to use", "uses", "make use of"], hint: "tsu-ka-i-MA-su — five beats. Dictionary form つかう. ⚠️ One kana from つくります in this same lesson — つか is use, つく is make. The thing used takes を: ペンをつかいます." },
        { id: "ja-u20l1-akemasu", type: "vocab", front: "あけます", reading: "akemasu", meaning: "open", example: { jp: "まどをあけます。", en: "I open the window." }, drill: { jp: "くじにみせをあけます。", en: "I open the shop at nine." }, accept: ["to open", "opens", "open up"], hint: "a-ke-MA-su — four beats. Dictionary form あける. ⚠️ This is the transitive one — YOU open it, so it takes を. For a door that opens by itself Japanese uses あきます, and the pair runs through dozens of verbs." },
        { id: "ja-u20l1-shimemasu", type: "vocab", front: "しめます", reading: "shimemasu", meaning: "close", example: { jp: "ドアをしめます。", en: "I close the door." }, drill: { jp: "ろくじにみせをしめます。", en: "I close the shop at six." }, accept: ["to close", "shut", "closes"], hint: "shi-me-MA-su — four beats. Dictionary form しめる, the opposite of あけます. ⚠️ Transitive, so を. ⚠️ Keep it apart from しまります, which is a door closing on its own, and from しめます meaning to tie." },
        { id: "ja-u20l1-keshimasu", type: "vocab", front: "けします", reading: "keshimasu", meaning: "turn off", example: { jp: "でんきをけします。", en: "I turn off the light." }, drill: { jp: "テレビをけします。", en: "I turn off the TV." }, accept: ["to turn off", "switch off", "erase"], hint: "ke-shi-MA-su — four beats. Dictionary form けす. ⚠️ It covers turning OFF a device, blowing out a flame AND erasing writing — one verb for all three. The opposite is つけます, in the next card." },
        { id: "ja-u20l1-tsukemasu", type: "vocab", front: "つけます", reading: "tsukemasu", meaning: "turn on", example: { jp: "テレビをつけます。", en: "I turn on the TV." }, drill: { jp: "エアコンをつけます。", en: "I turn on the air conditioner." }, accept: ["to turn on", "switch on", "put on", "light"], hint: "tsu-ke-MA-su — four beats. Dictionary form つける, the opposite of けします. ⚠️ Also to attach and to apply — きをつけて, be careful, is literally attach your spirit." },
      ],
    },
    // Lesson 2: に and が — going & existing
    {
      id: "ja-u20l2",
      unit: 20,
      lesson: 2,
      title: "Going & existing (に・が)",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Use に for a destination/place of existence and が to mark what exists: がっこうにいきます, ねこがいます — and say なにかあります when you cannot name it.",
      items: [
        { id: "ja-u20l2-ga", type: "vocab", front: "が", reading: "ga", meaning: "subject marker", example: { jp: "ねこがいます。", en: "There is a cat." }, accept: ["subject particle", "nominative", "subject"], hint: "が marks the SUBJECT — often what exists or newly appears: ねこ が います = there's a cat. (The other particle here, に, marks a destination/time/place of existence — see below.)" },
        { id: "ja-u20l2-arimasu", type: "vocab", front: "あります", reading: "arimasu", meaning: "there is (non-living)", example: { jp: "ほんがあります。", en: "There is a book." }, drill: { jp: "かばんにかぎがあります。", en: "There is a key in the bag." }, accept: ["to exist", "have", "there are"], hint: "あります = there is / to have, for THINGS (non-living). For people/animals use います." },
        { id: "ja-u20l2-imasu", type: "vocab", front: "います", reading: "imasu", meaning: "there is (living)", example: { jp: "いぬがいます。", en: "There is a dog." }, drill: { jp: "こうえんにこどもがいます。", en: "There are children in the park." }, accept: ["to exist", "there are (living)", "be present"], hint: "います = there is, for LIVING things (people, animals). For objects use あります." },
        { id: "ja-u20l2-norimasu", type: "vocab", front: "のります", reading: "norimasu", meaning: "ride", example: { jp: "バスにのります。", en: "I ride the bus." }, drill: { jp: "えきででんしゃにのります。", en: "I get on the train at the station." }, accept: ["to ride", "get on", "board"], hint: "The particle に (read ni) is the workhorse here: destination (がっこう に いきます = go TO school), place of existence (…に あります/います), a time point (しちじ に = AT 7:00), and the target of のります (バス に のります)." },
        { id: "ja-u20l2-sumimasu", type: "vocab", front: "すみます", reading: "sumimasu", meaning: "live", example: { jp: "にほんにすみます。", en: "I live in Japan." }, drill: { jp: "かぞくとすみます。", en: "I live with my family." }, accept: ["to live", "reside", "dwell"], hint: "su-mi-MA-su — four beats. Dictionary form すむ. 🚨 THE PLACE TAKES に, not で — にほんにすみます. で would mark where an action happens, and living somewhere is a state, not an action. ⚠️ Not すみません, excuse me." },
        { id: "ja-u20l2-nanika", type: "vocab", front: "なにか", reading: "nanika", meaning: "something", example: { jp: "へやになにかあります。", en: "There is something in the room." }, drill: { jp: "なにかたべませんか。", en: "Won't you eat something?" }, accept: ["anything", "some thing", "a thing"], hint: "なに + か turns the question word into “some-”. なにか = something, and the same か gives だれか (someone) and どこか (somewhere)." },
      ],
    },
    // Lesson 3: で — place of action
    {
      id: "ja-u20l3",
      unit: 20,
      lesson: 3,
      title: "Where you do it (で)",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Mark where an action happens with で: うちでたべます. Contrast it with に (destination), and say どこかで for a place you cannot name.",
      items: [
        { id: "ja-u20l3-de", type: "vocab", front: "で", reading: "de", meaning: "at, in (place of action)", example: { jp: "うちでごはんをたべます。", en: "I eat a meal at home." }, accept: ["at", "in", "by"], hint: "で marks WHERE an action happens (place of the action) — vs に, which is a destination. うちで たべます = eat AT home. Also means 'by means of'." },
        { id: "ja-u20l3-hatarakimasu", type: "vocab", front: "はたらきます", reading: "hatarakimasu", meaning: "work (to work at a job)", example: { jp: "みせではたらきます。", en: "I work at the shop." }, drill: { jp: "まいにちはたらきます。", en: "I work every day." }, accept: ["to work", "works", "be employed"], hint: "ha-ta-ra-ki-MA-su — six beats, tapped r. Dictionary form はたらく. ⚠️ It is the ACT of working; しごとをします says the same thing with a noun. The workplace takes で, because working is an action." },
        { id: "ja-u20l3-asobimasu", type: "vocab", front: "あそびます", reading: "asobimasu", meaning: "play", example: { jp: "こうえんであそびます。", en: "I play at the park." }, drill: { jp: "ともだちとあそびます。", en: "I play with my friends." }, accept: ["to play", "have fun", "hang out"], hint: "a-so-bi-MA-su — five beats. Dictionary form あそぶ. ⚠️ Not only children's play — adults use it for going out and having fun, and あそびにきて means come round. The place takes で." },
        { id: "ja-u20l3-yasumimasu", type: "vocab", front: "やすみます", reading: "yasumimasu", meaning: "rest (polite form)", example: { jp: "うちでやすみます。", en: "I rest at home." }, drill: { jp: "あしたはやすみます。", en: "I'll take tomorrow off." }, accept: ["to rest", "take a break", "be absent"], hint: "ya-su-mi-MA-su — five beats. Dictionary form やすむ. ⚠️ It also means to be ABSENT — がっこうをやすみます is to miss school, and there it takes を, not で. The noun やすみ, a day off, is the same root." },
        { id: "ja-u20l3-naraimasu", type: "vocab", front: "ならいます", reading: "naraimasu", meaning: "learn", example: { jp: "がっこうでならいます。", en: "I learn at school." }, drill: { jp: "えいごをならいます。", en: "I learn English." }, accept: ["to learn", "study", "take lessons"], hint: "na-ra-i-MA-su — five beats, tapped r. Dictionary form ならう. ⚠️ It means being TAUGHT by someone — べんきょうします is studying on your own. The subject learned takes を, the teacher takes に." },
        { id: "ja-u20l3-dokoka", type: "vocab", front: "どこか", reading: "dokoka", meaning: "somewhere", example: { jp: "きょうはどこかであそびます。", en: "Today I’ll go out and play somewhere." }, drill: { jp: "どこかであいます。", en: "We meet up somewhere." }, accept: ["anywhere","some place","someplace"], hint: "どこ + か = somewhere, unnamed. It still takes で for the place of an action: どこかではたらきます." },
      ],
    },
    // Lesson 4: へ・から・まで + frequency
    {
      id: "ja-u20l4",
      unit: 20,
      lesson: 4,
      title: "To, from, until (へ・から・まで)",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Give direction and range: がっこうへいきます, くじからごじまで. Say how often with よく / あまり, and roughly when with ごろ.",
      items: [
        { id: "ja-u20l4-e", type: "vocab", front: "へ", reading: "e", meaning: "toward", example: { jp: "がっこうへいきます。", en: "I go to school." }, accept: ["to", "in the direction of", "towards"], hint: "へ marks DIRECTION of movement and is read え (e), not へ (he). Often interchangeable with に for a destination." },
        { id: "ja-u20l4-kara", type: "vocab", front: "から", reading: "kara", meaning: "from", example: { jp: "くじからです。", en: "It's from nine o'clock." }, drill: { jp: "あさからはたらきます。", en: "I work from the morning." }, accept: ["since", "starting from", "out of"], hint: "から = from (a start point in time or place). Pair it with まで: くじ から ごじ まで = from 9 to 5." },
        { id: "ja-u20l4-made", type: "vocab", front: "まで", reading: "made", meaning: "until", example: { jp: "ごじまでです。", en: "It's until five o'clock." }, drill: { jp: "よるまでべんきょうします。", en: "I study until the evening." }, accept: ["to", "as far as", "till"], hint: "MA-de — two beats. ⚠️ The partner of から: くじからごじまで, from nine to five. It works for time AND place — えきまであるきます, walk as far as the station. ⚠️ までに, with に, means by a deadline, which is a different claim." },
        { id: "ja-u20l4-yoku", type: "vocab", front: "よく", reading: "yoku", meaning: "often", example: { jp: "よくえいがをみます。", en: "I often watch movies." }, drill: { jp: "よくおんがくをききます。", en: "I often listen to music." }, accept: ["frequently", "well", "a lot", "regularly"], hint: "YO-ku — two beats. 🚨 TWO MEANINGS AND CONTEXT PICKS: よくききます is I listen often, but よくできました is you did it WELL. It is the adverb of いい, good, which is why the two senses share one word." },
        { id: "ja-u20l4-amari", type: "vocab", front: "あまり", reading: "amari", meaning: "not much", example: { jp: "あまりすきじゃないです。", en: "I don't like it much." }, drill: { jp: "コーヒーはあまりのみません。", en: "I don't drink much coffee." }, accept: ["not very", "not often", "hardly"], hint: "あまり goes with a NEGATIVE: あまり…じゃないです / あまり…ません = 'not very / not much'." },
        { id: "ja-u20l4-goro", type: "vocab", front: "ごろ", reading: "goro", meaning: "around (a time)", example: { jp: "くじごろいきます。", en: "I’ll go at about nine." }, drill: { jp: "さんじごろあいましょう。", en: "Let's meet at about three." }, accept: ["about (a time)","approximately","at about","around"], hint: "ごろ attaches to a POINT in time — くじごろ, around nine. For a LENGTH of time Japanese uses ぐらい instead." },
      ],
    },
    // Lesson 5: invitations & requests
    {
      id: "ja-u20l5",
      unit: 20,
      lesson: 5,
      title: "Let's…, please…",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Invite and request: たべませんか (shall we eat?), いきましょう (let's go), みずをください (water, please), みてください (please look).",
      items: [
        { id: "ja-u20l5-masenka", type: "vocab", front: "ませんか", reading: "masenka", meaning: "won't you~?", example: { jp: "たべませんか。", en: "Won't you eat? / Shall we eat?" }, drill: { jp: "おちゃをのみませんか。", en: "Won't you have some tea?" }, accept: ["shall we", "would you like to", "how about"], hint: "verb-stem + ませんか is a soft invitation: たべ + ませんか = 'won't you eat? / shall we eat?'." },
        { id: "ja-u20l5-masho", type: "vocab", front: "ましょう", reading: "mashō", meaning: "let's~", example: { jp: "いきましょう。", en: "Let's go." }, drill: { jp: "うちでたべましょう。", en: "Let's eat at home." }, accept: ["shall we", "let us", "let's do"], hint: "ma-SHOH — three beats: ma-sho-o, しょ a single sound lengthened. Verb stem + ましょう = let's: いき + ましょう. ⚠️ It ASSUMES agreement, where ませんか asks for it — ましょう is the one you use once the plan is settled. ましょうか offers to do it for someone." },
        { id: "ja-u20l5-kudasai", type: "vocab", front: "ください", reading: "kudasai", meaning: "please give me", example: { jp: "みずをください。", en: "Water, please." }, drill: { jp: "ちずをかいてください。", en: "Please draw a map." }, accept: ["please", "give me", "i'd like"], hint: "(noun) を ください = 'please give me (noun)': みずを ください = water, please." },
        { id: "ja-u20l5-onegaishimasu", type: "vocab", front: "おねがいします", reading: "onegaishimasu", meaning: "please", example: { jp: "これをおねがいします。", en: "This one, please." }, drill: { jp: "すみません、おみずをおねがいします。", en: "Excuse me, some water, please." }, accept: ["please do", "i request", "if you would"], hint: "o-ne-gai-shi-MA-su — seven beats. From ねがう, to wish, with the honorific お. ⚠️ Softer and wider than ください: it asks a FAVOUR rather than for an object, so it works when you want an action and cannot name it. よろしくおねがいします is the same verb." },
        { id: "ja-u20l5-dozo", type: "vocab", front: "どうぞ", reading: "dōzo", meaning: "here you are", example: { jp: "どうぞ。", en: "Here you are. / Go ahead." }, drill: { jp: "おちゃをどうぞ。", en: "Have some tea." }, accept: ["go ahead", "please", "by all means"], hint: "DOH-zo — three beats: do-o-zo, the う lengthening the o. ⚠️ It OFFERS, it does not ask — どうぞ is here you are or go ahead. Its partner is どうも, thanks, and the two are easy to swap by mistake." },
        { id: "ja-u20l5-tekudasai", type: "vocab", front: "てください", reading: "tekudasai", meaning: "please do ~", example: { jp: "これをみてください。", en: "Please look at this." }, drill: { jp: "まどをあけてください。", en: "Please open the window." }, accept: ["please (do something)","do ~ please","please"], hint: "ください on its own asks for a THING: みずをください. Put a verb’s て-form in front and it asks for an ACTION: みてください, よんでください." },
      ],
    },
  ],
};
