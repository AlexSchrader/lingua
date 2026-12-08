// IT Unit 24 — Lavoro e studio (slot: work) — A2
// Deepens u17 (il collega, il capo, la riunione, l'esame, lo stipendio): naming
// jobs, looking for work, university, and the working day. Jobs use the Italian
// "fare + article" frame (faccio l'avvocato) as well as essere without an article
// (è ingegnere); hints give the feminine of every job noun. "che" (relative and
// conjunction) is owned by u36, so no example here uses it.
export const IT_UNIT24 = {
  id: "it-u24",
  lang: "it",
  title: "Lavoro e studio",
  order: 24,
  stage: "a2",
  lessons: [
    {
      id: "it-u24l1",
      unit: 24,
      lesson: 1,
      title: "Le professioni",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Say what someone does for a living — lawyer, engineer, nurse, police officer, office worker, journalist.",
      items: [
        { id: "it-u24l1-lavvocato", type: "vocab", front: "l'avvocato", reading: "lavvocato", meaning: "lawyer", example: { jp: "Mia sorella fa l'avvocato a Milano.", en: "My sister is a lawyer in Milan." }, drill: { jp: "L'avvocato è in ufficio.", en: "The lawyer is in the office." }, accept: ["attorney", "solicitor", "barrister"], hint: "\"av-vo-KA-to\" — hold the vv. Masculine: un avvocato; a woman is l'avvocata or still l'avvocato. Faccio l'avvocato = I'm a lawyer." },
        { id: "it-u24l1-lingegnere", type: "vocab", front: "l'ingegnere", reading: "lingegnere", meaning: "engineer", example: { jp: "Paolo è ingegnere e lavora in un'azienda di Torino.", en: "Paolo is an engineer and works for a company in Turin." }, drill: { jp: "L'ingegnere lavora con il computer.", en: "The engineer works on the computer." }, accept: ["engineers", "civil engineer", "mechanical engineer"], hint: "\"een-jen-NYEH-reh\" — gn is ny. Masculine: un ingegnere. With a job, essere takes no article: è ingegnere." },
        { id: "it-u24l1-linfermiere", type: "vocab", front: "l'infermiere", reading: "linfermiere", meaning: "nurse", example: { jp: "Mia moglie fa l'infermiera in ospedale.", en: "My wife is a nurse at the hospital." }, drill: { jp: "L'infermiere lavora di notte.", en: "The nurse works nights." }, accept: ["male nurse", "hospital nurse", "nurses"], hint: "\"een-fer-MYEH-reh\" — masculine: un infermiere; a woman is l'infermiera. From infermo, sick." },
        { id: "it-u24l1-ilpoliziotto", type: "vocab", front: "il poliziotto", reading: "ilpoliziotto", meaning: "police officer", example: { jp: "Chiedo la strada a un poliziotto.", en: "I ask a police officer the way." }, drill: { jp: "Il poliziotto è molto gentile.", en: "The policeman is very kind." }, accept: ["policeman", "cop", "officer"], hint: "\"po-leet-TSYOT-to\" — zz and tt, both held. A woman is la poliziotta. The force itself is la polizia." },
        { id: "it-u24l1-limpiegato", type: "vocab", front: "l'impiegato", reading: "limpiegato", meaning: "office worker", example: { jp: "Mio padre fa l'impiegato in banca da vent'anni.", en: "My father has worked at a bank as a clerk for twenty years." }, drill: { jp: "L'impiegato chiude l'ufficio alle sei.", en: "The clerk closes the office at six." }, accept: ["clerk", "white-collar worker", "civil servant"], hint: "\"eem-pyeh-GA-to\" — a desk job. Masculine: un impiegato; a woman is l'impiegata." },
        { id: "it-u24l1-ilgiornalista", type: "vocab", front: "il giornalista", reading: "ilgiornalista", meaning: "journalist", example: { jp: "Il giornalista fa molte domande al capo.", en: "The journalist asks the boss a lot of questions." }, drill: { jp: "Il giornalista scrive un libro.", en: "The journalist is writing a book." }, accept: ["reporter", "newsman", "correspondent"], hint: "\"jor-na-LEE-sta\" — masculine in -a, like il turista: i giornalisti. A woman is la giornalista. Fare una domanda = to ask a question." },
      ],
    },
    {
      id: "it-u24l2",
      unit: 24,
      lesson: 2,
      title: "Cercare lavoro",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Talk about looking for a job — the interview, your experience, the contract — and being hired, fired or out of work.",
      items: [
        { id: "it-u24l2-ilcolloquio", type: "vocab", front: "il colloquio", reading: "ilcolloquio", meaning: "job interview", example: { jp: "Domani ho un colloquio in un'azienda di Milano.", en: "Tomorrow I have a job interview at a company in Milan." }, drill: { jp: "Il colloquio comincia alle dieci.", en: "The interview starts at ten." }, accept: ["interview", "formal talk", "conversation"], hint: "\"kol-LO-kwyo\" — stress on LO. A job interview, or any formal talk: il colloquio con l'insegnante. Masculine." },
        { id: "it-u24l2-lesperienza", type: "vocab", front: "l'esperienza", reading: "lesperienza", meaning: "experience", example: { jp: "Ho cinque anni di esperienza come cameriere.", en: "I have five years' experience as a waiter." }, drill: { jp: "L'esperienza è importante.", en: "Experience is important." }, accept: ["work experience", "practice", "know-how"], hint: "\"es-peh-RYEN-tsa\" — work experience and life experience. Feminine: un'esperienza." },
        { id: "it-u24l2-assumere", type: "vocab", front: "assumere", reading: "assumere", meaning: "to hire", example: { jp: "L'azienda assume tre nuovi ingegneri.", en: "The company is hiring three new engineers." }, drill: { jp: "Il capo vuole assumere Luca.", en: "The boss wants to hire Luca." }, accept: ["to employ", "to take on", "to recruit"], hint: "\"as-SOO-meh-reh\" — stress on SU. Irregular past: mi hanno assunto = they hired me. Also to assume (a role, a responsibility)." },
        { id: "it-u24l2-licenziare", type: "vocab", front: "licenziare", reading: "licenziare", meaning: "to sack", example: { jp: "Il capo ha licenziato due dipendenti.", en: "The boss has fired two employees." }, drill: { jp: "Non possono licenziare Marco.", en: "They can't fire Marco." }, accept: ["to fire", "to dismiss", "to lay off"], hint: "\"lee-chen-TSYA-reh\" — false friend: nothing to do with a licence. Mi hanno licenziato = I've been fired." },
        { id: "it-u24l2-disoccupato", type: "vocab", front: "disoccupato", reading: "disoccupato", meaning: "unemployed", example: { jp: "Mio cugino è disoccupato da sei mesi.", en: "My cousin has been unemployed for six months." }, drill: { jp: "Il ragazzo è ancora disoccupato.", en: "The young man is still unemployed." }, accept: ["jobless", "out of work", "without a job"], hint: "\"dee-zok-koo-PA-to\" — dis + occupato (busy, taken). It agrees: disoccupata. Da + time = for: da sei mesi." },
        { id: "it-u24l2-ilcontratto", type: "vocab", front: "il contratto", reading: "ilcontratto", meaning: "contract", example: { jp: "Il contratto è di un anno, poi vediamo.", en: "The contract is for one year, then we'll see." }, drill: { jp: "Devo leggere il contratto.", en: "I have to read the contract." }, accept: ["agreement", "deal", "employment contract"], hint: "\"kon-TRAT-to\" — hold the tt. Un contratto a tempo indeterminato = a permanent job. Masculine." },
      ],
    },
    {
      id: "it-u24l3",
      unit: 24,
      lesson: 3,
      title: "All'università",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Talk about studying — university, your degree, a course, your subjects, passing an exam and the mark you got.",
      items: [
        { id: "it-u24l3-luniversita", type: "vocab", front: "l'università", reading: "luniversita", meaning: "university", example: { jp: "Mia figlia studia all'università di Bologna.", en: "My daughter studies at the University of Bologna." }, drill: { jp: "L'università è molto antica.", en: "The university is very old." }, accept: ["college", "uni", "universities"], hint: "\"oo-nee-ver-see-TA\" — stress on the final à, and it never changes in the plural. Feminine: un'università." },
        { id: "it-u24l3-lalaurea", type: "vocab", front: "la laurea", reading: "lalaurea", meaning: "degree", example: { jp: "Dopo la laurea Sara cerca lavoro a Milano.", en: "After her degree Sara is looking for work in Milan." }, drill: { jp: "La laurea è importante per questo lavoro.", en: "A degree is important for this job." }, accept: ["university degree", "bachelor's degree", "graduation"], hint: "\"LAU-reh-a\" — from the laurel wreath of the graduate. Laurearsi = to graduate. Feminine." },
        { id: "it-u24l3-ilcorso", type: "vocab", front: "il corso", reading: "ilcorso", meaning: "course", example: { jp: "Faccio un corso di italiano il martedì sera.", en: "I do an Italian course on Tuesday evenings." }, drill: { jp: "Il corso finisce a giugno.", en: "The course ends in June." }, accept: ["training course", "evening class", "series of lessons"], hint: "\"KOR-so\" — a course of lessons. Also a town's main street: il Corso. Masculine." },
        { id: "it-u24l3-superare", type: "vocab", front: "superare", reading: "superare", meaning: "to pass", example: { jp: "Ho superato l'esame di inglese!", en: "I passed my English exam!" }, drill: { jp: "Devo superare l'esame a giugno.", en: "I have to pass the exam in June." }, accept: ["to get through", "to overcome", "to overtake"], hint: "\"soo-peh-RA-reh\" — superare is the standard verb for an exam; passare l'esame is common in speech too. Also to overtake and to get over: superare la paura." },
        { id: "it-u24l3-ilvoto", type: "vocab", front: "il voto", reading: "ilvoto", meaning: "mark", example: { jp: "Ho preso un bel voto all'esame.", en: "I got a good mark in the exam." }, drill: { jp: "Il voto di Luca è molto alto.", en: "Luca's mark is very high." }, accept: ["grade", "score", "vote"], hint: "\"VO-to\" — a mark (out of 10 at school, out of 30 at university) AND a vote in an election. You prendere a mark. Masculine." },
        { id: "it-u24l3-lamateria", type: "vocab", front: "la materia", reading: "lamateria", meaning: "school subject", example: { jp: "Quali materie studi all'università?", en: "What subjects do you study at university?" }, drill: { jp: "La materia più difficile è l'inglese.", en: "The hardest subject is English." }, accept: ["subject", "topic", "material"], hint: "\"ma-TEH-rya\" — stress on TE. A subject you study, and also matter, material. Feminine." },
      ],
    },
    {
      id: "it-u24l4",
      unit: 24,
      lesson: 4,
      title: "In ufficio",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Describe your working day — your desk, a project, a break, your tasks, what you earn and who works with you.",
      items: [
        { id: "it-u24l4-lascrivania", type: "vocab", front: "la scrivania", reading: "lascrivania", meaning: "desk", example: { jp: "Sulla mia scrivania ci sono sempre troppi libri.", en: "There are always too many books on my desk." }, drill: { jp: "La scrivania è vicino alla finestra.", en: "The desk is near the window." }, accept: ["writing desk", "work desk", "bureau"], hint: "\"skree-va-NEE-a\" — stress on NI. From scrivere, to write. Feminine." },
        { id: "it-u24l4-ilprogetto", type: "vocab", front: "il progetto", reading: "ilprogetto", meaning: "project", example: { jp: "Lavoriamo a un progetto nuovo per un cliente americano.", en: "We're working on a new project for an American client." }, drill: { jp: "Il progetto è molto importante.", en: "The project is very important." }, accept: ["plan", "scheme", "undertaking"], hint: "\"pro-JET-to\" — soft g, held tt. Also plans: hai progetti per l'estate? Lavorare a un progetto = to work on a project. Masculine." },
        { id: "it-u24l4-lapausa", type: "vocab", front: "la pausa", reading: "lapausa", meaning: "pause", example: { jp: "Alle dieci e mezza facciamo una pausa caffè.", en: "At half past ten we have a coffee break." }, drill: { jp: "La pausa pranzo è di un'ora.", en: "The lunch break is an hour long." }, accept: ["break", "coffee break", "time out"], hint: "\"POW-za\" — single s = z. At work it is the break: la pausa pranzo = lunch break. Feminine." },
        { id: "it-u24l4-guadagnare", type: "vocab", front: "guadagnare", reading: "guadagnare", meaning: "to earn", example: { jp: "Guadagno poco, ma il lavoro mi piace.", en: "I don't earn much, but I like the job." }, drill: { jp: "Voglio guadagnare di più.", en: "I want to earn more." }, accept: ["to make money", "to gain", "to make a living"], hint: "\"gwa-dan-NYA-reh\" — gu is gw, gn is ny. Money, and gain in general: guadagnare tempo = to gain time." },
        { id: "it-u24l4-ilcompito", type: "vocab", front: "il compito", reading: "ilcompito", meaning: "homework", example: { jp: "Il mio compito in ufficio è rispondere ai clienti.", en: "My job at the office is answering customers." }, drill: { jp: "Il compito per domani è facile.", en: "The homework for tomorrow is easy." }, accept: ["task", "assignment", "duty"], hint: "\"KOM-pee-to\" — stress on KOM. At school: i compiti = homework. At work: a task, a duty. Masculine." },
        { id: "it-u24l4-ildipendente", type: "vocab", front: "il dipendente", reading: "ildipendente", meaning: "employee", example: { jp: "L'azienda ha cento dipendenti.", en: "The company has a hundred employees." }, drill: { jp: "Il dipendente arriva sempre presto.", en: "The employee always arrives early." }, accept: ["worker", "staff member", "member of staff"], hint: "\"dee-pen-DEN-teh\" — someone who depends on an employer. The same form for a woman: la dipendente." },
      ],
    },
  ],
};
