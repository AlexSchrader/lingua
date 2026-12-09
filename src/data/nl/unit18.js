// NL Unit 18 — Winkelen en geld ("Shopping and money") — A1
// Slot u18, coverage strand ("Vocabulary 4"). Theme fixed by the A1 allocation:
// shopping and paying. Conventions are declared in nl/unit1.js.
//
// NETHERLANDS USAGE: pinnen (pay by debit card / withdraw cash) is the default
// way to pay, many shops are card-only, and the till phrases (Wilt u het
// bonnetje? Dat is samen …) are taught as the learner will actually hear them.
// The customer is addressed with u. veel is carded here (no earlier slot owns it);
// hoeveel is u12's and is used freely.
// Prices: twee euro vijftig — no plural on euro after a number.
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT18 = {
  id: "nl-u18",
  lang: "nl",
  title: "Winkelen en geld",
  order: 18,
  stage: "a1",
  lessons: [
    {
      id: "nl-u18l1",
      unit: 18,
      lesson: 1,
      title: "Money and prices",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Ask what something costs and understand the answer, up to hundreds and thousands: Hoeveel kost het brood? — Twee euro. Pay in notes or coins.",
      items: [
        { id: "nl-u18l1-geld", type: "vocab", front: "het geld", reading: "hetgeld", meaning: "money", example: { jp: "Ik heb nu geen geld.", en: "I have no money right now." }, accept: ["funds", "currency", "cash"], drill: { jp: "Waar is het geld", en: "Where is the money" }, hint: "KHELT: the g is in the throat, the final d says t. A het-word with no plural — geld is always singular. Geld pinnen = to get cash out of a machine." },
        { id: "nl-u18l1-euro", type: "vocab", front: "de euro", reading: "deeuro", meaning: "euro", example: { jp: "Het brood kost twee euro.", en: "The bread costs two euros." }, accept: ["euros", "eur", "euro coin"], drill: { jp: "De euro is het geld in Nederland", en: "The euro is the money in the Netherlands" }, hint: "EU-roh — the eu of keuken, not English 'you'. After a number it stays singular: twee euro. Prices are said twee euro vijftig and written €2,50 — with a comma." },
        { id: "nl-u18l1-kosten", type: "vocab", front: "kosten", reading: "kosten", meaning: "to cost", example: { jp: "Wat kost de koffie hier?", en: "What does the coffee cost here?" }, accept: ["be priced at", "come to", "sell for"], drill: { jp: "De appels kosten twee euro", en: "The apples cost two euros" }, hint: "KOS-ten. Wat kost het? and Hoeveel kost het? both mean 'How much is it?'. Perfect: heeft gekost. De kosten (plural noun) = the costs." },
        { id: "nl-u18l1-munt", type: "vocab", front: "de munt", reading: "demunt", meaning: "coin", example: { jp: "In mijn tas zitten veel munten.", en: "There are lots of coins in my bag." }, accept: ["coins", "piece of money", "euro coin (munt)"], drill: { jp: "De munt is heel klein", en: "The coin is very small" }, hint: "MUNT, the short Dutch u of 'fur'. Plural: munten. Euro coins go down to 5 cent in daily use; at the till a cash total is rounded to the nearest 5 cent. A banknote is het briefje." },
        { id: "nl-u18l1-betalen", type: "vocab", front: "betalen", reading: "betalen", meaning: "to pay", example: { jp: "Ik betaal de koffie.", en: "I will pay for the coffee." }, accept: ["pay for", "settle (a bill)", "foot the bill"], drill: { jp: "Mag ik hier betalen", en: "May I pay here" }, hint: "be-TAA-len, stress on taa. No 'for' needed: ik betaal de koffie. Inseparable, so no ge- in the perfect: heeft betaald. In a café: Mag ik betalen? = Can I have the bill?" },
        { id: "nl-u18l1-veel", type: "vocab", front: "veel", reading: "veel", meaning: "a lot (much)", example: { jp: "Deze jas kost veel geld.", en: "This coat costs a lot of money." }, accept: ["many", "much", "lots"], drill: { jp: "Wij hebben niet veel tijd", en: "We do not have much time" }, hint: "VAYL, long ee. Both 'much' and 'many': veel geld, veel klanten. Te veel = too much. More is meer, most is meest — hence meestal (u17). Hoeveel (u12) is hoe + veel." },
        { id: "nl-u18l1-honderd", type: "vocab", front: "honderd", reading: "honderd", meaning: "a hundred", example: { jp: "Ik betaal honderd euro voor de fiets.", en: "I'm paying a hundred euros for the bike." }, accept: ["100", "one hundred", "hundred"], drill: { jp: "Ik zie honderd huizen", en: "I see a hundred houses" }, hint: "HON-dert (final d = t). No een in front: honderd = a hundred. Tweehonderd = 200, written as one word." },
        { id: "nl-u18l1-duizend", type: "vocab", front: "duizend", reading: "duizend", meaning: "a thousand", example: { jp: "Duizend euro? Dat is veel geld!", en: "A thousand euros? That's a lot of money!" }, accept: ["1000", "one thousand", "thousand (1000)"], drill: { jp: "Deze fiets kost duizend euro", en: "This bike costs a thousand euros" }, hint: "DUY-zunt, ui as in huis; final d said t. No een in front: duizend = a thousand. Tweeduizend = 2000. Written with a dot — 1.000 — because the comma is for decimals: 1,50 euro." },
      ],
    },
    {
      id: "nl-u18l2",
      unit: 18,
      lesson: 2,
      title: "In the shop",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Find your way round a shop — the prices, the offers, the checkout — and answer Heeft u een tas nodig?",
      items: [
        { id: "nl-u18l2-prijs", type: "vocab", front: "de prijs", reading: "deprijs", meaning: "price", example: { jp: "Deze jas is mooi en de prijs is goed.", en: "This coat is nice and the price is good." }, accept: ["prize", "price tag", "cost (price)"], drill: { jp: "Wat is de prijs", en: "What is the price" }, hint: "PRAYS — ij is roughly 'ay'. Plural: prijzen (s → z). Also a PRIZE: de eerste prijs = first prize." },
        { id: "nl-u18l2-kassa", type: "vocab", front: "de kassa", reading: "dekassa", meaning: "checkout", example: { jp: "Waar is de kassa, alstublieft?", en: "Where is the checkout, please?" }, accept: ["till", "cash register", "checkout counter"], drill: { jp: "De kassa is daar links", en: "The checkout is over there on the left" }, hint: "KAS-sa. Plural: kassa's — an apostrophe before the s after a final long vowel. At the supermarket kassa you pay, pack your own bag and hear Bonnetje erbij?" },
        { id: "nl-u18l2-tas", type: "vocab", front: "de tas", reading: "detas", meaning: "bag", example: { jp: "Heeft u een tas nodig?", en: "Do you need a bag?" }, accept: ["handbag", "shopping bag", "carrier bag"], drill: { jp: "De tas is te klein", en: "The bag is too small" }, hint: "TAS, short a. Plural: tassen. Shops charge for plastic bags, so most people bring their own — expect Heeft u een tas nodig? at every till." },
        { id: "nl-u18l2-aanbieding", type: "vocab", front: "de aanbieding", reading: "deaanbieding", meaning: "special offer", example: { jp: "De kaas is deze week in de aanbieding.", en: "The cheese is on offer this week." }, accept: ["offer", "deal", "on sale (offer)"], drill: { jp: "Is de koffie in de aanbieding", en: "Is the coffee on offer" }, hint: "AAN-bee-ding. Plural: aanbiedingen. In de aanbieding = on offer. Supermarkets run new ones every week, like 1 + 1 gratis (buy one, get one free)." },
        { id: "nl-u18l2-gratis", type: "vocab", front: "gratis", reading: "gratis", meaning: "free (no cost)", example: { jp: "Het water is hier gratis.", en: "The water is free here." }, accept: ["for free", "free of charge", "at no cost"], drill: { jp: "Is de tas gratis", en: "Is the bag free" }, hint: "KHRAA-tis — the g is in the throat, not the English g of 'grass'. Only 'free of cost'; free as in time off is vrij (coming in unit 20)." },
        { id: "nl-u18l2-verkoper", type: "vocab", front: "de verkoper", reading: "deverkoper", meaning: "shop assistant", example: { jp: "De verkoper spreekt ook Engels.", en: "The shop assistant speaks English too." }, accept: ["salesperson", "seller", "salesman"], drill: { jp: "Waar is de verkoper", en: "Where is the shop assistant" }, hint: "ver-KOH-per: from verkopen (to sell, which comes in lesson 4). Plural: verkopers. A woman is de verkoopster. You will hear: Kan ik u helpen? = Can I help you?" },
        { id: "nl-u18l2-zaak", type: "vocab", front: "de zaak", reading: "dezaak", meaning: "business (shop, matter)", example: { jp: "Mijn vader heeft een zaak in het centrum.", en: "My father has a business in the centre." }, accept: ["business", "shop", "store", "matter"], drill: { jp: "De zaak in de straat is te duur", en: "The shop in the street is too expensive" }, hint: "Long aa: zaak. A de-word; plural zaken. A shop or business, and also a matter or case: Dat is jouw zaak = that is your business." },
        { id: "nl-u18l2-veertig", type: "vocab", front: "veertig", reading: "veertig", meaning: "forty", example: { jp: "Die jas kost maar veertig euro: hij is in de aanbieding.", en: "That coat only costs forty euros: it's on special offer." }, accept: ["40", "number forty", "forty of them"], drill: { jp: "De tas kost veertig euro", en: "The bag costs forty euros" }, hint: "VAYR-tukh — like veertien: veer-, not vier-. Tweeënveertig = 42: twee-en-veertig, with a trema so the ee and e stay apart." },
      ],
    },
    {
      id: "nl-u18l3",
      unit: 18,
      lesson: 3,
      title: "Paying",
      cefr: "A1",
      dominantMode: "produce",
      canDo: "Pay by card or in cash, get your change and receipt: Kan ik pinnen? — Ja. Dat is samen negen euro.",
      items: [
        { id: "nl-u18l3-pinnen", type: "vocab", front: "pinnen", reading: "pinnen", meaning: "to pay by card", example: { jp: "Ik heb geen contant geld, maar ik kan pinnen.", en: "I have no cash, but I can pay by card." }, accept: ["pay with a debit card", "use your card", "withdraw cash"], drill: { jp: "Kan ik hier pinnen", en: "Can I pay by card here" }, hint: "PIN-nen — from the PIN code. Everyday Dutch for paying with a debit card, and also for getting cash from a machine (geld pinnen). Signs saying Alleen pinnen mean card only." },
        { id: "nl-u18l3-contant", type: "vocab", front: "contant", reading: "contant", meaning: "in cash", example: { jp: "Mag ik contant betalen?", en: "May I pay in cash?" }, accept: ["cash", "with cash", "in notes and coins"], drill: { jp: "Ik betaal altijd contant", en: "I always pay cash" }, hint: "kon-TANT, stressed at the end. Contant betalen = to pay cash; contant geld = cash. Not every Dutch shop takes it any more." },
        { id: "nl-u18l3-pinpas", type: "vocab", front: "de pinpas", reading: "depinpas", meaning: "debit card", example: { jp: "Ik betaal met mijn pinpas.", en: "I pay with my debit card." }, accept: ["bank card", "card (for paying)", "cash card"], drill: { jp: "De pinpas zit in mijn tas", en: "The debit card is in my bag" }, hint: "PIN-pas. Plural: pinpassen. The everyday bank card; credit cards are much less used in Dutch shops. For trams and trains people also tap it — or use the ov-chipkaart." },
        { id: "nl-u18l3-bonnetje", type: "vocab", front: "het bonnetje", reading: "hetbonnetje", meaning: "receipt", example: { jp: "Wilt u het bonnetje? Nee, bedankt.", en: "Would you like the receipt? No, thanks." }, accept: ["sales slip", "till receipt", "proof of purchase"], drill: { jp: "Ik wil het bonnetje graag", en: "I would like the receipt" }, hint: "BON-ne-tye: a lexicalised diminutive (de bon + -netje), so it is a het-word. Plural: bonnetjes. At the till it is often just Bonnetje?" },
        { id: "nl-u18l3-wisselgeld", type: "vocab", front: "het wisselgeld", reading: "hetwisselgeld", meaning: "change (money)", example: { jp: "Hier is het wisselgeld.", en: "Here is your change." }, accept: ["small change", "change back", "coins back"], drill: { jp: "Het wisselgeld is twee euro", en: "The change is two euros" }, hint: "WIS-sel-khelt: wisselen (to change) + geld, so a het-word like geld. What you get back at the till; loose coins in your pocket are kleingeld." },
        { id: "nl-u18l3-samen", type: "vocab", front: "samen", reading: "samen", meaning: "together", example: { jp: "Dat is samen negen euro.", en: "That comes to nine euros altogether." }, accept: ["in total (together)", "altogether", "jointly"], drill: { jp: "Wij gaan samen naar de markt", en: "We are going to the market together" }, hint: "SAA-men. At the till, samen means 'all together, in total': Dat is samen negen euro. Anywhere else it is plain 'together': we wonen samen." },
        { id: "nl-u18l3-houden", type: "vocab", front: "houden", reading: "houden", meaning: "to keep (hold)", example: { jp: "U mag het wisselgeld houden.", en: "You may keep the change." }, accept: ["keep", "hold", "retain", "hang on to"], drill: { jp: "Mag ik het bonnetje houden", en: "May I keep the receipt" }, hint: "HOW-duh — ou as in 'how'. Irregular: past hield, perfect heeft gehouden. Houden = to keep or hold; houden van (coming in unit 22) = to love." },
        { id: "nl-u18l3-zestig", type: "vocab", front: "zestig", reading: "zestig", meaning: "sixty", example: { jp: "Dat is samen zestig euro. Kan ik pinnen?", en: "That's sixty euros altogether. Can I pay by card?" }, accept: ["60", "number sixty", "sixty of them"], drill: { jp: "Een uur heeft zestig minuten", en: "An hour has sixty minutes" }, hint: "ZES-tukh. Regular: zes + -tig. Zestig is also the speed limit on many roads outside town, and een minuut heeft zestig seconden." },
      ],
    },
    {
      id: "nl-u18l4",
      unit: 18,
      lesson: 4,
      title: "What do you need?",
      cefr: "A1",
      dominantMode: "produce",
      canDo: "Say what you are looking for and what you need, and buy things by the piece: Ik zoek een jas. Ik heb een tas nodig.",
      items: [
        { id: "nl-u18l4-zoeken", type: "vocab", front: "zoeken", reading: "zoeken", meaning: "to look for", example: { jp: "Ik zoek een warme jas.", en: "I am looking for a warm coat." }, accept: ["search", "seek", "search for"], drill: { jp: "Ik moet mijn bril zoeken", en: "I have to look for my glasses" }, hint: "ZOO-ken — oe is 'oo'. No 'for': ik zoek een jas. Past zocht, zochten — perfect heeft gezocht. kijken (u17) is to look AT." },
        { id: "nl-u18l4-nodig", type: "vocab", front: "nodig", reading: "nodig", meaning: "needed", example: { jp: "Ik heb een nieuwe broek nodig.", en: "I need new trousers." }, accept: ["necessary", "required", "need (nodig hebben)"], drill: { jp: "Wat heb jij nodig", en: "What do you need" }, hint: "NOH-dukh — the final g is in the throat. Dutch says 'I have it necessary': ik heb een tas nodig = I need a bag. nodig goes to the end of the clause." },
        { id: "nl-u18l4-verkopen", type: "vocab", front: "verkopen", reading: "verkopen", meaning: "to sell", example: { jp: "Deze winkel verkoopt kaas en brood.", en: "This shop sells cheese and bread." }, accept: ["sell off", "be selling", "flog"], drill: { jp: "Wij willen onze fiets verkopen", en: "We want to sell our bike" }, hint: "ver-KOH-pen: ver- + kopen (u13, to buy). Past verkocht — perfect heeft verkocht, no ge- after ver-. Te koop = for sale." },
        { id: "nl-u18l4-genoeg", type: "vocab", front: "genoeg", reading: "genoeg", meaning: "enough", example: { jp: "Heb je genoeg geld?", en: "Do you have enough money?" }, accept: ["sufficient", "plenty", "adequate"], drill: { jp: "Wij hebben genoeg brood", en: "We have enough bread" }, hint: "khuh-NOOKH — throat g at both ends, oe = 'oo'. Before or after the noun: genoeg geld or geld genoeg. Het is genoeg = That's enough." },
        { id: "nl-u18l4-stuk", type: "vocab", front: "het stuk", reading: "hetstuk", meaning: "piece", example: { jp: "Een stuk kaas, alstublieft.", en: "A piece of cheese, please." }, accept: ["bit", "item (per piece)", "chunk"], drill: { jp: "Het stuk kaas is te groot", en: "The piece of cheese is too big" }, hint: "STUK, the u of 'fur' cut short. Plural: stukken. No 'of' after it: een stuk kaas. Per stuk = each: één euro per stuk." },
        { id: "nl-u18l4-klant", type: "vocab", front: "de klant", reading: "deklant", meaning: "customer", example: { jp: "Er zijn veel klanten in de winkel.", en: "There are a lot of customers in the shop." }, accept: ["client", "shopper", "buyer"], drill: { jp: "De klant wil betalen", en: "The customer wants to pay" }, hint: "KLANT. Plural: klanten. De klant is koning = the customer is king. Staff address a klant with u." },
        { id: "nl-u18l4-kwijt", type: "vocab", front: "kwijt", reading: "kwijt", meaning: "lost (gone)", example: { jp: "Ik ben mijn pinpas kwijt.", en: "I've lost my bank card." }, accept: ["lost", "gone", "missing", "mislaid"], drill: { jp: "Mijn zoon is zijn tas kwijt", en: "My son has lost his bag" }, hint: "KWAYT — ij = 'ay'. Said with zijn, not hebben: ik ben mijn tas kwijt = I've lost my bag (literally: I am without it)." },
        { id: "nl-u18l4-zeventig", type: "vocab", front: "zeventig", reading: "zeventig", meaning: "seventy", example: { jp: "Ik heb zeventig euro nodig voor een nieuwe jas.", en: "I need seventy euros for a new coat." }, accept: ["70", "number seventy", "seventy of them"], drill: { jp: "Mijn oma is zeventig", en: "My grandma is seventy" }, hint: "ZAY-vun-tukh. Regular: zeven + -tig. Seventy-five = vijfenzeventig: the unit first, glued on with en." },
      ],
    },
  ],
};
