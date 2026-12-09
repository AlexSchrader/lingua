// IT Unit 35 — Cultura e tempo libero (slot: culture) — A2
// Theatre and the people in it, art and concerts, books and stories, and
// football. Builds on u19 (la musica, cantare, ballare) and u21 (dipingere,
// suonare). cinema, film and sport stay FREE (u1) and are used freely. Hooks
// flagged: il regista and l'artista keep -a for a man; romanzo is a false friend
// (a novel, not a romance); la storia is both history and story.
// FREE: Fellini, Leonardo, Calvino, Dante
// lang/unit/lesson are stamped in src/data/index.js.
export const IT_UNIT35 = {
  id: "it-u35",
  lang: "it",
  title: "Cultura e tempo libero",
  order: 35,
  stage: "a2",
  lessons: [
    // Lesson 1: the theatre and the people in it.
    {
      id: "it-u35l1",
      unit: 35,
      lesson: 1,
      title: "A teatro",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Talk about a night at the theatre — the show, the actors, the director, the stage and the applause.",
      items: [
        { id: "it-u35l1-lospettacolo", type: "vocab", front: "lo spettacolo", reading: "lospettacolo", meaning: "performance", example: { jp: "Lo spettacolo è finito tardi e siamo tornati a casa a piedi.", en: "The show finished late and we walked home." }, drill: { jp: "Lo spettacolo comincia alle nove.", en: "The show starts at nine." }, accept: ["show", "spectacle", "play"], hint: "\"spet-TAH-ko-lo\" — stress on TAH. Lo, because of s + consonant. Any show: theatre, circus, TV." },
        { id: "it-u35l1-ilteatro", type: "vocab", front: "il teatro", reading: "ilteatro", meaning: "theatre", example: { jp: "Stasera andiamo a teatro con i nonni.", en: "Tonight we're going to the theatre with our grandparents." }, drill: { jp: "Il teatro è vicino alla piazza.", en: "The theatre is near the square." }, accept: ["theater", "playhouse", "drama"], hint: "\"teh-AH-tro\" — three syllables, stress on AH. Andare a teatro = to go to the theatre, with no article." },
        { id: "it-u35l1-lattore", type: "vocab", front: "l'attore", reading: "lattore", meaning: "actor", example: { jp: "L'attore ha dimenticato le parole e tutti hanno riso.", en: "The actor forgot his lines and everyone laughed." }, drill: { jp: "L'attore è giovane e bello.", en: "The actor is young and handsome." }, accept: ["performer", "player", "film star"], hint: "\"at-TOH-reh\" — held tt. Masculine: un attore. A woman is l'attrice." },
        { id: "it-u35l1-ilregista", type: "vocab", front: "il regista", reading: "ilregista", meaning: "film director", example: { jp: "Fellini è il regista italiano più famoso del mondo.", en: "Fellini is the most famous Italian director in the world." }, drill: { jp: "Il regista parla con gli attori.", en: "The director is talking to the actors." }, accept: ["director", "movie director", "stage director"], hint: "\"reh-JEES-ta\" — -ista, so -a for a man too: il regista, la regista, i registi. A company director is il direttore." },
        { id: "it-u35l1-ilpalco", type: "vocab", front: "il palco", reading: "ilpalco", meaning: "stage", example: { jp: "Il cantante è salito sul palco con la chitarra.", en: "The singer went up on stage with his guitar." }, drill: { jp: "Il palco è pronto.", en: "The stage is ready." }, accept: ["the boards", "stage platform", "theatre stage"], hint: "\"PAL-ko\" — masculine; an h keeps the plural hard: i palchi. Salire sul palco = to go up on stage." },
        { id: "it-u35l1-applaudire", type: "vocab", front: "applaudire", reading: "applaudire", meaning: "to applaud", example: { jp: "Dopo lo spettacolo il pubblico ha applaudito per dieci minuti.", en: "After the show the audience clapped for ten minutes." }, drill: { jp: "Il pubblico comincia ad applaudire.", en: "The audience starts to applaud." }, accept: ["clap", "cheer", "give a hand"], hint: "\"ap-plow-DEE-re\" — au is ow. Regular -ire: applaudo, ho applaudito. The noun: l'applauso." },
      ],
    },
    // Lesson 2: art and music.
    {
      id: "it-u35l2",
      unit: 35,
      lesson: 2,
      title: "Arte e musica",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Talk about exhibitions, paintings and artists, concerts, songs and singers.",
      items: [
        { id: "it-u35l2-lamostra", type: "vocab", front: "la mostra", reading: "lamostra", meaning: "exhibition", example: { jp: "Al museo c'è una mostra su Leonardo.", en: "There's an exhibition on Leonardo at the museum." }, drill: { jp: "La mostra apre domani.", en: "The exhibition opens tomorrow." }, accept: ["exhibit", "display", "art show"], hint: "\"MOS-tra\" — from mostrare, to show. Feminine." },
        { id: "it-u35l2-ilquadro", type: "vocab", front: "il quadro", reading: "ilquadro", meaning: "painting", example: { jp: "Il quadro più famoso del museo è di Leonardo.", en: "The museum's most famous painting is by Leonardo." }, drill: { jp: "Ho comprato il quadro al mercato.", en: "I bought the painting at the market." }, accept: ["picture", "canvas", "artwork"], hint: "\"KWAH-dro\" — qu is kw. Masculine. Also the picture of a situation: il quadro generale = the overall picture." },
        { id: "it-u35l2-lartista", type: "vocab", front: "l'artista", reading: "lartista", meaning: "artist", example: { jp: "Mia sorella è un'artista: dipinge ogni giorno.", en: "My sister is an artist: she paints every day." }, drill: { jp: "L'artista vende i suoi quadri.", en: "The artist sells his paintings." }, accept: ["painter", "creator", "artiste"], hint: "\"ar-TEES-ta\" — -ista: l'artista for a man or a woman; un artista, un'artista. Plural gli artisti, le artiste." },
        { id: "it-u35l2-ilconcerto", type: "vocab", front: "il concerto", reading: "ilconcerto", meaning: "concert", example: { jp: "Sabato andiamo a un concerto in piazza.", en: "On Saturday we're going to a concert in the square." }, drill: { jp: "Il concerto è stato fantastico.", en: "The concert was fantastic." }, accept: ["gig", "recital", "show"], hint: "\"kon-CHER-to\" — soft c. Masculine. Also a concerto: un concerto per violino." },
        { id: "it-u35l2-lacanzone", type: "vocab", front: "la canzone", reading: "lacanzone", meaning: "song", example: { jp: "Questa canzone mi ricorda l'estate al mare.", en: "This song reminds me of summer at the seaside." }, drill: { jp: "La canzone è molto triste.", en: "The song is very sad." }, accept: ["tune", "number", "track"], hint: "\"kan-TSOH-neh\" — z is ts. Feminine despite the -e: la canzone, le canzoni." },
        { id: "it-u35l2-ilcantante", type: "vocab", front: "il cantante", reading: "ilcantante", meaning: "singer", example: { jp: "Il cantante ha cantato le sue canzoni più famose.", en: "The singer sang his most famous songs." }, drill: { jp: "Il cantante è arrivato in ritardo.", en: "The singer arrived late." }, accept: ["vocalist", "pop singer", "crooner"], hint: "\"kan-TAN-teh\" — cantare + -ante, the one who sings. Same form for a woman: la cantante." },
      ],
    },
    // Lesson 3: books and stories.
    {
      id: "it-u35l3",
      unit: 35,
      lesson: 3,
      title: "Leggere",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Talk about what you read — novels, short stories, poems, magazines — and about history.",
      items: [
        { id: "it-u35l3-ilromanzo", type: "vocab", front: "il romanzo", reading: "ilromanzo", meaning: "novel", example: { jp: "Ho letto un romanzo bellissimo durante le vacanze.", en: "I read a wonderful novel during the holidays." }, drill: { jp: "Il romanzo è troppo lungo.", en: "The novel is too long." }, accept: ["fiction", "work of fiction", "book of fiction"], hint: "\"ro-MAN-dzo\" — z is dz here. FALSE FRIEND: not a romance; a love story is un romanzo d'amore." },
        { id: "it-u35l3-loscrittore", type: "vocab", front: "lo scrittore", reading: "loscrittore", meaning: "writer", example: { jp: "Calvino è uno scrittore italiano molto famoso.", en: "Calvino is a very famous Italian writer." }, drill: { jp: "Lo scrittore legge il suo romanzo.", en: "The writer reads his novel." }, accept: ["author", "novelist", "man of letters"], hint: "\"skreet-TOH-reh\" — from scrivere. Lo, because of s + consonant. A woman is la scrittrice." },
        { id: "it-u35l3-lapoesia", type: "vocab", front: "la poesia", reading: "lapoesia", meaning: "poem", example: { jp: "A scuola abbiamo imparato una poesia di Dante.", en: "At school we learned a poem by Dante." }, drill: { jp: "La poesia è molto bella.", en: "The poem is very beautiful." }, accept: ["poetry", "verse", "rhyme"], hint: "\"po-eh-ZEE-a\" — stress on ZEE. One poem, and poetry in general. The poet is il poeta — masculine, ending in -a." },
        { id: "it-u35l3-lastoria", type: "vocab", front: "la storia", reading: "lastoria", meaning: "history", example: { jp: "Mi piace la storia: Roma è piena di storia.", en: "I like history: Rome is full of history." }, drill: { jp: "Studio la storia all'università.", en: "I study history at university." }, accept: ["story", "tale", "past events"], hint: "\"STOH-rya\" — stress on STO. History AND story: la storia d'Italia, una storia d'amore." },
        { id: "it-u35l3-larivista", type: "vocab", front: "la rivista", reading: "larivista", meaning: "magazine", example: { jp: "Al bar leggo sempre una rivista di sport.", en: "At the café I always read a sports magazine." }, drill: { jp: "La rivista costa tre euro.", en: "The magazine costs three euros." }, accept: ["journal", "periodical", "glossy"], hint: "\"ree-VEES-ta\" — stress on VEES. Feminine. Il giornale comes out daily; la rivista weekly or monthly." },
        { id: "it-u35l3-ilracconto", type: "vocab", front: "il racconto", reading: "ilracconto", meaning: "short story", example: { jp: "Mio nonno scrive racconti sulla guerra.", en: "My grandfather writes short stories about the war." }, drill: { jp: "Il racconto finisce bene.", en: "The story ends well." }, accept: ["tale", "account", "narrative"], hint: "\"rak-KON-to\" — held cc. From raccontare, to tell. Shorter than a romanzo; also an account of what happened." },
      ],
    },
    // Lesson 4: football — the match, the team, winning and losing.
    {
      id: "it-u35l4",
      unit: 35,
      lesson: 4,
      title: "La partita",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Talk about football — the match, your team, the stadium — and say who won and who lost.",
      items: [
        { id: "it-u35l4-lapartita", type: "vocab", front: "la partita", reading: "lapartita", meaning: "match", example: { jp: "Stasera guardo la partita con gli amici al bar.", en: "Tonight I'm watching the match with friends at the bar." }, drill: { jp: "La partita è finita due a uno.", en: "The match ended two-one." }, accept: ["game", "fixture", "football match"], hint: "\"par-TEE-ta\" — stress on TEE. A game you play or watch: la partita di calcio. A political party is il partito." },
        { id: "it-u35l4-lasquadra", type: "vocab", front: "la squadra", reading: "lasquadra", meaning: "team", example: { jp: "In ufficio lavoriamo in squadra.", en: "At the office we work as a team." }, drill: { jp: "La squadra ha perso ieri.", en: "The team lost yesterday." }, accept: ["side", "squad", "crew"], hint: "\"SKWAH-dra\" — squ is skw. Feminine. La squadra del cuore = the team you support." },
        { id: "it-u35l4-vincere", type: "vocab", front: "vincere", reading: "vincere", meaning: "to win", example: { jp: "Abbiamo vinto la partita tre a uno.", en: "We won the match three-one." }, drill: { jp: "Vogliamo vincere la partita domenica.", en: "We want to win the match on Sunday." }, accept: ["beat", "triumph", "be victorious"], hint: "\"VEEN-cheh-re\" — stress on the FIRST syllable, soft c. Irregular past: ho vinto." },
        { id: "it-u35l4-perdere", type: "vocab", front: "perdere", reading: "perdere", meaning: "to lose", example: { jp: "Ho perso le chiavi e non posso entrare in casa.", en: "I've lost my keys and I can't get into the house." }, drill: { jp: "Non voglio perdere il treno.", en: "I don't want to miss the train." }, accept: ["miss", "be beaten", "mislay"], hint: "\"PER-deh-re\" — stress on the FIRST syllable. Past: ho perso. Lose a game or your keys — or miss a train." },
        { id: "it-u35l4-ilcalcio", type: "vocab", front: "il calcio", reading: "ilcalcio", meaning: "football", example: { jp: "Mio figlio gioca a calcio ogni sabato.", en: "My son plays football every Saturday." }, drill: { jp: "Il calcio è molto popolare in Italia.", en: "Football is very popular in Italy." }, accept: ["soccer", "kick", "footie"], hint: "\"KAL-cho\" — soft c; literally a kick. Giocare a calcio = to play football, with a and no article." },
        { id: "it-u35l4-lostadio", type: "vocab", front: "lo stadio", reading: "lostadio", meaning: "stadium", example: { jp: "Domenica andiamo allo stadio a vedere la partita.", en: "On Sunday we're going to the stadium to see the match." }, drill: { jp: "Lo stadio è pieno di gente.", en: "The stadium is full of people." }, accept: ["arena", "sports ground", "football ground"], hint: "\"STAH-dyo\" — lo, because of s + consonant. Also a stage of a process: allo stadio finale." },
      ],
    },
  ],
};
