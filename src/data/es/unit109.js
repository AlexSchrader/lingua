// ES Unit 109 — El trato deferente ("Deference and formal address") — B2 (slot: deference)
// THEME CONTRACT (block 2, u101–u113) — honoured as written: speaking up or down a
// hierarchy. Honorific address (l1), the formulaic opening and closing of a written
// piece (l2), asking with deference (l3), placing yourself below the addressee (l4).
// The tú/usted decision (u72) and everyday politeness (u73) stay theirs: this unit is the
// register above them, and it lost most of its obvious candidates to them.
// Rejected as already taught: estimado, atentamente, tutear (u72), lamentar (u73),
// rogar, agradecer (u77), humilde (u80), informar (u32), el respeto (u46). Rejected as
// the same lexeme: distinguido (~u53 distinguir), dirigirse (~u78 dirigir), permitirse
// (~u44 permitir), disculpar (~u73 disculparse), el trato (~u50 tratar), el remitente
// (~remitirse, which u108 teaches earlier in this block — dropped in the hand lexeme
// sweep and replaced by la cortesía, framed as las fórmulas de cortesía, not u73's
// everyday politeness).
export const ES_UNIT109 = {
  id: "es-u109",
  lang: "es",
  title: "El trato deferente",
  order: 109,
  stage: "b2",
  lessons: [
    {
      id: "es-u109l1",
      unit: 109,
      lesson: 1,
      title: "El tratamiento honorífico",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Address someone by the title their position carries, in speech and on an envelope.",
      items: [
        { id: "es-u109l1-don", type: "vocab", front: "don", reading: "don", meaning: "Don (title before a first name)", example: { jp: "Buenos días, don Carlos.", en: "Good morning, Don Carlos." }, drill: { jp: "El paquete es para don Carlos", en: "The parcel is for Don Carlos" }, accept: ["don", "mr", "sir"], hint: "Goes before the FIRST name, never the surname: don Carlos, not don García. Señor takes the surname. Used alone it is respectful but warm." },
        { id: "es-u109l1-dona", type: "vocab", front: "doña", reading: "dona", meaning: "Doña (title before a woman's first name)", example: { jp: "Doña María fue la primera en hablar.", en: "Doña María was the first to speak." }, drill: { jp: "Doña Marta firmó el contrato ayer", en: "Doña Marta signed the contract yesterday" }, accept: ["dona", "mrs", "madam", "lady"], hint: "The feminine of don, and it follows the same rule: doña María. In official writing both appear in full — D. and D.ª when abbreviated." },
        { id: "es-u109l1-susenoria", type: "vocab", front: "su señoría", reading: "susenoria", meaning: "Your/His Honour (judge, MP)", example: { jp: "Su señoría no quiso decir nada más.", en: "His Honour did not wish to say anything further." }, drill: { jp: "Su señoría pidió silencio en la sala", en: "Your Honour asked for silence in the room" }, accept: ["your honour", "his honour", "your honor", "the honourable member", "Your/His Honor (judge, MP)", "his honor", "the honorable member"], hint: "For judges and members of parliament. Spoken about someone in the third person even when addressing them — the grammar itself does the deferring." },
        { id: "es-u109l1-excelentisimo", type: "vocab", front: "excelentísimo", reading: "excelentisimo", meaning: "His/Her Excellency (form of address)", example: { jp: "El excelentísimo señor abrió la reunión.", en: "His Excellency opened the meeting." }, drill: { jp: "El excelentísimo alcalde entregó los premios", en: "His Excellency the mayor handed out the prizes" }, accept: ["his excellency", "her excellency", "most excellent", "the honourable", "the honorable"], hint: "The superlative of excelente, frozen into a title. Written Excmo. Sr. on an envelope; nobody says it out loud without an official reason." },
        { id: "es-u109l1-ilustre", type: "vocab", front: "ilustre", reading: "ilustre", meaning: "distinguished / illustrious", example: { jp: "Un ilustre autor vino a la universidad.", en: "A distinguished author came to the university." }, drill: { jp: "La ciudad recibió a un ilustre visitante", en: "The city received a distinguished visitor" }, accept: ["distinguished", "illustrious", "eminent", "honourable", "honorable"], hint: "Same form for both genders. As a title, Ilustrísimo (Ilmo.) sits one rung below Excelentísimo in the official ladder." },
        { id: "es-u109l1-honorable", type: "vocab", front: "honorable", reading: "honorable", meaning: "honourable (title)", example: { jp: "El honorable señor habló el primero.", en: "The honourable gentleman spoke first." }, drill: { jp: "El honorable ministro pidió la palabra", en: "The honourable minister asked for the floor" }, accept: ["honourable", "honorable", "worthy of respect", "a title of respect"], hint: "Note the spelling: one r and no h in the middle, unlike English. It is the standard title for regional presidents in Spain." },
      ],
    },
    {
      id: "es-u109l2",
      unit: 109,
      lesson: 2,
      title: "Abrir y cerrar un escrito",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Write the frame of a formal letter: who it is for, what is enclosed, how receipt is acknowledged, and how it signs off.",
      items: [
        { id: "es-u109l2-cordialmente", type: "vocab", front: "cordialmente", reading: "cordialmente", meaning: "cordially / kind regards", example: { jp: "Le saluda cordialmente.", en: "Kind regards." }, drill: { jp: "El director nos saludó muy cordialmente", en: "The director greeted us very warmly" }, accept: ["cordially", "kind regards", "yours sincerely", "warm regards"], hint: "Warmer than atentamente (u72) and safe with someone you have dealt with before. Un cordial saludo does the same job as a noun." },
        { id: "es-u109l2-cortesia", type: "vocab", front: "la cortesía", reading: "lacortesia", meaning: "courtesy (as a formula)", example: { jp: "La carta acaba con las palabras de cortesía de siempre.", en: "The letter ends with the usual words of courtesy." }, drill: { jp: "La cortesía del director sorprendió a todos", en: "The director's courtesy surprised everyone" }, accept: ["courtesy", "politeness", "civility"], hint: "Las fórmulas de cortesía are the fixed opening and closing lines this lesson teaches. Por cortesía = as a courtesy, done because the form requires it rather than because you meant it." },
        { id: "es-u109l2-destinatario", type: "vocab", front: "el destinatario", reading: "eldestinatario", meaning: "addressee / recipient", example: { jp: "El destinatario de la carta ya no vive aquí.", en: "The letter's addressee no longer lives here." }, drill: { jp: "El destinatario firmó el recibo sin leerlo", en: "The addressee signed the receipt without reading it" }, accept: ["addressee", "recipient", "the addressee"], hint: "The person a text is aimed at, on an envelope or in an argument. From el destino." },
        { id: "es-u109l2-adjuntar", type: "vocab", front: "adjuntar", reading: "adjuntar", meaning: "to enclose / attach", example: { jp: "Le adjunto el informe que pidió.", en: "I enclose the report you asked for." }, drill: { jp: "Olvidé adjuntar el informe al correo", en: "I forgot to attach the report to the email" }, accept: ["to enclose", "to attach", "enclose", "attach"], hint: "Le adjunto is the fixed opening of a covering letter, and now of an email with a file. Adjunto on its own is the attachment." },
        { id: "es-u109l2-acusarrecibo", type: "vocab", front: "acusar recibo", reading: "acusarrecibo", meaning: "to acknowledge receipt", example: { jp: "Acuso recibo de su carta del martes.", en: "I acknowledge receipt of your letter of Tuesday." }, drill: { jp: "Debe acusar recibo antes del viernes", en: "You must acknowledge receipt before Friday" }, accept: ["to acknowledge receipt", "to confirm receipt", "acknowledge receipt"], hint: "A fixed phrase where acusar has nothing to do with accusing — it means to register something formally. Always followed by de." },
        { id: "es-u109l2-comunicar", type: "vocab", front: "comunicar", reading: "comunicar", meaning: "to notify / inform formally", example: { jp: "Le comunico que la reunión cambia de fecha.", en: "I hereby notify you that the meeting is changing date." }, drill: { jp: "Tenemos que comunicar el cambio a los socios", en: "We have to notify the members of the change" }, accept: ["to notify", "to inform", "to communicate", "notify"], hint: "Le comunico que opens the sentence that delivers official news. It sounds heavier and colder than informar (u32), which is the point." },
      ],
    },
    {
      id: "es-u109l3",
      unit: 109,
      lesson: 3,
      title: "Pedir con deferencia",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Ask someone above you for something, at four different heights of formality.",
      items: [
        { id: "es-u109l3-solicitar", type: "vocab", front: "solicitar", reading: "solicitar", meaning: "to request (formally)", example: { jp: "Solicito una respuesta antes del viernes.", en: "I request an answer before Friday." }, drill: { jp: "Puede solicitar una copia del contrato", en: "You may request a copy of the contract" }, accept: ["to request", "to apply for", "request", "apply for"], hint: "The verb on every form: solicitar una beca, solicitar permiso. Pedir (u23) is what you do with a person; solicitar is what you do with an institution." },
        { id: "es-u109l3-suplicar", type: "vocab", front: "suplicar", reading: "suplicar", meaning: "to beg / entreat", example: { jp: "Le suplico que no diga nada a nadie.", en: "I beg you not to say anything to anyone." }, drill: { jp: "No quiero suplicar nada", en: "I do not want to beg for anything" }, accept: ["to beg", "to entreat", "to implore", "beg"], hint: "Stronger than rogar (u77), and in legal writing it is simply the formal verb for the request a document ends with: SUPLICA que…" },
        { id: "es-u109l3-encarecidamente", type: "vocab", front: "encarecidamente", reading: "encarecidamente", meaning: "earnestly / most sincerely", example: { jp: "Le pido encarecidamente que venga.", en: "I earnestly ask you to come." }, drill: { jp: "Les rogamos encarecidamente que no fumen", en: "We earnestly ask you not to smoke" }, accept: ["earnestly", "most sincerely", "strongly", "urgently"], hint: "Attaches to a verb of asking and raises it: pedir encarecidamente. From encarecer, to make dear — you are pricing the request higher." },
        { id: "es-u109l3-tenerabien", type: "vocab", front: "tener a bien", reading: "tenerabien", meaning: "to see fit / be so kind as to", example: { jp: "Si tiene a bien ayudarnos, se lo agradeceremos.", en: "If you see fit to help us, we will be grateful." }, drill: { jp: "El juez puede tener a bien recibirnos", en: "The judge may see fit to receive us" }, accept: ["to see fit", "to be so kind as to", "to be good enough to", "see fit"], hint: "Leaves the decision entirely with the other person, which is the whole deferential move. Si tiene a bien is the standard conditional opening." },
        { id: "es-u109l3-sirvase", type: "vocab", front: "sírvase", reading: "sirvase", meaning: "kindly (please do)", example: { jp: "Sírvase enviar los papeles antes del viernes.", en: "Kindly send the documents before Friday." }, drill: { jp: "Sírvase firmar el documento adjunto", en: "Please sign the attached document" }, accept: ["kindly", "please", "be so good as to"], hint: "An imperative of servirse used as a polite please, followed straight by an infinitive. Notices and forms use it; people rarely say it." },
        { id: "es-u109l3-indicar", type: "vocab", front: "indicar", reading: "indicar", meaning: "to indicate / point out", example: { jp: "Le indico dónde está el problema.", en: "Let me point out to you where the problem is." }, drill: { jp: "El cartel debería indicar el horario nuevo", en: "The sign ought to indicate the new opening hours" }, accept: ["to indicate", "to point out", "to show", "indicate"], hint: "A neutral, formal way of telling someone something without decir. Como le indiqué = as I pointed out to you, which is a polite correction." },
      ],
    },
    {
      id: "es-u109l4",
      unit: 109,
      lesson: 4,
      title: "Situarse por debajo",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Place yourself below the person you are addressing: offer yourself, thank formally, ask leave to speak.",
      items: [
        { id: "es-u109l4-deferencia", type: "vocab", front: "la deferencia", reading: "ladeferencia", meaning: "deference", example: { jp: "Habló con toda la deferencia posible.", en: "He spoke with all possible deference." }, drill: { jp: "La deferencia del jefe nos sorprendió", en: "The boss's deference surprised us" }, accept: ["deference", "respect", "courtesy"], hint: "Respect shown by giving way. Por deferencia a alguien = out of deference to someone, which explains an action rather than a feeling." },
        { id: "es-u109l4-disposicion", type: "vocab", front: "la disposición", reading: "ladisposicion", meaning: "disposal / willingness", example: { jp: "Quedo a su disposición para lo que necesite.", en: "I remain at your disposal for whatever you need." }, drill: { jp: "La disposición es muy buena", en: "The willingness is very good" }, accept: ["disposal", "willingness", "readiness", "availability"], hint: "Estar a la disposición de alguien is the standard closing offer of a formal letter. The same noun also means an official provision in a text." },
        { id: "es-u109l4-agradecimiento", type: "vocab", front: "el agradecimiento", reading: "elagradecimiento", meaning: "gratitude / thanks", example: { jp: "Quiero mostrar mi agradecimiento a todos.", en: "I want to express my gratitude to everyone." }, drill: { jp: "El agradecimiento del equipo fue sincero", en: "The team's gratitude was sincere" }, accept: ["gratitude", "thanks", "appreciation"], hint: "The noun from agradecer (u77). En agradecimiento por = in thanks for; the plural, mis agradecimientos, ends a speech." },
        { id: "es-u109l4-osar", type: "vocab", front: "osar", reading: "osar", meaning: "to dare (formal)", example: { jp: "Nadie osó decir nada en aquella reunión.", en: "Nobody dared say anything at that meeting." }, drill: { jp: "Nadie va a osar decir nada", en: "Nobody is going to dare say anything" }, accept: ["to dare", "dare", "to presume"], hint: "The literary dare, followed straight by an infinitive with no preposition. No osaría contradecirle marks the gap in rank you are refusing to cross." },
        { id: "es-u109l4-venia", type: "vocab", front: "la venia", reading: "lavenia", meaning: "leave / permission to speak", example: { jp: "Con la venia, quiero hacer una pregunta.", en: "With your leave, I would like to ask a question." }, drill: { jp: "Pidió la venia para hablar de nuevo", en: "He asked leave to speak again" }, accept: ["leave", "permission", "your leave", "permission to speak"], hint: "Con la venia is what a lawyer says before addressing the court. It asks permission and grants precedence in three words." },
        { id: "es-u109l4-asusordenes", type: "vocab", front: "a sus órdenes", reading: "asusordenes", meaning: "at your service", example: { jp: "Estoy a sus órdenes para cualquier cosa.", en: "I am at your service for anything at all." }, drill: { jp: "El equipo queda a sus órdenes", en: "The team is at your service" }, accept: ["at your service", "at your command", "at your disposal"], hint: "Military in origin and still used in the army and in very formal service. Warmer and more everyday than quedo a su disposición." },
      ],
    },
  ],
};
