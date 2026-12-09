// NL Unit 93 — Zakendoen en onderhandelen ("Doing business and negotiating") — B2
// Slot u93: at the negotiating table, agreeing terms, the market, growing or going under.
// de voorwaarde (u61), de winst / het verlies / de handel / investeren (u66), het
// akkoord, de korting, de klant, de eis, toegeven are already carded — used freely.
// Refills: het bod, de tegenpartij, de concessie, de toezegging, de offerte, leveren,
// het aanbod, de strategie, de marge, winstgevend, failliet, de fusie, overnemen,
// de overname.
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT93 = {
  id: "nl-u93",
  lang: "nl",
  title: "Zakendoen en onderhandelen",
  order: 93,
  stage: "b2",
  lessons: [
    {
      id: "nl-u93l1",
      unit: 93,
      lesson: 1,
      title: "At the negotiating table",
      cefr: "B2",
      dominantMode: "produce",
      canDo: "Negotiate a price or a deal: make a bid, read the other side, give a little and reach a compromise.",
      items: [
        { id: "nl-u93l1-onderhandeling", type: "vocab", front: "de onderhandeling", reading: "deonderhandeling", meaning: "negotiation", example: { jp: "De onderhandelingen over het nieuwe contract duurden weken, maar uiteindelijk tekenden beide partijen.", en: "The negotiations over the new contract took weeks, but in the end both parties signed." }, accept: ["talks", "bargaining", "negotiating session"], drill: { jp: "De onderhandeling duurt nog lang", en: "The negotiation will go on for a long time yet" }, hint: "on-der-HAN-de-ling. Plural: onderhandelingen — usually plural for the talks as a whole. From onderhandelen." },
        { id: "nl-u93l1-onderhandelen", type: "vocab", front: "onderhandelen", reading: "onderhandelen", meaning: "to negotiate", example: { jp: "In de supermarkt onderhandel je niet over de prijs, maar op de markt kan het soms wel.", en: "You don't haggle over the price in the supermarket, but at the market you sometimes can." }, accept: ["haggle", "hold talks", "strike a deal"], drill: { jp: "We moeten nog over de prijs onderhandelen", en: "We still have to negotiate the price" }, hint: "on-der-HAN-de-len. Regular: onderhandelde, heeft onderhandeld. Not separable. Onderhandelen over iets = to negotiate about something. de handel (u66) is trade." },
        { id: "nl-u93l1-bod", type: "vocab", front: "het bod", reading: "hetbod", meaning: "bid (price offered)", example: { jp: "We hebben een bod van 400.000 euro op het huis gedaan, maar de verkoper wil meer.", en: "We made a bid of 400,000 euros on the house, but the seller wants more." }, accept: ["tender", "bidding price", "price offered"], drill: { jp: "Het bod is echt te laag", en: "The bid is really too low" }, hint: "BOT — the final d is said t. A het-word; the plural is biedingen. From bieden (u39), to offer. Een bod doen op = to make a bid on." },
        { id: "nl-u93l1-tegenpartij", type: "vocab", front: "de tegenpartij", reading: "detegenpartij", meaning: "other side (opposing party)", example: { jp: "Je moet goed weten wat de tegenpartij wil, anders kun je geen goede afspraken maken.", en: "You need to know exactly what the other side wants, otherwise you can't make good agreements." }, accept: ["opposing party", "counterparty", "the other party"], drill: { jp: "De tegenpartij wil nog niet tekenen", en: "The other side doesn't want to sign yet" }, hint: "TAY-ghen-par-tay. Plural: tegenpartijen. tegen + de partij (u32) — here not a political party but a side in a deal or a court case." },
        { id: "nl-u93l1-concessie", type: "vocab", front: "de concessie", reading: "deconcessie", meaning: "concession", example: { jp: "Als je een akkoord wilt, moet je soms een concessie doen, ook al vind je dat moeilijk.", en: "If you want a deal, you sometimes have to make a concession, even if you find it hard." }, accept: ["trade-off", "something given up", "giving way"], drill: { jp: "De concessie was voor ons te groot", en: "The concession was too big for us" }, hint: "kon-SES-see. Plural: concessies. Een concessie doen = to make a concession. Also a licence to run a public service, such as a bus line." },
        { id: "nl-u93l1-compromis", type: "vocab", front: "het compromis", reading: "hetcompromis", meaning: "compromise", example: { jp: "Na een lange discussie vonden ze een compromis: de winkel gaat op zondag pas om twaalf uur open.", en: "After a long discussion they found a compromise: on Sundays the shop doesn't open until twelve." }, accept: ["middle ground", "middle way", "settlement (halfway)"], drill: { jp: "Het compromis is voor iedereen eerlijk", en: "The compromise is fair to everyone" }, hint: "kom-pro-MEE — the final s is silent. A het-word; plural compromissen, and now the s is heard. Dutch politics runs on it: the 'poldermodel' is governing by compromise." },
      ],
    },
    {
      id: "nl-u93l2",
      unit: 93,
      lesson: 2,
      title: "Agreeing terms",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Ask for a quote, agree terms with a supplier and get a firm commitment on delivery.",
      items: [
        { id: "nl-u93l2-contract", type: "vocab", front: "het contract", reading: "hetcontract", meaning: "contract", example: { jp: "Lees het contract goed voordat je tekent, want daarna is het te laat.", en: "Read the contract carefully before you sign, because after that it's too late." }, accept: ["written agreement", "deal (contract)", "signed agreement"], drill: { jp: "Ik heb het contract nog niet getekend", en: "I haven't signed the contract yet" }, hint: "kon-TRAKT. A het-word; plural contracten. Een vast contract = a permanent contract; een tijdelijk contract = a temporary one." },
        { id: "nl-u93l2-instemmen", type: "vocab", front: "instemmen", reading: "instemmen", meaning: "to consent (agree to)", example: { jp: "De meeste werknemers stemden in met het plan, omdat het voor iedereen voordelen had.", en: "Most employees agreed to the plan, because it had advantages for everyone." }, accept: ["agree to", "assent", "go along with"], drill: { jp: "Ik kan daar niet mee instemmen", en: "I can't agree to that" }, hint: "IN-stem-men. Separable: ik stem in, stemde in, heeft ingestemd. Always instemmen met. Built on stemmen (u32), to vote. Formal for akkoord gaan." },
        { id: "nl-u93l2-toezegging", type: "vocab", front: "de toezegging", reading: "detoezegging", meaning: "commitment (pledge)", example: { jp: "De directeur deed de toezegging dat niemand ontslagen zou worden, maar een jaar later moesten er toch tien mensen weg.", en: "The director gave an undertaking that nobody would be fired, but a year later ten people had to go after all." }, accept: ["pledge", "undertaking", "assurance"], drill: { jp: "De toezegging staat in de e-mail", en: "The commitment is in the email" }, hint: "TOO-zeg-ghing. Plural: toezeggingen. From toezeggen, to promise. More formal and more binding-sounding than een belofte (u62): een toezegging doen." },
        { id: "nl-u93l2-offerte", type: "vocab", front: "de offerte", reading: "deofferte", meaning: "price quote", example: { jp: "Vraag altijd bij drie bedrijven een offerte, want de ene is vaak veel duurder dan de andere.", en: "Always ask three companies for a quote, because one is often much more expensive than another." }, accept: ["cost estimate", "quote for a job", "tender (quote)"], drill: { jp: "De offerte komt morgen per e-mail", en: "The quote will come by email tomorrow" }, hint: "of-FER-te. Plural: offertes. A written price for a job before you agree to it: een offerte aanvragen = to ask for a quote. A false friend: an offer in general is het aanbod." },
        { id: "nl-u93l2-leverancier", type: "vocab", front: "de leverancier", reading: "deleverancier", meaning: "supplier", example: { jp: "Onze leverancier kan pas over twee weken leveren, dus we moeten een andere zoeken.", en: "Our supplier can't deliver for two weeks, so we'll have to find another one." }, accept: ["vendor", "provider", "purveyor"], drill: { jp: "De leverancier is weer te laat", en: "The supplier is late again" }, hint: "lay-ve-ran-SEER — French-style ending. Plural: leveranciers. From leveren: the firm that supplies goods to a shop or business." },
        { id: "nl-u93l2-leveren", type: "vocab", front: "leveren", reading: "leveren", meaning: "to deliver (supply)", example: { jp: "Het bedrijf levert groente aan restaurants in heel Utrecht, ook op zondag.", en: "The company supplies vegetables to restaurants all over Utrecht, Sundays included." }, accept: ["hand over (goods)", "furnish", "deliver goods"], drill: { jp: "Kunnen jullie morgen al leveren", en: "Can you deliver as early as tomorrow" }, hint: "LAY-ve-ren. Regular: leverde, heeft geleverd. Iets leveren aan iemand = to supply something to someone. Also of effort: goed werk leveren. Not the same as opleveren (u52), to yield." },
      ],
    },
    {
      id: "nl-u93l3",
      unit: 93,
      lesson: 3,
      title: "The market and the competition",
      cefr: "B2",
      dominantMode: "recognize",
      canDo: "Talk about a firm's position in the market: its competitors, its strategy, its margins and its turnover.",
      items: [
        { id: "nl-u93l3-concurrentie", type: "vocab", front: "de concurrentie", reading: "deconcurrentie", meaning: "competition (business rivalry)", example: { jp: "Door de concurrentie van internet hebben veel kleine winkels het moeilijk.", en: "Because of competition from the internet, many small shops are struggling." }, accept: ["rivalry", "market rivalry", "competitors (collectively)"], drill: { jp: "De concurrentie is hier groot", en: "The competition here is fierce" }, hint: "kon-kuu-REN-see — the t is said s. No plural. Rivalry between businesses, never a sports contest (that is de wedstrijd, u44). Moordende concurrentie = cut-throat competition." },
        { id: "nl-u93l3-concurrent", type: "vocab", front: "de concurrent", reading: "deconcurrent", meaning: "competitor", example: { jp: "Onze grootste concurrent is goedkoper geworden, dus wij moeten ook iets doen.", en: "Our biggest competitor has got cheaper, so we have to do something too." }, accept: ["rival", "business rival", "rival firm"], drill: { jp: "De concurrent is veel goedkoper", en: "The competitor is much cheaper" }, hint: "kon-kuu-RENT, stress at the end. Plural: concurrenten. A business rival. Concurrerend = competitive: concurrerende prijzen." },
        { id: "nl-u93l3-aanbod", type: "vocab", front: "het aanbod", reading: "hetaanbod", meaning: "supply (range on offer)", example: { jp: "Het aanbod aan huizen is te klein, waardoor de prijzen elk jaar hoger worden.", en: "The supply of houses is too small, which is why prices go up every year." }, accept: ["range on offer", "selection", "what's on offer"], drill: { jp: "Het aanbod in deze winkel is groot", en: "The range in this shop is big" }, hint: "AAN-bot. A het-word, no usual plural. Two senses: an offer you receive (een aanbod krijgen) and the supply or range on offer. Vraag en aanbod = supply and demand." },
        { id: "nl-u93l3-strategie", type: "vocab", front: "de strategie", reading: "destrategie", meaning: "strategy", example: { jp: "De strategie van het bedrijf is om eerst in Nederland te groeien en pas daarna naar het buitenland te gaan.", en: "The company's strategy is to grow in the Netherlands first and only then to go abroad." }, accept: ["plan of action", "game plan", "approach (strategic)"], drill: { jp: "De strategie werkt nog niet", en: "The strategy isn't working yet" }, hint: "stra-te-GHEE, stress at the end. Plural: strategieën, with the trema (u1). Strategisch = strategic." },
        { id: "nl-u93l3-marge", type: "vocab", front: "de marge", reading: "demarge", meaning: "margin", example: { jp: "De marge op koffie is groot, dus restaurants verdienen er veel aan.", en: "The margin on coffee is big, so restaurants make a lot of money on it." }, accept: ["profit margin", "markup", "leeway (margin)"], drill: { jp: "De marge is erg klein", en: "The margin is very small" }, hint: "MAR-zhe — a soft French g. Plural: marges. The profit margin, and also the margin of a page or of error." },
        { id: "nl-u93l3-omzet", type: "vocab", front: "de omzet", reading: "deomzet", meaning: "turnover (revenue)", example: { jp: "Het bedrijf had dit jaar een omzet van twee miljoen euro, maar de winst was klein.", en: "The company had a turnover of two million euros this year, but the profit was small." }, accept: ["revenue", "takings", "sales (total)"], drill: { jp: "De omzet is dit jaar hoger", en: "Turnover is higher this year" }, hint: "OM-zet. No usual plural. The total sales, not the profit (de winst, u66). Literally 'what is turned over'." },
      ],
    },
    {
      id: "nl-u93l4",
      unit: 93,
      lesson: 4,
      title: "Growing or going under",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Report business news: investments, profitable or bankrupt firms, mergers and takeovers.",
      items: [
        { id: "nl-u93l4-investering", type: "vocab", front: "de investering", reading: "deinvestering", meaning: "investment", example: { jp: "Een goede fiets is een investering: hij is duur, maar je gebruikt hem jaren.", en: "A good bike is an investment: it's expensive, but you use it for years." }, accept: ["outlay", "capital outlay", "stake (investment)"], drill: { jp: "De investering heeft veel opgeleverd", en: "The investment has paid off well" }, hint: "in-ves-TAY-ring. Plural: investeringen. From investeren (u66). Een investering doen = to make an investment." },
        { id: "nl-u93l4-winstgevend", type: "vocab", front: "winstgevend", reading: "winstgevend", meaning: "profitable", example: { jp: "Het restaurant was pas na drie jaar winstgevend, terwijl de eigenaar dat al na één jaar had verwacht.", en: "The restaurant only became profitable after three years, while the owner had expected it after one." }, accept: ["lucrative", "money-making", "in profit"], drill: { jp: "Is het bedrijf al winstgevend", en: "Is the company profitable yet" }, hint: "WINST-ghay-vent — the final d is said t. -e form winstgevende. de winst (u66) + gevend (giving): profit-giving." },
        { id: "nl-u93l4-failliet", type: "vocab", front: "failliet", reading: "failliet", meaning: "bankrupt", example: { jp: "Door de hoge prijzen zijn veel kleine bedrijven failliet gegaan, en honderden mensen verloren hun baan.", en: "Because of the high prices many small companies have gone bankrupt, and hundreds of people lost their jobs." }, accept: ["insolvent", "bust", "broke (company)"], drill: { jp: "Het bedrijf gaat bijna failliet", en: "The company is about to go bankrupt" }, hint: "fai-YEET — the ll is said like a y. -e form failliete. Failliet gaan = to go bankrupt, with zijn: is failliet gegaan. The noun is het faillissement." },
        { id: "nl-u93l4-fusie", type: "vocab", front: "de fusie", reading: "defusie", meaning: "merger", example: { jp: "Door de fusie van twee ziekenhuizen moeten patiënten nu vaak naar een andere stad.", en: "Because two hospitals have merged, patients now often have to go to another town." }, accept: ["amalgamation", "fusion", "consolidation"], drill: { jp: "De fusie is nog niet zeker", en: "The merger isn't certain yet" }, hint: "FUU-zee. Plural: fusies. A merger of companies, schools or towns. Fuseren = to merge." },
        { id: "nl-u93l4-overnemen", type: "vocab", front: "overnemen", reading: "overnemen", meaning: "to take over", example: { jp: "Een buitenlands bedrijf wil de fabriek overnemen, maar de werknemers zijn bang voor hun baan.", en: "A foreign company wants to take over the factory, but the employees are afraid for their jobs." }, accept: ["buy out", "take charge of", "adopt (an idea)"], drill: { jp: "Kun jij mijn werk even overnemen", en: "Can you take over my work for a bit" }, hint: "OH-ver-nay-men. Separable: ze nemen het over, nam over, heeft overgenomen. Three senses: take over a company, take over a task, and adopt or copy (een idee overnemen)." },
        { id: "nl-u93l4-overname", type: "vocab", front: "de overname", reading: "deovername", meaning: "takeover (acquisition)", example: { jp: "De overname gaat pas door als de werknemers ermee instemmen.", en: "The takeover will only go ahead if the employees agree to it." }, accept: ["acquisition", "buyout", "company purchase"], drill: { jp: "De overname was groot nieuws", en: "The takeover was big news" }, hint: "OH-ver-naa-me. Plural: overnames. From overnemen. Een vijandige overname = a hostile takeover." },
      ],
    },
  ],
};
