// IT Unit 112 — Verbi frequenti IV (slot: coverage) — B2
// Coverage: frequent B2 verbs of helping or hindering people, gaining and losing
// things, moving through space and handling objects. Relies on the A2/B1 core
// verbs (aiutare, ottenere, perdere, superare, tirare, spingere) — these are the
// precise, more written partners of those everyday words. Reflexive fronts
// (procurarsi, inoltrarsi, sporgersi) sit in an impersonal or 3rd-person-modal
// drill so the -si survives. incollare is "to stick together" and sottrarre "to
// subtract" so their prompts stay unique (la colla, portare via).
// FREE: Africa
export const IT_UNIT112 = {
  id: "it-u112",
  lang: "it",
  title: "Verbi frequenti IV",
  order: 112,
  stage: "b2",
  lessons: [
    // Lesson 1: helping and hindering others.
    {
      id: "it-u112l1",
      unit: 112,
      lesson: 1,
      title: "Aiutare o frenare",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Say who a policy or a decision helps and who it holds back — favours, hinders, makes easier, encourages, discourages or urges to act.",
      items: [
        { id: "it-u112l1-favorire", type: "vocab", front: "favorire", reading: "favorire", meaning: "to favour", example: { jp: "Questa legge favorisce le grandi imprese, mentre i piccoli negozi chiudono uno dopo l'altro.", en: "This law favours big businesses, while the small shops close one after another." }, drill: { jp: "Le nuove leggi devono favorire le famiglie", en: "The new laws must favour families" }, accept: ["to favor", "to benefit", "to help", "to promote"], hint: "\"fa-vo-REE-reh\" — -isc-: favorisco. Also the polite offer at table: Vuole favorire? = would you like some? Favorevole = in favour." },
        { id: "it-u112l1-ostacolare", type: "vocab", front: "ostacolare", reading: "ostacolare", meaning: "to hinder", example: { jp: "La burocrazia ostacola chi vuole aprire un'impresa, perciò molti giovani rinunciano.", en: "Red tape hinders anyone who wants to start a business, so many young people give up." }, drill: { jp: "Nessuno vuole ostacolare il progetto", en: "Nobody wants to hinder the project" }, accept: ["to obstruct", "to impede", "to hamper", "to block"], hint: "\"os-ta-ko-LAH-reh\" — stress on LAH. L'ostacolo = obstacle: to put obstacles in someone's way." },
        { id: "it-u112l1-agevolare", type: "vocab", front: "agevolare", reading: "agevolare", meaning: "to facilitate", example: { jp: "Il Comune agevola le giovani coppie, perché offre case con affitti più bassi.", en: "The council helps young couples, because it offers homes with lower rents." }, drill: { jp: "La banca vuole agevolare i clienti", en: "The bank wants to help its customers" }, accept: ["to make easier", "to ease", "to assist", "to smooth the way"], hint: "\"a-jeh-vo-LAH-reh\" — agevole = easy. Officialese: una tariffa agevolata = a reduced rate; le agevolazioni fiscali = tax breaks." },
        { id: "it-u112l1-incoraggiare", type: "vocab", front: "incoraggiare", reading: "incoraggiare", meaning: "to encourage", example: { jp: "I miei genitori mi hanno sempre incoraggiato a studiare le lingue, anche quando i voti erano bassi.", en: "My parents always encouraged me to study languages, even when my marks were low." }, drill: { jp: "Bisogna incoraggiare i giovani", en: "Young people need encouraging" }, accept: ["to cheer on", "to support", "to spur on", "to hearten"], hint: "\"een-ko-rad-JAH-reh\" — il coraggio inside: to give courage. Incoraggiare qualcuno a + infinitive." },
        { id: "it-u112l1-scoraggiare", type: "vocab", front: "scoraggiare", reading: "scoraggiare", meaning: "to discourage", example: { jp: "Il prezzo dei biglietti scoraggia molte famiglie, che preferiscono restare a casa.", en: "The price of the tickets discourages many families, who prefer to stay at home." }, drill: { jp: "Non voglio scoraggiare nessuno", en: "I don't want to discourage anyone" }, accept: ["to dishearten", "to deter", "to put off", "to dissuade"], hint: "\"sko-rad-JAH-reh\" — the s- reverses it: s + coraggio. Non scoraggiarti! = don't lose heart." },
        { id: "it-u112l1-esortare", type: "vocab", front: "esortare", reading: "esortare", meaning: "to urge", example: { jp: "Il sindaco ha esortato i cittadini a lasciare la macchina a casa, visto che l'aria è molto sporca.", en: "The mayor urged citizens to leave their cars at home, since the air is very dirty." }, drill: { jp: "È giusto esortare i giovani a votare", en: "It's right to urge young people to vote" }, accept: ["to exhort", "to call on", "to press", "to urge on"], hint: "\"eh-zor-TAH-reh\" — formal: esortare qualcuno a + infinitive. Speeches, sermons, official appeals; spoken Italian says spingere a." },
      ],
    },
    // Lesson 2: gaining and losing.
    {
      id: "it-u112l2",
      unit: 112,
      lesson: 2,
      title: "Ottenere e perdere",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Talk about what someone gained or lost — a qualification attained, skills acquired, a document mislaid, strength recovered, something hard to get hold of.",
      items: [
        { id: "it-u112l2-conseguire", type: "vocab", front: "conseguire", reading: "conseguire", meaning: "to attain", example: { jp: "Ha conseguito la laurea in medicina a ventiquattro anni, e subito dopo è partito per l'Africa.", en: "He took his degree in medicine at twenty-four, and right after that he left for Africa." }, drill: { jp: "Spera di conseguire la laurea", en: "She hopes to obtain her degree" }, accept: ["to achieve", "to obtain", "to earn", "to gain"], hint: "\"kon-seh-GWEE-reh\" — the written ottenere: conseguire un titolo, un risultato. Not \"to follow\": that is seguire; la conseguenza is the consequence." },
        { id: "it-u112l2-acquisire", type: "vocab", front: "acquisire", reading: "acquisire", meaning: "to acquire", example: { jp: "Lavorando in una grande azienda ha acquisito competenze che oggi gli servono ogni giorno.", en: "Working in a big company he acquired skills he needs every day now." }, drill: { jp: "È importante acquisire esperienza", en: "It's important to gain experience" }, accept: ["to obtain", "to pick up (a skill)", "to take over", "to gain"], hint: "\"ak-kwee-ZEE-reh\" — -isc-: acquisisco. Skills, experience, rights — and a company (l'acquisizione = takeover). To buy is acquistare." },
        { id: "it-u112l2-smarrire", type: "vocab", front: "smarrire", reading: "smarrire", meaning: "to mislay", example: { jp: "Ho smarrito il passaporto all'aeroporto, perciò sono dovuto andare alla polizia.", en: "I mislaid my passport at the airport, so I had to go to the police." }, drill: { jp: "È facile smarrire le chiavi", en: "It's easy to mislay your keys" }, accept: ["to lose", "to misplace", "to lose track of", "to go missing"], hint: "\"zmar-REE-reh\" — -isc-: smarrisco. The office word for perdere: l'ufficio oggetti smarriti = lost property. Smarrirsi = to get lost." },
        { id: "it-u112l2-recuperare", type: "vocab", front: "recuperare", reading: "recuperare", meaning: "to recover", example: { jp: "Dopo la malattia ha recuperato le forze, e adesso corre di nuovo ogni mattina.", en: "After the illness he got his strength back, and now he runs every morning again." }, drill: { jp: "Devo recuperare il tempo perso", en: "I have to make up for lost time" }, accept: ["to get back", "to regain", "to retrieve", "to make up for"], hint: "\"reh-koo-peh-RAH-reh\" — stress on RAH. Time, strength, money, a lost object; at school, recuperare un'insufficienza = to make up a failed subject." },
        { id: "it-u112l2-sottrarre", type: "vocab", front: "sottrarre", reading: "sottrarre", meaning: "to subtract", example: { jp: "Se sottrai le spese dallo stipendio, ti restano pochi euro per le vacanze.", en: "If you subtract the expenses from your salary, you're left with a few euros for the holidays." }, drill: { jp: "Devi sottrarre tre da dieci", en: "You have to take three from ten" }, accept: ["to take away", "to deduct", "to take from", "to remove"], hint: "\"sot-TRAR-reh\" — like trarre: sottraggo, sottrasse, sottratto. In maths, to subtract (la sottrazione); in the news, to steal: sottrarre denaro." },
        { id: "it-u112l2-procurarsi", type: "vocab", front: "procurarsi", reading: "procurarsi", meaning: "to get hold of", example: { jp: "Per entrare al concerto bisognava procurarsi un biglietto, ma erano finiti in un'ora.", en: "To get into the concert you had to get hold of a ticket, but they sold out in an hour." }, drill: { jp: "Luca deve procurarsi un avvocato", en: "Luca has to get himself a lawyer" }, accept: ["to obtain", "to get", "to come by", "to find"], hint: "\"pro-koo-RAR-see\" — procurarsi qualcosa = to get it for yourself, often with effort. Without -si: procurare a qualcuno = to provide; also to cause: procurare un danno." },
      ],
    },
    // Lesson 3: moving through space.
    {
      id: "it-u112l3",
      unit: 112,
      lesson: 3,
      title: "Oltre il confine",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Describe movement past a limit or into a space — getting round an obstacle, going beyond a line, crossing a border, venturing into a wood, getting home, leaning out.",
      items: [
        { id: "it-u112l3-aggirare", type: "vocab", front: "aggirare", reading: "aggirare", meaning: "to get round", example: { jp: "Hanno aggirato il problema invece di risolverlo, e adesso la situazione è ancora più grave.", en: "They got round the problem instead of solving it, and now the situation is even more serious." }, drill: { jp: "Non puoi aggirare la legge", en: "You can't get round the law" }, accept: ["to bypass", "to get around", "to circumvent", "to skirt"], hint: "\"ad-jee-RAH-reh\" — il giro inside: to go around. An obstacle, a traffic jam, a rule. Aggirarsi = to wander about." },
        { id: "it-u112l3-oltrepassare", type: "vocab", front: "oltrepassare", reading: "oltrepassare", meaning: "to go beyond", example: { jp: "Marco ha oltrepassato il limite di velocità, quindi ha preso una multa.", en: "Marco went over the speed limit, so he got a fine." }, drill: { jp: "Non bisogna oltrepassare questa linea", en: "You mustn't go past this line" }, accept: ["to exceed", "to cross", "to go past", "to overstep"], hint: "\"ol-treh-pas-SAH-reh\" — oltre (beyond) + passare. A border, a limit, a line: hai oltrepassato il limite = you've gone too far." },
        { id: "it-u112l3-varcare", type: "vocab", front: "varcare", reading: "varcare", meaning: "to step across", example: { jp: "Quando varcarono il confine, capirono che non sarebbero più tornati a casa.", en: "When they crossed the border, they understood that they would never go home again." }, drill: { jp: "Non è facile varcare il confine", en: "It isn't easy to cross the border" }, accept: ["to cross", "to pass through", "to go across", "to step over"], hint: "\"var-KAH-reh\" — literary: varcare la soglia (the threshold), il confine, il mare. Il varco = gap, opening." },
        { id: "it-u112l3-inoltrarsi", type: "vocab", front: "inoltrarsi", reading: "inoltrarsi", meaning: "to venture into", example: { jp: "Ci inoltrammo nel bosco, mentre il sole spariva dietro le colline.", en: "We ventured deep into the wood, while the sun was disappearing behind the hills." }, drill: { jp: "È pericoloso inoltrarsi nel bosco", en: "It's dangerous to go deep into the wood" }, accept: ["to go deep into", "to penetrate", "to make one's way into", "to push on into"], hint: "\"ee-nol-TRAR-see\" — to go far into somewhere: a wood, a cave, the night. Without -si, inoltrare = to forward (an email)." },
        { id: "it-u112l3-rientrare", type: "vocab", front: "rientrare", reading: "rientrare", meaning: "to get back home", example: { jp: "Siamo rientrati a mezzanotte, perché il treno ha avuto un guasto.", en: "We got back home at midnight, because the train broke down." }, drill: { jp: "Devo rientrare prima di cena", en: "I have to get back before dinner" }, accept: ["to return home", "to come back", "to get home", "to come home"], hint: "\"ree-en-TRAH-reh\" — ri + entrare, perfect with essere. Also \"to fall within\": non rientra nei miei compiti = it isn't part of my job." },
        { id: "it-u112l3-sporgersi", type: "vocab", front: "sporgersi", reading: "sporgersi", meaning: "to lean out", example: { jp: "Il bambino si sporse dal balcone per vedere la festa, e la madre lo tirò subito dentro.", en: "The child leaned out over the balcony to watch the party, and his mother pulled him straight back in." }, drill: { jp: "È vietato sporgersi dalla finestra", en: "Leaning out of the window is forbidden" }, accept: ["to lean over", "to stick one's head out", "to bend out", "to lean"], hint: "\"SPOR-jer-see\" — like porgere: mi sporgo, si sporse. The old train notice: È pericoloso sporgersi. Sporgere (no -si) = to stick out." },
      ],
    },
    // Lesson 4: handling things.
    {
      id: "it-u112l4",
      unit: 112,
      lesson: 4,
      title: "Con le mani",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Describe what you do to an object with your hands — handle it carefully, tear it, stick it back together, crush it, wrap it or unscrew it.",
      items: [
        { id: "it-u112l4-maneggiare", type: "vocab", front: "maneggiare", reading: "maneggiare", meaning: "to handle", example: { jp: "Bisogna maneggiare questi bicchieri con cura, perché sono antichi e costano moltissimo.", en: "These glasses must be handled with care, because they're antique and cost a fortune." }, drill: { jp: "Devi maneggiare il coltello con cura", en: "You must handle the knife with care" }, accept: ["to manage", "to manipulate", "to wield", "to use (a tool)"], hint: "\"ma-ned-JAH-reh\" — la mano inside. Objects, tools, money — and people: sa maneggiare le persone. Maneggiare con cura = handle with care." },
        { id: "it-u112l4-strappare", type: "vocab", front: "strappare", reading: "strappare", meaning: "to tear", example: { jp: "Ha strappato la lettera in mille pezzi, perché non voleva più ricordare quella storia.", en: "She tore the letter into a thousand pieces, because she didn't want to remember that story any more." }, drill: { jp: "Non devi strappare la carta", en: "You mustn't tear the paper" }, accept: ["to rip", "to tear up", "to pull off", "to snatch"], hint: "\"strap-PAH-reh\" — also to pull out or snatch: strappare un dente, strappare un sorriso (to win a smile). Lo strappo = a tear." },
        { id: "it-u112l4-incollare", type: "vocab", front: "incollare", reading: "incollare", meaning: "to stick together", example: { jp: "Ho incollato i pezzi del piatto, ma si vede ancora dove si è rotto.", en: "I glued the pieces of the plate together, but you can still see where it broke." }, drill: { jp: "Puoi incollare la fotografia qui", en: "You can stick the photo here" }, accept: ["to glue", "to paste", "to stick", "to fix with glue"], hint: "\"een-kol-LAH-reh\" — la colla (glue) inside. On a computer: copia e incolla = copy and paste." },
        { id: "it-u112l4-schiacciare", type: "vocab", front: "schiacciare", reading: "schiacciare", meaning: "to crush", example: { jp: "Sull'autobus qualcuno mi ha schiacciato un piede, e adesso cammino male.", en: "On the bus someone trod on my foot, and now I'm walking badly." }, drill: { jp: "Bisogna schiacciare le patate", en: "The potatoes need mashing" }, accept: ["to squash", "to press", "to flatten", "to mash"], hint: "\"skyat-CHAH-reh\" — schi is \"skee\". To crush, squash, press a button (schiacciare il tasto). Schiacciare un pisolino = to take a nap." },
        { id: "it-u112l4-avvolgere", type: "vocab", front: "avvolgere", reading: "avvolgere", meaning: "to wrap", example: { jp: "Avvolse il regalo in una carta rossa, poi ci scrisse sopra il nome della nonna.", en: "She wrapped the present in red paper, then wrote Grandma's name on it." }, drill: { jp: "Puoi avvolgere il pane nella carta", en: "You can wrap the bread in paper" }, accept: ["to wrap up", "to wind", "to envelop", "to roll up"], hint: "\"av-VOL-jeh-reh\" — avvolse, avvolto. Fog and silence wrap too: la nebbia avvolge la città. Avvolgersi in una coperta = to wrap yourself in a blanket." },
        { id: "it-u112l4-svitare", type: "vocab", front: "svitare", reading: "svitare", meaning: "to unscrew", example: { jp: "Prima di pulire la lampada devi svitarla dal muro, altrimenti rischi di romperla.", en: "Before cleaning the lamp you have to unscrew it from the wall, otherwise you risk breaking it." }, drill: { jp: "Devi svitare la ruota davanti", en: "You have to unscrew the front wheel" }, accept: ["to loosen", "to twist off", "to undo", "to take the lid off"], hint: "\"zvee-TAH-reh\" — la vite = the screw; the s- reverses avvitare (to screw in). Lids, bulbs, bolts, wheels." },
      ],
    },
  ],
};
