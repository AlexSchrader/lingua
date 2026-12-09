// NL Unit 60 — Problemen oplossen ("Solving problems") — B1
// Slot u60 (problems). Naming a problem, saying what went wrong, complaining
// effectively, and talking through a solution. het probleem (u32), de oplossing
// (u34) and de fout (u50) were already carded — used here, not re-carded.
// terecht and reageren went to u51 (lower slot) — used; refilled with de garantie
// and vergoeden, which a learner needs for the same complaint conversation.
// voorkomen is the INSEPARABLE verb (to prevent, stress on -KOM-); the hint flags
// its separable homograph VOORkomen (to occur).
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT60 = {
  id: "nl-u60",
  lang: "nl",
  title: "Problemen oplossen",
  order: 60,
  stage: "b1",
  lessons: [
    {
      id: "nl-u60l1",
      unit: 60,
      lesson: 1,
      title: "Naming the problem",
      cefr: "B1",
      dominantMode: "recognize",
      canDo: "Say what kind of problem you have — a difficulty, a hassle, a misunderstanding, a breakdown — and why it is hard.",
      items: [
        { id: "nl-u60l1-moeilijkheid", type: "vocab", front: "de moeilijkheid", reading: "demoeilijkheid", meaning: "difficulty", example: { jp: "De grootste moeilijkheid is de taal, omdat bijna elke baan Nederlands vraagt.", en: "The biggest difficulty is the language, because almost every job asks for Dutch." }, accept: ["hardship", "trouble", "problem (difficulty)"], drill: { jp: "De moeilijkheid zit in het begin", en: "The difficulty is at the start" }, hint: "MOOY-luk-hayt — oei = 'ooy'. From moeilijk (difficult) + -heid. Plural: moeilijkheden. In de moeilijkheden zitten = to be in trouble." },
        { id: "nl-u60l1-gedoe", type: "vocab", front: "het gedoe", reading: "hetgedoe", meaning: "hassle (fuss)", example: { jp: "Een nieuw paspoort krijgen is een hoop gedoe, omdat je eerst een afspraak bij de gemeente moet maken.", en: "Getting a new passport is a lot of hassle, because you first have to make an appointment at the town hall." }, accept: ["fuss", "bother", "faff"], drill: { jp: "Het gedoe met de buren stopt niet", en: "The hassle with the neighbours doesn't stop" }, hint: "khe-DOO, oe = 'oo'. A het-word, no plural, informal. From doen. Wat een gedoe! = What a hassle! Een hoop gedoe = a lot of fuss." },
        { id: "nl-u60l1-ingewikkeld", type: "vocab", front: "ingewikkeld", reading: "ingewikkeld", meaning: "complicated", example: { jp: "De regels zijn zo ingewikkeld dat zelfs de mensen van de gemeente ze niet begrijpen.", en: "The rules are so complicated that even the people at the council don't understand them." }, accept: ["complex", "intricate", "difficult (complex)"], drill: { jp: "Die vraag is best ingewikkeld", en: "That question is quite complicated" }, hint: "IN-khe-vik-kelt — the final d sounds t. -e form: een ingewikkelde situatie. Literally 'wrapped in'. The opposite is simpel or eenvoudig." },
        { id: "nl-u60l1-uitdaging", type: "vocab", front: "de uitdaging", reading: "deuitdaging", meaning: "challenge", example: { jp: "Een nieuwe taal leren is een uitdaging, maar het geeft ook veel energie.", en: "Learning a new language is a challenge, but it also gives you a lot of energy." }, accept: ["test (challenge)", "trial", "dare"], drill: { jp: "De uitdaging is om rustig te blijven", en: "The challenge is to stay calm" }, hint: "UIT-daa-khing — ui as in u1. Plural: uitdagingen. From uitdagen (to challenge, to dare). Positive, as in English: ik zoek een nieuwe uitdaging." },
        { id: "nl-u60l1-misverstand", type: "vocab", front: "het misverstand", reading: "hetmisverstand", meaning: "misunderstanding", example: { jp: "Er was een misverstand over de datum, waardoor de helft van de gasten een dag te vroeg kwam.", en: "There was a misunderstanding about the date, so half of the guests came a day too early." }, accept: ["mix-up", "confusion", "miscommunication"], drill: { jp: "Het misverstand was snel opgelost", en: "The misunderstanding was soon cleared up" }, hint: "MIS-ver-stant — the final d sounds t. A het-word; plural misverstanden. From verstaan (to hear and understand) with mis- (wrong). Een misverstand uit de wereld helpen = to clear up a misunderstanding." },
        { id: "nl-u60l1-storing", type: "vocab", front: "de storing", reading: "destoring", meaning: "malfunction (outage)", example: { jp: "Door een storing reden er geen treinen, dus ik kwam twee uur te laat op mijn werk.", en: "Because of a fault no trains were running, so I got to work two hours late." }, accept: ["breakdown", "disruption", "fault (technical)"], drill: { jp: "De storing duurde de hele ochtend", en: "The outage lasted the whole morning" }, hint: "STOH-ring. Plural: storingen. The word on every Dutch station board: storing = trains disrupted. From storen (to disturb): sorry dat ik stoor = sorry to disturb you." },
      ],
    },
    {
      id: "nl-u60l2",
      unit: 60,
      lesson: 2,
      title: "When things go wrong",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Explain what went wrong and admit a mistake without drama: Sorry, ik heb me vergist.",
      items: [
        { id: "nl-u60l2-foutgaan", type: "vocab", front: "fout gaan", reading: "foutgaan", meaning: "to go wrong", example: { jp: "Bij het koken ging er iets fout, en daarom hebben we pizza besteld.", en: "Something went wrong with the cooking, and that's why we ordered pizza." }, accept: ["go awry", "turn out badly", "fail (go wrong)"], drill: { jp: "Er kan altijd iets fout gaan", en: "Something can always go wrong" }, hint: "FOWT khaan — ou = 'ow'. Irregular like gaan: ging fout, is fout gegaan. Er gaat iets fout = something's going wrong. Built on de fout (u50); misgaan means the same." },
        { id: "nl-u60l2-mislukken", type: "vocab", front: "mislukken", reading: "mislukken", meaning: "to fail", example: { jp: "Het plan is mislukt, omdat niemand op tijd klaar was.", en: "The plan failed, because nobody was ready on time." }, accept: ["flop", "fall through", "be unsuccessful"], drill: { jp: "De taart kan niet mislukken", en: "The cake can't go wrong" }, hint: "mis-LUK-ken. mislukte, is mislukt (with zijn). The opposite of lukken (u48). Things mislukken; a person who fails an exam zakt." },
        { id: "nl-u60l2-vergissing", type: "vocab", front: "de vergissing", reading: "devergissing", meaning: "mistake (slip)", example: { jp: "Het was een vergissing, want ik dacht dat de vergadering om drie uur begon.", en: "It was a mistake, because I thought the meeting started at three." }, accept: ["error", "slip", "oversight"], drill: { jp: "De vergissing kostte ons veel geld", en: "The mistake cost us a lot of money" }, hint: "ver-KHIS-sing. Plural: vergissingen. An honest slip, softer than de fout (u50). Per vergissing = by mistake. From zich vergissen." },
        { id: "nl-u60l2-vergissen", type: "vocab", front: "zich vergissen", reading: "zichvergissen", meaning: "to be mistaken", example: { jp: "Ik dacht dat het dinsdag was, maar ik had me vergist: het was al woensdag.", en: "I thought it was Tuesday, but I was mistaken: it was already Wednesday." }, accept: ["be wrong", "make a mistake", "err"], drill: { jp: "Iedereen kan zich vergissen", en: "Anyone can make a mistake" }, hint: "ver-KHIS-sen. Reflexive: ik vergis me, hij vergist zich; vergiste, heeft zich vergist. Zich vergissen IN iets: ik vergis me in de datum. Sorry, ik vergis me = sorry, my mistake." },
        { id: "nl-u60l2-schade", type: "vocab", front: "de schade", reading: "deschade", meaning: "damage", example: { jp: "Na de overstroming was er veel schade, en het duurde maanden voordat alles weer normaal was.", en: "After the flood there was a lot of damage, and it took months before everything was normal again." }, accept: ["harm", "loss (damage)", "injury (damage)"], drill: { jp: "De schade aan de auto is groot", en: "The damage to the car is serious" }, hint: "SKHAA-de — sch = s + throat g. A de-word, no plural. Schade aan iets. Saying: door schade en schande wordt men wijs = you learn the hard way." },
        { id: "nl-u60l2-vastzitten", type: "vocab", front: "vastzitten", reading: "vastzitten", meaning: "to be stuck", example: { jp: "We zaten twee uur vast in de file, omdat er een ongeluk was gebeurd.", en: "We were stuck in a traffic jam for two hours, because there had been an accident." }, accept: ["be trapped", "be jammed", "get stuck"], drill: { jp: "Het raam blijft vastzitten", en: "The window keeps sticking" }, hint: "VAST-zit-ten. Separable: ik zit vast, zat vast, heeft vastgezeten. Literal and figurative: ik zit vast met mijn werk = I'm stuck with my work." },
      ],
    },
    {
      id: "nl-u60l3",
      unit: 60,
      lesson: 3,
      title: "Complaining and getting money back",
      cefr: "B1",
      dominantMode: "produce",
      canDo: "Make a clear complaint to a shop or company and ask for a repair or your money back.",
      items: [
        { id: "nl-u60l3-klacht", type: "vocab", front: "de klacht", reading: "deklacht", meaning: "complaint", example: { jp: "Ik heb een klacht gestuurd, omdat het pakketje na drie weken nog steeds niet was bezorgd.", en: "I sent a complaint, because the parcel still hadn't been delivered after three weeks." }, accept: ["grievance", "protest", "complaint"], drill: { jp: "De klacht kwam van een oude klant", en: "The complaint came from a long-standing customer" }, hint: "KLAKHT. Plural: klachten. Een klacht indienen = to file a complaint. Also medical: klachten hebben = to have symptoms." },
        { id: "nl-u60l3-klagen", type: "vocab", front: "klagen", reading: "klagen", meaning: "to complain", example: { jp: "Mijn buren klagen altijd over het weer, hoewel ze zelf bijna nooit naar buiten gaan.", en: "My neighbours always complain about the weather, although they hardly ever go outside themselves." }, accept: ["grumble", "moan", "whine"], drill: { jp: "Jullie mogen niet klagen", en: "You can't complain" }, hint: "KLAA-khen. klaagde, heeft geklaagd. Klagen OVER iets. Ik mag niet klagen = I can't complain (things are fine). Noun: de klacht." },
        { id: "nl-u60l3-klantenservice", type: "vocab", front: "de klantenservice", reading: "deklantenservice", meaning: "customer service", example: { jp: "Ik heb de klantenservice gebeld, maar ik moest een half uur wachten voordat ik iemand sprak.", en: "I called customer service, but I had to wait half an hour before I spoke to anyone." }, accept: ["helpdesk", "customer support", "service desk"], drill: { jp: "De klantenservice was heel vriendelijk", en: "Customer service was very friendly" }, hint: "KLAN-ten-sur-vis — service is said the English way. From de klant + service. A de-word, normally no plural." },
        { id: "nl-u60l3-ontevreden", type: "vocab", front: "ontevreden", reading: "ontevreden", meaning: "dissatisfied", example: { jp: "Veel klanten zijn ontevreden, omdat de prijzen stijgen terwijl de kwaliteit slechter is.", en: "Many customers are dissatisfied, because prices are rising while the quality is worse." }, accept: ["discontented", "displeased", "unhappy (dissatisfied)"], drill: { jp: "Mijn baas is ontevreden over mijn werk", en: "My boss is dissatisfied with my work" }, hint: "ON-te-vray-den. on- ('un-') + tevreden (u22): the opposite of satisfied. Ontevreden OVER iets. -e form: een ontevreden klant." },
        { id: "nl-u60l3-garantie", type: "vocab", front: "de garantie", reading: "degarantie", meaning: "guarantee (warranty)", example: { jp: "Mijn wasmachine is kapot, maar gelukkig valt hij nog onder de garantie.", en: "My washing machine is broken, but luckily it's still under warranty." }, accept: ["warranty", "guarantee", "assurance"], drill: { jp: "De garantie duurt twee jaar", en: "The warranty lasts two years" }, hint: "kha-RAN-see — throat g, and -tie is said see or tsee. Plural: garanties. Onder de garantie vallen = to be covered by the warranty. Bewaar je bonnetje!" },
        { id: "nl-u60l3-vergoeden", type: "vocab", front: "vergoeden", reading: "vergoeden", meaning: "to reimburse (compensate)", example: { jp: "Mijn trein had twee uur vertraging, dus de NS vergoedt een deel van mijn kaartje.", en: "My train was two hours late, so the NS is refunding part of my ticket." }, accept: ["compensate", "refund", "pay back (reimburse)"], drill: { jp: "Het bedrijf moet de schade vergoeden", en: "The company has to pay for the damage" }, hint: "ver-KHOO-den, oe = 'oo'. vergoedde, heeft vergoed. Iemand iets vergoeden = to reimburse someone for something. Noun: de vergoeding (compensation, fee). NS = the Dutch railways." },
      ],
    },
    {
      id: "nl-u60l4",
      unit: 60,
      lesson: 4,
      title: "Solving it",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Talk through how to tackle a problem step by step, ask for advice and say how to stop it happening again.",
      items: [
        { id: "nl-u60l4-oplossen", type: "vocab", front: "oplossen", reading: "oplossen", meaning: "to solve", example: { jp: "We moeten dit probleem samen oplossen, want alleen lukt het niet.", en: "We have to solve this problem together, because it won't work alone." }, accept: ["resolve", "fix", "sort out", "dissolve"], drill: { jp: "Dat kunnen wij zelf oplossen", en: "We can solve that ourselves" }, hint: "OP-los-sen. Separable: ik los het op, loste op, heeft opgelost. Also 'dissolve': suiker lost op in thee. Noun: de oplossing (u34)." },
        { id: "nl-u60l4-aanpakken", type: "vocab", front: "aanpakken", reading: "aanpakken", meaning: "to tackle", example: { jp: "De gemeente wil het probleem met afval op straat aanpakken, maar er is weinig geld.", en: "The council wants to tackle the problem of litter in the streets, but there's little money." }, accept: ["deal with", "handle", "take on"], drill: { jp: "Hoe gaan we dit aanpakken", en: "How are we going to tackle this" }, hint: "AAN-pak-ken. Separable: we pakken het aan, pakte aan, heeft aangepakt. Also 'to grab hold of'. Noun: de aanpak (approach)." },
        { id: "nl-u60l4-voorkomen", type: "vocab", front: "voorkomen", reading: "voorkomen", meaning: "to prevent", example: { jp: "Als je je handen vaak wast, kun je veel ziektes voorkomen.", en: "If you wash your hands often, you can prevent a lot of illnesses." }, accept: ["avoid", "avert", "stop (prevent)"], drill: { jp: "Dit had je kunnen voorkomen", en: "You could have prevented this" }, hint: "vohr-KOH-men — stress on KOH, NOT separable: voorkwam, heeft voorkomen. With the stress on VOOR it is a different, separable verb, VOORkomen = to occur: dat komt vaak voor. Same spelling, two verbs." },
        { id: "nl-u60l4-advies", type: "vocab", front: "het advies", reading: "hetadvies", meaning: "advice", example: { jp: "Ik vroeg mijn zus om advies, omdat zij al jaren in Amsterdam woont.", en: "I asked my sister for advice, because she has lived in Amsterdam for years." }, accept: ["recommendation", "guidance", "tip (advice)"], drill: { jp: "Het advies van de dokter is rust", en: "The doctor's advice is rest" }, hint: "at-FEES, ie = 'ee'. A het-word; plural adviezen. Om advies vragen / advies geven. Countable in Dutch, unlike English: twee adviezen = two pieces of advice." },
        { id: "nl-u60l4-alternatief", type: "vocab", front: "het alternatief", reading: "hetalternatief", meaning: "alternative", example: { jp: "De trein is te duur, maar een goed alternatief is de bus, want die is veel goedkoper.", en: "The train is too expensive, but a good alternative is the bus, because it's much cheaper." }, accept: ["other option", "substitute (alternative)", "option (alternative)"], drill: { jp: "Het alternatief is nog duurder", en: "The alternative is even more expensive" }, hint: "al-ter-naa-TEEF, ie = 'ee'. A het-word; plural alternatieven. Also an adjective: een alternatieve oplossing. Er is geen alternatief = there's no other way." },
        { id: "nl-u60l4-omgaanmet", type: "vocab", front: "omgaan met", reading: "omgaanmet", meaning: "to deal with (cope with)", example: { jp: "Ik weet niet goed hoe ik met boze klanten moet omgaan, want het is mijn eerste baan.", en: "I don't really know how to deal with angry customers, because it's my first job." }, accept: ["cope with", "manage", "handle (deal with)"], drill: { jp: "Ze moet leren omgaan met verdriet", en: "She has to learn to cope with grief" }, hint: "OM-khaan met. Separable: ik ga ermee om, ging om met, is omgegaan met. Often split around its object: met kritiek omgaan. Also 'to associate with' people: met wie ga je om?" },
      ],
    },
  ],
};
