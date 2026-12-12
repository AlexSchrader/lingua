// NL Unit 33 — Technologie en contact ("Technology and contact") — A2
// Slot: technology (block 2). Phones, messages, computers, logging in, email.
// Fill beyond the allocation: sturen, het contact, het scherm, inloggen, opslaan,
// de batterij, het apparaat, de brief, de post, de postzegel, de envelop, printen.
// (het gesprek u24, de foto u23, het adres u27, aanzetten/uitzetten u30 are owned
// lower down and used freely here.) SEPARABLE fronts (inloggen, opslaan, opladen):
// the drill keeps them whole after a modal (Ik wil mijn werk opslaan); the example
// shows the split or the participle (opgeslagen). Conventions: nl/unit1.js header (binding).
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT33 = {
  id: "nl-u33",
  lang: "nl",
  title: "Technologie en contact",
  order: 33,
  stage: "a2",
  lessons: [
    {
      id: "nl-u33l1",
      unit: 33,
      lesson: 1,
      title: "Phones, messages and staying in touch",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Say you will app someone, send a message, and talk about your phone and who you stay in touch with.",
      items: [
        { id: "nl-u33l1-telefoon", type: "vocab", front: "de telefoon", reading: "detelefoon", meaning: "phone (telephone)", example: { jp: "De telefoon gaat, maar er is niemand thuis.", en: "The phone is ringing, but nobody is at home." }, accept: ["telephone", "phones", "landline"], drill: { jp: "Ik zoek de telefoon", en: "I am looking for the phone" }, hint: "tay-luh-FOHN, stress on the last syllable. A de-word; plural telefoons. De telefoon gaat = the phone is ringing (literally 'goes'). Aan de telefoon = on the phone." },
        { id: "nl-u33l1-mobieltje", type: "vocab", front: "het mobieltje", reading: "hetmobieltje", meaning: "mobile phone", example: { jp: "Mijn mobieltje is oud, maar het werkt nog.", en: "My mobile is old, but it still works." }, accept: ["mobile", "cell phone", "smartphone"], drill: { jp: "Het mobieltje ligt op tafel", en: "The mobile is lying on the table" }, hint: "moh-BEEL-tyuh. A lexicalised diminutive (-tje), so always het; plural mobieltjes. Plain 'mijn mobiel' is just as common. In Belgium: de gsm." },
        { id: "nl-u33l1-bericht", type: "vocab", front: "het bericht", reading: "hetbericht", meaning: "message", example: { jp: "Ik krijg een bericht van Sanne.", en: "I'm getting a message from Sanne." }, accept: ["text message", "messages", "text"], drill: { jp: "Ik lees het bericht nu", en: "I am reading the message now" }, hint: "buh-RIKHT, throaty ch. A het-word; plural berichten. Een berichtje = a quick text — the diminutive everyone uses." },
        { id: "nl-u33l1-appen", type: "vocab", front: "appen", reading: "appen", meaning: "to text (on WhatsApp)", example: { jp: "Ik app je morgen als ik klaar ben.", en: "I'll text you tomorrow when I'm done." }, accept: ["to message", "to whatsapp", "to send a text"], drill: { jp: "Wil je me morgen appen", en: "Do you want to text me tomorrow" }, hint: "AP-puh, from de app. Weak verb: ik app, jij appt — past appte, perfect geappt. Iemand appen = to send someone a WhatsApp message." },
        { id: "nl-u33l1-sturen", type: "vocab", front: "sturen", reading: "sturen", meaning: "to send", example: { jp: "Sanne stuurt haar moeder elke dag een bericht.", en: "Sanne sends her mother a message every day." }, accept: ["to mail", "to dispatch", "to send off"], drill: { jp: "Kun jij het bericht sturen", en: "Can you send the message" }, hint: "STUU-ruh, uu as in u. Weak verb: stuurde – gestuurd. Iemand iets sturen = to send someone something. Also 'to steer' a car or a bike." },
        { id: "nl-u33l1-contact", type: "vocab", front: "het contact", reading: "hetcontact", meaning: "contact (touch)", example: { jp: "Ik heb nog veel contact met mijn oude collega's.", en: "I'm still in close touch with my old colleagues." }, accept: ["touch (contact)", "connection", "keeping in touch"], drill: { jp: "Het contact is heel goed", en: "The contact is very good" }, hint: "kon-TAKT, stress on the end. A het-word; plural contacten. Contact houden = to stay in touch; contact opnemen met = to get in touch with." },
      ],
    },
    {
      id: "nl-u33l2",
      unit: 33,
      lesson: 2,
      title: "Laptop, internet, websites and apps",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Say what you do on your laptop: open a website or an app, look something up, download an app, look at the screen.",
      items: [
        { id: "nl-u33l2-laptop", type: "vocab", front: "de laptop", reading: "delaptop", meaning: "laptop", example: { jp: "Ik werk thuis op mijn laptop.", en: "At home I work on my laptop." }, accept: ["laptops", "notebook", "portable computer"], drill: { jp: "De laptop ligt in mijn tas", en: "The laptop is in my bag" }, hint: "LEP-top — the English word, Dutch-ly said. A de-word; plural laptops. Op de laptop = on the laptop, just like op de computer (unit 20)." },
        { id: "nl-u33l2-internet", type: "vocab", front: "het internet", reading: "hetinternet", meaning: "internet", example: { jp: "Ik zoek het adres op internet.", en: "I'm looking up the address on the internet." }, accept: ["the web", "net", "online"], drill: { jp: "Het internet is hier langzaam", en: "The internet is slow here" }, hint: "IN-ter-net. A het-word, but after op the het usually drops: op internet = online. Ik zit op internet = I'm online." },
        { id: "nl-u33l2-website", type: "vocab", front: "de website", reading: "dewebsite", meaning: "website", example: { jp: "Op de website van het museum staat de prijs.", en: "The price is on the museum's website." }, accept: ["site", "web page", "websites"], drill: { jp: "De website werkt niet", en: "The website isn't working" }, hint: "WEB-sayt — English, same meaning. A de-word; plural websites. Op de website staat… = it says on the website… (staan is used for written text)." },
        { id: "nl-u33l2-scherm", type: "vocab", front: "het scherm", reading: "hetscherm", meaning: "screen", example: { jp: "Het scherm van mijn mobieltje is te klein.", en: "The screen of my mobile is too small." }, accept: ["display", "monitor", "screens"], drill: { jp: "Het scherm is heel groot", en: "The screen is very big" }, hint: "SKHERM, sch = s + throaty ch. A het-word; plural schermen. Op het scherm = on the screen." },
        { id: "nl-u33l2-app", type: "vocab", front: "de app", reading: "deapp", meaning: "app", example: { jp: "Met deze app kun je Nederlands leren.", en: "With this app you can learn Dutch." }, accept: ["application", "apps", "phone app"], drill: { jp: "De app is gratis", en: "The app is free" }, hint: "EP, like English. A de-word; plural apps. Its verb is appen (lesson 1): Ik app je = I'll WhatsApp you." },
        { id: "nl-u33l2-downloaden", type: "vocab", front: "downloaden", reading: "downloaden", meaning: "to download", example: { jp: "Ik heb de app gisteren gedownload.", en: "I downloaded the app yesterday." }, accept: ["to get (a file)", "to fetch (a file)", "to download (a file)"], drill: { jp: "Je kunt de app gratis downloaden", en: "You can download the app for free" }, hint: "DOWN-loh-duh. An English verb with Dutch endings: ik download, jij downloadt — past downloadde, perfect gedownload. Not separable: down- never splits off." },
        { id: "nl-u33l2-openen", type: "vocab", front: "openen", reading: "openen", meaning: "to open (formal; a file, an app)", example: { jp: "Open de app en log in met je wachtwoord.", en: "Open the app and log in with your password." }, accept: ["open up", "launch (an app)", "inaugurate"], drill: { jp: "Je moet de website openen", en: "You have to open the website" }, hint: "OH-puh-nuh: opende, heeft geopend. A little more formal than opendoen, and the verb for files, apps, accounts and ceremonies: een rekening openen, een winkel openen. The adjective is open." },
      ],
    },
    {
      id: "nl-u33l3",
      unit: 33,
      lesson: 3,
      title: "Passwords, logging in, saving and charging",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Log in with a password, save your work, and say that your battery is flat and needs charging.",
      items: [
        { id: "nl-u33l3-wachtwoord", type: "vocab", front: "het wachtwoord", reading: "hetwachtwoord", meaning: "password", example: { jp: "Ik heb een nieuw wachtwoord nodig.", en: "I need a new password." }, accept: ["passcode", "passwords", "login code"], drill: { jp: "Het wachtwoord is te kort", en: "The password is too short" }, hint: "WAKHT-woort: wacht (guard) + woord (word, unit 20). A het-word; plural wachtwoorden. The final d is said as t." },
        { id: "nl-u33l3-inloggen", type: "vocab", front: "inloggen", reading: "inloggen", meaning: "to log in", example: { jp: "Je moet eerst inloggen met je wachtwoord.", en: "First you have to log in with your password." }, accept: ["to sign in", "to log on", "to log into"], drill: { jp: "Ik kan niet inloggen", en: "I can't log in" }, hint: "IN-log-khuh. Separable: ik log in — perfect ingelogd. After a modal it stays one word: Ik kan niet inloggen. Uitloggen = to log out." },
        { id: "nl-u33l3-opslaan", type: "vocab", front: "opslaan", reading: "opslaan", meaning: "to save (a file)", example: { jp: "Heb je de foto's al opgeslagen?", en: "Have you saved the photos yet?" }, accept: ["to store", "to keep (a file)", "to save"], drill: { jp: "Ik wil mijn werk opslaan", en: "I want to save my work" }, hint: "OP-slaan, long aa. Separable AND strong: ik sla op – sloeg op – heb opgeslagen. After a modal it stays whole: Ik wil het opslaan. Also 'to store' goods." },
        { id: "nl-u33l3-opladen", type: "vocab", front: "opladen", reading: "opladen", meaning: "to charge (a battery)", example: { jp: "Mijn mobieltje is leeg, ik moet het opladen.", en: "My mobile is flat, I need to charge it." }, accept: ["to recharge", "to charge up", "to power up"], drill: { jp: "Kan ik hier mijn laptop opladen", en: "Can I charge my laptop here" }, hint: "OP-laa-duh. Separable: ik laad op – laadde op – heb opgeladen. A phone that is leeg (empty = flat) needs opladen. De oplader = the charger." },
        { id: "nl-u33l3-batterij", type: "vocab", front: "de batterij", reading: "debatterij", meaning: "battery", example: { jp: "De batterij is leeg, dus de telefoon doet het niet.", en: "The battery is flat, so the phone isn't working." }, accept: ["batteries", "power pack", "cell (battery)"], drill: { jp: "De batterij is weer vol", en: "The battery is full again" }, hint: "bat-tuh-RAY, stress on the end; ij as in unit 1. A de-word; plural batterijen. Leeg = flat, vol = full. Het doet het niet = it isn't working." },
        { id: "nl-u33l3-apparaat", type: "vocab", front: "het apparaat", reading: "hetapparaat", meaning: "device", example: { jp: "Dit apparaat is nieuw, maar het werkt niet goed.", en: "This device is new, but it doesn't work well." }, accept: ["appliance", "machine", "gadget"], drill: { jp: "Het apparaat is heel duur", en: "The device is very expensive" }, hint: "ap-paa-RAAT, stress on the last syllable. A het-word; plural apparaten (one a: open syllable). Covers phones, printers and kitchen machines alike." },
      ],
    },
    {
      id: "nl-u33l4",
      unit: 33,
      lesson: 4,
      title: "Email, letters, stamps and printing",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Send an email, post a letter with a stamp and an envelope, and print something out.",
      items: [
        { id: "nl-u33l4-email", type: "vocab", front: "de e-mail", reading: "deemail", meaning: "email", example: { jp: "Ik heb je gisteren een e-mail gestuurd.", en: "I sent you an email yesterday." }, accept: ["electronic mail", "emails", "email message"], drill: { jp: "De e-mail is van mijn baas", en: "The email is from my boss" }, hint: "EE-mayl, as in English. A de-word; plural e-mails. The verb is mailen: Ik mail je morgen. Standard spelling keeps the hyphen." },
        { id: "nl-u33l4-brief", type: "vocab", front: "de brief", reading: "debrief", meaning: "letter (post)", example: { jp: "Mijn oma schrijft nog altijd brieven.", en: "My grandma still writes letters." }, accept: ["letters", "written letter", "note (letter)"], drill: { jp: "Ik schrijf de brief morgen", en: "I'll write the letter tomorrow" }, hint: "BREEF, ie = ee. A de-word; plural brieven (f → v). Not English 'brief' — that is kort. A letter of the alphabet is de letter." },
        { id: "nl-u33l4-post", type: "vocab", front: "de post", reading: "depost", meaning: "post (mail)", example: { jp: "Is er vandaag post voor mij?", en: "Is there any post for me today?" }, accept: ["mail", "letters (post)", "the mail"], drill: { jp: "De post komt om tien uur", en: "The post comes at ten o'clock" }, hint: "POST, short o. A de-word, no plural. Both the letters you get and the postal service: iets op de post doen = to post something. PostNL delivers it." },
        { id: "nl-u33l4-postzegel", type: "vocab", front: "de postzegel", reading: "depostzegel", meaning: "stamp (postage)", example: { jp: "Voor een grote brief heb je twee postzegels nodig.", en: "For a big letter you need two stamps." }, accept: ["postage stamp", "stamps", "postage"], drill: { jp: "De postzegel is te duur", en: "The stamp is too expensive" }, hint: "POST-zay-khul: post + zegel (seal), throaty g. A de-word; plural postzegels. Een postzegel plakken = to stick on a stamp." },
        { id: "nl-u33l4-envelop", type: "vocab", front: "de envelop", reading: "deenvelop", meaning: "envelope", example: { jp: "Ik doe de brief in een envelop en schrijf het adres erop.", en: "I put the letter in an envelope and write the address on it." }, accept: ["envelopes", "cover (envelope)", "sleeve (envelope)"], drill: { jp: "De envelop is leeg", en: "The envelope is empty" }, hint: "en-vuh-LOP, stress on the end. A de-word; plural enveloppen (double p). Also spelled enveloppe — envelop is the everyday form." },
        { id: "nl-u33l4-printen", type: "vocab", front: "printen", reading: "printen", meaning: "to print", example: { jp: "Ik heb het kaartje thuis geprint.", en: "I printed the ticket at home." }, accept: ["to print out", "to make a printout", "to run off (copies)"], drill: { jp: "Kun jij dit voor mij printen", en: "Can you print this for me" }, hint: "PRIN-tuh. An English verb with Dutch endings: print – printte – geprint (stem ends in t, so -te). Uitprinten = to print out. De printer = the printer." },
      ],
    },
  ],
};
