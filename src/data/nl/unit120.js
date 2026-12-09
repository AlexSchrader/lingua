// NL Unit 120 — Bezit en consumptie ("Ownership and consumption") — B2
// Slot u120 (coverage-b2-10), RETHEMED from cooking (already carded in u41) per the
// B2 allocation. Buying, owning, luxury and status, and thrift and second-hand.
// Already carded and used freely: verspillen, de garantie, ruilen, de eigenaar,
// lenen, het merk, de reclame, de aanbieding, de korting, duur, goedkoop, sparen,
// het afval, duurzaam, de koopkracht. de schaarste (u101) and overbodig (u124)
// belong to other slots and are not carded here.
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT120 = {
  id: "nl-u120",
  lang: "nl",
  title: "Bezit en consumptie",
  order: 120,
  stage: "b2",
  lessons: [
    {
      id: "nl-u120l1",
      unit: 120,
      lesson: 1,
      title: "Consumers, purchases and bargains",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Talk about buying: a considered purchase, an impulse buy, a bargain or the sales.",
      items: [
        { id: "nl-u120l1-consument", type: "vocab", front: "de consument", reading: "deconsument", meaning: "consumer", example: { jp: "De consument kiest steeds vaker voor tweedehands kleding, ook al is nieuwe kleding soms goedkoper.", en: "Consumers are choosing second-hand clothes more and more often, even though new clothes are sometimes cheaper." }, accept: ["buyer", "end user", "shopper"], drill: { jp: "De consument wil lagere prijzen", en: "The consumer wants lower prices" }, hint: "kon-su-MENT, Dutch u. A de-word; plural consumenten. De Consumentenbond is the Dutch consumers' association that tests products." },
        { id: "nl-u120l1-aanschaf", type: "vocab", front: "de aanschaf", reading: "deaanschaf", meaning: "purchase (acquisition)", example: { jp: "De aanschaf van een elektrische auto is duur, maar daarna betaal je veel minder voor energie.", en: "Buying an electric car is expensive, but after that you pay much less for energy." }, accept: ["purchase", "acquisition", "outlay"], drill: { jp: "De aanschaf van een auto kost veel geld", en: "Buying a car costs a lot of money" }, hint: "AAN-skhaf. A de-word; the plural is rare. A slightly formal word for a bigger, considered purchase: de aanschaf van een auto. The everyday word for something you bought is de aankoop." },
        { id: "nl-u120l1-aanschaffen", type: "vocab", front: "aanschaffen", reading: "aanschaffen", meaning: "to acquire (buy)", example: { jp: "Voordat je een dure fiets aanschaft, kun je er beter eerst een lenen om te zien of je hem echt gebruikt.", en: "Before you buy an expensive bike, you'd better borrow one first to see whether you really use it." }, accept: ["acquire", "procure", "invest in"], drill: { jp: "We willen een nieuwe bank aanschaffen", en: "We want to buy a new sofa" }, hint: "AAN-skhaf-fuh. Separable: we schaffen een auto aan, hebben een auto aangeschaft. More formal than kopen; used for bigger, considered purchases." },
        { id: "nl-u120l1-impulsaankoop", type: "vocab", front: "de impulsaankoop", reading: "deimpulsaankoop", meaning: "impulse buy", example: { jp: "Die dure jas was echt een impulsaankoop, en eigenlijk heb ik hem nog nooit gedragen.", en: "That expensive coat was really an impulse buy, and actually I've never worn it." }, accept: ["impulse purchase", "spur-of-the-moment buy", "unplanned purchase"], drill: { jp: "De impulsaankoop was een vergissing", en: "The impulse buy was a mistake" }, hint: "im-PULS-aan-koap. A de-word; plural impulsaankopen. De impuls + de aankoop. Supermarkets put sweets by the checkout for exactly this." },
        { id: "nl-u120l1-koopje", type: "vocab", front: "het koopje", reading: "hetkoopje", meaning: "bargain", example: { jp: "Voor twintig euro is die tafel echt een koopje, want nieuw kost hij minstens honderd.", en: "For twenty euros that table is a real bargain, because new it costs at least a hundred." }, accept: ["good deal", "snip", "good buy"], drill: { jp: "Het koopje bleek toch kapot te zijn", en: "The bargain turned out to be broken after all" }, hint: "KOAP-yuh. A het-word — a diminutive that has become its own word; plural koopjes. Op koopjesjacht = bargain hunting. Ironic: dat was geen koopje = that cost a fortune." },
        { id: "nl-u120l1-uitverkoop", type: "vocab", front: "de uitverkoop", reading: "deuitverkoop", meaning: "sale (clearance)", example: { jp: "In de uitverkoop kopen mensen vaak dingen die ze niet nodig hebben, alleen omdat ze in de aanbieding zijn.", en: "In the sales people often buy things they don't need, just because they're on offer." }, accept: ["sales", "clearance sale", "end-of-season sale"], drill: { jp: "De uitverkoop begint na de feestdagen", en: "The sale starts after the holidays" }, hint: "UIT-fer-koap. A de-word; plural uitverkopen. Mostly in January and July. Careful: uitverkocht means sold out — a different idea." },
      ],
    },
    {
      id: "nl-u120l2",
      unit: 120,
      lesson: 2,
      title: "What you own",
      cefr: "B2",
      dominantMode: "recognize",
      canDo: "Talk about what people own: possessions, property, stuff, a collection, and lending things out.",
      items: [
        { id: "nl-u120l2-bezit", type: "vocab", front: "het bezit", reading: "hetbezit", meaning: "possession (holdings)", example: { jp: "Bij de brand verloren ze hun hele bezit, en ze moesten met niets opnieuw beginnen.", en: "In the fire they lost everything they owned, and they had to start again with nothing." }, accept: ["possession", "possessions", "holdings", "assets"], drill: { jp: "Alles is in het bezit van de bank", en: "Everything is owned by the bank" }, hint: "buh-ZIT. A het-word; the plural is the separate word bezittingen. In het bezit van = in possession of, owned by. Bezitten is the verb." },
        { id: "nl-u120l2-bezitten", type: "vocab", front: "bezitten", reading: "bezitten", meaning: "to own (possess)", example: { jp: "Hij bezit drie huizen in Amsterdam, maar zelf woont hij in een kleine flat.", en: "He owns three houses in Amsterdam, but he himself lives in a small flat." }, accept: ["own", "possess", "be the owner of"], drill: { jp: "Ze bezitten geen eigen auto", en: "They don't own a car of their own" }, hint: "buh-ZIT-tuh. Irregular: bezat, bezaten — perfect heeft bezeten. Literally 'to sit on' (be- + zitten). More formal than hebben." },
        { id: "nl-u120l2-eigendom", type: "vocab", front: "het eigendom", reading: "heteigendom", meaning: "property (ownership)", example: { jp: "Het land is eigendom van de gemeente, dus je mag er zonder toestemming niets bouwen.", en: "The land is the property of the council, so you aren't allowed to build anything on it without permission." }, accept: ["property", "ownership", "title (legal)"], drill: { jp: "Het eigendom gaat naar haar kinderen", en: "The property goes to her children" }, hint: "AY-khuh-dom. A het-word; plural eigendommen. Eigen (own) + -dom. A legal word: het huis is mijn eigendom. Intellectueel eigendom = intellectual property." },
        { id: "nl-u120l2-spullen", type: "vocab", front: "de spullen", reading: "despullen", meaning: "stuff (belongings)", example: { jp: "Toen we gingen verhuizen, merkten we pas hoeveel spullen we hadden die we nooit gebruikten.", en: "When we were moving house, we only then noticed how much stuff we had that we never used." }, accept: ["stuff", "belongings", "gear"], drill: { jp: "Waar zijn de spullen van de kinderen", en: "Where are the children's things" }, hint: "SPUL-luh. Used in the plural, so de spullen. The singular het spul means stuff or substance: wat is dit voor spul? Pak je spullen = pack your things." },
        { id: "nl-u120l2-verzameling", type: "vocab", front: "de verzameling", reading: "deverzameling", meaning: "collection", example: { jp: "Mijn oom heeft een enorme verzameling oude munten, en hij weet van elke munt uit welk land die komt.", en: "My uncle has a huge collection of old coins, and he knows which country every coin comes from." }, accept: ["set (collection)", "hoard", "array"], drill: { jp: "De verzameling staat nu in het museum", en: "The collection is now in the museum" }, hint: "fer-ZAA-muh-ling. A de-word; plural verzamelingen. Verzamelen = to collect. Een verzameling postzegels = a stamp collection." },
        { id: "nl-u120l2-uitlenen", type: "vocab", front: "uitlenen", reading: "uitlenen", meaning: "to lend (out)", example: { jp: "Ik wil mijn boeken best uitlenen, maar ik krijg ze bijna nooit terug.", en: "I don't mind lending my books out, but I almost never get them back." }, accept: ["lend out", "loan out", "lend"], drill: { jp: "Wil je je fiets aan mij uitlenen", en: "Will you lend me your bike" }, hint: "UIT-lay-nuh. Separable: ik leen mijn fiets uit, heb hem uitgeleend. Lenen alone can mean borrow or lend; uitlenen is clearly lend." },
      ],
    },
    {
      id: "nl-u120l3",
      unit: 120,
      lesson: 3,
      title: "Luxury, status and needs",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Discuss luxury and status, and tell a real need from a want created by advertising.",
      items: [
        { id: "nl-u120l3-luxe", type: "vocab", front: "de luxe", reading: "deluxe", meaning: "luxury", example: { jp: "Twee auto's voor één gezin is voor veel mensen een luxe die ze niet kunnen betalen.", en: "Two cars for one family is a luxury many people can't afford." }, accept: ["extravagance", "indulgence", "luxuriousness"], drill: { jp: "Ik mis de luxe van thuis", en: "I miss the luxury of home" }, hint: "LUK-suh. A de-word, no plural. Also used like an adjective: een luxe hotel. Een luxeprobleem = a first-world problem." },
        { id: "nl-u120l3-statussymbool", type: "vocab", front: "het statussymbool", reading: "hetstatussymbool", meaning: "status symbol", example: { jp: "Vroeger was een eigen auto een statussymbool, maar in de stad kiezen veel jonge mensen nu liever voor de fiets.", en: "A car of your own used to be a status symbol, but in the city many young people now prefer the bike." }, accept: ["sign of status", "prestige item", "symbol of status"], drill: { jp: "Het statussymbool van nu is een telefoon", en: "Today's status symbol is a phone" }, hint: "STAA-tus-sim-boal. A het-word; plural statussymbolen. De status + het symbool. In Nederland a big car impresses less than in many countries." },
        { id: "nl-u120l3-materialistisch", type: "vocab", front: "materialistisch", reading: "materialistisch", meaning: "materialistic", example: { jp: "Mensen zeggen vaak dat jonge mensen materialistisch zijn, maar uit onderzoek blijkt dat ze vooral geld uitgeven aan ervaringen.", en: "People often say young people are materialistic, but research shows they mainly spend money on experiences." }, accept: ["acquisitive", "money-minded", "consumerist"], drill: { jp: "Mijn buren zijn erg materialistisch", en: "My neighbors are very materialistic" }, hint: "maa-tay-ree-yaa-LIS-tees — final -isch is said -ees. -e form: materialistische. Het materialisme. The opposite of the sober, nuchter ideal." },
        { id: "nl-u120l3-prijzig", type: "vocab", front: "prijzig", reading: "prijzig", meaning: "pricey", example: { jp: "Het restaurant is wat prijzig, maar het eten is zo goed dat we er toch elk jaar naartoe gaan.", en: "The restaurant is a bit pricey, but the food is so good that we still go every year." }, accept: ["costly", "steep (price)", "on the expensive side"], drill: { jp: "Die winkel is best prijzig", en: "That shop is quite pricey" }, hint: "PRAY-zikh, ij = 'ay'. -e form: prijzige. De prijs + -ig. Softer than duur: prijzig = rather pricey." },
        { id: "nl-u120l3-degelijk", type: "vocab", front: "degelijk", reading: "degelijk", meaning: "solid (well-made)", example: { jp: "Deze schoenen zijn niet mooi, maar wel degelijk, dus ik draag ze zeker nog tien jaar.", en: "These shoes aren't pretty, but they're well made, so I'll certainly wear them for another ten years." }, accept: ["sturdy", "well-made", "solid"], drill: { jp: "Dat merk is erg degelijk", en: "That brand is very solid" }, hint: "DAY-khuh-luk. -e form: degelijke. Typical Dutch praise for a product: niet mooi, wel degelijk. Wel degelijk also means 'definitely, really': het is wel degelijk waar." },
        { id: "nl-u120l3-behoefte", type: "vocab", front: "de behoefte", reading: "debehoefte", meaning: "need (requirement)", example: { jp: "Door reclame krijg je behoefte aan dingen die je eerst helemaal niet nodig had.", en: "Advertising makes you feel a need for things you didn't need at all before." }, accept: ["need", "craving", "urge"], drill: { jp: "De behoefte aan rust is groot", en: "The need for peace and quiet is great" }, hint: "buh-HOOF-tuh, oe = oo. A de-word; plural behoeften or behoeftes. Behoefte hebben aan = to need, to feel like: ik heb behoefte aan rust." },
      ],
    },
    {
      id: "nl-u120l4",
      unit: 120,
      lesson: 4,
      title: "Second-hand, waste and thrift",
      cefr: "B2",
      dominantMode: "produce",
      canDo: "Argue for consuming less: buying second-hand, wasting less and being thrifty.",
      items: [
        { id: "nl-u120l4-tweedehands", type: "vocab", front: "tweedehands", reading: "tweedehands", meaning: "second-hand", example: { jp: "Bijna al mijn kleding is tweedehands, en ik vind dat die meer karakter heeft dan nieuwe kleding.", en: "Almost all my clothes are second-hand, and I think they have more character than new clothes." }, accept: ["used", "pre-owned", "secondhand"], drill: { jp: "Deze fiets is tweedehands", en: "This bike is second-hand" }, hint: "TVAY-duh-hants, final d = t. Never takes -e: een tweedehands fiets, de tweedehands auto. Marktplaats is the big Dutch website for tweedehands spullen." },
        { id: "nl-u120l4-kringloopwinkel", type: "vocab", front: "de kringloopwinkel", reading: "dekringloopwinkel", meaning: "thrift shop (second-hand store)", example: { jp: "Wat je niet meer nodig hebt, kun je naar de kringloopwinkel brengen, zodat iemand anders er weer blij mee is.", en: "What you don't need any more you can take to the thrift shop, so that someone else can be happy with it." }, accept: ["thrift store", "charity shop", "second-hand shop"], drill: { jp: "De kringloopwinkel heeft mooie oude borden", en: "The thrift shop has lovely old plates" }, hint: "KRING-loap-win-kul. A de-word; plural kringloopwinkels. De kringloop (the cycle) + de winkel. Donated furniture, books and clothes, resold cheaply — almost every Dutch town has one." },
        { id: "nl-u120l4-verspilling", type: "vocab", front: "de verspilling", reading: "deverspilling", meaning: "waste (wastefulness)", example: { jp: "Elk jaar gooien we veel eten weg, en die verspilling is slecht voor het milieu en voor je portemonnee.", en: "Every year we throw away a lot of food, and that waste is bad for the environment and for your wallet." }, accept: ["wastefulness", "squandering", "wasting"], drill: { jp: "De verspilling van eten moet stoppen", en: "The waste of food has to stop" }, hint: "fer-SPIL-ling. A de-word; plural verspillingen. Verspillen = to waste. Voedselverspilling = food waste. The everyday cry is zonde! = what a waste!" },
        { id: "nl-u120l4-weggooien", type: "vocab", front: "weggooien", reading: "weggooien", meaning: "to throw away", example: { jp: "Voordat je kapotte spullen weggooit, kun je kijken of ze nog te repareren zijn.", en: "Before you throw away broken things, you can check whether they can still be repaired." }, accept: ["throw out", "discard", "bin", "chuck out"], drill: { jp: "Je mag dat brood niet weggooien", en: "You mustn't throw that bread away" }, hint: "WEKH-khoy-uh. Separable: ik gooi het weg, heb het weggegooid. Weg (away) + gooien (to throw)." },
        { id: "nl-u120l4-zuinig", type: "vocab", front: "zuinig", reading: "zuinig", meaning: "thrifty (economical)", example: { jp: "Mijn oma was altijd erg zuinig: ze bewaarde alles en gooide nooit eten weg.", en: "My grandma was always very thrifty: she kept everything and never threw food away." }, accept: ["thrifty", "economical", "frugal", "sparing"], drill: { jp: "Deze auto is heel zuinig", en: "This car is very economical" }, hint: "ZUI-nikh, ui as in huis. -e form: zuinige. Positive, unlike gierig (stingy). Of machines too: een zuinige auto uses little fuel. Zuinig op = careful with." },
        { id: "nl-u120l4-consumptie", type: "vocab", front: "de consumptie", reading: "deconsumptie", meaning: "consumption", example: { jp: "Als we de consumptie van vlees verminderen, helpt dat het klimaat meer dan veel mensen denken.", en: "If we reduce meat consumption, it helps the climate more than many people think." }, accept: ["usage", "intake", "consuming"], drill: { jp: "De consumptie van energie daalt", en: "Energy consumption is falling" }, hint: "kon-SUMP-see. A de-word; plural consumpties. Also a drink or snack in a café: de prijs is inclusief één consumptie = includes one drink." },
      ],
    },
  ],
};
