// Unit 203 — せつびご・1 (suffixes: 性 化 的 感) — B2 / JLPT N2
// Strand D, coverage 11 of 16. The other end of the word from u202. These four suffixes
// turn nouns into abstractions, processes, adjectives and feelings, and between them they
// account for a large share of the vocabulary in any B2 text. Learn the suffix and the
// words stop needing to be learned one at a time.
export const UNIT203 = {
  id: "ja-u203",
  lang: "ja",
  title: "せつびご・1",
  order: 203,
  stage: "b2",
  lessons: [
    {
      id: "ja-u203l1",
      unit: 203,
      lesson: 1,
      title: "～せい: the quality of being",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Turn a quality into a noun: どくじせい, けいぞくせい, じつようせい, しんらいせい, しゅたいせい, せっきょくせい.",
      items: [
                { id: "ja-u203l1-dokujisei", type: "vocab", front: "どくじせい", reading: "dokujisei", meaning: "originality, distinctiveness", example: { jp: "この 店の どくじせいが きゃくを あつめて います。", en: "The distinctiveness of this shop is what draws customers." }, drill: { jp: "どくじせいが あります。", en: "It has a distinctiveness of its own." }, accept: ["uniqueness", "individuality", "its own character"], hint: "～せい names the PROPERTY. どくじ means your own; どくじせい is how much of it a thing has." },
                { id: "ja-u203l1-keizokusei", type: "vocab", front: "けいぞくせい", reading: "keizokusei", meaning: "continuity, staying power", example: { jp: "けいぞくせいの ない けいかくは うまく いきません。", en: "A plan with no staying power does not work." }, drill: { jp: "けいぞくせいが ありません。", en: "It has no staying power." }, accept: ["continuity", "ability to keep going", "staying power", "continuance"], hint: "keizokusei — 継続 (continuing) + せい (-ness): how far a thing can keep going. The せい ending turns any noun into a measurable property, and this lesson is six of them in a row." },
        { id: "ja-u203l1-jitsuyosei", type: "vocab", front: "じつようせい", reading: "jitsuyōsei", meaning: "practicality", example: { jp: "デザインは いいですが、じつようせいが 低いです。", en: "The design is good, but it isn't very practical." }, drill: { jp: "じつようせいを 考えて えらびました。", en: "I chose it with practicality in mind." }, accept: ["usefulness", "practical value", "how usable it is"], hint: "jitsuyōsei — 実用 (practical use) + せい. It asks whether a thing is usable in real life, not whether it is clever: a beautiful design can score very low on じつようせい." },
        { id: "ja-u203l1-shinraisei", type: "vocab", front: "しんらいせい", reading: "shinraisei", meaning: "reliability", example: { jp: "この 数字の しんらいせいは 高いと 思います。", en: "I think these figures are highly reliable." }, drill: { jp: "しんらいせいが たかいです。", en: "The reliability is high." }, accept: ["trustworthiness", "dependability", "how dependable it is"], hint: "shinraisei — 信頼 (trust) + せい. Compare しんぴょうせい taught earlier: that one is about a SOURCE being credible, while しんらいせい is about a thing or a person being dependable." },
        { id: "ja-u203l1-shutaisei", type: "vocab", front: "しゅたいせい", reading: "shutaisei", meaning: "acting on one's own initiative", example: { jp: "しゅたいせいを 持って 動いて ほしいです。", en: "I'd like you to act on your own initiative." }, drill: { jp: "しゅたいせいが ひつようです。", en: "Acting on your own initiative is needed." }, accept: ["independence of action", "self-direction", "taking the lead oneself"], hint: "A word Japanese workplaces and schools use constantly, and one English has no single word for — being the subject of your own actions." },
        { id: "ja-u203l1-sekkyokusei", type: "vocab", front: "せっきょくせい", reading: "sekkyokusei", meaning: "proactiveness", example: { jp: "もう 少し せっきょくせいが ほしいと 言われました。", en: "I was told they'd like to see a bit more initiative." }, drill: { jp: "せっきょくせいが ほしいです。", en: "A little more initiative is wanted." }, accept: ["drive", "willingness to act", "forwardness"], hint: "せっきょくてき (B1 u155) is the adjective; ～せい makes it the measurable quality. Same root, different job." },
      ],
    },
    {
      id: "ja-u203l2",
      unit: 203,
      lesson: 2,
      title: "～か: becoming",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Name a process of change: きかいか, こくさいか, たんじゅんか, せんもんか, きんだいか, こうれいか.",
      items: [
        { id: "ja-u203l2-kikaika", type: "vocab", front: "きかいか", reading: "kikaika", meaning: "mechanisation", example: { jp: "きかいかが 進んで、しごとの ないようが 変わりました。", en: "Mechanisation advanced and the nature of the work changed." }, drill: { jp: "きかいかが 進みました。", en: "Mechanisation advanced." }, accept: ["automating (by machine)", "becoming mechanised", "mechanising"], hint: "～か is 'becoming' — the same 化 as 変化. It attaches to a noun and makes it a process, always with する available." },
        { id: "ja-u203l2-kokusaika", type: "vocab", front: "こくさいか", reading: "kokusaika", meaning: "internationalisation", example: { jp: "こくさいかに よって、外国の 人が ふえました。", en: "With internationalisation, the number of people from abroad has grown." }, drill: { jp: "こくさいかが 進んで います。", en: "Internationalisation is advancing." }, accept: ["going international", "globalising", "becoming international"], hint: "kokusaika — こくさい (international) + 化, the -ification ending. 化 turns a noun into the process of becoming it, and this whole lesson is that one suffix: きかいか, たんじゅんか, きんだいか." },
                { id: "ja-u203l2-tanjunka", type: "vocab", front: "たんじゅんか", reading: "tanjunka", meaning: "simplification", example: { jp: "てつづきの たんじゅんかを 進めて います。", en: "We are pressing ahead with simplifying the procedure." }, drill: { jp: "たんじゅんかを 進めます。", en: "We press ahead with simplification." }, accept: ["streamlining", "making simpler", "simplifying"], hint: "tanjunka — たんじゅん (simple in structure) + 化. Note that たんじゅん said of a PERSON means naive, while たんじゅんか of a procedure is purely good — the 化 strips the human sense out." },
                { id: "ja-u203l2-senmonka", type: "vocab", front: "せんもんか", reading: "senmonka", meaning: "specialisation", example: { jp: "しごとの せんもんかが 進みました。", en: "The work has become more specialised." }, drill: { jp: "せんもんかが すすむと、全体が 見えにくく なります。", en: "As specialisation advances, the whole becomes harder to see." }, accept: ["becoming specialised", "narrowing to a speciality", "growing more specialised"], hint: "senmonka — せんもん (speciality) + 化. Careful: 専門家 with 家 instead of 化 is read the same, せんもんか, and means an EXPERT. Only context separates the process from the person." },
        { id: "ja-u203l2-kindaika", type: "vocab", front: "きんだいか", reading: "kindaika", meaning: "modernisation", example: { jp: "この 国の きんだいかは 早かったです。", en: "This country's modernisation was rapid." }, drill: { jp: "きんだいかが 早かったです。", en: "Modernisation was rapid." }, accept: ["becoming modern", "modernising", "modernisation of a country"], hint: "Five cards rather than six here, because ～か words that are not already owned by a thematic unit are genuinely scarce — the lesson band is 5–8 and five is honest." },
        { id: "ja-u203l2-koreika", type: "vocab", front: "こうれいか", reading: "kōreika", meaning: "population ageing", example: { jp: "こうれいかが 進んで、はたらく 人が へって います。", en: "As the population ages, the number of working people is falling." }, drill: { jp: "こうれいかが すこしずつ 進んで います。", en: "The population is ageing little by little." }, accept: ["ageing of the population", "an ageing society", "population aging"], hint: "こうれい (advanced age) + か (becoming) — the same suffix again, naming a slow change that runs across a whole society." },
      ],
    },
    {
      id: "ja-u203l3",
      unit: 203,
      lesson: 3,
      title: "～てき: turning a noun into an adjective",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Describe a way of being or seeing: きほんてき, いっぱんてき, でんとうてき, しゅかんてき, きゃっかんてき, だんかいてき.",
      items: [
        { id: "ja-u203l3-kihonteki", type: "vocab", front: "きほんてき", reading: "kihonteki", meaning: "basic, fundamental", example: { jp: "きほんてきな 考え方は 変わって いません。", en: "The basic way of thinking hasn't changed." }, drill: { jp: "きほんてきに かわりません。", en: "Basically it does not change." }, accept: ["fundamental", "in essence", "basically"], hint: "きほんてきに at the start of a sentence means 'basically, as a rule' — one of the most-used hedges in spoken Japanese." },
        { id: "ja-u203l3-ippanteki", type: "vocab", front: "いっぱんてき", reading: "ippanteki", meaning: "general, common", example: { jp: "それが いっぱんてきな やり方です。", en: "That's the general way of doing it." }, drill: { jp: "いっぱんてきに いえば、そうです。", en: "Generally speaking, yes." }, accept: ["typical", "widespread", "usual"], hint: "ippanteki — 一般 (the general run of things) + てき. That てき turns a noun into an adjective, which is how Japanese borrows an abstract noun and can still describe with it: いっぱんてきに言うと, generally speaking." },
        { id: "ja-u203l3-dentoteki", type: "vocab", front: "でんとうてき", reading: "dentōteki", meaning: "traditional", example: { jp: "でんとうてきな 作り方を 守って います。", en: "They keep to the traditional method." }, drill: { jp: "でんとうてきな 作り方です。", en: "It is the traditional method." }, accept: ["in the traditional way", "time-honoured", "handed down"], hint: "dentōteki — 伝統 (tradition) + てき. でんとう alone is the tradition itself; adding てき lets you describe a thing as standing in that line, which the bare noun cannot do." },
        { id: "ja-u203l3-shukanteki", type: "vocab", front: "しゅかんてき", reading: "shukanteki", meaning: "subjective", example: { jp: "しゅかんてきな 意見ですが、私は こちらが すきです。", en: "It's a subjective view, but I prefer this one." }, drill: { jp: "しゅかんてきに はなします。", en: "I speak subjectively." }, accept: ["personal (view)", "from one's own angle", "a matter of opinion"], hint: "しゅかんてき flags your own opinion as opinion — a hedge, and a polite one. Its pair きゃっかんてき is the next card." },
        { id: "ja-u203l3-kyakkanteki", type: "vocab", front: "きゃっかんてき", reading: "kyakkanteki", meaning: "objective", example: { jp: "きゃっかんてきな 数字で 見て みましょう。", en: "Let's look at it with objective figures." }, drill: { jp: "きゃっかんてきに 見ましょう。", en: "Let us look at it objectively." }, accept: ["impartial", "from outside", "detached"], hint: "kyakkanteki — 客観 (the guest's view, from outside) + てき, with しゅかんてき as its mirror, where 主 is the host's own view. The pair is taught together because neither makes much sense alone." },
                { id: "ja-u203l3-dankaiteki", type: "vocab", front: "だんかいてき", reading: "dankaiteki", meaning: "step by step, phased", example: { jp: "だんかいてきに 進めた ほうが あんぜんです。", en: "It is safer to proceed in stages." }, drill: { jp: "だんかいてきに 進めます。", en: "We proceed in stages." }, accept: ["gradual", "in phases", "stage by stage"], hint: "だんかい is a stage and ～てき makes it the manner. Reports prefer だんかいてきに to すこしずつ." },
      ],
    },
    {
      id: "ja-u203l4",
      unit: 203,
      lesson: 4,
      title: "～かん: the sense of something",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Name a feeling as a noun: きんちょうかん, せきにんかん, まんぞくかん, いわかん, きたいかん, きょりかん.",
      items: [
        { id: "ja-u203l4-kinchokan", type: "vocab", front: "きんちょうかん", reading: "kinchōkan", meaning: "a sense of tension", example: { jp: "しあいの 前は、いい きんちょうかんが あります。", en: "Before a match there's a good kind of tension." }, drill: { jp: "きんちょうかんの ある しあいでした。", en: "It was a tense match." }, accept: ["tension (felt)", "edge", "a feeling of nerves"], hint: "～かん names the FELT sense of something, not the thing. きんちょう is being tense; きんちょうかん is the atmosphere of it." },
        { id: "ja-u203l4-sekininkan", type: "vocab", front: "せきにんかん", reading: "sekininkan", meaning: "a sense of responsibility", example: { jp: "せきにんかんが 強い 人だと 思います。", en: "I think he has a strong sense of responsibility." }, drill: { jp: "せきにんかんが 強いです。", en: "His sense of responsibility is strong." }, accept: ["conscientiousness", "feeling of duty", "sense of duty"], hint: "sekininkan — せきにん (responsibility) + 感 (feeling). The 感 ending names the FEELING of a thing rather than the thing: せきにん is the duty, せきにんかん is how keenly you feel it." },
        { id: "ja-u203l4-manzokukan", type: "vocab", front: "まんぞくかん", reading: "manzokukan", meaning: "a feeling of satisfaction", example: { jp: "終わった あとの まんぞくかんが 大きかったです。", en: "The sense of satisfaction afterwards was considerable." }, drill: { jp: "まんぞくかんが 大きいです。", en: "The sense of satisfaction is considerable." }, accept: ["fulfilment", "sense of having done it", "feeling satisfied"], hint: "manzokukan — まんぞく (satisfaction) + 感. まんぞく is the state of being satisfied; まんぞくかん is the felt glow of it, which is why an advert sells you the かん and not the state." },
        { id: "ja-u203l4-iwakan", type: "vocab", front: "いわかん", reading: "iwakan", meaning: "a sense that something is off", example: { jp: "その 説明には 少し いわかんが あります。", en: "There's something slightly off about that explanation." }, drill: { jp: "いわかんを おぼえました。", en: "Something struck me as off." }, accept: ["feeling of wrongness", "discomfort", "doesn't sit right"], hint: "The most useful of the four: it lets you object to something without being able to say why yet." },
        { id: "ja-u203l4-kitaikan", type: "vocab", front: "きたいかん", reading: "kitaikan", meaning: "a sense of expectation", example: { jp: "新しい 店に きたいかんが 高まって います。", en: "Expectations are rising for the new shop." }, drill: { jp: "きたいかんで いっぱいです。", en: "I'm full of anticipation." }, accept: ["anticipation", "buzz", "a sense of expectancy"], hint: "kitaikan — 期待 (expectation) + 感. きたい is what you personally expect; きたいかん is the atmosphere of expectancy around a thing, which is why it belongs to a crowd more than to a person." },
        { id: "ja-u203l4-kyorikan", type: "vocab", front: "きょりかん", reading: "kyorikan", meaning: "a sense of distance (between people)", example: { jp: "きょりかんを 大切に する 人です。", en: "She's someone who values keeping a proper distance." }, drill: { jp: "きょりかんが ちかい 人です。", en: "She's someone who gets close quickly." }, accept: ["personal distance", "how close you get", "sense of closeness"], hint: "Social rather than physical — how much closeness a relationship is meant to have. Getting it wrong is a common complaint about foreigners and about colleagues alike." },
      ],
    },
  ],
};
