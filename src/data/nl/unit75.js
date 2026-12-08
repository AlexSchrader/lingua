// NL Unit 75 — Bewegen en handelen ("Moving and acting") — B1
// Slot u75, coverage strand (coverage-b1-2). Physical action verbs measured as
// missing after A2: lift, push, pull, throw, hide, follow, climb, run. A1/A2 own
// springen, vangen, vallen, slaan, lopen, hardlopen (used freely). Fill within the
// theme: dragging, holding on and letting go, kicking, waving, crawling, slipping,
// tripping, colliding, chasing, escaping, diving and ducking.
// Deviation: none. All verbs headworded as bare infinitives; separable drills
// keep the infinitive whole (after a modal / at the end of a clause).
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT75 = {
  id: "nl-u75",
  lang: "nl",
  title: "Bewegen en handelen",
  order: 75,
  stage: "b1",
  lessons: [
    {
      id: "nl-u75l1",
      unit: 75,
      lesson: 1,
      title: "Lifting, pushing and pulling",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Describe moving something heavy: lifting, pushing, pulling, dragging, holding on and letting go.",
      items: [
        { id: "nl-u75l1-tillen", type: "vocab", front: "tillen", reading: "tillen", meaning: "to lift", example: { jp: "De doos is zo zwaar dat ik hem niet alleen kan tillen.", en: "The box is so heavy that I can't lift it on my own." }, accept: ["lift", "lift up", "raise", "heave"], drill: { jp: "Kun jij deze koffer tillen", en: "Can you lift this suitcase" }, hint: "TIL-luh, short i. Regular: ik til, hij tilt — past tilde, perfect heeft getild. Optillen = to lift up; zwaar tillen = to lift heavy things (bad for your back)." },
        { id: "nl-u75l1-duwen", type: "vocab", front: "duwen", reading: "duwen", meaning: "to push", example: { jp: "Omdat de auto kapot was, hebben we hem samen naar de kant van de weg geduwd.", en: "Because the car had broken down, we pushed it to the side of the road together." }, accept: ["push", "shove", "push forward", "give a push"], drill: { jp: "Niet duwen in de rij", en: "No pushing in the queue" }, hint: "DUU-wuh — the Dutch u (round your lips and say ee) plus a soft w. Regular: ik duw, hij duwt — past duwde, perfect heeft geduwd. On shop doors: DUWEN = push, TREKKEN = pull." },
        { id: "nl-u75l1-trekken", type: "vocab", front: "trekken", reading: "trekken", meaning: "to pull", example: { jp: "Als je aan dit touw trekt, gaat het licht aan.", en: "If you pull this cord, the light comes on." }, accept: ["pull", "tug", "yank", "draw"], drill: { jp: "Hij bleef aan mijn arm trekken", en: "He kept pulling at my arm" }, hint: "TREK-kuh. Irregular: ik trek, hij trekt — past trok/trokken, perfect heeft getrokken. Also 'to travel around': door Europa trekken. Aantrekken (u15, to put on) is a separate verb." },
        { id: "nl-u75l1-slepen", type: "vocab", front: "slepen", reading: "slepen", meaning: "to drag", example: { jp: "De koffer was te zwaar om te dragen, dus heb ik hem naar het station gesleept.", en: "The suitcase was too heavy to carry, so I dragged it to the station." }, accept: ["drag", "haul", "tow", "lug"], drill: { jp: "Wij slepen de boot naar het water", en: "We drag the boat to the water" }, hint: "SLAY-puh, long ee. Regular: ik sleep, hij sleept — past sleepte, perfect heeft gesleept. Een auto wegslepen = to tow a car away — the gemeente does it to badly parked cars." },
        { id: "nl-u75l1-vasthouden", type: "vocab", front: "vasthouden", reading: "vasthouden", meaning: "to hold (on to)", example: { jp: "Kun je even de ladder vasthouden terwijl ik naar boven klim?", en: "Could you hold the ladder for a moment while I climb up?" }, accept: ["hold", "hold on to", "grip", "keep hold of"], drill: { jp: "Je moet de hond goed vasthouden", en: "You have to hold the dog tightly" }, hint: "VAST-how-duh, ou = ow. Separable: ik houd het vast — past hield vast, perfect heeft vastgehouden. Vast (firm) + houden. Houd je vast! = hold on tight!" },
        { id: "nl-u75l1-loslaten", type: "vocab", front: "loslaten", reading: "loslaten", meaning: "to let go (of)", example: { jp: "Toen Emma het touw losliet, vloog de ballon de lucht in.", en: "When Emma let go of the string, the balloon flew up into the sky." }, accept: ["let go", "release", "let go of", "loosen your grip"], drill: { jp: "Je mag het touw niet loslaten", en: "You mustn't let go of the rope" }, hint: "LOS-laa-tuh. Separable and irregular like laten: ik laat los — past liet los, perfect heeft losgelaten. Figurative too: iets loslaten = to let something go, stop dwelling on it." },
      ],
    },
    {
      id: "nl-u75l2",
      unit: 75,
      lesson: 2,
      title: "Throwing, kicking, turning and shaking",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Describe a game in the park: throwing and kicking, hitting a target, waving, turning and shaking.",
      items: [
        { id: "nl-u75l2-gooien", type: "vocab", front: "gooien", reading: "gooien", meaning: "to throw", example: { jp: "Wil je de bal naar mij gooien, zodat ik hem kan vangen?", en: "Will you throw the ball to me so I can catch it?" }, accept: ["throw", "toss", "chuck", "fling"], drill: { jp: "Je mag geen afval op straat gooien", en: "You mustn't throw litter in the street" }, hint: "KHOY-uh — throat g, and ooi sounds like 'oy'. Regular: ik gooi, hij gooit — past gooide, perfect heeft gegooid. Weggooien = to throw away." },
        { id: "nl-u75l2-raken", type: "vocab", front: "raken", reading: "raken", meaning: "to hit (a target)", example: { jp: "De bal raakte het raam, maar gelukkig is het niet kapot.", en: "The ball hit the window, but luckily it isn't broken." }, accept: ["hit", "strike", "touch", "affect (move)"], drill: { jp: "Ik wil je niet raken", en: "I don't want to hit you" }, hint: "RAA-kuh, long aa. Regular: ik raak, hij raakt — past raakte, perfect heeft geraakt. Slaan (u39) is hitting on purpose; raken is making contact, even by accident. Also 'to move' emotionally: dat raakt me." },
        { id: "nl-u75l2-schoppen", type: "vocab", front: "schoppen", reading: "schoppen", meaning: "to kick", example: { jp: "Toen hij het nieuws hoorde, schopte hij boos tegen de deur.", en: "When he heard the news, he angrily kicked the door." }, accept: ["kick", "boot", "give a kick", "kick at"], drill: { jp: "Je mag andere kinderen niet schoppen", en: "You mustn't kick other children" }, hint: "SKHOP-puh, sch = s + throat sound. Regular: ik schop, hij schopt — past schopte, perfect heeft geschopt. Kicking a ball is usually trappen; schoppen is kicking at someone or something. De schop = spade." },
        { id: "nl-u75l2-zwaaien", type: "vocab", front: "zwaaien", reading: "zwaaien", meaning: "to wave (your hand)", example: { jp: "Toen de trein vertrok, stond oma op het perron naar ons te zwaaien.", en: "When the train left, grandma stood on the platform waving at us." }, accept: ["wave", "wave at", "wave goodbye", "swing"], drill: { jp: "De kinderen zwaaien naar de boot", en: "The children wave at the boat" }, hint: "ZWAAI-uh — aai is a long a gliding into ee, like 'eye' stretched. Regular: ik zwaai, hij zwaait — past zwaaide, perfect heeft gezwaaid. Naar iemand zwaaien = to wave at someone." },
        { id: "nl-u75l2-draaien", type: "vocab", front: "draaien", reading: "draaien", meaning: "to turn (rotate)", example: { jp: "Als je de sleutel twee keer naar rechts draait, gaat de deur open.", en: "If you turn the key twice to the right, the door opens." }, accept: ["turn", "rotate", "spin", "twist"], drill: { jp: "De molens draaien vandaag niet", en: "The windmills aren't turning today" }, hint: "DRAAI-uh. Regular: ik draai, hij draait — past draaide, perfect heeft gedraaid. Also of music and films: muziek draaien = to play music; welke film draait er? = what's on? Zich omdraaien = to turn round." },
        { id: "nl-u75l2-schudden", type: "vocab", front: "schudden", reading: "schudden", meaning: "to shake", example: { jp: "Je moet de fles goed schudden voordat je ervan drinkt.", en: "You have to shake the bottle well before you drink from it." }, accept: ["shake", "shake up", "rattle", "jolt"], drill: { jp: "Wij schudden elkaar de hand", en: "We shake hands" }, hint: "SKHUD-duh. Regular: ik schud, hij schudt — past schudde, perfect heeft geschud. Iemand de hand schudden = to shake someone's hand; nee schudden = to shake your head." },
      ],
    },
    {
      id: "nl-u75l3",
      unit: 75,
      lesson: 3,
      title: "Running, climbing, slipping and crashing",
      cefr: "B1",
      dominantMode: "recognize",
      canDo: "Tell what happened when someone ran, climbed, crawled, slipped, tripped or crashed into something.",
      items: [
        { id: "nl-u75l3-rennen", type: "vocab", front: "rennen", reading: "rennen", meaning: "to run (fast, dash)", example: { jp: "Ik moest rennen, want de bus stond al bij de halte.", en: "I had to run, because the bus was already at the stop." }, accept: ["run", "race", "dash", "sprint"], drill: { jp: "De kinderen rennen naar buiten", en: "The children run outside" }, hint: "REN-nuh. ik ren, hij rent — past rende/renden, perfect heeft/is gerend. Rennen is running fast or in a hurry; hardlopen (u44) is running as a sport, and lopen (u7) usually means to walk." },
        { id: "nl-u75l3-klimmen", type: "vocab", front: "klimmen", reading: "klimmen", meaning: "to climb", example: { jp: "De kat is in de boom geklommen en durft nu niet meer naar beneden.", en: "The cat has climbed the tree and now doesn't dare come down." }, accept: ["climb", "clamber", "climb up", "go climbing"], drill: { jp: "Kinderen klimmen graag in bomen", en: "Children love climbing trees" }, hint: "KLIM-muh. Irregular: ik klim, hij klimt — past klom/klommen, perfect heeft/is geklommen (is with a direction). Het klimmen = climbing as a sport; de klimmuur = the climbing wall." },
        { id: "nl-u75l3-kruipen", type: "vocab", front: "kruipen", reading: "kruipen", meaning: "to crawl", example: { jp: "Onze dochter kan nog niet lopen, maar ze kruipt al door de hele kamer.", en: "Our daughter can't walk yet, but she already crawls all over the room." }, accept: ["crawl", "creep", "crawl along", "go on all fours"], drill: { jp: "Het kind leert nu kruipen", en: "The child is learning to crawl now" }, hint: "KRUI-puh, ui as in huis. Irregular: ik kruip, hij kruipt — past kroop/kropen, perfect heeft/is gekropen. Also of slow traffic and slow time: de tijd kruipt." },
        { id: "nl-u75l3-uitglijden", type: "vocab", front: "uitglijden", reading: "uitglijden", meaning: "to slip (and fall)", example: { jp: "Omdat het had gevroren, ben ik op weg naar mijn werk uitgegleden.", en: "Because it had been freezing, I slipped on my way to work." }, accept: ["slip", "slip over", "skid", "lose your footing"], drill: { jp: "Ik wil niet op het ijs uitglijden", en: "I don't want to slip on the ice" }, hint: "UIT-khlay-duh. Separable and irregular: ik glijd uit — past gleed uit, perfect is uitgegleden (zijn!). Glijden alone = to glide or slide; de glijbaan = the playground slide." },
        { id: "nl-u75l3-struikelen", type: "vocab", front: "struikelen", reading: "struikelen", meaning: "to trip (stumble)", example: { jp: "Hij struikelde over een tas die midden op de vloer stond.", en: "He tripped over a bag that was standing in the middle of the floor." }, accept: ["trip", "stumble", "trip over", "stumble over"], drill: { jp: "Ik ben bang om te struikelen", en: "I'm afraid of tripping" }, hint: "STRUI-kuh-luh, ui as in huis. Regular: ik struikel, hij struikelt — past struikelde, perfect is gestruikeld (zijn). Over iets struikelen = to trip over something." },
        { id: "nl-u75l3-botsen", type: "vocab", front: "botsen", reading: "botsen", meaning: "to collide (crash into)", example: { jp: "Twee fietsers zijn tegen elkaar gebotst, maar gelukkig is niemand gewond.", en: "Two cyclists crashed into each other, but luckily nobody is hurt." }, accept: ["collide", "crash", "bump into", "crash into"], drill: { jp: "Wij botsen bijna tegen elkaar", en: "We almost bump into each other" }, hint: "BOT-suh. Regular: ik bots, hij botst — past botste, perfect is gebotst. Tegen iets botsen = to crash into something; de botsing = the collision. Ideas botsen too: they clash." },
      ],
    },
    {
      id: "nl-u75l4",
      unit: 75,
      lesson: 4,
      title: "Hiding, chasing and getting away",
      cefr: "B1",
      dominantMode: "produce",
      canDo: "Tell a chase story: hiding something, following and chasing, ducking, diving and escaping.",
      items: [
        { id: "nl-u75l4-verstoppen", type: "vocab", front: "verstoppen", reading: "verstoppen", meaning: "to hide (something)", example: { jp: "Mijn vader verstopt de cadeaus altijd op zolder, zodat wij ze niet kunnen vinden.", en: "My father always hides the presents in the attic, so that we can't find them." }, accept: ["hide", "conceal", "stash", "hide away"], drill: { jp: "Waar ga jij je verstoppen", en: "Where are you going to hide" }, hint: "ver-STOP-puh. Regular, no ge-: ik verstop, past verstopte, perfect heeft verstopt. Zich verstoppen = to hide yourself; verstoppertje spelen = to play hide-and-seek. Een verstopte neus = a blocked nose." },
        { id: "nl-u75l4-volgen", type: "vocab", front: "volgen", reading: "volgen", meaning: "to follow", example: { jp: "Als je deze weg volgt, kom je na tien minuten bij het station.", en: "If you follow this road, you'll reach the station after ten minutes." }, accept: ["follow", "go after", "come after", "keep up with"], drill: { jp: "Ik kan je niet meer volgen", en: "I can't follow you any more" }, hint: "VOL-khuh, throat g. Regular: ik volg, hij volgt — past volgde, perfect heeft/is gevolgd. Also 'to understand' (ik kan je niet volgen) and 'to take a course' (een cursus volgen). Volgende (u28) comes from it." },
        { id: "nl-u75l4-achtervolgen", type: "vocab", front: "achtervolgen", reading: "achtervolgen", meaning: "to chase (pursue)", example: { jp: "De hond achtervolgde de kat tot die in een boom klom.", en: "The dog chased the cat until it climbed a tree." }, accept: ["chase", "pursue", "run after", "hunt down"], drill: { jp: "De politie gaat de auto achtervolgen", en: "The police are going to chase the car" }, hint: "akh-ter-VOL-khuh. NOT separable, so the stress is on volgen and there is no ge-: ik achtervolg, past achtervolgde, perfect heeft achtervolgd. Achter (behind) + volgen; de achtervolging = the chase." },
        { id: "nl-u75l4-ontsnappen", type: "vocab", front: "ontsnappen", reading: "ontsnappen", meaning: "to escape", example: { jp: "Omdat de deur niet dicht was, is ons konijn ontsnapt.", en: "Because the door wasn't shut, our rabbit escaped." }, accept: ["escape", "get away", "break free", "flee"], drill: { jp: "Niemand kan uit deze kamer ontsnappen", en: "Nobody can escape from this room" }, hint: "ont-SNAP-puh. Not separable, no ge-: ik ontsnap, past ontsnapte, perfect is ontsnapt (zijn). Aan iets ontsnappen = to escape from something; de ontsnapping = the escape." },
        { id: "nl-u75l4-duiken", type: "vocab", front: "duiken", reading: "duiken", meaning: "to dive", example: { jp: "Hij dook van de brug in de gracht, hoewel dat verboden is.", en: "He dived off the bridge into the canal, although that's forbidden." }, accept: ["dive", "plunge", "go diving", "dive in"], drill: { jp: "Ik durf niet in het water te duiken", en: "I don't dare dive into the water" }, hint: "DUI-kuh, ui as in huis. Irregular: ik duik, hij duikt — past dook/doken, perfect heeft/is gedoken. Also of hiding fast: onder de tafel duiken; and of scuba diving." },
        { id: "nl-u75l4-bukken", type: "vocab", front: "bukken", reading: "bukken", meaning: "to duck (bend down)", example: { jp: "Ik moest bukken, anders had de bal mijn hoofd geraakt.", en: "I had to duck, otherwise the ball would have hit my head." }, accept: ["duck", "bend down", "stoop", "crouch"], drill: { jp: "Je moet bukken bij deze deur", en: "You have to duck at this door" }, hint: "BUK-kuh, the short u of 'fur'. Regular: ik buk, hij bukt — past bukte, perfect heeft gebukt. Zich bukken is also correct. Not the bird: a duck is de eend (u26)." },
      ],
    },
  ],
};
