// NL Unit 114 — Dieren en planten ("animals and plants") — B2
// Slot u114, coverage: beyond u26's farm and pet animals — kinds of animal (het
// zoogdier, het insect, het roofdier), animal bodies (de vleugel, de poot, de vacht),
// the parts of a plant (de struik, de tak, de stam, het zaad) and the wildlife of a
// Dutch garden, dune or forest (de vos, het hert, de kikker). de vogel and het blad
// (u26) and de wortel (u41, carrot — the plant root is a second sense of that one
// front) were already carded: used, not re-taught. Refills: het reptiel, de prooi,
// de poot, de veer, de snavel, de vacht, de plant, het zaad, broeden, de vos,
// het hert, de kikker, het onkruid, het roofdier.
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT114 = {
  id: "nl-u114",
  lang: "nl",
  title: "Dieren en planten",
  order: 114,
  stage: "b2",
  lessons: [
    {
      id: "nl-u114l1",
      unit: 114,
      lesson: 1,
      title: "Kinds of animal, hunters and prey",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Say what kind of animal something is — mammal, insect, reptile, predator — and talk about hunting and prey.",
      items: [
        { id: "nl-u114l1-zoogdier", type: "vocab", front: "het zoogdier", reading: "hetzoogdier", meaning: "mammal", example: { jp: "De mens is ook een zoogdier: net als een koe of een hond drinken onze baby's melk bij hun moeder.", en: "Humans are mammals too: just like a cow or a dog, our babies drink milk from their mother." }, accept: ["mammals", "mammalian animal", "warm-blooded animal"], drill: { jp: "Het zoogdier sliep de hele winter", en: "The mammal slept all winter" }, hint: "ZOHKH-dier (zogen = to suckle + het dier). Plural zoogdieren. A het-word, like het dier." },
        { id: "nl-u114l1-insect", type: "vocab", front: "het insect", reading: "hetinsect", meaning: "insect", example: { jp: "Zonder insecten kunnen veel bloemen niet bestaan, en daarom is hun afname een groot probleem.", en: "Without insects many flowers cannot exist, and that is why their decline is a big problem." }, accept: ["bug", "insects", "creepy-crawly"], drill: { jp: "Het insect zit op het raam", en: "The insect is on the window" }, hint: "in-SEKT, stress at the end. Plural insecten. Six legs — so a spider (de spin) is not one. The insect hotel (het insectenhotel) is a fixture of Dutch gardens." },
        { id: "nl-u114l1-reptiel", type: "vocab", front: "het reptiel", reading: "hetreptiel", meaning: "reptile", example: { jp: "Reptielen hebben de zon nodig om warm te worden, dus in de winter bewegen ze bijna niet.", en: "Reptiles need the sun to get warm, so in winter they hardly move." }, accept: ["reptiles", "cold-blooded animal", "reptilian"], drill: { jp: "Het reptiel ligt in de zon", en: "The reptile is lying in the sun" }, hint: "rep-TEEL, stress at the end. Plural reptielen. Snakes (de slang), lizards (de hagedis), turtles and crocodiles." },
        { id: "nl-u114l1-roofdier", type: "vocab", front: "het roofdier", reading: "hetroofdier", meaning: "predator (beast of prey)", example: { jp: "De vos is een roofdier dat vooral in de nacht jaagt, dus de boer moet zijn kippen goed beschermen.", en: "The fox is a predator that hunts mainly at night, so the farmer has to protect his chickens well." }, accept: ["predator", "beast of prey", "carnivore"], drill: { jp: "Het roofdier wacht op zijn kans", en: "The predator waits for its chance" }, hint: "ROHF-dier (de roof = robbery + het dier). Plural roofdieren. A bird of prey is de roofvogel." },
        { id: "nl-u114l1-prooi", type: "vocab", front: "de prooi", reading: "deprooi", meaning: "prey", example: { jp: "De kat zit al lang stil bij het gat, want ze wacht tot haar prooi naar buiten komt.", en: "The cat has been sitting still by the hole for ages, because she's waiting for her prey to come out." }, accept: ["quarry", "prey animal", "hunted animal"], drill: { jp: "De prooi probeert te ontsnappen", en: "The prey tries to escape" }, hint: "PROY — oo + i, close to English \"ploy\" with an r. Plural prooien. Also figurative: een makkelijke prooi = an easy target." },
        { id: "nl-u114l1-jagen", type: "vocab", front: "jagen", reading: "jagen", meaning: "to hunt", example: { jp: "In Nederland mag je alleen jagen met een vergunning, en veel mensen vinden dat het helemaal verboden moet worden.", en: "In the Netherlands you may only hunt with a licence, and many people think it should be banned altogether." }, accept: ["hunt", "stalk", "go hunting", "pursue"], drill: { jp: "Katten jagen vooral in de nacht", en: "Cats hunt mainly at night" }, hint: "YAA-khen: jaagde (also joeg), heeft gejaagd. To hunt, and also to rush someone: jaag me niet zo! de jager = hunter; de jacht = the hunt." },
      ],
    },
    {
      id: "nl-u114l2",
      unit: 114,
      lesson: 2,
      title: "Wings, tails, paws and fur",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Describe an animal's body — its wings, tail, paws, feathers, beak or fur — and say what is wrong when it is hurt.",
      items: [
        { id: "nl-u114l2-vleugel", type: "vocab", front: "de vleugel", reading: "devleugel", meaning: "wing", example: { jp: "De vogel had een gebroken vleugel, dus hij kon niet meer vliegen en de kat ving hem bijna.", en: "The bird had a broken wing, so it couldn't fly any more and the cat almost caught it." }, accept: ["wings", "wing (of a bird)", "pinion"], drill: { jp: "De vleugel van de vlinder is blauw", en: "The butterfly's wing is blue" }, hint: "VLEU-khel, eu as in leuk. Plural vleugels. Also the wing of a building or a political party, and a grand piano: zij speelt op een vleugel." },
        { id: "nl-u114l2-staart", type: "vocab", front: "de staart", reading: "destaart", meaning: "tail", example: { jp: "De kat lag op de bank en bewoog alleen haar staart, en dat betekent meestal dat ze geïrriteerd is.", en: "The cat lay on the sofa moving only her tail, and that usually means she's irritated." }, accept: ["tails", "tail (animal)", "tail end"], drill: { jp: "De staart van de kat is lang", en: "The cat's tail is long" }, hint: "STAART. Plural staarten. Also a ponytail (een staart in je haar) and the tail end of a queue or a storm. A happy dog wags its tail: hij kwispelt." },
        { id: "nl-u114l2-poot", type: "vocab", front: "de poot", reading: "depoot", meaning: "paw (animal's leg)", example: { jp: "De hond wilde niet meer lopen, omdat er een stukje glas in zijn poot zat.", en: "The dog didn't want to walk any more, because there was a piece of glass in its paw." }, accept: ["paw", "paws", "animal's leg"], drill: { jp: "De poot van de tafel is kapot", en: "The table leg is broken" }, hint: "POHT. Plural poten. An animal's leg or paw, and the leg of a table or chair. Of a person it is rude or jokey: blijf met je poten van mijn eten af!" },
        { id: "nl-u114l2-veer", type: "vocab", front: "de veer", reading: "deveer", meaning: "feather", example: { jp: "In de lente vind je overal veren in het gras, omdat de vogels dan hun nest maken.", en: "In spring you find feathers everywhere in the grass, because that's when the birds build their nests." }, accept: ["feathers", "plume", "quill"], drill: { jp: "De veer van die vogel is blauw", en: "That bird's feather is blue" }, hint: "VAYR. Plural veren. A feather — and also a metal spring in a mattress or a clock. Zo licht als een veertje = as light as a feather." },
        { id: "nl-u114l2-snavel", type: "vocab", front: "de snavel", reading: "desnavel", meaning: "beak (bill)", example: { jp: "De eenden halen met hun snavel het brood uit het water, en de kinderen lachen erom.", en: "The ducks pick the bread out of the water with their beaks, and the children laugh at it." }, accept: ["beak", "beaks", "bird's bill"], drill: { jp: "De snavel van de eend is geel", en: "The duck's bill is yellow" }, hint: "SNAA-vel. Plural snavels. A bird's beak; said of a person it is jokey or rude: hou je snavel! = shut your trap." },
        { id: "nl-u114l2-vacht", type: "vocab", front: "de vacht", reading: "devacht", meaning: "fur (animal's coat)", example: { jp: "In de winter krijgt de hond een dikke vacht, dus hij heeft het nooit koud.", en: "In winter the dog grows a thick coat, so it is never cold." }, accept: ["fur", "pelt", "fleece"], drill: { jp: "De vacht van het schaap is zacht", en: "The sheep's fleece is soft" }, hint: "VAKHT, throaty ch. Plural vachten. The fur or fleece on a living animal; made into a garment it is het bont." },
      ],
    },
    {
      id: "nl-u114l3",
      unit: 114,
      lesson: 3,
      title: "Plants: from seed to blossom",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Name the parts of a plant or tree — bush, branch, trunk, seed — and say when something grows or blooms.",
      items: [
        { id: "nl-u114l3-plant", type: "vocab", front: "de plant", reading: "deplant", meaning: "plant", example: { jp: "Mijn planten gaan dood als ik op vakantie ben, dus de buren geven ze dan water.", en: "My plants die when I'm on holiday, so the neighbours water them then." }, accept: ["plants", "houseplant", "vegetation"], drill: { jp: "De plant staat in de zon", en: "The plant is in the sun" }, hint: "PLANT, short a. Plural planten. Also the verb planten = to plant. An industrial 'plant' is not a plant in Dutch but de fabriek." },
        { id: "nl-u114l3-struik", type: "vocab", front: "de struik", reading: "destruik", meaning: "bush (shrub)", example: { jp: "Achter de struiken in het park had een eend een nest gemaakt, en niemand had het gezien.", en: "Behind the bushes in the park a duck had made a nest, and nobody had noticed." }, accept: ["shrub", "bushes", "shrubbery"], drill: { jp: "De struik in de tuin bloeit", en: "The bush in the garden is in bloom" }, hint: "STRUYK, with the ui of huis. Plural struiken. Lower than a tree, with several stems; a hedge is de heg." },
        { id: "nl-u114l3-tak", type: "vocab", front: "de tak", reading: "detak", meaning: "branch (of a tree)", example: { jp: "Door de harde wind brak er een grote tak van de boom, en die viel precies op onze auto.", en: "In the strong wind a big branch broke off the tree, and it landed right on our car." }, accept: ["branch", "bough", "limb (tree)"], drill: { jp: "De vogel zit op de tak", en: "The bird is sitting on the branch" }, hint: "TAK, short a. Plural takken. Also a branch of a company, a science or a family: een tak van de familie." },
        { id: "nl-u114l3-stam", type: "vocab", front: "de stam", reading: "destam", meaning: "trunk (of a tree)", example: { jp: "Hoe dikker de stam, hoe ouder de boom meestal is, maar dat geldt niet voor elke soort.", en: "The thicker the trunk, the older the tree usually is, but that doesn't hold for every species." }, accept: ["trunk", "tree trunk", "stem (of a word)"], drill: { jp: "De stam van de boom is dik", en: "The trunk of the tree is thick" }, hint: "STAM, short a. Plural stammen. A tree trunk; also a tribe (een stam in het regenwoud) and the stem of a word — de stam van werken is werk." },
        { id: "nl-u114l3-zaad", type: "vocab", front: "het zaad", reading: "hetzaad", meaning: "seed", example: { jp: "In de lente doe ik zaad in kleine potjes, en na een paar weken zie je de eerste groene blaadjes.", en: "In spring I put seed in little pots, and after a few weeks you see the first green leaves." }, accept: ["seeds", "pip", "grain (seed)"], drill: { jp: "Het zaad heeft water nodig", en: "The seed needs water" }, hint: "ZAAT, final d = t. Plural zaden. A single small one is het zaadje; to sow is zaaien." },
        { id: "nl-u114l3-bloeien", type: "vocab", front: "bloeien", reading: "bloeien", meaning: "to bloom", example: { jp: "De boom in onze tuin bloeit maar een week per jaar, maar dan is hij helemaal wit.", en: "The tree in our garden only blooms for one week a year, but then it is completely white." }, accept: ["bloom", "blossom", "flourish", "be in flower"], drill: { jp: "De bloemen bloeien al vroeg dit jaar", en: "The flowers are blooming early this year" }, hint: "BLOO-yen: bloeide, heeft gebloeid. To bloom; figuratively to flourish: de economie bloeit. de bloei = bloom, prime." },
      ],
    },
    {
      id: "nl-u114l4",
      unit: 114,
      lesson: 4,
      title: "Nests, foxes, deer and frogs",
      cefr: "B2",
      dominantMode: "recognize",
      canDo: "Talk about the wildlife of a Dutch garden, dune or forest — nesting birds, foxes, deer, frogs — and the weeds in your own garden.",
      items: [
        { id: "nl-u114l4-nest", type: "vocab", front: "het nest", reading: "hetnest", meaning: "nest", example: { jp: "Elk jaar bouwen twee vogels een nest in de boom voor ons huis, en in de lente horen we de kleintjes.", en: "Every year two birds build a nest in the tree in front of our house, and in spring we hear the young ones." }, accept: ["nests", "bird's nest", "nesting place"], drill: { jp: "Het nest ligt hoog in de boom", en: "The nest is high up in the tree" }, hint: "NEST. Plural nesten. A het-word. Also of people: uit het nest vliegen = to leave home." },
        { id: "nl-u114l4-broeden", type: "vocab", front: "broeden", reading: "broeden", meaning: "to brood (sit on eggs)", example: { jp: "Zolang de eend op haar eieren zit te broeden, kun je beter niet te dicht bij het nest komen.", en: "As long as the duck is sitting on her eggs, you'd better not come too close to the nest." }, accept: ["brood", "incubate", "sit on eggs"], drill: { jp: "De kip zit te broeden", en: "The hen is sitting on her eggs" }, hint: "BROO-den: broedde, heeft gebroed. To sit on eggs; figuratively to brood on a plan: op iets broeden. het broedseizoen = breeding season." },
        { id: "nl-u114l4-vos", type: "vocab", front: "de vos", reading: "devos", meaning: "fox", example: { jp: "In de duinen zie je 's avonds soms een vos, maar hij is meestal snel weer weg.", en: "In the dunes you sometimes see a fox in the evening, but it's usually gone again quickly." }, accept: ["foxes", "vixen", "fox (animal)"], drill: { jp: "De vos loopt door de tuin", en: "The fox is walking through the garden" }, hint: "VOS, short o. Plural vossen. The cunning fox of Dutch literature is Reynaert, from the medieval Van den vos Reynaerde. Een sluwe vos = a sly old fox." },
        { id: "nl-u114l4-hert", type: "vocab", front: "het hert", reading: "hethert", meaning: "deer", example: { jp: "Op de Veluwe kun je in de herfst herten horen roepen, en veel mensen gaan daar 's avonds naar luisteren.", en: "On the Veluwe you can hear deer calling in autumn, and many people go to listen in the evening." }, accept: ["stag", "hart", "deer (animal)"], drill: { jp: "Het hert staat stil in het bos", en: "The deer is standing still in the forest" }, hint: "HERT. Plural herten. A het-word. The autumn mating season is de bronst; het edelhert = red deer, het ree = roe deer." },
        { id: "nl-u114l4-kikker", type: "vocab", front: "de kikker", reading: "dekikker", meaning: "frog", example: { jp: "Op warme avonden hoor je de kikkers in de sloot, en dat gaat soms de hele nacht door.", en: "On warm evenings you hear the frogs in the ditch, and sometimes it goes on all night." }, accept: ["frogs", "tree frog", "frog (animal)"], drill: { jp: "De kikker springt in het water", en: "The frog jumps into the water" }, hint: "KIK-ker. Plural kikkers. A toad is de pad. Een kikker in je keel hebben = to have a frog in your throat — the same image as English." },
        { id: "nl-u114l4-onkruid", type: "vocab", front: "het onkruid", reading: "hetonkruid", meaning: "weeds", example: { jp: "Ik heb de hele zaterdag onkruid uit de tuin getrokken, maar na een week staat het er weer.", en: "I spent all Saturday pulling weeds out of the garden, but after a week they're back again." }, accept: ["weed", "weeds (garden)", "unwanted plants"], drill: { jp: "Het onkruid groeit sneller dan het gras", en: "The weeds grow faster than the grass" }, hint: "ON-kruyt — ui as in huis (on- + het kruid = herb). Uncountable in Dutch, plural in English. Onkruid vergaat niet = weeds never die — said of tough, stubborn people." },
      ],
    },
  ],
};
