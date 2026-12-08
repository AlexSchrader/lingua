// NL Unit 59 — Alles verandert ("Everything changes") — B1
// Slot u59 (describing-change). Saying what changes, in which direction and how
// fast: up and down (stijgen/dalen, toenemen/afnemen), better and worse, gradual
// and sudden, then and now (vroeger… maar tegenwoordig…), and getting used to it.
// veranderen (u50) and verbeteren (u38) were already carded — used, not re-carded.
// ⚠️ worden is u70's card, so no example here leans on it: change is said with
// stijgen, dalen, toenemen, afnemen and veranderen instead.
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT59 = {
  id: "nl-u59",
  lang: "nl",
  title: "Alles verandert",
  order: 59,
  stage: "b1",
  lessons: [
    {
      id: "nl-u59l1",
      unit: 59,
      lesson: 1,
      title: "Change, development, better and worse",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Describe a change in your life or town and say whether it is an improvement or a step back.",
      items: [
        { id: "nl-u59l1-verandering", type: "vocab", front: "de verandering", reading: "deverandering", meaning: "change", example: { jp: "Een nieuwe baan is een grote verandering, maar ik denk dat het goed voor me is.", en: "A new job is a big change, but I think it's good for me." }, accept: ["alteration", "shift", "transformation"], drill: { jp: "De verandering kwam heel snel", en: "The change came very quickly" }, hint: "ver-AN-de-ring. Plural: veranderingen. From veranderen (u50). Change you get back from a payment is NOT verandering — that is het wisselgeld." },
        { id: "nl-u59l1-ontwikkelen", type: "vocab", front: "ontwikkelen", reading: "ontwikkelen", meaning: "to develop", example: { jp: "Het bedrijf ontwikkelt een nieuwe app, omdat de oude te langzaam is.", en: "The company is developing a new app, because the old one is too slow." }, accept: ["develop", "evolve", "create (develop)"], drill: { jp: "Kinderen ontwikkelen zich heel snel", en: "Children develop very quickly" }, hint: "ont-WIK-ke-len. ontwikkelde, heeft ontwikkeld. Zich ontwikkelen = to develop (yourself, by itself): kinderen ontwikkelen zich. Also for photos: een film ontwikkelen." },
        { id: "nl-u59l1-ontwikkeling", type: "vocab", front: "de ontwikkeling", reading: "deontwikkeling", meaning: "development", example: { jp: "De ontwikkeling van de stad gaat snel: elk jaar komen er nieuwe huizen bij.", en: "The town is developing fast: every year new houses are added." }, accept: ["evolution", "growth (development)", "progress (development)"], drill: { jp: "De ontwikkeling van het kind gaat goed", en: "The child's development is going well" }, hint: "ont-WIK-ke-ling. Plural: ontwikkelingen — also 'developments' in the news. From ontwikkelen. Ontwikkelingslanden = developing countries." },
        { id: "nl-u59l1-verbetering", type: "vocab", front: "de verbetering", reading: "deverbetering", meaning: "improvement", example: { jp: "Je Nederlands is veel beter dan vorig jaar, en die verbetering komt doordat je elke dag oefent.", en: "Your Dutch is much better than last year, and that improvement comes from practising every day." }, accept: ["enhancement", "upgrade", "progress (better)"], drill: { jp: "De verbetering is duidelijk te zien", en: "The improvement is clear to see" }, hint: "ver-BAY-te-ring. Plural: verbeteringen. From verbeteren (u38). Also a correction in a text: de verbeteringen van de leraar." },
        { id: "nl-u59l1-verslechteren", type: "vocab", front: "verslechteren", reading: "verslechteren", meaning: "to get worse", example: { jp: "Het weer verslechtert morgen, dus we kunnen beter vandaag gaan fietsen.", en: "The weather gets worse tomorrow, so we'd better go cycling today." }, accept: ["worsen", "deteriorate", "decline"], drill: { jp: "De situatie kan nog verslechteren", en: "The situation can still get worse" }, hint: "ver-SLEKH-te-ren — ch as in 'loch'. verslechterde, is verslechterd (with ZIJN: it is a change of state). From slecht (bad). The opposite is verbeteren." },
        { id: "nl-u59l1-vervangen", type: "vocab", front: "vervangen", reading: "vervangen", meaning: "to replace", example: { jp: "Mijn telefoon was kapot, dus de winkel heeft het scherm gratis vervangen.", en: "My phone was broken, so the shop replaced the screen for free." }, accept: ["substitute", "swap (replace)", "take the place of"], drill: { jp: "We moeten de batterij vervangen", en: "We need to replace the battery" }, hint: "ver-VANG-en. Irregular: verving, heeft vervangen — the participle looks like the infinitive. Vervangen DOOR = replace with. Een vervanger = a stand-in at work." },
      ],
    },
    {
      id: "nl-u59l2",
      unit: 59,
      lesson: 2,
      title: "Going up and going down",
      cefr: "B1",
      dominantMode: "recognize",
      canDo: "Understand and describe rising and falling numbers — prices, temperatures, visitors — in the news and in conversation.",
      items: [
        { id: "nl-u59l2-stijgen", type: "vocab", front: "stijgen", reading: "stijgen", meaning: "to rise", example: { jp: "De prijzen stijgen elk jaar, terwijl de salarissen bijna hetzelfde blijven.", en: "Prices rise every year, while salaries stay almost the same." }, accept: ["go up", "climb (rise)", "increase (rise)"], drill: { jp: "De temperatuur blijft maar stijgen", en: "The temperature keeps on rising" }, hint: "STAY-khen. Irregular: steeg, is gestegen (with zijn). Prices, temperatures and planes stijgen. Opposite: dalen. Noun: de stijging." },
        { id: "nl-u59l2-dalen", type: "vocab", front: "dalen", reading: "dalen", meaning: "to fall (go down)", example: { jp: "In de herfst dalen de temperaturen, en dan gaan de mensen weer meer binnen zitten.", en: "In autumn temperatures fall, and then people start spending more time indoors again." }, accept: ["go down", "drop", "descend"], drill: { jp: "De prijzen gaan weer dalen", en: "Prices are going to fall again" }, hint: "DAA-len. daalde, is gedaald (with zijn). The opposite of stijgen. Het vliegtuig daalt = the plane is descending. Noun: de daling." },
        { id: "nl-u59l2-toenemen", type: "vocab", front: "toenemen", reading: "toenemen", meaning: "to increase", example: { jp: "Het aantal toeristen neemt elk jaar toe, waardoor het centrum heel druk is.", en: "The number of tourists increases every year, which makes the centre very busy." }, accept: ["grow (in number)", "mount", "go up (increase)"], drill: { jp: "Het aantal klanten blijft toenemen", en: "The number of customers keeps increasing" }, hint: "TOO-nay-men, oe = 'oo'. Separable: het neemt toe, nam toe, is toegenomen. Used for amounts and numbers — a bit more formal than groeien. Opposite: afnemen. Noun: de toename." },
        { id: "nl-u59l2-afnemen", type: "vocab", front: "afnemen", reading: "afnemen", meaning: "to decrease", example: { jp: "De pijn neemt langzaam af, maar ik moet nog een week rustig aan doen.", en: "The pain is slowly decreasing, but I still have to take it easy for a week." }, accept: ["decline", "lessen", "diminish"], drill: { jp: "De pijn zal snel afnemen", en: "The pain will soon decrease" }, hint: "AF-nay-men. Separable: het neemt af, nam af, is afgenomen. The opposite of toenemen. Careful: iemand iets afnemen = to take something away from someone. Rustig aan doen = to take it easy." },
        { id: "nl-u59l2-groei", type: "vocab", front: "de groei", reading: "degroei", meaning: "growth", example: { jp: "De groei van de stad is goed voor de winkels, maar het maakt de huizen ook duurder.", en: "The growth of the town is good for the shops, but it also makes the houses more expensive." }, accept: ["expansion", "increase (growth)", "development (growth)"], drill: { jp: "De groei van het bedrijf stopt", en: "The company's growth is stopping" }, hint: "KHROOY — the oei of 'hoi' with an oo: throat g, then 'rooy'. A de-word, no plural. From groeien (u34). In de groei = still growing, of a child: kleren in de groei kopen." },
        { id: "nl-u59l2-krimpen", type: "vocab", front: "krimpen", reading: "krimpen", meaning: "to shrink", example: { jp: "Mijn trui is gekrompen in de was, dus nu past hij niet meer.", en: "My jumper shrank in the wash, so now it doesn't fit any more." }, accept: ["get smaller", "contract", "decrease in size"], drill: { jp: "Kleine dorpen blijven maar krimpen", en: "Small villages keep on shrinking" }, hint: "KRIM-pen. Irregular: kromp, is gekrompen. Clothes shrink in the wash; towns and economies shrink too: een krimpgebied = an area losing its population." },
      ],
    },
    {
      id: "nl-u59l3",
      unit: 59,
      lesson: 3,
      title: "How fast, then and now",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Say whether a change was gradual or sudden, temporary or lasting, and compare then with now: vroeger… maar tegenwoordig….",
      items: [
        { id: "nl-u59l3-geleidelijk", type: "vocab", front: "geleidelijk", reading: "geleidelijk", meaning: "gradual", example: { jp: "De temperatuur stijgt geleidelijk, waardoor het ijs langzaam smelt.", en: "The temperature is rising gradually, so the ice is slowly melting." }, accept: ["gradually", "step by step", "bit by bit"], drill: { jp: "De verandering ging heel geleidelijk", en: "The change was very gradual" }, hint: "khe-LAY-de-luk — ei = 'ay'. Adjective and adverb: een geleidelijke verandering / het gaat geleidelijk. Geleidelijk aan = little by little." },
        { id: "nl-u59l3-plotseling", type: "vocab", front: "plotseling", reading: "plotseling", meaning: "sudden", example: { jp: "We zaten buiten te eten, toen het plotseling begon te regenen.", en: "We were eating outside when it suddenly started to rain." }, accept: ["suddenly", "all of a sudden", "abrupt"], drill: { jp: "Het licht ging plotseling uit", en: "The light suddenly went out" }, hint: "PLOT-se-ling. Adjective and adverb: een plotselinge storm / hij stond plotseling op. In speech, opeens and ineens are the everyday twins." },
        { id: "nl-u59l3-tegenwoordig", type: "vocab", front: "tegenwoordig", reading: "tegenwoordig", meaning: "nowadays", example: { jp: "Vroeger schreven mensen brieven, maar tegenwoordig sturen ze vooral berichtjes.", en: "People used to write letters, but nowadays they mostly send messages." }, accept: ["these days", "currently", "today (nowadays)"], drill: { jp: "Tegenwoordig werkt Sanne vaak thuis", en: "Nowadays Sanne often works from home" }, hint: "tay-khen-WOHR-dikh. The partner of vroeger (u28): vroeger… maar tegenwoordig… = in the past… but nowadays… In grammar, de tegenwoordige tijd = the present tense." },
        { id: "nl-u59l3-inmiddels", type: "vocab", front: "inmiddels", reading: "inmiddels", meaning: "by now (meanwhile)", example: { jp: "Ik woon pas twee jaar in Nederland, maar inmiddels spreek ik de taal vrij goed.", en: "I've only lived in the Netherlands for two years, but by now I speak the language fairly well." }, accept: ["by now", "in the meantime", "already (by now)"], drill: { jp: "Het is inmiddels al laat", en: "It's already late by now" }, hint: "in-MID-dels. A slightly formal 'by now / meanwhile', very common in writing and the news. Spoken Dutch also says intussen or ondertussen. Vrij goed = fairly well." },
        { id: "nl-u59l3-tijdelijk", type: "vocab", front: "tijdelijk", reading: "tijdelijk", meaning: "temporary", example: { jp: "Ik heb een tijdelijk contract, dus ik weet niet of ik volgend jaar nog hier werk.", en: "I have a temporary contract, so I don't know if I'll still be working here next year." }, accept: ["temporarily", "for now", "short-term"], drill: { jp: "De winkel is tijdelijk dicht", en: "The shop is temporarily closed" }, hint: "TAY-de-luk. From de tijd + -elijk. -e form: een tijdelijke baan. Opposite: vast — een vaste baan = a permanent job." },
        { id: "nl-u59l3-voorgoed", type: "vocab", front: "voorgoed", reading: "voorgoed", meaning: "for good (permanently)", example: { jp: "Na tien jaar in Londen is Daan voorgoed teruggekomen naar Nederland, omdat hij zijn familie miste.", en: "After ten years in London, Daan has come back to the Netherlands for good, because he missed his family." }, accept: ["permanently", "forever", "once and for all"], drill: { jp: "Hij blijft voorgoed in Spanje", en: "He's staying in Spain for good" }, hint: "vohr-KHOOT — throat g, oe = 'oo', the final d sounds t. One word: voor + goed. The opposite of tijdelijk: voorgoed weg = gone for good." },
      ],
    },
    {
      id: "nl-u59l4",
      unit: 59,
      lesson: 4,
      title: "Getting used to something new",
      cefr: "B1",
      dominantMode: "produce",
      canDo: "Talk about adapting to a new country, job or school and the progress you've made: Ik moet nog wennen, maar het gaat steeds beter.",
      items: [
        { id: "nl-u59l4-wennen", type: "vocab", front: "wennen", reading: "wennen", meaning: "to get used to", example: { jp: "Het duurt even voordat je aan een nieuw land went, maar daarna voelt het als thuis.", en: "It takes a while before you get used to a new country, but after that it feels like home." }, accept: ["get accustomed", "adjust", "become used to"], drill: { jp: "Ik moet nog wennen aan Utrecht", en: "I still have to get used to Utrecht" }, hint: "VEN-nen. wende, is gewend. Always AAN: wennen aan iets. Gewend zijn aan = to be used to: ik ben eraan gewend. Je went eraan = you'll get used to it." },
        { id: "nl-u59l4-aanpassen", type: "vocab", front: "zich aanpassen", reading: "zichaanpassen", meaning: "to adapt (oneself)", example: { jp: "Toen we naar Rotterdam verhuisden, moesten de kinderen zich aanpassen aan een nieuwe school.", en: "When we moved to Rotterdam, the children had to adapt to a new school." }, accept: ["adapt", "fit in", "adjust (oneself)"], drill: { jp: "Nieuwe studenten moeten zich aanpassen", en: "New students have to adapt" }, hint: "AAN-pas-sen. Separable and reflexive: ik pas me aan, hij past zich aan; paste zich aan, heeft zich aangepast. Zich aanpassen AAN. Without zich, aanpassen = to adjust something: de planning aanpassen." },
        { id: "nl-u59l4-vooruitgang", type: "vocab", front: "de vooruitgang", reading: "devooruitgang", meaning: "progress", example: { jp: "Je maakt goede vooruitgang, want vorige maand kon je dit nog niet.", en: "You're making good progress, because last month you couldn't do this yet." }, accept: ["advance", "headway", "improvement (progress)"], drill: { jp: "De vooruitgang van de leerling is duidelijk", en: "The pupil's progress is clear" }, hint: "vohr-UIT-khang. A de-word, no plural. Literally 'forward-going'. Vooruitgang boeken / maken = to make progress. The opposite is de achteruitgang." },
        { id: "nl-u59l4-ouderwets", type: "vocab", front: "ouderwets", reading: "ouderwets", meaning: "old-fashioned", example: { jp: "Mijn opa betaalt nog alles contant, want hij is een beetje ouderwets.", en: "My grandpa still pays for everything in cash, because he's a bit old-fashioned." }, accept: ["dated", "outdated", "old-school"], drill: { jp: "Die jas is echt ouderwets", en: "That coat is really old-fashioned" }, hint: "OW-der-vets, ou = 'ow'. -e form: een ouderwetse jas. Not always negative: ouderwets gezellig = cosy in the good old way." },
        { id: "nl-u59l4-periode", type: "vocab", front: "de periode", reading: "deperiode", meaning: "period (of time)", example: { jp: "Het was een moeilijke periode, maar ik heb er veel van geleerd.", en: "It was a difficult period, but I learned a lot from it." }, accept: ["phase", "stretch", "time (period)"], drill: { jp: "De periode na de vakantie is druk", en: "The period after the holiday is busy" }, hint: "pay-ree-OH-de. Plural: periodes or perioden. A stretch of time: een drukke periode. Not the punctuation mark (de punt)." },
        { id: "nl-u59l4-trend", type: "vocab", front: "de trend", reading: "detrend", meaning: "trend", example: { jp: "Minder vlees eten is een trend, en tegenwoordig heeft elke supermarkt vegetarische producten.", en: "Eating less meat is a trend, and nowadays every supermarket has vegetarian products." }, accept: ["tendency", "craze", "fashion (trend)"], drill: { jp: "De trend gaat nu de andere kant op", en: "The trend is now going the other way" }, hint: "TRENT — the final d sounds t. Plural: trends. Borrowed from English and means the same. Een trend volgen / zetten = to follow / set a trend." },
      ],
    },
  ],
};
