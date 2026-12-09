// NL Unit 35 — Cultuur en vrije tijd ("Culture and free time") — A2
// Slot: culture (block 2). Cinema and theatre, music, performing, art and stories.
// `het boek` (allocated?) is u20 — A1 owns it.
// Fill beyond the allocation: het publiek, spannend, het lied, de zanger,
// het instrument, de gitaar, optreden, beroemd, saai, schilderen, de kunstenaar,
// het verhaal. (tekenen is u21 — used freely.)
// `spelen` (to play an instrument) belongs to u38 — so these examples say
// "gitaar leren / hebben", never "gitaar spelen". Conventions: nl/unit1.js header.
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT35 = {
  id: "nl-u35",
  lang: "nl",
  title: "Cultuur en vrije tijd",
  order: 35,
  stage: "a2",
  lessons: [
    {
      id: "nl-u35l1",
      unit: 35,
      lesson: 1,
      title: "Cinema, theatre and the show",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Suggest going to the cinema or the theatre, say when the show starts, and whether the film was exciting.",
      items: [
        { id: "nl-u35l1-bioscoop", type: "vocab", front: "de bioscoop", reading: "debioscoop", meaning: "cinema", example: { jp: "Zullen we zaterdag naar de bioscoop gaan?", en: "Shall we go to the cinema on Saturday?" }, accept: ["movie theater", "the movies", "pictures (cinema)"], drill: { jp: "Wij gaan naar de bioscoop", en: "We are going to the cinema" }, hint: "bee-oh-SKOHP, stress on the end. A de-word; plural bioscopen. Naar de film gaan means the same as naar de bioscoop gaan." },
        { id: "nl-u35l1-film", type: "vocab", front: "de film", reading: "defilm", meaning: "film", example: { jp: "De film begint om acht uur.", en: "The film starts at eight o'clock." }, accept: ["movie", "films", "picture (film)"], drill: { jp: "Ik vind de film leuk", en: "I like the film" }, hint: "FILM — many Dutch speakers slip a small vowel in: FIL-um. A de-word; plural films. Naar de film = to the movies." },
        { id: "nl-u35l1-theater", type: "vocab", front: "het theater", reading: "hettheater", meaning: "theatre", example: { jp: "In het theater zet je je telefoon uit.", en: "In the theatre you switch your phone off." }, accept: ["theater", "playhouse", "stage (theatre)", "stage (theater)"], drill: { jp: "Het theater is helemaal vol", en: "The theatre is completely full" }, hint: "tay-AA-ter, stress on the aa. A het-word; plural theaters. Naar het theater gaan = to go to the theatre." },
        { id: "nl-u35l1-voorstelling", type: "vocab", front: "de voorstelling", reading: "devoorstelling", meaning: "performance (show)", example: { jp: "De voorstelling begint om half acht, dus we moeten op tijd zijn.", en: "The show starts at half past seven, so we have to be on time." }, accept: ["show", "play", "showing (of a film)"], drill: { jp: "De voorstelling was heel goed", en: "The performance was very good" }, hint: "VOOR-stel-ling. A de-word; plural voorstellingen. Related to jezelf voorstellen (introducing yourself, unit 3) — putting something in front of people." },
        { id: "nl-u35l1-publiek", type: "vocab", front: "het publiek", reading: "hetpubliek", meaning: "audience", example: { jp: "Het hele publiek moest lachen.", en: "The whole audience burst out laughing." }, accept: ["the public", "spectators", "crowd"], drill: { jp: "Het publiek was heel blij", en: "The audience was very happy" }, hint: "puu-BLEEK, stress on the end; uu as in u, ie = ee. A het-word. Both the audience in a hall and the general public." },
        { id: "nl-u35l1-spannend", type: "vocab", front: "spannend", reading: "spannend", meaning: "exciting", example: { jp: "Het boek was spannend, dus ik heb het in één dag gelezen.", en: "The book was exciting, so I read it in one day." }, accept: ["thrilling", "tense", "gripping"], drill: { jp: "Is de film spannend", en: "Is the film exciting" }, hint: "SPAN-nunt, final d = t. Adjective: een spannende film. From spannen (to stretch tight) — so also tense, nervy: een spannend moment." },
      ],
    },
    {
      id: "nl-u35l2",
      unit: 35,
      lesson: 2,
      title: "Music, concerts and singing",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Talk about music you have on, a concert or festival you went to, and who sings.",
      items: [
        { id: "nl-u35l2-muziek", type: "vocab", front: "de muziek", reading: "demuziek", meaning: "music", example: { jp: "In de auto heb ik altijd muziek aan.", en: "In the car I always have music on." }, accept: ["tunes", "songs", "sound (music)"], drill: { jp: "De muziek is heel mooi", en: "The music is very beautiful" }, hint: "muu-ZEEK, stress on the end, ie = ee. A de-word, no plural. Muziek maken = to make music." },
        { id: "nl-u35l2-concert", type: "vocab", front: "het concert", reading: "hetconcert", meaning: "concert", example: { jp: "Gisteren ben ik naar een concert in Utrecht geweest.", en: "Yesterday I went to a concert in Utrecht." }, accept: ["concerts", "gig", "live show"], drill: { jp: "Het concert begint om negen uur", en: "The concert starts at nine o'clock" }, hint: "kon-SERT, c = s. A het-word; plural concerten. Naar een concert gaan = to go to a gig." },
        { id: "nl-u35l2-festival", type: "vocab", front: "het festival", reading: "hetfestival", meaning: "festival", example: { jp: "In de zomer gaan we naar een festival met veel muziek.", en: "In summer we go to a festival with lots of music." }, accept: ["festivals", "music festival", "fest"], drill: { jp: "Het festival is dit weekend", en: "The festival is this weekend" }, hint: "FES-tee-val, stress on the first syllable. A het-word; plural festivals. Lowlands and Pinkpop are big Dutch ones." },
        { id: "nl-u35l2-zingen", type: "vocab", front: "zingen", reading: "zingen", meaning: "to sing", example: { jp: "Mijn oma zingt altijd als ze kookt.", en: "My grandma always sings when she cooks." }, accept: ["to sing along", "to chant", "singing"], drill: { jp: "Ik kan niet goed zingen", en: "I can't sing well" }, hint: "ZING-uh, ng as in sing. Strong verb: zong – gezongen. Een lied zingen = to sing a song." },
        { id: "nl-u35l2-lied", type: "vocab", front: "het lied", reading: "hetlied", meaning: "song", example: { jp: "Dit lied ken ik al heel lang.", en: "I've known this song for a very long time." }, accept: ["songs", "tune", "ballad"], drill: { jp: "Wij zingen het lied samen", en: "We sing the song together" }, hint: "LEET, ie = ee, final d = t. A het-word; plural liederen (irregular!). Het liedje is the everyday word for a pop song." },
        { id: "nl-u35l2-zanger", type: "vocab", front: "de zanger", reading: "dezanger", meaning: "singer", example: { jp: "De zanger zingt in het Engels.", en: "The singer sings in English." }, accept: ["vocalist", "singers", "lead singer"], drill: { jp: "De zanger is heel bekend", en: "The singer is very well known" }, hint: "ZANG-er, ng as in sing. A de-word; plural zangers. A woman: de zangeres. From zingen." },
      ],
    },
    {
      id: "nl-u35l3",
      unit: 35,
      lesson: 3,
      title: "Dancing, instruments and performing",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Say you want to go dancing, which instrument you'd like to learn, and who is performing.",
      items: [
        { id: "nl-u35l3-dansen", type: "vocab", front: "dansen", reading: "dansen", meaning: "to dance", example: { jp: "Zaterdag gaan we dansen in de stad.", en: "On Saturday we're going dancing in town." }, accept: ["to boogie", "dancing", "to go dancing"], drill: { jp: "Wil jij met mij dansen", en: "Do you want to dance with me" }, hint: "DAN-suh. Weak verb: danste – gedanst (stem ends in s, so -te). Gaan dansen = to go dancing." },
        { id: "nl-u35l3-instrument", type: "vocab", front: "het instrument", reading: "hetinstrument", meaning: "instrument", example: { jp: "Welk instrument wil jij leren?", en: "Which instrument do you want to learn?" }, accept: ["musical instrument", "instruments", "tool (instrument)"], drill: { jp: "Het instrument is heel oud", en: "The instrument is very old" }, hint: "in-struu-MENT, stress on the end, uu as in u. A het-word; plural instrumenten. Welk, not welke, because it is a het-word." },
        { id: "nl-u35l3-gitaar", type: "vocab", front: "de gitaar", reading: "degitaar", meaning: "guitar", example: { jp: "Mijn broer heeft een nieuwe gitaar gekocht.", en: "My brother has bought a new guitar." }, accept: ["guitars", "acoustic guitar", "electric guitar"], drill: { jp: "De gitaar staat in mijn kamer", en: "The guitar is in my room" }, hint: "khee-TAAR, throaty g, stress on the end. A de-word; plural gitaren (one a). Playing it is gitaar spelen — no de: Ik speel gitaar." },
        { id: "nl-u35l3-optreden", type: "vocab", front: "optreden", reading: "optreden", meaning: "to perform", example: { jp: "De zanger treedt zaterdag op in Amsterdam.", en: "The singer is performing in Amsterdam on Saturday." }, accept: ["to appear (on stage)", "to play (a gig)", "to give a show"], drill: { jp: "Ze mogen morgen in Utrecht optreden", en: "They may perform in Utrecht tomorrow" }, hint: "OP-tray-duh. Separable and strong: hij treedt op – trad op. On stage it takes heeft: De band heeft in Paradiso opgetreden. With is it means stepped in, took action: de politie is opgetreden. Het optreden = the gig, the performance." },
        { id: "nl-u35l3-beroemd", type: "vocab", front: "beroemd", reading: "beroemd", meaning: "famous", example: { jp: "Rembrandt is een beroemde Nederlandse schilder.", en: "Rembrandt is a famous Dutch painter." }, accept: ["celebrated", "renowned", "world-famous"], drill: { jp: "Die zanger is heel beroemd", en: "That singer is very famous" }, hint: "buh-ROOMT, final d = t. Adjective: een beroemde schilder. Stronger than bekend (well-known, unit 14)." },
        { id: "nl-u35l3-saai", type: "vocab", front: "saai", reading: "saai", meaning: "boring", example: { jp: "De film was saai, dus ik ben naar huis gegaan.", en: "The film was boring, so I went home." }, accept: ["dull", "tedious", "dreary"], drill: { jp: "Ik vind het museum saai", en: "I find the museum boring" }, hint: "SAAI: long aa + ee-glide, rhymes with 'sigh'. Adjective: een saaie les. Saai describes the thing; when YOU are bored, you say ik verveel me." },
      ],
    },
    {
      id: "nl-u35l4",
      unit: 35,
      lesson: 4,
      title: "Art, artists, painting, shapes and stories",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Visit an exhibition, talk about a painting — its lines and shapes — and the artist, and say whether you like to paint or read a good story.",
      items: [
        { id: "nl-u35l4-kunst", type: "vocab", front: "de kunst", reading: "dekunst", meaning: "art", example: { jp: "Mijn zus studeert kunst in Amsterdam.", en: "My sister studies art in Amsterdam." }, accept: ["the arts", "artwork", "fine art"], drill: { jp: "Ik vind de kunst hier mooi", en: "I find the art here beautiful" }, hint: "KUNST, short u (like 'uh'). A de-word; plural kunsten. Dat is geen kunst = that's no great trick." },
        { id: "nl-u35l4-schilderij", type: "vocab", front: "het schilderij", reading: "hetschilderij", meaning: "painting", example: { jp: "In het Rijksmuseum zie je een beroemd schilderij van Rembrandt.", en: "In the Rijksmuseum you see a famous painting by Rembrandt." }, accept: ["paintings", "picture (painting)", "canvas"], drill: { jp: "Het schilderij is heel duur", en: "The painting is very expensive" }, hint: "skhil-duh-RAY, stress on the end, sch = s + throaty ch. A het-word; plural schilderijen. So een beroemd schilderij — no -e on the adjective after een + het-word." },
        { id: "nl-u35l4-tentoonstelling", type: "vocab", front: "de tentoonstelling", reading: "detentoonstelling", meaning: "exhibition", example: { jp: "De tentoonstelling over Van Gogh is nog tot zondag te zien.", en: "The Van Gogh exhibition is on until Sunday." }, accept: ["exhibit", "show (exhibition)", "display"], drill: { jp: "De tentoonstelling is helemaal gratis", en: "The exhibition is completely free" }, hint: "ten-TOON-stel-ling. A de-word; plural tentoonstellingen. Literally a 'to-show-putting': tentoonstellen = to exhibit." },
        { id: "nl-u35l4-schilderen", type: "vocab", front: "schilderen", reading: "schilderen", meaning: "to paint", example: { jp: "Mijn opa schildert elke dag bloemen en bomen.", en: "My grandpa paints flowers and trees every day." }, accept: ["to paint (art)", "to do painting", "to paint a picture"], drill: { jp: "Ik wil graag leren schilderen", en: "I would like to learn to paint" }, hint: "SKHIL-duh-ruh. Weak verb: schilderde – geschilderd. For art AND for walls: de deur schilderen. De schilder = the painter." },
        { id: "nl-u35l4-kunstenaar", type: "vocab", front: "de kunstenaar", reading: "dekunstenaar", meaning: "artist", example: { jp: "Van Gogh was een Nederlandse kunstenaar, maar hij heeft lang in Frankrijk gewoond.", en: "Van Gogh was a Dutch artist, but he lived in France for a long time." }, accept: ["artists", "painter (artist)", "creative (artist)"], drill: { jp: "De kunstenaar woont in Utrecht", en: "The artist lives in Utrecht" }, hint: "KUN-stuh-naar, short u. A de-word; plural kunstenaars. From de kunst + -enaar. For a woman also de kunstenares." },
        { id: "nl-u35l4-verhaal", type: "vocab", front: "het verhaal", reading: "hetverhaal", meaning: "story", example: { jp: "Dit boek heeft een mooi verhaal over een meisje en haar hond.", en: "This book has a lovely story about a girl and her dog." }, accept: ["stories", "tale", "account (story)"], drill: { jp: "Het verhaal is heel kort", en: "The story is very short" }, hint: "ver-HAAL, stress on haal. A het-word; plural verhalen (one a). Een verhaal vertellen = to tell a story." },
        { id: "nl-u35l4-vorm", type: "vocab", front: "de vorm", reading: "devorm", meaning: "shape (form)", example: { jp: "Het schilderij heeft een rare vorm.", en: "The painting has a strange shape." }, accept: ["shape", "outline", "contour"], drill: { jp: "De vorm is mooi", en: "The shape is beautiful" }, hint: "VORM, short o. A de-word; plural vormen. Also form in the abstract: een vorm van kunst. In vorm zijn = to be in good form." },
        { id: "nl-u35l4-lijn", type: "vocab", front: "de lijn", reading: "delijn", meaning: "line (drawn)", example: { jp: "Met één lijn tekent hij een gezicht.", en: "With one line he draws a face." }, accept: ["line", "drawn line", "straight line"], drill: { jp: "De lijn is te lang", en: "The line is too long" }, hint: "LAYN, ij = 'ay'. A de-word; plural lijnen. Also a bus or tram route: lijn 5. Aan de lijn = on the phone." },
      ],
    },
  ],
};
