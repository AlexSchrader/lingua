// ES Unit 32 — La sociedad (slot: society) — A2
// A1 taught the learner's own small world — familia, casa, ciudad, trabajo. This
// unit steps out to the shared one: the community, the rules that hold it, how
// people learn what's happening, and the words for talking about society in
// general rather than one's own day. Nothing here is more than A2 needs — it is
// the vocabulary to read a headline and have an opinion about it, not to write
// the law. Every noun keeps its article; examples lean on A1 vocab plus this unit.
//   FREE: importante
// lang/unit/lesson are stamped in src/data/index.js.
export const ES_UNIT32 = {
  id: "es-u32",
  lang: "es",
  title: "La sociedad",
  order: 32,
  stage: "a2",
  lessons: [
    {
      id: "es-u32l1",
      unit: 32,
      lesson: 1,
      title: "The wider community",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Talk about the community around you — la sociedad, la comunidad, el gobierno, público, el pueblo, el vecino.",
      items: [
        { id: "es-u32l1-lasociedad", type: "vocab", front: "la sociedad", reading: "lasociedad", meaning: "society", example: { jp: "La sociedad tiene muchos problemas.", en: "Society has many problems." }, drill: { jp: "La sociedad de hoy es diferente", en: "Today's society is different" }, accept: ["the society", "community", "people living together"], hint: "Same -dad = -ty ending as ciudad, universidad. Also the word for a business \"company\" on a sign." },
        { id: "es-u32l1-lacomunidad", type: "vocab", front: "la comunidad", reading: "lacomunidad", meaning: "community", example: { jp: "Vivo en una comunidad pequeña.", en: "I live in a small community." }, drill: { jp: "La comunidad de mi calle es tranquila", en: "The community on my street is calm" }, accept: ["the community", "a group living in one place", "the people around you"], hint: "The people you share a place with. In Spain a región is also una comunidad." },
        { id: "es-u32l1-elgobierno", type: "vocab", front: "el gobierno", reading: "elgobierno", meaning: "government", example: { jp: "El gobierno abre una escuela nueva.", en: "The government is opening a new school." }, drill: { jp: "El gobierno tiene un problema grande", en: "The government has a big problem" }, accept: ["the government", "who runs the country", "the ruling body"], hint: "From gobernar, to govern. The b is soft — \"go-BYER-no\"." },
        { id: "es-u32l1-publico", type: "vocab", front: "público", reading: "publico", meaning: "public", example: { jp: "El autobús público es barato aquí.", en: "The public bus is cheap here." }, drill: { jp: "El transporte público es barato", en: "Public transport is cheap" }, accept: ["state", "open to all", "belonging to everyone"], hint: "The opposite is privado. El público is also \"the audience\"." },
        { id: "es-u32l1-elciudadano", type: "vocab", front: "el ciudadano", reading: "elciudadano", meaning: "citizen", example: { jp: "Todo ciudadano tiene los mismos derechos.", en: "Every citizen has the same rights." }, drill: { jp: "El ciudadano tiene derechos y deberes", en: "The citizen has rights and duties" }, accept: ["the citizen", "national", "someone with a country's papers"], hint: "The person of a ciudad — a city-dweller became the word for a citizen of the whole country." },
        { id: "es-u32l1-elbarrio", type: "vocab", front: "el barrio", reading: "elbarrio", meaning: "the neighbourhood", example: { jp: "Mi barrio es pequeño pero tiene de todo.", en: "My neighbourhood is small but it has everything." }, drill: { jp: "El barrio es muy pequeño", en: "The neighbourhood is very small" }, accept: ["the neighbourhood", "the district", "the area", "the neighborhood"], hint: "The part of a city you live in — smaller than la ciudad, bigger than la calle. Un barrio tranquilo." },
      ],
    },
    {
      id: "es-u32l2",
      unit: 32,
      lesson: 2,
      title: "Rights and rules",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Discuss rights and rules simply — la ley, el derecho, libre, la libertad, la política, votar.",
      items: [
        { id: "es-u32l2-laley", type: "vocab", front: "la ley", reading: "laley", meaning: "law", example: { jp: "La ley es la misma para todos.", en: "The law is the same for everyone." }, drill: { jp: "La ley es igual para todos", en: "The law is the same for everyone" }, accept: ["the law", "rule", "what the state requires"], hint: "Plural adds -es: una ley, dos leyes." },
        { id: "es-u32l2-elderecho", type: "vocab", front: "el derecho", reading: "elderecho", meaning: "right", example: { jp: "Todos tienen derecho a un trabajo.", en: "Everyone has a right to a job." }, drill: { jp: "El derecho al trabajo es importante", en: "The right to work is important" }, accept: ["the right", "law (as a subject)", "what you are entitled to"], hint: "A right you hold — and, confusingly, also \"straight\" and \"the right side\" (block 1, u23). Same word, three jobs." },
        { id: "es-u32l2-libre", type: "vocab", front: "libre", reading: "libre", meaning: "free (not restricted)", example: { jp: "Soy libre de hacer lo que quiero.", en: "I'm free to do what I want." }, drill: { jp: "El domingo estoy libre", en: "On Sunday I'm free" }, accept: ["available", "at liberty", "not held back"], hint: "Free as in not tied down — not free of charge (that's gratis). A table with no one at it is also libre." },
        { id: "es-u32l2-lalibertad", type: "vocab", front: "la libertad", reading: "lalibertad", meaning: "freedom", example: { jp: "La libertad es muy importante.", en: "Freedom is very important." }, drill: { jp: "La libertad es muy importante", en: "Freedom is very important" }, accept: ["the freedom", "liberty", "being able to choose"], hint: "The noun from libre. The New York statue is la Estatua de la Libertad." },
        { id: "es-u32l2-lapolitica", type: "vocab", front: "la política", reading: "lapolitica", meaning: "politics", example: { jp: "No me gusta hablar de política.", en: "I don't like talking about politics." }, drill: { jp: "La política de mi ciudad es difícil", en: "The politics of my city is difficult" }, accept: ["the politics", "policy", "how a country is run"], hint: "Both \"politics\" and \"a policy\" — and, with an -o, el político is a politician." },
        { id: "es-u32l2-votar", type: "vocab", front: "votar", reading: "votar", meaning: "to vote", example: { jp: "Mis padres siempre votan.", en: "My parents always vote." }, drill: { jp: "Quiero votar el domingo", en: "I want to vote on Sunday" }, accept: ["to cast a vote", "choose in an election", "to go to the polls"], hint: "The noun is el voto. A near-twin of the English word, easy to keep." },
      ],
    },
    {
      id: "es-u32l3",
      unit: 32,
      lesson: 3,
      title: "News and what's happening",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Follow the news at a basic level — la noticia, el periódico, la revista, el tema, informar, ocurrir.",
      items: [
        { id: "es-u32l3-lanoticia", type: "vocab", front: "la noticia", reading: "lanoticia", meaning: "news item", example: { jp: "Es una buena noticia para la ciudad.", en: "It's good news for the city." }, drill: { jp: "La noticia del periódico es mala", en: "The news in the paper is bad" }, accept: ["the news", "piece of news", "news"], hint: "One piece of news. \"The news\" on TV is the plural: las noticias." },
        { id: "es-u32l3-elperiodico", type: "vocab", front: "el periódico", reading: "elperiodico", meaning: "newspaper", example: { jp: "Leo el periódico por la mañana.", en: "I read the newspaper in the morning." }, drill: { jp: "El periódico está en la mesa", en: "The newspaper is on the table" }, accept: ["the newspaper", "paper", "printed daily news"], hint: "Something that comes out periódicamente — periodically. Also called el diario, the daily." },
        { id: "es-u32l3-larevista", type: "vocab", front: "la revista", reading: "larevista", meaning: "magazine", example: { jp: "Compro una revista para el tren.", en: "I buy a magazine for the train." }, drill: { jp: "La revista es de mi hermana", en: "The magazine is my sister's" }, accept: ["the magazine", "journal", "a weekly or monthly publication"], hint: "Literally a \"re-view\" — you look again. Nothing to do with the English \"revisit\" in meaning." },
        { id: "es-u32l3-eltema", type: "vocab", front: "el tema", reading: "eltema", meaning: "topic", example: { jp: "Es un tema muy importante hoy.", en: "It's a very important topic today." }, drill: { jp: "El tema de la reunión es el sueldo", en: "The topic of the meeting is the salary" }, accept: ["the topic", "subject", "theme", "issue"], hint: "Masculine despite the -a: el tema, este tema — one of a small Greek-rooted group (el problema, el mapa)." },
        { id: "es-u32l3-informar", type: "vocab", front: "informar", reading: "informar", meaning: "to inform", example: { jp: "El periódico informa sobre el gobierno.", en: "The newspaper reports on the government." }, drill: { jp: "Quiero informar a mi jefe", en: "I want to inform my boss" }, accept: ["to report", "to tell", "give the facts"], hint: "Reflexive it means to find out: me informo, I get informed. La información is the news itself." },
        { id: "es-u32l3-ocurrir", type: "vocab", front: "ocurrir", reading: "ocurrir", meaning: "to happen (to occur)", example: { jp: "¿Qué ocurre en la plaza?", en: "What's happening in the square?" }, drill: { jp: "Todo puede ocurrir en un día", en: "Anything can happen in a day" }, accept: ["to occur", "to take place", "to go on"], hint: "A close twin of pasar (what's going on) — ocurrir leans a touch more formal, the word a news report uses." },
      ],
    },
    {
      id: "es-u32l4",
      unit: 32,
      lesson: 4,
      title: "How things usually go",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Generalise about everyday life — normal, la mayoría, soler, tratar de, depender, sobre.",
      items: [
        { id: "es-u32l4-normal", type: "vocab", front: "normal", reading: "normal", meaning: "normal", example: { jp: "Es normal estar cansado el lunes.", en: "It's normal to be tired on Monday." }, drill: { jp: "Es normal estar cansado el lunes", en: "It's normal to be tired on Monday" }, accept: ["usual", "ordinary", "nothing unusual"], hint: "Es normal que… is how Spanish shrugs off the everyday. Plural: normales." },
        { id: "es-u32l4-lamayoria", type: "vocab", front: "la mayoría", reading: "lamayoria", meaning: "the majority", example: { jp: "La mayoría de la gente trabaja aquí.", en: "Most people work here." }, drill: { jp: "La mayoría de los vecinos trabaja", en: "Most of the neighbours work" }, accept: ["most", "the most of", "the majority of"], hint: "La mayoría de + a noun = \"most of\". Built on mayor, bigger/older." },
        { id: "es-u32l4-soler", type: "vocab", front: "soler", reading: "soler", meaning: "to usually do", example: { jp: "Suelo desayunar a las siete.", en: "I usually have breakfast at seven." }, accept: ["to tend to", "to be used to doing", "usually"], hint: "There's no English verb for it: suelo + verb = \"I usually…\". Only used in the present and the imperfect." },
        { id: "es-u32l4-tratarde", type: "vocab", front: "tratar de", reading: "tratarde", meaning: "to try to", example: { jp: "Trato de comer bien todos los días.", en: "I try to eat well every day." }, drill: { jp: "Tratar de aprender español es bueno", en: "Trying to learn Spanish is good" }, accept: ["to attempt to", "to try", "to deal with"], hint: "tratar de + verb = try to. On its own, ¿De qué trata? = What's it about?" },
        { id: "es-u32l4-depender", type: "vocab", front: "depender", reading: "depender", meaning: "to depend", example: { jp: "Depende del día y del tiempo.", en: "It depends on the day and the weather." }, drill: { jp: "Depender de otros es difícil", en: "Depending on others is difficult" }, accept: ["to rely", "to be up to", "hang on something else"], hint: "Depender DE something. Depende. on its own is a whole answer — \"it depends\"." },
        { id: "es-u32l4-sobre", type: "vocab", front: "sobre", reading: "sobre", meaning: "about", example: { jp: "Es un libro sobre la vida de un hombre.", en: "It's a book about a man's life." }, drill: { jp: "Un libro sobre la historia de España", en: "A book about the history of Spain" }, accept: ["on", "over", "regarding"], hint: "\"About\" a topic, and also physically \"on top of\". Block 1's sobre todo (u22) is \"above all\" — same word." },
      ],
    },
  ],
};
