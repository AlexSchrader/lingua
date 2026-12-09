// NL Unit 64 — Vermaak en media ("Entertainment and media") — B1
// Slot u64, theme: TV, radio, streaming, podcasts, reviews and adverts.
// All twelve allocation words are carded here. Refills stay in theme: de zender,
// de afstandsbediening, de documentaire, de presentator, de radio, het abonnement,
// het filmpje, de ondertiteling, gamen, aanraden, de acteur, de hoofdrol.
// de film, de bioscoop, het nieuws, de krant and de televisie were carded
// (het journaal went to u55 first) in A1/A2
// and are used freely. volgen belongs to u75, so "een serie volgen" is avoided.
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT64 = {
  id: "nl-u64",
  lang: "nl",
  title: "Vermaak en media",
  order: 64,
  stage: "b1",
  lessons: [
    {
      id: "nl-u64l1",
      unit: 64,
      lesson: 1,
      title: "Series and programmes on TV",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Talk about what you watch on TV and why: a series, an episode, a channel, a documentary — and where the remote is.",
      items: [
        { id: "nl-u64l1-serie", type: "vocab", front: "de serie", reading: "deserie", meaning: "series (TV)", example: { jp: "Ik kijk nu een Deense serie die zo spannend is dat ik niet kan stoppen.", en: "I'm watching a Danish series right now that is so exciting I can't stop." }, accept: ["TV series", "show (series)", "box set"], drill: { jp: "De serie heeft drie seizoenen", en: "The series has three seasons" }, hint: "SAY-ree. Plural: series. A TV series, or a series of anything. You KIJKEN a series: een serie kijken. Each part is een aflevering, each year een seizoen (u26)." },
        { id: "nl-u64l1-aflevering", type: "vocab", front: "de aflevering", reading: "deaflevering", meaning: "episode", example: { jp: "Ik kijk elke avond één aflevering, want anders heb ik de hele serie in een week gezien.", en: "I watch one episode every evening, because otherwise I'd have seen the whole series in a week." }, accept: ["instalment", "installment", "part of a series"], drill: { jp: "De aflevering duurt een uur", en: "The episode lasts an hour" }, hint: "AF-lay-ve-ring. Plural: afleveringen. From afleveren = to deliver: each episode is one delivery. De laatste aflevering = the final episode." },
        { id: "nl-u64l1-programma", type: "vocab", front: "het programma", reading: "hetprogramma", meaning: "programme (TV or radio)", example: { jp: "Dit programma is voor kinderen, maar mijn vader kijkt het ook elke week.", en: "This programme is for children, but my father watches it every week too." }, accept: ["program", "show (on TV)", "program (TV or radio)"], drill: { jp: "Het programma begint om acht uur", en: "The programme starts at eight o'clock" }, hint: "pro-KHRAM-ma — throat g. A het-word; plural programma's (apostrophe after a vowel). A TV or radio show, and also a schedule or a computer program." },
        { id: "nl-u64l1-zender", type: "vocab", front: "de zender", reading: "dezender", meaning: "channel (TV station)", example: { jp: "Op welke zender is de wedstrijd, want ik wil het begin niet missen?", en: "Which channel is the match on, because I don't want to miss the start?" }, accept: ["station", "TV channel", "radio station"], drill: { jp: "Ik zoek de zender met het nieuws", en: "I'm looking for the channel with the news" }, hint: "ZEN-der, buzzing z. Plural: zenders. From zenden = to send. Zappen = flick between channels." },
        { id: "nl-u64l1-afstandsbediening", type: "vocab", front: "de afstandsbediening", reading: "deafstandsbediening", meaning: "remote control", example: { jp: "Waar is de afstandsbediening, want ik wil een andere zender zoeken?", en: "Where is the remote, because I want to find another channel?" }, accept: ["remote", "TV remote", "zapper"], drill: { jp: "De afstandsbediening ligt onder de bank", en: "The remote is under the sofa" }, hint: "AF-stants-be-dee-ning. Plural: afstandsbedieningen. de afstand (distance) + de bediening (operating). Zappen = flick through the channels with it." },
        { id: "nl-u64l1-documentaire", type: "vocab", front: "de documentaire", reading: "dedocumentaire", meaning: "documentary", example: { jp: "Nadat ik een documentaire over boeren had gezien, begreep ik waarom eten zo duur is.", en: "After I'd seen a documentary about farmers, I understood why food is so expensive." }, accept: ["doc", "factual film", "documentary film"], drill: { jp: "De documentaire was lang maar goed", en: "The documentary was long but good" }, hint: "do-kuu-men-TAIR-e — French-style ending, said 'tair-uh'. Plural: documentaires. Een documentaire over… = a documentary about…" },
      ],
    },
    {
      id: "nl-u64l2",
      unit: 64,
      lesson: 2,
      title: "Radio and broadcasting",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Talk about who broadcasts what and who tunes in: the broadcaster, the presenter, viewers and listeners.",
      items: [
        { id: "nl-u64l2-omroep", type: "vocab", front: "de omroep", reading: "deomroep", meaning: "broadcaster (broadcasting association)", example: { jp: "In Nederland zijn er veel omroepen, omdat elke groep vroeger een eigen omroep wilde.", en: "In the Netherlands there are many broadcasters, because every group used to want its own." }, accept: ["broadcasting company", "network", "public broadcaster"], drill: { jp: "De omroep maakt goede programma's", en: "The broadcaster makes good programmes" }, hint: "OM-roop — oe = 'oo'. Plural: omroepen. Very Dutch: public TV is shared by omroepen that each grew out of a group in society — Catholic, Protestant, socialist, liberal." },
        { id: "nl-u64l2-uitzenden", type: "vocab", front: "uitzenden", reading: "uitzenden", meaning: "to broadcast", example: { jp: "De omroep zendt de wedstrijd live uit, zodat iedereen thuis kan kijken.", en: "The broadcaster is showing the match live, so that everyone can watch at home." }, accept: ["air", "transmit", "put on air"], drill: { jp: "Ze gaan de film vanavond uitzenden", en: "They're going to broadcast the film tonight" }, hint: "UYT-zen-den — ui of u1. Separable and strong: zendt uit, zond uit, heeft uitgezonden. De uitzending = the broadcast." },
        { id: "nl-u64l2-kijker", type: "vocab", front: "de kijker", reading: "dekijker", meaning: "viewer", example: { jp: "Het programma had veel kijkers, hoewel het heel laat op de avond was.", en: "The programme had a lot of viewers, although it was very late in the evening." }, accept: ["TV viewer", "watcher", "person watching"], drill: { jp: "De kijker kan zelf kiezen", en: "The viewer can choose for themselves" }, hint: "KAY-ker — ij of u1. Plural: kijkers. kijken (u17) + -er, the person who does it. Beste kijkers = dear viewers (how presenters open)." },
        { id: "nl-u64l2-luisteraar", type: "vocab", front: "de luisteraar", reading: "deluisteraar", meaning: "listener", example: { jp: "De presentator vroeg de luisteraars om een bericht te sturen als ze een goed verhaal hadden.", en: "The presenter asked listeners to send a message if they had a good story." }, accept: ["radio listener", "audience member", "hearer"], drill: { jp: "De luisteraar stuurt een bericht", en: "The listener sends a message" }, hint: "LUY-ste-raar — ui of u1, then long aa. Plural: luisteraars. luisteren (u38) + -aar. Luisteraars bellen in = listeners phone in." },
        { id: "nl-u64l2-presentator", type: "vocab", front: "de presentator", reading: "depresentator", meaning: "presenter (host)", example: { jp: "De presentator was zo zenuwachtig dat hij de naam van de gast vergat.", en: "The presenter was so nervous that he forgot the guest's name." }, accept: ["host", "anchor", "TV host"], drill: { jp: "De presentator praat heel snel", en: "The presenter talks very fast" }, hint: "pray-zen-TAA-tor, the s said z. Plural: presentatoren. A woman is de presentatrice. Presenteren = to present or host." },
        { id: "nl-u64l2-radio", type: "vocab", front: "de radio", reading: "deradio", meaning: "radio", example: { jp: "In de auto luister ik altijd naar de radio, omdat ik dan het nieuws niet mis.", en: "In the car I always listen to the radio, because then I don't miss the news." }, accept: ["wireless", "radio set", "airwaves"], drill: { jp: "De radio staat altijd aan", en: "The radio is always on" }, hint: "RAA-dee-o. Plural: radio's. Naar de radio luisteren = listen to the radio; op de radio = on the radio. De radio staat aan = the radio is on." },
      ],
    },
    {
      id: "nl-u64l3",
      unit: 64,
      lesson: 3,
      title: "Streaming and online",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Talk about streaming, podcasts, subscriptions and short videos, and about how much screen time is too much.",
      items: [
        { id: "nl-u64l3-streamen", type: "vocab", front: "streamen", reading: "streamen", meaning: "to stream (online)", example: { jp: "Ik stream bijna alles, dus de televisie staat eigenlijk nooit meer aan.", en: "I stream almost everything, so the TV is hardly ever on any more." }, accept: ["watch online", "stream video", "play online"], drill: { jp: "Je kunt de wedstrijd gratis streamen", en: "You can stream the match for free" }, hint: "STREE-men — English stream with a Dutch -en. Regular: streamde, heeft gestreamd. The English spelling stays: ik stream, hij streamt." },
        { id: "nl-u64l3-podcast", type: "vocab", front: "de podcast", reading: "depodcast", meaning: "podcast", example: { jp: "Ik luister elke ochtend naar een podcast, terwijl ik naar mijn werk fiets.", en: "I listen to a podcast every morning while I cycle to work." }, accept: ["audio show", "online radio show", "audio programme", "audio program"], drill: { jp: "De podcast van Daan is grappig", en: "Daan's podcast is funny" }, hint: "POT-kast — Dutch says the final d of pod as t. Plural: podcasts. Luisteren naar een podcast; een podcast maken." },
        { id: "nl-u64l3-abonnement", type: "vocab", front: "het abonnement", reading: "hetabonnement", meaning: "subscription", example: { jp: "Ik betaal voor drie abonnementen, hoewel ik er maar één echt gebruik.", en: "I pay for three subscriptions, although I only really use one of them." }, accept: ["membership (paid)", "season ticket", "subscription plan"], drill: { jp: "Het abonnement kost tien euro", en: "The subscription costs ten euros" }, hint: "a-bo-ne-MENT, stress at the end. A het-word; plural abonnementen. Also a season ticket or a phone contract. Een abonnement opzeggen = cancel a subscription." },
        { id: "nl-u64l3-filmpje", type: "vocab", front: "het filmpje", reading: "hetfilmpje", meaning: "video clip (short video)", example: { jp: "Mijn zoon kijkt de hele dag filmpjes op zijn telefoon, terwijl hij zijn huiswerk moet maken.", en: "My son watches videos on his phone all day, while he's supposed to be doing his homework." }, accept: ["clip", "short video", "online video"], drill: { jp: "Het filmpje is heel grappig", en: "The video is really funny" }, hint: "FILM-pye — a -pje diminutive, so het. Plural: filmpjes. Lexicalised: not 'a small film' but a short video online or on your phone." },
        { id: "nl-u64l3-ondertiteling", type: "vocab", front: "de ondertiteling", reading: "deondertiteling", meaning: "subtitles", example: { jp: "In Nederland heeft bijna alles op de televisie ondertiteling, daarom spreken veel mensen goed Engels.", en: "In the Netherlands almost everything on TV has subtitles, which is why many people speak good English." }, accept: ["subtitling", "captions", "subtitle text"], drill: { jp: "Ik zet de ondertiteling altijd aan", en: "I always turn the subtitles on" }, hint: "ON-der-tee-te-ling. Uncountable. Dutch TV subtitles foreign shows instead of dubbing them. One line of text is een ondertitel." },
        { id: "nl-u64l3-gamen", type: "vocab", front: "gamen", reading: "gamen", meaning: "to play video games", example: { jp: "Mijn broer zit de hele avond te gamen, waardoor hij de volgende dag altijd moe is.", en: "My brother sits gaming all evening, which means he's always tired the next day." }, accept: ["game", "play computer games", "play games online"], drill: { jp: "Kinderen willen altijd maar gamen", en: "Children always just want to game" }, hint: "GAY-men — English game with a Dutch -en. Regular: gamede, heeft gegamed. De gamer = gamer. Zitten te gamen = be (sitting) gaming." },
      ],
    },
    {
      id: "nl-u64l4",
      unit: 64,
      lesson: 4,
      title: "Reviews, magazines and adverts",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Recommend a film or series, say what the reviews said, and talk about actors, magazines and adverts.",
      items: [
        { id: "nl-u64l4-recensie", type: "vocab", front: "de recensie", reading: "derecensie", meaning: "review (of a film, book)", example: { jp: "De recensie in de krant was slecht, maar ik vond de film toch heel mooi.", en: "The review in the paper was bad, but I still thought the film was beautiful." }, accept: ["critique", "write-up", "critical review"], drill: { jp: "Ik lees eerst de recensie", en: "I read the review first" }, hint: "re-SEN-see — c said s, -sie said 'see'. Plural: recensies. Written by de recensent, a critic. Customer reviews online are usually just reviews." },
        { id: "nl-u64l4-tijdschrift", type: "vocab", front: "het tijdschrift", reading: "hettijdschrift", meaning: "magazine", example: { jp: "Bij de kapper lees ik altijd oude tijdschriften, omdat ik thuis nooit tijd heb om te lezen.", en: "At the hairdresser's I always read old magazines, because at home I never have time to read." }, accept: ["periodical", "journal (magazine)", "glossy"], drill: { jp: "Het tijdschrift komt elke week", en: "The magazine comes out every week" }, hint: "TAYT-skhrift — ij of u1, sch = s + throat ch. A het-word; plural tijdschriften. Literally 'time-writing'. In speech also het blad." },
        { id: "nl-u64l4-reclame", type: "vocab", front: "de reclame", reading: "dereclame", meaning: "advertising (adverts)", example: { jp: "Ik stream liever, want op de televisie is er elke tien minuten reclame.", en: "I'd rather stream, because on TV there are adverts every ten minutes." }, accept: ["advertisement", "commercial", "ads"], drill: { jp: "De reclame duurt veel te lang", en: "The adverts go on far too long" }, hint: "re-KLAA-me. Uncountable for 'advertising'; one advert is een reclame or een reclamespot. Nothing to do with 'reclaim'. Reclame maken voor = advertise." },
        { id: "nl-u64l4-aanraden", type: "vocab", front: "aanraden", reading: "aanraden", meaning: "to recommend", example: { jp: "Kun je me een goede serie aanraden, want ik heb niets meer om te kijken?", en: "Can you recommend a good series, because I've got nothing left to watch?" }, accept: ["advise", "suggest", "tip"], drill: { jp: "Ik kan dit boek aanraden", en: "I can recommend this book" }, hint: "AAN-raa-den. Separable and strong: ik raad aan, raadde (or ried) aan, heeft aangeraden. Iemand iets aanraden = recommend something to someone. Formal: aanbevelen." },
        { id: "nl-u64l4-acteur", type: "vocab", front: "de acteur", reading: "deacteur", meaning: "actor", example: { jp: "De acteur speelt zo goed dat je vergeet dat het maar een film is.", en: "The actor plays so well that you forget it's only a film." }, accept: ["performer", "film star", "stage player"], drill: { jp: "De acteur komt uit België", en: "The actor comes from Belgium" }, hint: "ak-TEUR — eu of u1, stress at the end. Plural: acteurs. A woman is de actrice (ak-TREE-se). Een bekende acteur = a famous actor." },
        { id: "nl-u64l4-hoofdrol", type: "vocab", front: "de hoofdrol", reading: "dehoofdrol", meaning: "lead role (main part)", example: { jp: "Fleur speelt de hoofdrol in de nieuwe film, hoewel ze pas twintig is.", en: "Fleur plays the lead in the new film, although she's only twenty." }, accept: ["leading role", "main role", "starring role"], drill: { jp: "Mijn zus wil graag de hoofdrol", en: "My sister would really like the lead role" }, hint: "HOHFT-rol — het hoofd (u11) + de rol (role), and the last part decides: de. Plural: hoofdrollen. Een rol spelen = play a part; een bijrol = a supporting role." },
      ],
    },
  ],
};
