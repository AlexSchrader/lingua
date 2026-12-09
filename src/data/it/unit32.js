// IT Unit 32 — La società (slot: society) — A2
// A new theme: people and citizenship, local government and voting, today's big
// problems (poverty, war, peace, rights, crisis), news and tradition, public vs
// private. Relies on u12–u14 (essere/avere, prepositions, passato prossimo) and
// the A2 connectors (u29). Hooks flagged: la gente is singular, il problema is
// masculine, la società / la crisi / la povertà never change in the plural.
// lang/unit/lesson are stamped in src/data/index.js.
export const IT_UNIT32 = {
  id: "it-u32",
  lang: "it",
  title: "La società",
  order: 32,
  stage: "a2",
  lessons: [
    // Lesson 1: people, citizens, foreigners, and the institutions over them.
    {
      id: "it-u32l1",
      unit: 32,
      lesson: 1,
      title: "La gente",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Talk about people and society — citizens, foreigners, the government and the law.",
      items: [
        { id: "it-u32l1-lagente", type: "vocab", front: "la gente", reading: "lagente", meaning: "people", example: { jp: "In piazza c'è molta gente e tutti ballano.", en: "There are lots of people in the square and everyone is dancing." }, drill: { jp: "La gente è molto gentile qui.", en: "People are very kind here." }, accept: ["folk", "persons", "people in general"], hint: "\"JEN-teh\" — SINGULAR in Italian though it means people: la gente è, never la gente sono. Feminine." },
        { id: "it-u32l1-ilcittadino", type: "vocab", front: "il cittadino", reading: "ilcittadino", meaning: "citizen", example: { jp: "Sono cittadino italiano, ma abito a Londra.", en: "I'm an Italian citizen, but I live in London." }, drill: { jp: "Il cittadino può votare oggi.", en: "The citizen can vote today." }, accept: ["national", "city dweller", "resident"], hint: "\"cheet-ta-DEE-no\" — built on la città: first a city dweller, now a citizen of a country. Feminine: la cittadina." },
        { id: "it-u32l1-lostraniero", type: "vocab", front: "lo straniero", reading: "lostraniero", meaning: "foreigner", example: { jp: "Molti stranieri vengono in Italia per studiare l'italiano.", en: "Many foreigners come to Italy to study Italian." }, drill: { jp: "Lo straniero parla bene italiano.", en: "The foreigner speaks Italian well." }, accept: ["stranger", "alien", "outsider"], hint: "\"stra-NYEH-ro\" — lo, because of s + consonant. Also the adjective foreign: una lingua straniera." },
        { id: "it-u32l1-lasocieta", type: "vocab", front: "la società", reading: "lasocieta", meaning: "society", example: { jp: "In una società moderna uomini e donne lavorano insieme.", en: "In a modern society men and women work together." }, drill: { jp: "La società italiana è cambiata.", en: "Italian society has changed." }, accept: ["community", "association", "the general public"], hint: "\"so-cheh-TAH\" — stress on the accented end; it never changes in the plural: le società. Also a firm: una società di software." },
        { id: "it-u32l1-ilgoverno", type: "vocab", front: "il governo", reading: "ilgoverno", meaning: "government", example: { jp: "Il nuovo governo vuole aiutare le famiglie.", en: "The new government wants to help families." }, drill: { jp: "Il governo ha cambiato la legge.", en: "The government has changed the law." }, accept: ["the state", "administration", "cabinet"], hint: "\"go-VER-no\" — stress on VER. Masculine. From governare, to steer — the same root as English govern." },
        { id: "it-u32l1-lalegge", type: "vocab", front: "la legge", reading: "lalegge", meaning: "law", example: { jp: "La legge è la stessa per tutti i cittadini.", en: "The law is the same for all citizens." }, drill: { jp: "Non conosco la legge italiana.", en: "I don't know Italian law." }, accept: ["rule", "act", "statute"], hint: "\"LED-jeh\" — held gg. Plural le leggi. Lui legge (he reads) is spelled the same — a different word." },
      ],
    },
    // Lesson 2: the town council, the mayor, the police, voting.
    {
      id: "it-u32l2",
      unit: 32,
      lesson: 2,
      title: "Il comune",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Deal with local government — the town council, the mayor, the police — and talk about politics and elections.",
      items: [
        { id: "it-u32l2-ilcomune", type: "vocab", front: "il comune", reading: "ilcomune", meaning: "town council", example: { jp: "Il comune ha aperto un nuovo parco vicino alla scuola.", en: "The town council has opened a new park near the school." }, drill: { jp: "Il comune è chiuso oggi.", en: "The town hall is closed today." }, accept: ["town hall", "municipality", "council"], hint: "\"ko-MOO-neh\" — both the town as a unit of government and its town hall: vado in comune. As an adjective, comune means common." },
        { id: "it-u32l2-ilsindaco", type: "vocab", front: "il sindaco", reading: "ilsindaco", meaning: "mayor", example: { jp: "Il sindaco ha parlato ai cittadini in piazza.", en: "The mayor spoke to the citizens in the square." }, drill: { jp: "Conosco il sindaco di Bologna.", en: "I know the mayor of Bologna." }, accept: ["town mayor", "city mayor", "head of the council"], hint: "\"SEEN-da-ko\" — stress on the FIRST syllable. For a woman you hear both il sindaco and la sindaca." },
        { id: "it-u32l2-lapolizia", type: "vocab", front: "la polizia", reading: "lapolizia", meaning: "police", example: { jp: "Ho chiamato la polizia perché qualcuno ha rotto la finestra.", en: "I called the police because someone broke the window." }, drill: { jp: "La polizia è arrivata subito.", en: "The police arrived immediately." }, accept: ["the cops", "police force", "law enforcement"], hint: "\"po-lee-TSEE-a\" — stress on TSEE. Singular in Italian: la polizia è arrivata. One officer is il poliziotto." },
        { id: "it-u32l2-lapolitica", type: "vocab", front: "la politica", reading: "lapolitica", meaning: "politics", example: { jp: "Mio padre parla sempre di politica a cena.", en: "My father always talks about politics at dinner." }, drill: { jp: "Non capisco la politica italiana.", en: "I don't understand Italian politics." }, accept: ["policy", "political life", "the political scene"], hint: "\"po-LEE-tee-ka\" — stress on LEE. Also policy: la politica del governo. A politician is un politico." },
        { id: "it-u32l2-votare", type: "vocab", front: "votare", reading: "votare", meaning: "to vote", example: { jp: "Ieri ho votato per il nuovo sindaco.", en: "Yesterday I voted for the new mayor." }, drill: { jp: "Domenica devo andare a votare.", en: "On Sunday I have to go and vote." }, accept: ["cast a vote", "go to the polls", "cast a ballot"], hint: "\"vo-TAH-re\" — regular -are: voto, voti, vota. Votare per = to vote for. Il voto is both the vote and a school mark." },
        { id: "it-u32l2-lelezione", type: "vocab", front: "l'elezione", reading: "lelezione", meaning: "election", example: { jp: "Le elezioni sono a maggio e tutti parlano di politica.", en: "The elections are in May and everyone is talking about politics." }, drill: { jp: "L'elezione del sindaco è domenica.", en: "The mayoral election is on Sunday." }, accept: ["polls", "ballot", "elections"], hint: "\"eh-leh-TSYOH-neh\" — feminine, like every -zione word: un'elezione. Usually plural: le elezioni." },
      ],
    },
    // Lesson 3: the problems in the news.
    {
      id: "it-u32l3",
      unit: 32,
      lesson: 3,
      title: "Problemi di oggi",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Name the big problems of today — poverty, war, a crisis — and talk about peace and rights.",
      items: [
        { id: "it-u32l3-ilproblema", type: "vocab", front: "il problema", reading: "ilproblema", meaning: "problem", example: { jp: "Abbiamo un problema: la macchina non parte.", en: "We have a problem: the car won't start." }, drill: { jp: "Il problema è molto difficile.", en: "The problem is very difficult." }, accept: ["issue", "trouble", "difficulty"], hint: "\"pro-BLEH-ma\" — MASCULINE despite the -a: il problema, i problemi. Nessun problema = no problem." },
        { id: "it-u32l3-lapoverta", type: "vocab", front: "la povertà", reading: "lapoverta", meaning: "poverty", example: { jp: "La povertà è il problema più grande del nostro quartiere.", en: "Poverty is the biggest problem in our neighbourhood." }, drill: { jp: "La povertà è un problema serio.", en: "Poverty is a serious problem." }, accept: ["being poor", "destitution", "hardship"], hint: "\"po-ver-TAH\" — stress on the accented end. Povero (poor) + -tà, like felicità; it never changes in the plural." },
        { id: "it-u32l3-laguerra", type: "vocab", front: "la guerra", reading: "laguerra", meaning: "war", example: { jp: "Mio nonno è nato durante la guerra.", en: "My grandfather was born during the war." }, drill: { jp: "La guerra è finita molti anni fa.", en: "The war ended many years ago." }, accept: ["warfare", "conflict", "fighting"], hint: "\"GWER-ra\" — gu is gw, and roll the double rr. Feminine: una guerra." },
        { id: "it-u32l3-lapace", type: "vocab", front: "la pace", reading: "lapace", meaning: "peace", example: { jp: "Dopo la guerra, finalmente c'è la pace.", en: "After the war, at last there is peace." }, drill: { jp: "La gente vuole la pace.", en: "People want peace." }, accept: ["quiet", "tranquillity", "harmony"], hint: "\"PAH-cheh\" — soft c. Feminine. Lasciami in pace = leave me alone." },
        { id: "it-u32l3-ildiritto", type: "vocab", front: "il diritto", reading: "ildiritto", meaning: "right (entitlement)", example: { jp: "Ogni cittadino ha il diritto di votare.", en: "Every citizen has the right to vote." }, drill: { jp: "Il diritto allo studio è importante.", en: "The right to education is important." }, accept: ["entitlement", "legal right", "human right"], hint: "\"dee-REET-to\" — held tt. Avere il diritto di = to have the right to. Studio diritto = I study law." },
        { id: "it-u32l3-lacrisi", type: "vocab", front: "la crisi", reading: "lacrisi", meaning: "crisis", example: { jp: "Con la crisi molte aziende hanno licenziato i dipendenti.", en: "With the crisis many companies laid off their employees." }, drill: { jp: "La crisi è un periodo difficile.", en: "A crisis is a difficult time." }, accept: ["emergency", "slump", "recession"], hint: "\"KREE-zee\" — feminine, and it never changes: la crisi, le crisi." },
      ],
    },
    // Lesson 4: news, tradition, religion — and public vs private.
    {
      id: "it-u32l4",
      unit: 32,
      lesson: 4,
      title: "Notizie e tradizioni",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Pass on a piece of news, talk about tradition and religion, and tell public from private.",
      items: [
        { id: "it-u32l4-latradizione", type: "vocab", front: "la tradizione", reading: "latradizione", meaning: "tradition", example: { jp: "In Italia il caffè dopo pranzo è una tradizione.", en: "In Italy coffee after lunch is a tradition." }, drill: { jp: "La tradizione è molto antica.", en: "The tradition is very old." }, accept: ["custom", "practice", "traditions"], hint: "\"tra-dee-TSYOH-neh\" — feminine, like every -zione noun. Per tradizione = traditionally." },
        { id: "it-u32l4-lareligione", type: "vocab", front: "la religione", reading: "lareligione", meaning: "religion", example: { jp: "La religione è importante per mia nonna: va in chiesa ogni domenica.", en: "Religion is important to my grandmother: she goes to church every Sunday." }, drill: { jp: "Studio la religione a scuola.", en: "I study religion at school." }, accept: ["faith", "belief", "creed"], hint: "\"reh-lee-JOH-neh\" — gio is just jo, the i is silent. Feminine." },
        { id: "it-u32l4-lanotizia", type: "vocab", front: "la notizia", reading: "lanotizia", meaning: "piece of news", example: { jp: "Ho una bella notizia: Giulia aspetta un bambino!", en: "I have some good news: Giulia is expecting a baby!" }, drill: { jp: "La notizia è arrivata stamattina.", en: "The news came this morning." }, accept: ["news", "news item", "report"], hint: "\"no-TEE-tsya\" — one notizia is ONE piece of news; the news is plural: le notizie." },
        { id: "it-u32l4-ilgiornale", type: "vocab", front: "il giornale", reading: "ilgiornale", meaning: "newspaper", example: { jp: "Ogni mattina mio padre legge il giornale al bar.", en: "Every morning my father reads the newspaper at the café." }, drill: { jp: "Il giornale di oggi è interessante.", en: "Today's paper is interesting." }, accept: ["daily paper", "daily", "the press"], hint: "\"jor-NAH-leh\" — built on il giorno: what comes out every day. Masculine; un giornalista writes for it." },
        { id: "it-u32l4-pubblico", type: "vocab", front: "pubblico", reading: "pubblico", meaning: "public", example: { jp: "Il parco è pubblico: tutti possono entrare.", en: "The park is public: everyone can go in." }, drill: { jp: "Questo è un giardino pubblico.", en: "This is a public garden." }, accept: ["state-run", "communal", "open to all"], hint: "\"POOB-blee-ko\" — stress on the FIRST syllable, held bb. Plural pubblici. As a noun, il pubblico is the audience." },
        { id: "it-u32l4-privato", type: "vocab", front: "privato", reading: "privato", meaning: "private", example: { jp: "Questa è una strada privata: le macchine non possono entrare.", en: "This is a private road: cars can't go in." }, drill: { jp: "Il mio ufficio è privato.", en: "My office is private." }, accept: ["personal", "own", "not public"], hint: "\"pree-VAH-to\" — stress on VAH. It agrees: una scuola privata." },
      ],
    },
  ],
};
