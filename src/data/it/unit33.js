// IT Unit 33 — Tecnologia e comunicazione (slot: technology) — A2
// The mobile phone, the computer, sending and receiving, the web. A1 has only
// il telefono; computer, internet and email are FREE (u1) and used freely here.
// Relies on u13 modals (devo/posso/voglio + infinitive frame every verb drill)
// and u14's passato prossimo. Hooks flagged: il programma is masculine, scaricare
// = s- + caricare, salvare is never saving money (that is u27's risparmiare).
// lang/unit/lesson are stamped in src/data/index.js.
export const IT_UNIT33 = {
  id: "it-u33",
  lang: "it",
  title: "Tecnologia e comunicazione",
  order: 33,
  stage: "a2",
  lessons: [
    // Lesson 1: the mobile phone.
    {
      id: "it-u33l1",
      unit: 33,
      lesson: 1,
      title: "Il cellulare",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Talk about your mobile — its screen and battery, charging it, a message, a phone that rings.",
      items: [
        { id: "it-u33l1-ilcellulare", type: "vocab", front: "il cellulare", reading: "ilcellulare", meaning: "mobile phone", example: { jp: "Ho dimenticato il cellulare a casa e non posso chiamare nessuno.", en: "I left my mobile at home and I can't call anyone." }, drill: { jp: "Il cellulare è sul tavolo.", en: "The mobile is on the table." }, accept: ["cell phone", "mobile", "cellphone"], hint: "\"chel-loo-LAH-reh\" — soft c, held ll. Masculine. Il telefonino is the cosier word for the same thing." },
        { id: "it-u33l1-ilmessaggio", type: "vocab", front: "il messaggio", reading: "ilmessaggio", meaning: "message", example: { jp: "Ti mando un messaggio quando arrivo alla stazione.", en: "I'll send you a message when I get to the station." }, drill: { jp: "Il messaggio è molto lungo.", en: "The message is very long." }, accept: ["text", "text message", "note"], hint: "\"mes-SAD-jo\" — held ss and gg. Plural i messaggi. Mandare un messaggio = to send a text." },
        { id: "it-u33l1-loschermo", type: "vocab", front: "lo schermo", reading: "loschermo", meaning: "screen", example: { jp: "Non guardare lo schermo prima di dormire.", en: "Don't look at the screen before you sleep." }, drill: { jp: "Lo schermo è troppo piccolo.", en: "The screen is too small." }, accept: ["display", "monitor", "touchscreen"], hint: "\"SKER-mo\" — sch is a hard sk. Lo, because of s + consonant: lo schermo, gli schermi." },
        { id: "it-u33l1-labatteria", type: "vocab", front: "la batteria", reading: "labatteria", meaning: "battery", example: { jp: "La batteria è finita: devo caricare il cellulare.", en: "The battery is dead: I need to charge my mobile." }, drill: { jp: "La batteria è troppo vecchia.", en: "The battery is too old." }, accept: ["power", "cell", "phone battery"], hint: "\"bat-teh-REE-a\" — stress on REE, held tt. Also a drum kit: suonare la batteria." },
        { id: "it-u33l1-caricare", type: "vocab", front: "caricare", reading: "caricare", meaning: "to charge", example: { jp: "Ho caricato il cellulare tutta la notte.", en: "I charged my mobile all night." }, drill: { jp: "Devo caricare il computer adesso.", en: "I have to charge the computer now." }, accept: ["recharge", "load", "charge up"], hint: "\"ka-ree-KAH-re\" — an h keeps the c hard: carico, carichi. It also means to load: caricare la macchina." },
        { id: "it-u33l1-squillare", type: "vocab", front: "squillare", reading: "squillare", meaning: "to ring", example: { jp: "Il telefono squilla, ma nessuno risponde.", en: "The phone is ringing, but nobody answers." }, drill: { jp: "Il cellulare comincia a squillare.", en: "The mobile starts to ring." }, accept: ["buzz", "go off", "trill"], hint: "\"skweel-LAH-re\" — squ is skw, held ll. For phones, bells and alarms; a ring is uno squillo." },
      ],
    },
    // Lesson 2: at the computer.
    {
      id: "it-u33l2",
      unit: 33,
      lesson: 2,
      title: "Al computer",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Use a computer in Italian — a website, the keyboard, the network — and download, click and save.",
      items: [
        { id: "it-u33l2-ilsito", type: "vocab", front: "il sito", reading: "ilsito", meaning: "website", example: { jp: "Ho trovato l'albergo sul sito del comune.", en: "I found the hotel on the town council's website." }, drill: { jp: "Il sito non funziona oggi.", en: "The website isn't working today." }, accept: ["site", "web page", "web site"], hint: "\"SEE-to\" — stress on SEE. Short for il sito internet; masculine, plural i siti." },
        { id: "it-u33l2-latastiera", type: "vocab", front: "la tastiera", reading: "latastiera", meaning: "keyboard", example: { jp: "Scrivo male con la tastiera del cellulare.", en: "I type badly on my phone's keyboard." }, drill: { jp: "Ho comprato la tastiera nuova.", en: "I bought the new keyboard." }, accept: ["keypad", "keys", "keyboard instrument"], hint: "\"tas-TYEH-ra\" — from il tasto, a key you press (a door key is la chiave). Feminine." },
        { id: "it-u33l2-scaricare", type: "vocab", front: "scaricare", reading: "scaricare", meaning: "to download", example: { jp: "Ho scaricato il biglietto sul cellulare.", en: "I downloaded the ticket onto my phone." }, drill: { jp: "Devo scaricare il programma.", en: "I have to download the program." }, accept: ["unload", "get a file", "copy from the internet"], hint: "\"ska-ree-KAH-re\" — s- (un-) + caricare: literally un-load. It still means unloading a car, too." },
        { id: "it-u33l2-cliccare", type: "vocab", front: "cliccare", reading: "cliccare", meaning: "to click", example: { jp: "Clicca qui e poi scrivi il tuo nome.", en: "Click here and then write your name." }, drill: { jp: "Devi cliccare qui per entrare.", en: "You have to click here to get in." }, accept: ["click on", "tap", "press"], hint: "\"kleek-KAH-re\" — held cc; before i it gains an h: clicchi. Cliccare su = to click on." },
        { id: "it-u33l2-larete", type: "vocab", front: "la rete", reading: "larete", meaning: "network", example: { jp: "In montagna non c'è rete e il cellulare non funziona.", en: "In the mountains there's no signal and the phone doesn't work." }, drill: { jp: "La rete è lenta stasera.", en: "The network is slow tonight." }, accept: ["net", "web", "signal"], hint: "\"REH-teh\" — feminine. Any net: a fishing net, the goal in football, and the web: in rete = online." },
        { id: "it-u33l2-salvare", type: "vocab", front: "salvare", reading: "salvare", meaning: "to save", example: { jp: "Prima di chiudere il computer, salva il progetto!", en: "Before you shut the computer, save the project!" }, drill: { jp: "Il medico vuole salvare il bambino.", en: "The doctor wants to save the child." }, accept: ["store", "keep", "rescue"], hint: "\"sal-VAH-re\" — save a file, or save a life. Saving money is risparmiare, never salvare." },
      ],
    },
    // Lesson 3: sending, receiving, sharing.
    {
      id: "it-u33l3",
      unit: 33,
      lesson: 3,
      title: "Comunicare",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Send and receive messages and calls, share things and delete them.",
      items: [
        { id: "it-u33l3-mandare", type: "vocab", front: "mandare", reading: "mandare", meaning: "to send", example: { jp: "Ho mandato un'email a tutti i colleghi.", en: "I sent an email to all my colleagues." }, drill: { jp: "Puoi mandare il messaggio domani.", en: "You can send the message tomorrow." }, accept: ["post", "dispatch", "forward"], hint: "\"man-DAH-re\" — regular -are. Send TO someone with a: mando un messaggio a Marco, ti mando una foto." },
        { id: "it-u33l3-ricevere", type: "vocab", front: "ricevere", reading: "ricevere", meaning: "to receive", example: { jp: "Ieri ho ricevuto un regalo da mia zia.", en: "Yesterday I received a present from my aunt." }, drill: { jp: "Non voglio ricevere messaggi stasera.", en: "I don't want to get messages tonight." }, accept: ["get", "be given", "to take delivery of"], hint: "\"ree-CHEH-veh-re\" — stress on CHE, soft c. Regular -ere: ricevo, ho ricevuto." },
        { id: "it-u33l3-lachiamata", type: "vocab", front: "la chiamata", reading: "lachiamata", meaning: "phone call", example: { jp: "Ho ricevuto una chiamata dal capo alle dieci di sera.", en: "I got a call from the boss at ten at night." }, drill: { jp: "La chiamata è molto importante.", en: "The call is very important." }, accept: ["call", "ring", "telephone call"], hint: "\"kya-MAH-ta\" — the noun from chiamare. Fare una chiamata = to make a call." },
        { id: "it-u33l3-lavideochiamata", type: "vocab", front: "la videochiamata", reading: "lavideochiamata", meaning: "video call", example: { jp: "Ogni domenica faccio una videochiamata con i miei genitori.", en: "Every Sunday I have a video call with my parents." }, drill: { jp: "La videochiamata comincia alle otto.", en: "The video call starts at eight." }, accept: ["video chat", "videocall", "video phone call"], hint: "\"vee-deh-o-kya-MAH-ta\" — video + chiamata, written as one word. Feminine, like chiamata." },
        { id: "it-u33l3-condividere", type: "vocab", front: "condividere", reading: "condividere", meaning: "to share", example: { jp: "Condivido l'appartamento con due studenti stranieri.", en: "I share the flat with two foreign students." }, drill: { jp: "Mi piace condividere la musica.", en: "I like sharing music." }, accept: ["share out", "split", "have in common"], hint: "\"kon-dee-VEE-deh-re\" — con + dividere, divide with. Past: ho condiviso. A flat, a photo, an opinion." },
        { id: "it-u33l3-cancellare", type: "vocab", front: "cancellare", reading: "cancellare", meaning: "to delete", example: { jp: "Ho cancellato tutti i messaggi vecchi.", en: "I deleted all the old messages." }, drill: { jp: "Puoi cancellare questo messaggio.", en: "You can delete this message." }, accept: ["erase", "cancel", "wipe"], hint: "\"kan-chel-LAH-re\" — soft c, held ll. Delete, rub out — or call off: hanno cancellato il volo." },
      ],
    },
    // Lesson 4: browsing, searching, printing.
    {
      id: "it-u33l4",
      unit: 33,
      lesson: 4,
      title: "Navigare",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Browse the web, search and follow a link, print — and say when something doesn't work.",
      items: [
        { id: "it-u33l4-navigare", type: "vocab", front: "navigare", reading: "navigare", meaning: "to browse", example: { jp: "Mio figlio naviga in internet tutto il giorno.", en: "My son browses the internet all day." }, drill: { jp: "Mi piace navigare in internet la sera.", en: "I like browsing the internet in the evening." }, accept: ["surf", "sail", "surf the web"], hint: "\"na-vee-GAH-re\" — an h keeps the g hard: navighi. First it meant to sail; now navigare in internet is to surf the web." },
        { id: "it-u33l4-laricerca", type: "vocab", front: "la ricerca", reading: "laricerca", meaning: "search", example: { jp: "Ho fatto una ricerca su internet per trovare un albergo.", en: "I did a search on the internet to find a hotel." }, drill: { jp: "La ricerca non ha trovato niente.", en: "The search found nothing." }, accept: ["research", "searching", "investigation"], hint: "\"ree-CHER-ka\" — built on cercare (to look for). Also research: fare ricerca all'università." },
        { id: "it-u33l4-ilcollegamento", type: "vocab", front: "il collegamento", reading: "ilcollegamento", meaning: "link", example: { jp: "Ti mando il collegamento al sito del museo.", en: "I'll send you the link to the museum's website." }, drill: { jp: "Il collegamento non funziona.", en: "The link doesn't work." }, accept: ["connection", "hyperlink", "link-up"], hint: "\"kol-leh-ga-MEN-to\" — held ll. Any connection: a web link, a live TV link, a transport link. Online, Italians also just say il link." },
        { id: "it-u33l4-lastampante", type: "vocab", front: "la stampante", reading: "lastampante", meaning: "printer", example: { jp: "La stampante dell'ufficio è rotta di nuovo.", en: "The office printer is broken again." }, drill: { jp: "La stampante non ha carta.", en: "The printer has no paper." }, accept: ["printing machine", "inkjet", "laser printer"], hint: "\"stam-PAN-teh\" — stampare (to print) + -ante: the thing that prints. Feminine." },
        { id: "it-u33l4-funzionare", type: "vocab", front: "funzionare", reading: "funzionare", meaning: "to function", example: { jp: "Il mio computer è vecchio, ma funziona ancora bene.", en: "My computer is old, but it still works well." }, drill: { jp: "Il vecchio telefono può ancora funzionare.", en: "The old phone can still work." }, accept: ["work", "run", "operate"], hint: "\"foon-tsyo-NAH-re\" — z is ts. A person lavora; a machine or a plan funziona. Non funziona = it's not working." },
        { id: "it-u33l4-ilprogramma", type: "vocab", front: "il programma", reading: "ilprogramma", meaning: "program", example: { jp: "Ho scaricato un nuovo programma per studiare l'italiano.", en: "I downloaded a new program for studying Italian." }, drill: { jp: "Il programma è facile da usare.", en: "The program is easy to use." }, accept: ["programme", "software", "plan"], hint: "\"pro-GRAM-ma\" — MASCULINE despite the -a, like il problema: i programmi. Also a TV show, or your plans: che programmi hai?" },
      ],
    },
  ],
};
