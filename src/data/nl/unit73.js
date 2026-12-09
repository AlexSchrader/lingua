// NL Unit 73 — Beleefd vragen en verzachten ("Asking politely and softening") — B1
// Slot u73, Register 2. The formal layer of written Dutch — requests (verzoeken, op prijs
// stellen), apologies (zich excuseren, het ongemak), the conditions of official letters
// (indien, mits, desgewenst) — and the hedges that soften an opinion in speech
// (eerlijk gezegd, in principe, zo te zien). helaas, het excuus, misschien and
// vriendelijk are A2's, used freely here. eventjes (a diminutive of even) is a hint,
// not a card.
// Softeners carded first by B1 siblings — waarderen (u57), zich vergissen (u60),
// enigszins, behoorlijk (u53), min of meer (u54) — went to the lower slots; the refills
// are laten weten, betreuren, in zekere zin, over het algemeen and zo te zien.
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT73 = {
  id: "nl-u73",
  lang: "nl",
  title: "Beleefd vragen en verzachten",
  order: 73,
  stage: "b1",
  lessons: [
    {
      id: "nl-u73l1",
      unit: 73,
      lesson: 1,
      title: "Making a formal request",
      cefr: "B1",
      dominantMode: "produce",
      canDo: "Make a polite formal request — Wij verzoeken u… Ik zou het op prijs stellen… Laat u het ons weten? — and say how urgent it is.",
      items: [
        { id: "nl-u73l1-verzoeken", type: "vocab", front: "verzoeken", reading: "verzoeken", meaning: "to request (formally)", example: { jp: "Wij verzoeken u vriendelijk om de rekening binnen twee weken te betalen.", en: "We kindly request that you pay the bill within two weeks." }, accept: ["request", "ask (formally)", "kindly ask"], drill: { jp: "Ik moet u verzoeken te wachten", en: "I must ask you to wait" }, hint: "ver-ZOO-ken. Irregular: verzocht, heeft verzocht. The formal vragen: u wordt verzocht… = you are requested… (on every official sign)." },
        { id: "nl-u73l1-verzoek", type: "vocab", front: "het verzoek", reading: "hetverzoek", meaning: "request", example: { jp: "Op verzoek van de klant is de vergadering verzet. Ik heb ook een verzoek: mag ik morgen vrij?", en: "At the client's request the meeting has been moved. I have a request too: can I have tomorrow off?" }, accept: ["plea", "application (request)", "formal request"], drill: { jp: "Ik heb het verzoek gelezen", en: "I have read the request" }, hint: "ver-ZOOK. A het-word; plural verzoeken. Op verzoek van = at the request of. Een verzoek doen = to make a request." },
        { id: "nl-u73l1-opprijsstellen", type: "vocab", front: "op prijs stellen", reading: "opprijsstellen", meaning: "to appreciate (formally)", example: { jp: "Ik stel het op prijs dat u zo snel antwoordt.", en: "I appreciate you replying so quickly." }, accept: ["appreciate", "value", "be grateful for"], drill: { jp: "Ik zou het op prijs stellen", en: "I would appreciate it" }, hint: "op PRAYS stel-len — de prijs (u18) here means 'value'. Split in a main clause: ik stel het op prijs. Ik zou het op prijs stellen als… = I'd appreciate it if…" },
        { id: "nl-u73l1-latenweten", type: "vocab", front: "laten weten", reading: "latenweten", meaning: "to let know", example: { jp: "Kunt u ons laten weten of u komt? Ik laat het je morgen weten.", en: "Could you let us know whether you're coming? I'll let you know tomorrow." }, accept: ["let know", "inform", "tell (let know)"], drill: { jp: "Wil je het me laten weten", en: "Will you let me know" }, hint: "LAA-ten WAY-ten. laten (u39) + weten: ik laat het je weten = I'll let you know. In e-mails, a soft request: laat u het even weten?" },
        { id: "nl-u73l1-hopelijk", type: "vocab", front: "hopelijk", reading: "hopelijk", meaning: "hopefully", example: { jp: "Hopelijk krijgen we snel een antwoord van de gemeente.", en: "Hopefully we'll get an answer from the council soon." }, accept: ["hopefully", "with luck", "let's hope"], drill: { jp: "Hopelijk is het morgen droog", en: "Hopefully it'll be dry tomorrow" }, hint: "HOH-pe-luk (hopen u37 + -lijk). First in the sentence it pushes the verb second: Hopelijk komt hij." },
        { id: "nl-u73l1-dringend", type: "vocab", front: "dringend", reading: "dringend", meaning: "urgent", example: { jp: "Het is dringend: kunt u vandaag nog terugbellen?", en: "It's urgent: could you call back today?" }, accept: ["urgent", "pressing", "urgently"], drill: { jp: "Dit bericht is dringend", en: "This message is urgent" }, hint: "DRING-ent. -e form: een dringende vraag. Dringend verzoeken = to urgently request. Is het dringend? = is it urgent?" },
      ],
    },
    {
      id: "nl-u73l2",
      unit: 73,
      lesson: 2,
      title: "Apologising and putting things right",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Apologise formally and promise to fix it — Wij excuseren ons voor het ongemak. Wij zullen het rechtzetten.",
      items: [
        { id: "nl-u73l2-zichexcuseren", type: "vocab", front: "zich excuseren", reading: "zichexcuseren", meaning: "to apologise", example: { jp: "Wij excuseren ons voor de vertraging.", en: "We apologise for the delay." }, accept: ["apologise", "say sorry", "excuse oneself", "to apologize", "apologize"], drill: { jp: "Hij wil zich excuseren", en: "He wants to apologise" }, hint: "eks-kuu-ZAY-ren. Reflexive: ik excuseer me, wij excuseren ons. Formal; in speech: sorry zeggen. Excuseer! (excuse me) is Belgian; in the Netherlands say pardon or sorry." },
        { id: "nl-u73l2-spijten", type: "vocab", front: "spijten", reading: "spijten", meaning: "to be sorry (regret)", example: { jp: "Het spijt me dat ik zo laat ben. Het spijt ons, maar het hotel is vol.", en: "I'm sorry I'm so late. We're sorry, but the hotel is full." }, accept: ["be sorry", "regret", "feel sorry"], drill: { jp: "Het zal je nog spijten", en: "You'll be sorry" }, hint: "SPAY-ten. Impersonal: het spijt me = I'm sorry (literally 'it regrets me'). Irregular: speet, heeft gespeten. De spijt (u57) = regret." },
        { id: "nl-u73l2-ongemak", type: "vocab", front: "het ongemak", reading: "hetongemak", meaning: "inconvenience", example: { jp: "De website werkt vandaag niet. Onze excuses voor het ongemak.", en: "The website isn't working today. We apologise for the inconvenience." }, accept: ["inconvenience", "discomfort", "trouble"], drill: { jp: "Het ongemak duurt maar kort", en: "The inconvenience will only be brief" }, hint: "ON-khe-mak (het gemak = ease; on- = un-). A het-word; plural ongemakken. The stock phrase on every notice: excuses voor het ongemak." },
        { id: "nl-u73l2-vervelend", type: "vocab", front: "vervelend", reading: "vervelend", meaning: "annoying (unpleasant)", example: { jp: "Wat vervelend dat uw pakketje niet is bezorgd! We sturen u meteen een ander pakketje.", en: "How annoying that your parcel wasn't delivered! We'll send you another one straight away." }, accept: ["annoying", "unpleasant", "irritating", "a nuisance"], drill: { jp: "Die buren zijn echt vervelend", en: "Those neighbours are really annoying" }, hint: "ver-VAY-lent. -e form: een vervelende fout. Wat vervelend! = how annoying / I'm sorry to hear that. Zich vervelen (u22) = to be bored." },
        { id: "nl-u73l2-betreuren", type: "vocab", front: "betreuren", reading: "betreuren", meaning: "to regret (formally)", example: { jp: "Wij betreuren het dat uw pakketje te laat is bezorgd.", en: "We regret that your parcel was delivered late." }, accept: ["regret", "deplore", "be sorry about"], drill: { jp: "Wij betreuren deze fout", en: "We regret this mistake" }, hint: "be-TREU-ren. Regular: betreurde, heeft betreurd. Formal, in letters and statements: wij betreuren het dat… In speech: het spijt me." },
        { id: "nl-u73l2-rechtzetten", type: "vocab", front: "rechtzetten", reading: "rechtzetten", meaning: "to put right (correct)", example: { jp: "Er staat een fout op de rekening. Wij zullen dat zo snel mogelijk rechtzetten.", en: "There's a mistake on the bill. We will put that right as soon as possible." }, accept: ["put right", "correct", "set straight"], drill: { jp: "Ik wil het graag rechtzetten", en: "I'd like to put it right" }, hint: "REKHT-zet-ten, separable: ik zet het recht, zette recht, heeft rechtgezet. A mistake, a misunderstanding — or a picture that hangs crooked." },
      ],
    },
    {
      id: "nl-u73l3",
      unit: 73,
      lesson: 3,
      title: "Formal conditions: indien, mits, desgewenst",
      cefr: "B1",
      dominantMode: "recognize",
      canDo: "Read the conditions in official letters — indien u vragen heeft, mits u het bonnetje heeft, desgewenst, zo nodig — and thank someone in advance.",
      items: [
        { id: "nl-u73l3-indien", type: "vocab", front: "indien", reading: "indien", meaning: "if (formal)", example: { jp: "Indien u vragen heeft, kunt u ons altijd bellen.", en: "If you have any questions, you can always call us." }, accept: ["if", "in case", "should (if)"], drill: { jp: "Bel ons indien het nodig is", en: "Call us if it is necessary" }, hint: "in-DEEN. The formal als: indien mogelijk = if possible. Like als it sends the verb to the end: indien u vragen heeft." },
        { id: "nl-u73l3-mits", type: "vocab", front: "mits", reading: "mits", meaning: "provided that", example: { jp: "U kunt de schoenen ruilen, mits u het bonnetje nog heeft.", en: "You can exchange the shoes, provided you still have the receipt." }, accept: ["provided that", "on condition that", "as long as"], drill: { jp: "Ik kom mits het niet regent", en: "I'll come provided it doesn't rain" }, hint: "MITS. A condition that must be met; verb to the end. Tenzij (u36) is its mirror: unless." },
        { id: "nl-u73l3-desgewenst", type: "vocab", front: "desgewenst", reading: "desgewenst", meaning: "if desired", example: { jp: "Desgewenst bellen wij u terug.", en: "If you wish, we will call you back." }, accept: ["if desired", "if you wish", "if preferred"], drill: { jp: "U kunt desgewenst later betalen", en: "You can pay later if you wish" }, hint: "des-khe-WENST. Very formal, written: 'if (you) wish'. In speech: als u wilt." },
        { id: "nl-u73l3-zonodig", type: "vocab", front: "zo nodig", reading: "zonodig", meaning: "if necessary", example: { jp: "Neem zo nodig een pil tegen de hoofdpijn.", en: "If necessary, take a pill for the headache." }, accept: ["if necessary", "if needed", "as required"], drill: { jp: "Ik bel zo nodig de dokter", en: "If necessary I'll call the doctor" }, hint: "zoh NOH-dukh. Formal and medical, on every leaflet: zo nodig = when needed. Indien nodig means the same." },
        { id: "nl-u73l3-bijvoorbaat", type: "vocab", front: "bij voorbaat", reading: "bijvoorbaat", meaning: "in advance (formal)", example: { jp: "Bij voorbaat dank voor uw antwoord.", en: "Thank you in advance for your reply." }, accept: ["in advance", "beforehand", "ahead of time"], drill: { jp: "Ik dank u bij voorbaat", en: "I thank you in advance" }, hint: "bay VOHR-baat. Almost only in 'thanks in advance': bij voorbaat dank. Less formal: alvast bedankt (u71)." },
        { id: "nl-u73l3-uiteraard", type: "vocab", front: "uiteraard", reading: "uiteraard", meaning: "needless to say (of course)", example: { jp: "Uiteraard krijgt u uw geld terug.", en: "Of course you will get your money back." }, accept: ["of course", "naturally", "obviously"], drill: { jp: "Dat is uiteraard geen probleem", en: "That is of course no problem" }, hint: "uyt-e-AART (uit de aard = by nature). The formal natuurlijk (u50). First in the sentence it pushes the verb second: Uiteraard helpen wij u." },
      ],
    },
    {
      id: "nl-u73l4",
      unit: 73,
      lesson: 4,
      title: "Softening an opinion",
      cefr: "B1",
      dominantMode: "produce",
      canDo: "Soften what you say so it lands well — eerlijk gezegd, in principe, in zekere zin, zo te zien.",
      items: [
        { id: "nl-u73l4-eerlijkgezegd", type: "vocab", front: "eerlijk gezegd", reading: "eerlijkgezegd", meaning: "to be honest (frankly)", example: { jp: "Eerlijk gezegd vond ik de film een beetje saai.", en: "To be honest, I found the film a bit boring." }, accept: ["to be honest", "frankly", "honestly speaking"], drill: { jp: "Ik weet het eerlijk gezegd niet", en: "To be honest I don't know" }, hint: "AYR-luk khe-ZEKHT. Flags a criticism as honest, which softens it. Counts as one sentence part: Eerlijk gezegd vind ik… (verb second)." },
        { id: "nl-u73l4-tamelijk", type: "vocab", front: "tamelijk", reading: "tamelijk", meaning: "fairly (moderately)", example: { jp: "Het examen was tamelijk makkelijk, maar ik ben toch blij dat het klaar is.", en: "The exam was fairly easy, but I'm still glad it's over." }, accept: ["fairly", "moderately", "reasonably", "quite"], drill: { jp: "Mijn Nederlands is tamelijk goed", en: "My Dutch is fairly good" }, hint: "TAA-me-luk. A neutral 'fairly': tamelijk goed = reasonably good. Nogal (u53) leans towards 'a bit too'." },
        { id: "nl-u73l4-inprincipe", type: "vocab", front: "in principe", reading: "inprincipe", meaning: "in principle", example: { jp: "In principe kan ik morgen, maar ik weet het pas zeker als ik mijn agenda heb gezien.", en: "In principle I can make tomorrow, but I'll only know for sure once I've checked my diary." }, accept: ["in principle", "basically", "theoretically"], drill: { jp: "Dat is in principe mogelijk", en: "That's possible in principle" }, hint: "in prin-SEE-pe. A polite half-yes: in principe wel = yes, unless something comes up. Het principe (u58) = the principle." },
        { id: "nl-u73l4-inzekerezin", type: "vocab", front: "in zekere zin", reading: "inzekerezin", meaning: "in a sense (in a way)", example: { jp: "In zekere zin heb je gelijk, maar het is niet zo makkelijk.", en: "In a sense you're right, but it isn't that easy." }, accept: ["in a sense", "in a way", "to some extent"], drill: { jp: "Hij is in zekere zin een kunstenaar", en: "In a way he's an artist" }, hint: "in ZAY-ke-re ZIN — de zin (u36) in its sense of 'sense'. Half-agrees before a 'but'." },
        { id: "nl-u73l4-overhetalgemeen", type: "vocab", front: "over het algemeen", reading: "overhetalgemeen", meaning: "in general (on the whole)", example: { jp: "Over het algemeen ga ik met de fiets naar mijn werk, maar als het regent neem ik de bus.", en: "Generally I cycle to work, but when it rains I take the bus." }, accept: ["in general", "generally", "on the whole"], drill: { jp: "Over het algemeen slaap ik goed", en: "Generally I sleep well" }, hint: "oh-ver ut al-khe-MAYN. Softens a generalisation: as a rule, mostly. Algemeen = general; in het algemeen means the same." },
        { id: "nl-u73l4-zotezien", type: "vocab", front: "zo te zien", reading: "zotezien", meaning: "by the looks of it", example: { jp: "Zo te zien gaat het straks regenen; neem een jas mee.", en: "By the looks of it, it's going to rain soon; take a coat." }, accept: ["by the looks of it", "it seems", "it looks like", "apparently"], drill: { jp: "Hij is zo te zien moe", en: "He looks tired" }, hint: "zoh te ZEEN. Hedging on what you can see: zo te zien is het dicht = it looks closed. Counts as the first sentence part: Zo te zien gaat het…" },
      ],
    },
  ],
};
