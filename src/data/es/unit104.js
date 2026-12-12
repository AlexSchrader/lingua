// ES Unit 104 — La prensa y el encuadre ("Media and narrative") — B2 (slot: media-narrative)
// THEME CONTRACT (block 2, u101–u113) — honoured as written: how a story is FRAMED.
// Editorial line and bias (l1), disinformation (l2), spread and virality (l3), the press
// as an institution (l4).
// The B1 press vocabulary (u55, u64: la prensa, el titular, el reportaje, la portada, la
// redacción) and storytelling as an art (u121) stay theirs — used here only as examples.
// Rejected as already taught: el enfoque, el marco (u71), la audiencia, la portada,
// la redacción (u64), el rumor (u54), la repercusión (u52), el alcance (u76).
export const ES_UNIT104 = {
  id: "es-u104",
  lang: "es",
  title: "La prensa y el encuadre",
  order: 104,
  stage: "b2",
  lessons: [
    {
      id: "es-u104l1",
      unit: 104,
      lesson: 1,
      title: "Sesgo y línea editorial",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Say how a paper leans and how a story is angled: bias, impartiality, the narrative, the frame and the agenda.",
      items: [
        { id: "es-u104l1-narrativa", type: "vocab", front: "la narrativa", reading: "lanarrativa", meaning: "narrative (a framing)", example: { jp: "Los dos partidos tienen su propia narrativa sobre el mismo hecho.", en: "The two parties each have their own narrative about the same fact." }, drill: { jp: "La narrativa del gobierno cambió en una semana", en: "The government's narrative changed within a week" }, accept: ["narrative", "story", "framing", "storyline"], hint: "Not a story with characters — the shape a side gives to events so they mean what it wants. Imponer una narrativa is the political move." },
        { id: "es-u104l1-encuadre", type: "vocab", front: "el encuadre", reading: "elencuadre", meaning: "framing (of a story)", example: { jp: "El encuadre de la noticia cambia lo que el público entiende.", en: "The framing of the story changes what the public understands." }, drill: { jp: "El encuadre cambia mucho todo", en: "The framing changes everything a lot" }, accept: ["framing", "frame", "angle"], hint: "From a picture frame: what you leave inside the edges and what you cut. El marco (u71) is a structure; el encuadre is a choice." },
        { id: "es-u104l1-sensacionalista", type: "vocab", front: "sensacionalista", reading: "sensacionalista", meaning: "sensationalist", example: { jp: "La prensa sensacionalista busca el escándalo antes que la verdad.", en: "The sensationalist press looks for scandal before truth." }, drill: { jp: "No leo ese periódico porque es sensacionalista", en: "I don't read that paper because it is sensationalist" }, accept: ["sensationalist", "sensational", "tabloid"], hint: "Same form for both genders. It describes a whole style of paper — what English calls the tabloids." },
        { id: "es-u104l1-agenda", type: "vocab", front: "la agenda", reading: "laagenda", meaning: "agenda (what gets covered)", example: { jp: "La prensa decide la agenda de lo que la gente habla.", en: "The press decides the agenda of what people talk about." }, drill: { jp: "Ese tema nunca entra en la agenda pública", en: "That topic never gets onto the public agenda" }, accept: ["agenda", "priorities", "what gets talked about"], hint: "The set of topics treated as important. Marcar la agenda = to set the agenda. It is also a diary, which is the everyday sense." },
        { id: "es-u104l1-ideario", type: "vocab", front: "el ideario", reading: "elideario", meaning: "the guiding beliefs", example: { jp: "El ideario del periódico se nota en cada portada.", en: "The paper’s guiding beliefs show on every front page." }, drill: { jp: "El ideario del partido no ha cambiado nada", en: "The party's guiding beliefs have not changed at all" }, accept: ["the guiding beliefs", "the credo", "the platform", "the ideology"], hint: "The set of principles a paper or party says it stands for. Narrower and more formal than la ideología." },
        { id: "es-u104l1-optica", type: "vocab", front: "la óptica", reading: "laoptica", meaning: "the angle / viewpoint", example: { jp: "Todo depende de la óptica desde la que se cuente el asunto.", en: "It all depends on the angle the matter is told from." }, drill: { jp: "Desde la óptica del juez todo cambia", en: "From the judge's viewpoint everything changes" }, accept: ["the angle", "the viewpoint", "the perspective", "the lens"], hint: "Desde esta óptica = seen this way. El encuadre is the editor’s choice; la óptica is the position you look from." },
      ],
    },
    {
      id: "es-u104l2",
      unit: 104,
      lesson: 2,
      title: "Bulos y desinformación",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Talk about false information and how it is used: hoaxes, disinformation, post-truth, twisting and manipulation.",
      items: [
        { id: "es-u104l2-desinformacion", type: "vocab", front: "la desinformación", reading: "ladesinformacion", meaning: "disinformation", example: { jp: "La desinformación se difunde antes que la verdad.", en: "Disinformation spreads before the truth does." }, drill: { jp: "Hay que luchar contra la desinformación", en: "We have to fight disinformation" }, accept: ["disinformation", "misinformation", "fake news"], hint: "False information spread on purpose. The des- prefix marks the intent: not an absence of information but an attack on it." },
        { id: "es-u104l2-bulo", type: "vocab", front: "el bulo", reading: "elbulo", meaning: "hoax / fake story", example: { jp: "Ese bulo sobre el hospital lo creyó mucha gente.", en: "A lot of people believed that hoax about the hospital." }, drill: { jp: "Nadie sabe quién empezó el bulo", en: "Nobody knows who started the hoax" }, accept: ["hoax", "fake story", "false rumour", "fake news story", "false rumor"], hint: "One concrete false story, usually online. Shorter and more everyday than la desinformación, which names the whole practice." },
        { id: "es-u104l2-posverdad", type: "vocab", front: "la posverdad", reading: "laposverdad", meaning: "post-truth", example: { jp: "En la posverdad, el hecho importa menos que la opinión.", en: "In post-truth, the fact matters less than the opinion." }, drill: { jp: "Muchos autores hablan hoy de la posverdad", en: "Many writers talk about post-truth today" }, accept: ["post-truth", "posttruth", "feelings beating facts"], hint: "The condition where feeling beats fact. Written as one word in Spanish, from post- + la verdad (u45)." },
        { id: "es-u104l2-infundio", type: "vocab", front: "el infundio", reading: "elinfundio", meaning: "the baseless story", example: { jp: "El infundio corrió más rápido que la verdad.", en: "The baseless story travelled faster than the truth." }, drill: { jp: "El infundio lo repitieron dos periódicos grandes", en: "Two big papers repeated the baseless story" }, accept: ["the baseless story", "the canard", "the slander", "the false report"], hint: "Formal and accusatory: a claim invented to damage someone. Un bulo spreads; un infundio is aimed." },
        { id: "es-u104l2-patrana", type: "vocab", front: "la patraña", reading: "lapatrana", meaning: "the tall tale", example: { jp: "Nadie se creyó una patraña tan evidente.", en: "Nobody believed such an obvious tall tale." }, drill: { jp: "La patraña es muy evidente", en: "The tall tale is very obvious" }, accept: ["the tall tale", "the fabrication", "the humbug", "the lie"], hint: "Colloquial and dismissive, where el infundio is formal. Often plural: contar patrañas." },
        { id: "es-u104l2-negacionismo", type: "vocab", front: "el negacionismo", reading: "elnegacionismo", meaning: "denialism", example: { jp: "El negacionismo perdió fuerza en la prensa.", en: "Denialism lost ground in the press." }, drill: { jp: "El negacionismo sigue vivo en algunos países", en: "Denialism is still alive in some countries" }, accept: ["denialism", "denial", "refusing established facts"], hint: "Refusing an established fact as a public stance, not a private doubt. Negacionista is the person." },
      ],
    },
    {
      id: "es-u104l3",
      unit: 104,
      lesson: 3,
      title: "Difusión y viralidad",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Describe how a story travels: going viral, spreading, amplifying, echoing, and breaking a story first.",
      items: [
        { id: "es-u104l3-viral", type: "vocab", front: "viral", reading: "viral", meaning: "viral", example: { jp: "Ese mensaje se hizo viral en pocas horas.", en: "That message went viral in a few hours." }, drill: { jp: "Su carta acabó siendo viral en la red", en: "Her letter ended up going viral on the network" }, accept: ["viral", "spreading fast online", "shared everywhere at once"], hint: "Hacerse viral is the fixed way to say it went viral. The medical sense came first, and the metaphor is the same: it spreads by contact." },
        { id: "es-u104l3-difusion", type: "vocab", front: "la difusión", reading: "ladifusion", meaning: "spread / circulation", example: { jp: "La difusión de la noticia fue muy grande en la red.", en: "The story's spread on the network was very wide." }, drill: { jp: "La difusión del informe fue muy lenta", en: "The report's circulation was very slow" }, accept: ["spread", "circulation", "dissemination", "reach"], hint: "How widely something travels. Un medio de gran difusión is a paper a lot of people actually see." },
        { id: "es-u104l3-difundir", type: "vocab", front: "difundir", reading: "difundir", meaning: "to spread / circulate", example: { jp: "No hay que difundir una noticia sin leerla.", en: "You should not spread a story without reading it." }, drill: { jp: "La radio empezó a difundir la noticia ayer", en: "The radio started spreading the story yesterday" }, accept: ["to spread", "to circulate", "to broadcast", "spread"], hint: "The verb behind la difusión. Difundir un bulo is what everyone does by accident; the reflexive difundirse is the story doing it by itself." },
        { id: "es-u104l3-altavoz", type: "vocab", front: "el altavoz", reading: "elaltavoz", meaning: "megaphone / amplifier (figurative)", example: { jp: "La red es un altavoz para cualquier opinión.", en: "The network is a megaphone for any opinion." }, drill: { jp: "Ese periódico es el altavoz del gobierno", en: "That paper is the government's megaphone" }, accept: ["megaphone", "loudspeaker", "amplifier", "platform"], hint: "Literally a loudspeaker; in media talk, whatever makes one voice louder than it was. Servir de altavoz a alguien is rarely a compliment." },
        { id: "es-u104l3-eco", type: "vocab", front: "el eco", reading: "eleco", meaning: "echo / pick-up (coverage)", example: { jp: "La noticia tuvo mucho eco en la prensa del país.", en: "The story got a lot of pick-up in the country's press." }, drill: { jp: "El eco de esas palabras duró meses", en: "The echo of those words lasted months" }, accept: ["echo", "pick-up", "resonance", "coverage"], hint: "Tener eco = to be picked up and repeated. Hacerse eco de algo is what a paper does when it reports someone else's story." },
        { id: "es-u104l3-primicia", type: "vocab", front: "la primicia", reading: "laprimicia", meaning: "scoop / exclusive", example: { jp: "El periodista tuvo la primicia y la publicó primero.", en: "The journalist had the scoop and published it first." }, drill: { jp: "Nadie quiso dar la primicia esa noche", en: "Nobody wanted to break the scoop that night" }, accept: ["scoop", "exclusive", "breaking story"], hint: "From primero: the story nobody else has yet. Dar la primicia is the whole competitive point of a newsroom." },
      ],
    },
    {
      id: "es-u104l4",
      unit: 104,
      lesson: 4,
      title: "La prensa como institución",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Discuss the press as an institution: censorship, controversy, scandal, print runs and morbid curiosity.",
      items: [
        { id: "es-u104l4-censura", type: "vocab", front: "la censura", reading: "lacensura", meaning: "censorship", example: { jp: "Bajo la censura, ningún periódico podía contar eso.", en: "Under censorship, no newspaper could report that." }, drill: { jp: "La censura volvió con el gobierno nuevo", en: "Censorship came back with the new government" }, accept: ["censorship", "censure", "blocking what may be said"], hint: "The state cutting what may be published. La autocensura is the more common modern problem: the paper cutting itself." },
        { id: "es-u104l4-polemica", type: "vocab", front: "la polémica", reading: "lapolemica", meaning: "controversy / row", example: { jp: "Sus palabras crearon una polémica que duró semanas.", en: "His words created a controversy that lasted weeks." }, drill: { jp: "La polémica creció después de esa entrevista", en: "The controversy grew after that interview" }, accept: ["controversy", "row", "furore", "dispute"], hint: "A public argument in the media. As an adjective, polémico describes the thing that started it: una decisión polémica." },
        { id: "es-u104l4-escandalo", type: "vocab", front: "el escándalo", reading: "elescandalo", meaning: "scandal", example: { jp: "El escándalo obligó al partido a cambiar de líder.", en: "The scandal forced the party to change leader." }, drill: { jp: "Todo el escándalo empezó con una carta", en: "The whole scandal began with a letter" }, accept: ["scandal", "outrage", "a shocking public affair"], hint: "Wrongdoing made public, plus the noise around it. Un escándalo needs someone to have done something; una polémica only needs disagreement." },
        { id: "es-u104l4-tirada", type: "vocab", front: "la tirada", reading: "latirada", meaning: "print run / circulation", example: { jp: "La tirada del periódico bajó mucho en diez años.", en: "The paper's print run fell a lot in ten years." }, drill: { jp: "La tirada de hoy se vendió muy rápido", en: "Today's print run sold very quickly" }, accept: ["print run", "circulation", "readership"], hint: "How many copies are printed, and by extension how big a paper is. From tirar in its printing sense." },
        { id: "es-u104l4-morbo", type: "vocab", front: "el morbo", reading: "elmorbo", meaning: "morbid fascination", example: { jp: "Esa historia se vendió bien solo por el morbo.", en: "That story sold well purely on morbid fascination." }, drill: { jp: "El morbo vende muchos periódicos", en: "Morbid fascination sells many newspapers" }, accept: ["morbid fascination", "morbid curiosity", "ghoulish interest"], hint: "The pull of what we should not want to look at. Tener morbo = to be darkly fascinating; the adjective is morboso." },
        { id: "es-u104l4-ladifamacion", type: "vocab", front: "la difamación", reading: "ladifamacion", meaning: "defamation", example: { jp: "El periódico perdió un juicio por difamación.", en: "The newspaper lost a defamation case." }, drill: { jp: "La difamación puede costar mucho dinero", en: "Defamation can cost a lot of money" }, accept: ["defamation", "libel", "slander"], hint: "Difamar is the verb. The written form is libelo; spoken, calumnia." },
      ],
    },
  ],
};
