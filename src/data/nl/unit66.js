// NL Unit 66 — Geld en economie ("Money and the economy") — B1
// Slot u66, theme: the economy, income and spending, saving and investing, business.
// sparen (u27), de bank (u16) and de markt (u7) were carded in A1/A2, as were het geld,
// het salaris, de belasting, werkloos and verliezen: used freely, none re-carded.
// de schuld, lenen, de rente and the other debt words are u80's; procent is u87's —
// kept out of the examples. de groei went to u59 first. Refills stay in theme: de recessie, de koopkracht, het loon,
// rondkomen, betaalbaar, bezuinigen, het spaargeld, het aandeel, de beurs, het pensioen,
// de ondernemer, de handel, arm, de armoede.
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT66 = {
  id: "nl-u66",
  lang: "nl",
  title: "Geld en economie",
  order: 66,
  stage: "b1",
  lessons: [
    {
      id: "nl-u66l1",
      unit: 66,
      lesson: 1,
      title: "How the economy is doing",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Follow and explain economic news: recession, crisis, inflation, unemployment and what your money can still buy.",
      items: [
        { id: "nl-u66l1-economie", type: "vocab", front: "de economie", reading: "deeconomie", meaning: "economy", example: { jp: "De economie groeit weer, hoewel veel mensen nog steeds weinig geld hebben.", en: "The economy is growing again, although many people still have little money." }, accept: ["economic system", "national economy", "economics"], drill: { jp: "De economie van Nederland is sterk", en: "The Dutch economy is strong" }, hint: "ay-ko-no-MEE, stress at the end. Plural: economieën (trema, u1). Economisch = economic. Also the school subject, economics." },
        { id: "nl-u66l1-crisis", type: "vocab", front: "de crisis", reading: "decrisis", meaning: "crisis", example: { jp: "Tijdens de crisis verloren veel mensen hun baan, waardoor ze hun huis moesten verkopen.", en: "During the crisis many people lost their jobs, which meant they had to sell their homes." }, accept: ["emergency", "slump", "hard times"], drill: { jp: "De crisis duurde drie jaar", en: "The crisis lasted three years" }, hint: "KREE-sis. Plural: crises (KREE-ses) or crisissen. De economische crisis van 2008 is often called de kredietcrisis." },
        { id: "nl-u66l1-recessie", type: "vocab", front: "de recessie", reading: "derecessie", meaning: "recession", example: { jp: "Economen verwachten een recessie, omdat bedrijven steeds minder verkopen.", en: "Economists expect a recession, because companies are selling less and less." }, accept: ["economic downturn", "slowdown", "shrinking economy"], drill: { jp: "Na de recessie groeit de economie weer", en: "After the recession the economy grows again" }, hint: "re-SES-see. Plural: recessies. Officially two quarters in a row of a shrinking economy. Worse is een crisis; better is groei (u59)." },
        { id: "nl-u66l1-inflatie", type: "vocab", front: "de inflatie", reading: "deinflatie", meaning: "inflation", example: { jp: "Door de inflatie is alles duurder, terwijl mijn salaris hetzelfde blijft.", en: "Because of inflation everything is more expensive, while my salary stays the same." }, accept: ["rising prices", "price rises", "price inflation"], drill: { jp: "De inflatie is weer gedaald", en: "Inflation has fallen again" }, hint: "in-FLAA-tsee — -tie said 'tsee'. Uncountable. De inflatie stijgt or daalt; when it is high, alles wordt duurder." },
        { id: "nl-u66l1-werkloosheid", type: "vocab", front: "de werkloosheid", reading: "dewerkloosheid", meaning: "unemployment", example: { jp: "De werkloosheid is laag, dus veel bedrijven zoeken nu mensen.", en: "Unemployment is low, so many companies are now looking for people." }, accept: ["joblessness", "lack of work", "unemployment rate"], drill: { jp: "De werkloosheid in de stad stijgt", en: "Unemployment in the city is rising" }, hint: "werk-LOHS-hayt. Uncountable. werkloos (u24) + -heid. The rate is given as a percentage: de werkloosheid is laag." },
        { id: "nl-u66l1-koopkracht", type: "vocab", front: "de koopkracht", reading: "dekoopkracht", meaning: "purchasing power", example: { jp: "Omdat de prijzen sneller stijgen dan de salarissen, daalt de koopkracht van veel gezinnen.", en: "Because prices are rising faster than salaries, many families' purchasing power is falling." }, accept: ["buying power", "spending power", "what your money buys"], drill: { jp: "De koopkracht stijgt dit jaar", en: "Purchasing power is rising this year" }, hint: "KOHP-krakht — kopen (u13) + de kracht (strength). Uncountable. Heard on every Dutch news bulletin in budget week (Prinsjesdag)." },
      ],
    },
    {
      id: "nl-u66l2",
      unit: 66,
      lesson: 2,
      title: "Income and spending",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Talk about what you earn and spend, whether things are affordable and whether you can make ends meet.",
      items: [
        { id: "nl-u66l2-inkomen", type: "vocab", front: "het inkomen", reading: "hetinkomen", meaning: "income", example: { jp: "Met één inkomen is het moeilijk om in Amsterdam te wonen, omdat de huur zo hoog is.", en: "On one income it's hard to live in Amsterdam, because the rent is so high." }, accept: ["earnings", "revenue", "money coming in"], drill: { jp: "Het inkomen van het gezin is laag", en: "The family's income is low" }, hint: "IN-koh-men. A het-word; plural inkomens. Bruto = gross, netto = net. Het inkomen is all money coming in; het salaris (u24) is the pay from a job." },
        { id: "nl-u66l2-loon", type: "vocab", front: "het loon", reading: "hetloon", meaning: "wage", example: { jp: "Zijn loon is niet hoog, maar hij vindt zijn werk wel heel leuk.", en: "His wage isn't high, but he really does enjoy his work." }, accept: ["wages", "hourly pay", "pay packet"], drill: { jp: "Het loon komt elke maand", en: "The wages come every month" }, hint: "LOHN — long oo. A het-word; plural lonen. Het minimumloon = minimum wage. Loon is pay for work, often by the hour or week; het salaris (u24) is a monthly salary." },
        { id: "nl-u66l2-uitgave", type: "vocab", front: "de uitgave", reading: "deuitgave", meaning: "expense (money spent)", example: { jp: "De huur is onze grootste uitgave, dus we zoeken een kleiner huis.", en: "The rent is our biggest expense, so we're looking for a smaller house." }, accept: ["expenditure", "spending", "outgoing"], drill: { jp: "De uitgave was te hoog", en: "The expense was too high" }, hint: "UYT-khaa-ve — ui of u1, throat g. Plural: uitgaven. From uitgeven (u27), to spend. Also an edition of a book or magazine." },
        { id: "nl-u66l2-rondkomen", type: "vocab", front: "rondkomen", reading: "rondkomen", meaning: "to make ends meet", example: { jp: "Sinds ik minder werk, kan ik nauwelijks rondkomen van mijn salaris.", en: "Since I've been working less, I can barely make ends meet on my salary." }, accept: ["get by", "manage on money", "cope financially"], drill: { jp: "Veel studenten kunnen moeilijk rondkomen", en: "Many students find it hard to make ends meet" }, hint: "RONT-koh-men. Separable, with zijn: ik kom rond, kwam rond, ben rondgekomen. Rondkomen VAN = live on: rondkomen van een klein inkomen." },
        { id: "nl-u66l2-betaalbaar", type: "vocab", front: "betaalbaar", reading: "betaalbaar", meaning: "affordable", example: { jp: "Een huis in de stad is bijna niet meer betaalbaar, daarom wonen veel jonge mensen nog thuis.", en: "A house in the city is hardly affordable any more, which is why many young people still live at home." }, accept: ["reasonably priced", "not too expensive", "within budget"], drill: { jp: "Is dit huis nog betaalbaar", en: "Is this house still affordable" }, hint: "be-TAAL-baar. -e form: betaalbare woningen. betalen (u18) + -baar = -able. The opposite: onbetaalbaar (also 'priceless')." },
        { id: "nl-u66l2-bezuinigen", type: "vocab", front: "bezuinigen", reading: "bezuinigen", meaning: "to cut back (spend less)", example: { jp: "We moeten bezuinigen, omdat de rekening voor de stroom zo hoog is.", en: "We have to cut back, because the electricity bill is so high." }, accept: ["economise", "make cuts", "tighten your belt", "economize"], drill: { jp: "De regering wil op scholen bezuinigen", en: "The government wants to make cuts in schools" }, hint: "be-ZUY-ni-khen — ui of u1, throat g. Inseparable: bezuinigde, heeft bezuinigd. Bezuinigen OP = cut back on. De bezuiniging = a (spending) cut." },
      ],
    },
    {
      id: "nl-u66l3",
      unit: 66,
      lesson: 3,
      title: "Saving, investing and pensions",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Talk about where you keep your savings, whether you invest, and what happens when you retire.",
      items: [
        { id: "nl-u66l3-spaarrekening", type: "vocab", front: "de spaarrekening", reading: "despaarrekening", meaning: "savings account", example: { jp: "Ik zet elke maand honderd euro op mijn spaarrekening, zodat ik later een auto kan kopen.", en: "Every month I put a hundred euros into my savings account, so that I can buy a car later." }, accept: ["deposit account", "saving account", "bank savings"], drill: { jp: "De spaarrekening staat op mijn naam", en: "The savings account is in my name" }, hint: "SPAAR-ray-ke-ning — sparen (u27) + de rekening (u42). Plural: spaarrekeningen. Geld op je spaarrekening zetten = put money into savings." },
        { id: "nl-u66l3-spaargeld", type: "vocab", front: "het spaargeld", reading: "hetspaargeld", meaning: "savings (money put aside)", example: { jp: "Toen de wasmachine kapot was, betaalde ik een nieuwe van mijn spaargeld.", en: "When the washing machine broke, I paid for a new one out of my savings." }, accept: ["nest egg", "money put aside", "money saved"], drill: { jp: "Het spaargeld is bijna op", en: "The savings are almost gone" }, hint: "SPAAR-khelt — throat g, final d said t. A het-word, like het geld (u18); no plural. Your savings as money; de spaarrekening is where they sit." },
        { id: "nl-u66l3-investeren", type: "vocab", front: "investeren", reading: "investeren", meaning: "to invest", example: { jp: "Mijn oom investeert in een klein bedrijf, omdat hij in het idee gelooft.", en: "My uncle is investing in a small company, because he believes in the idea." }, accept: ["put money into", "fund", "back financially"], drill: { jp: "Ik wil in mijn opleiding investeren", en: "I want to invest in my education" }, hint: "in-ves-TAY-ren. Regular: investeerde, heeft geïnvesteerd (trema, u1). Investeren IN: in aandelen, in je opleiding. De investering = investment." },
        { id: "nl-u66l3-aandeel", type: "vocab", front: "het aandeel", reading: "hetaandeel", meaning: "share (stock)", example: { jp: "Hij koopt aandelen in grote bedrijven, maar hij weet dat hij ook geld kan verliezen.", en: "He buys shares in big companies, but he knows he can lose money too." }, accept: ["stock", "shares", "equity"], drill: { jp: "Het aandeel daalt vandaag", en: "The share price is falling today" }, hint: "AAN-dayl — aan + het deel (u50), so het. Plural: aandelen. Also 'share, part' in general: mijn aandeel in het werk." },
        { id: "nl-u66l3-beurs", type: "vocab", front: "de beurs", reading: "debeurs", meaning: "stock exchange (stock market)", example: { jp: "Toen de beurs viel, verloor mijn vader veel geld, omdat hij alles in aandelen had.", en: "When the stock market fell, my father lost a lot of money, because he had everything in shares." }, accept: ["stock market", "exchange", "bourse"], drill: { jp: "De beurs in Amsterdam is oud", en: "The Amsterdam stock exchange is old" }, hint: "BEURS — eu of u1. Plural: beurzen. Three senses: the stock exchange, a trade fair, and a grant (een beurs krijgen). Amsterdam's, from 1602, is the oldest in the world." },
        { id: "nl-u66l3-pensioen", type: "vocab", front: "het pensioen", reading: "hetpensioen", meaning: "pension", example: { jp: "Sinds mijn opa met pensioen is, heeft hij veel tijd voor zijn tuin.", en: "Since my grandpa retired, he has plenty of time for his garden." }, accept: ["retirement pay", "old-age pension", "retirement fund"], drill: { jp: "Het pensioen is niet hoog", en: "The pension isn't high" }, hint: "pen-SHOON — -sioen said 'shoon'. A het-word; plural pensioenen. Met pensioen gaan / zijn = retire / be retired. De AOW is the Dutch state pension." },
      ],
    },
    {
      id: "nl-u66l4",
      unit: 66,
      lesson: 4,
      title: "Business, rich and poor",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Talk about how a business is doing and about the gap between rich and poor.",
      items: [
        { id: "nl-u66l4-winst", type: "vocab", front: "de winst", reading: "dewinst", meaning: "profit", example: { jp: "Het bedrijf heeft dit jaar veel winst gemaakt, daarom krijgt iedereen een mooi cadeau.", en: "The company made a big profit this year, which is why everyone is getting a nice present." }, accept: ["gain", "earnings (profit)", "return"], drill: { jp: "De winst is dit jaar hoog", en: "Profit is high this year" }, hint: "WINST. Plural: winsten. Winst maken = make a profit. Also a win in sport, from winnen (u44)." },
        { id: "nl-u66l4-verlies", type: "vocab", front: "het verlies", reading: "hetverlies", meaning: "loss", example: { jp: "Omdat het restaurant al twee jaar verlies maakt, gaat het binnenkort dicht.", en: "Because the restaurant has been making a loss for two years, it's closing soon." }, accept: ["deficit", "losses", "shortfall"], drill: { jp: "Het verlies is groter dan gedacht", en: "The loss is bigger than expected" }, hint: "ver-LEES. A het-word; plural verliezen. Verlies maken = make a loss. From verliezen (u44); also a lost match, or the loss of a person." },
        { id: "nl-u66l4-ondernemer", type: "vocab", front: "de ondernemer", reading: "deondernemer", meaning: "entrepreneur (business owner)", example: { jp: "Als ondernemer moet je alles zelf regelen, maar je bent wel je eigen baas.", en: "As an entrepreneur you have to sort everything out yourself, but you are your own boss." }, accept: ["businessman", "businesswoman", "self-employed person"], drill: { jp: "De ondernemer begint een nieuwe winkel", en: "The entrepreneur is starting a new shop" }, hint: "on-der-NAY-mer. Plural: ondernemers. From ondernemen = undertake. A zzp'er (zet-zet-PAY-er) is a one-person business with no staff — very common in NL." },
        { id: "nl-u66l4-handel", type: "vocab", front: "de handel", reading: "dehandel", meaning: "trade (commerce)", example: { jp: "Handel is altijd belangrijk geweest voor Nederland, omdat het land aan zee ligt en grote havens heeft.", en: "Trade has always been important for the Netherlands, because the country lies on the sea and has big ports." }, accept: ["commerce", "trading", "business (trade)"], drill: { jp: "De handel met China groeit", en: "Trade with China is growing" }, hint: "HAN-del. Uncountable. Handel drijven = do business. Handelen = to act, or to trade." },
        { id: "nl-u66l4-arm", type: "vocab", front: "arm", reading: "arm", meaning: "poor (not rich)", example: { jp: "Ze waren vroeger heel arm, maar nu hebben ze een eigen bedrijf.", en: "They used to be very poor, but now they have their own business." }, accept: ["needy", "hard up", "broke"], drill: { jp: "Het land is nog steeds arm", en: "The country is still poor" }, hint: "ARM, rolled or throaty r. Spelled like de arm (u11), but with no article it's the adjective. -e form: arme mensen. Comparative armer, armst. Arme Daan! = poor Daan (pity)." },
        { id: "nl-u66l4-armoede", type: "vocab", front: "de armoede", reading: "dearmoede", meaning: "poverty", example: { jp: "In Nederland leven veel kinderen in armoede, hoewel het een rijk land is.", en: "In the Netherlands many children live in poverty, although it's a rich country." }, accept: ["being poor", "deprivation", "hardship"], drill: { jp: "De armoede in de stad neemt toe", en: "Poverty in the city is increasing" }, hint: "AR-moo-de — oe = 'oo'. Uncountable. arm + -oede. In armoede leven = live in poverty. The opposite is de rijkdom." },
      ],
    },
  ],
};
