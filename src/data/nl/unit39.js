// NL Unit 39 — Sterke werkwoorden ("Strong verbs") — A2
// Slot: conjugation-2. Every card is a NEW strong or irregular verb (A1 already owns
// vinden, liggen, zitten, staan, helpen, nemen, geven, krijgen, vallen, drinken,
// schrijven, lezen, spreken, rijden, vliegen, blijven, beginnen…). The principal parts
// sit in every hint as "infinitive – past sg/past pl – participle", with the perfect
// auxiliary named, and every example is in the imperfect or the perfect so the learner
// MEETS the irregular form in a sentence. Hints point at the vowel families (ij→ee,
// ie→oo, i→o) so the irregularity becomes a pattern rather than a list.
// Deviation: no conjForm — Dutch has no conjugation engine; the past lives in the
// example and the hint. zingen (u35), zwemmen (u21), snijden (u41), winnen/verliezen
// (u44), hangen (u45) and lijken (u43, lijken op) belong to their themed slots;
// breken (u25), sluiten (u27), houden van (u22) and verboden (u32) were carded first.
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT39 = {
  id: "nl-u39",
  lang: "nl",
  title: "Sterke werkwoorden",
  order: 39,
  stage: "a2",
  lessons: [
    {
      id: "nl-u39l1",
      unit: 39,
      lesson: 1,
      title: "Everyday strong verbs",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Say what you forgot, brought or weighed, that it froze, and who let you or called you, using the irregular past of six everyday verbs.",
      items: [
        { id: "nl-u39l1-vergeten", type: "vocab", front: "vergeten", reading: "vergeten", meaning: "to forget", example: { jp: "Gisteren vergat Bram zijn jas in de trein.", en: "Yesterday Bram forgot his coat on the train." }, accept: ["fail to remember", "leave behind", "not remember"], drill: { jp: "Ik wil het niet vergeten", en: "I don't want to forget it" }, hint: "ver-KHAY-tuh, throaty g. vergeten – vergat/vergaten – vergeten. A ver- verb takes no ge-, so the participle looks like the infinitive. Ik ben het vergeten (zijn) = it slipped my mind; Ik heb mijn jas vergeten (hebben) = I left my coat behind." },
        { id: "nl-u39l1-brengen", type: "vocab", front: "brengen", reading: "brengen", meaning: "to bring", example: { jp: "Mijn moeder bracht ons gisteren soep.", en: "My mother brought us soup yesterday." }, accept: ["take (somewhere)", "drop off", "bring"], drill: { jp: "Kun jij de kinderen naar school brengen", en: "Can you take the children to school" }, hint: "BRENG-uh, ng as in sing. brengen – bracht/brachten – heeft gebracht: a changed stem with a weak ending, exactly like English bring – brought. brengen takes something TO a place; ophalen (unit 13) collects it again." },
        { id: "nl-u39l1-wegen", type: "vocab", front: "wegen", reading: "wegen", meaning: "to weigh", example: { jp: "De verkoper woog de kaas op de markt.", en: "The stallholder weighed the cheese at the market." }, accept: ["weigh up", "be heavy (weigh)", "measure the weight"], drill: { jp: "Hoeveel mag de koffer wegen", en: "How much may the suitcase weigh" }, hint: "WAY-khuh, throaty g. wegen – woog/wogen – heeft gewogen. Hoeveel weeg jij? = how much do you weigh? het gewicht (coming in unit 43) is the weight. The same ee → oo pattern as bewegen – bewoog." },
        { id: "nl-u39l1-vriezen", type: "vocab", front: "vriezen", reading: "vriezen", meaning: "to freeze", example: { jp: "Gisteren vroor het, dus we bleven thuis.", en: "Yesterday it was freezing, so we stayed at home." }, accept: ["freeze", "be freezing", "turn to ice"], drill: { jp: "Het gaat vannacht vriezen", en: "It is going to freeze tonight" }, hint: "VREE-zuh, v close to f. vriezen – vroor/vroren – heeft gevroren: the z turns into r in the past, as in verliezen – verloor. Het vriest = it is freezing. After a week of vriezen, the whole country goes skating." },
        { id: "nl-u39l1-laten", type: "vocab", front: "laten", reading: "laten", meaning: "to let", example: { jp: "Mijn ouders lieten me nooit laat uitgaan.", en: "My parents never let me go out late." }, accept: ["allow", "permit", "have (something done)"], drill: { jp: "Laten we morgen samen koken", en: "Let's cook together tomorrow" }, hint: "LAH-tuh. laten – liet/lieten – heeft gelaten. Laten we… = let's…. It also means to have something done: Ik laat mijn fiets maken = I'm getting my bike fixed. Before another infinitive the perfect keeps laten: Ik heb het laten maken." },
        { id: "nl-u39l1-roepen", type: "vocab", front: "roepen", reading: "roepen", meaning: "to call (out)", example: { jp: "Mijn moeder riep dat het eten klaar was.", en: "My mother called out that dinner was ready." }, accept: ["shout", "yell", "summon"], drill: { jp: "Wie gaat de kinderen roepen", en: "Who is going to call the children" }, hint: "ROO-puh — oe is the oo of food. roepen – riep/riepen – heeft geroepen. Calling with your voice, across a room or a street; calling on the phone is opbellen (unit 13)." },
      ],
    },
    {
      id: "nl-u39l2",
      unit: 39,
      lesson: 2,
      title: "Senses, speech and silence",
      cefr: "A2",
      dominantMode: "recognize",
      canDo: "Say how something smelled or sounded, that the sun shone, and that someone lied, pointed or kept quiet.",
      items: [
        { id: "nl-u39l2-ruiken", type: "vocab", front: "ruiken", reading: "ruiken", meaning: "to smell", example: { jp: "De keuken rook naar soep.", en: "The kitchen smelled of soup." }, accept: ["sniff", "smell of", "give off a smell"], drill: { jp: "Ik kan niets ruiken", en: "I can't smell anything" }, hint: "RUY-kuh, the rounded ui of het huis. ruiken – rook/roken – heeft geroken. To smell OF is ruiken naar: Het ruikt naar koffie. Careful: rook is also a noun, de rook = smoke." },
        { id: "nl-u39l2-klinken", type: "vocab", front: "klinken", reading: "klinken", meaning: "to sound", example: { jp: "Haar Nederlands klonk heel goed.", en: "Her Dutch sounded very good." }, accept: ["sound like", "seem (by ear)", "ring (sound)"], drill: { jp: "Dat kan heel vreemd klinken", en: "That can sound very strange" }, hint: "KLINK-uh. klinken – klonk/klonken – heeft geklonken. Dat klinkt goed = that sounds good, the everyday use. The i → o family: drinken – dronk, beginnen – begon, klinken – klonk." },
        { id: "nl-u39l2-schijnen", type: "vocab", front: "schijnen", reading: "schijnen", meaning: "to shine (also: to seem)", example: { jp: "Gisteren scheen de zon in Utrecht.", en: "Yesterday the sun shone in Utrecht." }, accept: ["shine", "seem", "appear (seem)"], drill: { jp: "Morgen gaat de zon weer schijnen", en: "Tomorrow the sun will shine again" }, hint: "s + throaty ch + AY-nuh. schijnen – scheen/schenen – heeft geschenen. Het schijnt dat… = apparently… — the seem sense, common in gossip and the news." },
        { id: "nl-u39l2-zwijgen", type: "vocab", front: "zwijgen", reading: "zwijgen", meaning: "to keep quiet", example: { jp: "Sanne zweeg, want ze was boos.", en: "Sanne said nothing, because she was angry." }, accept: ["be silent", "say nothing", "stay quiet"], drill: { jp: "Soms is het beter om te zwijgen", en: "Sometimes it is better to keep quiet" }, hint: "ZWAY-khuh, throaty g. zwijgen – zweeg/zwegen – heeft gezwegen. The ij → ee past is the biggest strong-verb family: blijven – bleef, schrijven – schreef, kijken – keek." },
        { id: "nl-u39l2-liegen", type: "vocab", front: "liegen", reading: "liegen", meaning: "to lie (tell a lie)", example: { jp: "Bram heeft gelogen over zijn huiswerk.", en: "Bram lied about his homework." }, accept: ["tell a lie", "tell lies", "fib"], drill: { jp: "Jij mag niet liegen", en: "You must not lie" }, hint: "LEE-khuh. liegen – loog/logen – heeft gelogen. Not liggen (to lie down: lag – gelegen) — one ie, one double g. de leugen = a lie." },
        { id: "nl-u39l2-wijzen", type: "vocab", front: "wijzen", reading: "wijzen", meaning: "to point", example: { jp: "De man wees naar de kerk.", en: "The man pointed at the church." }, accept: ["point at", "point out", "indicate"], drill: { jp: "De kinderen wijzen naar de vogels", en: "The children point at the birds" }, hint: "WAY-zuh. wijzen – wees/wezen – heeft gewezen: the ij → ee family again. Point AT is wijzen naar; showing the way is de weg wijzen. Wees is also the command form of zijn: Wees rustig!" },
      ],
    },
    {
      id: "nl-u39l3",
      unit: 39,
      lesson: 3,
      title: "Movement and mishaps",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Tell what happened on a busy day: who jumped, hit, stole, caught or sailed, and what disappeared.",
      items: [
        { id: "nl-u39l3-springen", type: "vocab", front: "springen", reading: "springen", meaning: "to jump", example: { jp: "De kat is op de tafel gesprongen.", en: "The cat jumped onto the table." }, accept: ["leap", "hop", "spring"], drill: { jp: "Kinderen springen graag in het water", en: "Children love jumping into the water" }, hint: "SPRING-uh, ng as in sing. springen – sprong/sprongen – is/heeft gesprongen: zijn when you land somewhere (Hij is in het water gesprongen), hebben for jumping on the spot. Same i → o family as klinken." },
        { id: "nl-u39l3-slaan", type: "vocab", front: "slaan", reading: "slaan", meaning: "to hit", example: { jp: "Hij sloeg met zijn hand op de tafel.", en: "He banged his hand on the table." }, accept: ["strike", "beat", "smack"], drill: { jp: "Je mag een kind nooit slaan", en: "You must never hit a child" }, hint: "SLAHN, long aa. ik sla, jij slaat. slaan – sloeg/sloegen – heeft geslagen: oe in the past and a g in the participle, like dragen – droeg – gedragen (unit 15). De klok slaat = the clock strikes." },
        { id: "nl-u39l3-stelen", type: "vocab", front: "stelen", reading: "stelen", meaning: "to steal", example: { jp: "Gisteren stal iemand mijn tas in de trein.", en: "Yesterday someone stole my bag on the train." }, accept: ["rob", "nick (steal)", "pinch (steal)"], drill: { jp: "Hij wilde geen geld stelen", en: "He didn't want to steal any money" }, hint: "STAY-luh. stelen – stal/stalen – heeft gestolen: three different vowels in three forms. Short a in stal, long a in stalen. de dief = the thief. A gestolen fiets is the classic Dutch complaint." },
        { id: "nl-u39l3-vangen", type: "vocab", front: "vangen", reading: "vangen", meaning: "to catch", example: { jp: "Joost ving gisteren een grote vis.", en: "Joost caught a big fish yesterday." }, accept: ["capture", "trap", "grab (catch)"], drill: { jp: "De kat wil een vogel vangen", en: "The cat wants to catch a bird" }, hint: "VAHNG-uh, v close to f, ng as in sing. vangen – ving/vingen – heeft gevangen. Like gaan – ging and hangen – hing, the past ends in -ing. de vangst = the catch." },
        { id: "nl-u39l3-varen", type: "vocab", front: "varen", reading: "varen", meaning: "to sail (go by boat)", example: { jp: "Vorige zomer zijn wij naar Engeland gevaren.", en: "Last summer we sailed to England." }, accept: ["sail", "travel by boat", "cruise"], drill: { jp: "In Amsterdam kun je over de grachten varen", en: "In Amsterdam you can go along the canals by boat" }, hint: "VAH-ruh, v close to f. varen – voer/voeren – is/heeft gevaren: zijn with a destination (naar Engeland gevaren), hebben without one. Any travel by boat, not only under sail (that is zeilen, unit 49) — the boat equivalent of rijden." },
        { id: "nl-u39l3-verdwijnen", type: "vocab", front: "verdwijnen", reading: "verdwijnen", meaning: "to disappear", example: { jp: "Mijn fiets is verdwenen!", en: "My bike has disappeared!" }, accept: ["vanish", "go missing", "be lost (disappear)"], drill: { jp: "De zon gaat straks verdwijnen", en: "The sun is going to disappear soon" }, hint: "ver-DWAY-nuh. verdwijnen – verdween/verdwenen – is verdwenen: always zijn, and no ge- after ver-. The ij → ee family. In Amsterdam a verdwenen fiets is almost a rite of passage." },
      ],
    },
    {
      id: "nl-u39l4",
      unit: 39,
      lesson: 4,
      title: "Choices, rules and life",
      cefr: "A2",
      dominantMode: "produce",
      canDo: "Talk about the past in your own life: what you chose, enjoyed, offered and received, and who died.",
      items: [
        { id: "nl-u39l4-kiezen", type: "vocab", front: "kiezen", reading: "kiezen", meaning: "to choose", example: { jp: "Emma koos de rode jurk.", en: "Emma chose the red dress." }, accept: ["pick", "select", "elect"], drill: { jp: "Ik kan niet kiezen", en: "I can't choose" }, hint: "KEE-zuh. kiezen – koos/kozen – heeft gekozen. The z turns into s at the end of a syllable (koos) and comes back between vowels (kozen). Also to vote for or elect: Wie heb jij gekozen?" },
        { id: "nl-u39l4-sterven", type: "vocab", front: "sterven", reading: "sterven", meaning: "to die", example: { jp: "Mijn opa is vorig jaar gestorven.", en: "My grandpa died last year." }, accept: ["perish", "decease", "die"], drill: { jp: "Veel vogels sterven in een koude winter", en: "Many birds die in a cold winter" }, hint: "STER-vuh, v close to f. sterven – stierf/stierven – is gestorven: always zijn. In speech people often say doodgaan; overlijden is the gentle, formal word (in notices and the news)." },
        { id: "nl-u39l4-genieten", type: "vocab", front: "genieten", reading: "genieten", meaning: "to enjoy", example: { jp: "We hebben echt van de vakantie genoten.", en: "We really enjoyed the holiday." }, accept: ["savour", "have a good time", "like (enjoy)"], drill: { jp: "Ik wil van de zon genieten", en: "I want to enjoy the sun" }, hint: "khuh-NEE-tuh, throaty g. genieten – genoot/genoten – heeft genoten: the ge- already belongs to the verb, so no second ge-. To enjoy SOMETHING is genieten van. Geniet ervan! = enjoy it!" },
        { id: "nl-u39l4-bieden", type: "vocab", front: "bieden", reading: "bieden", meaning: "to offer (bid)", example: { jp: "Hij bood twintig euro voor de fiets.", en: "He offered twenty euros for the bike." }, accept: ["bid", "make an offer", "put up (money)"], drill: { jp: "Wie wil er meer bieden", en: "Who wants to bid more" }, hint: "BEE-duh. bieden – bood/boden – heeft geboden: the ie → oo family of kiezen – koos. To offer or to bid, at an auction or when buying second-hand. Built on it: verbieden (to forbid; verboden, unit 32) and de aanbieding (unit 18)." },
        { id: "nl-u39l4-ontvangen", type: "vocab", front: "ontvangen", reading: "ontvangen", meaning: "to receive", example: { jp: "Gisteren ontving ik een bericht van de gemeente.", en: "Yesterday I received a message from the council." }, accept: ["get (formal)", "be given", "welcome (guests)"], drill: { jp: "Wij ontvangen veel vragen", en: "We receive a lot of questions" }, hint: "ont-FAHNG-uh. ontvangen – ontving/ontvingen – heeft ontvangen: built on vangen, and like every ont- verb it takes no ge-. A more formal krijgen; also to welcome guests: gasten ontvangen." },
        { id: "nl-u39l4-bewegen", type: "vocab", front: "bewegen", reading: "bewegen", meaning: "to move (your body)", example: { jp: "De vogel bewoog niet meer.", en: "The bird didn't move any more." }, accept: ["exercise", "move about", "move (body)"], drill: { jp: "Je moet elke dag bewegen", en: "You should move every day" }, hint: "buh-WAY-khuh, throaty g. bewegen – bewoog/bewogen – heeft bewogen: no ge- after be-. Moving your body or an object; moving house is verhuizen (unit 14). Je moet meer bewegen = you need more exercise." },
      ],
    },
  ],
};
