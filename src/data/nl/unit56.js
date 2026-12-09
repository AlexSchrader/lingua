// NL Unit 56 — Werk en werkwijze ("Work and how it gets done") — B1
// Slot u56: how work is organised, planning, getting it done, meetings and reports.
// de taak (u24), de vergadering, de collega, de baas (u20), het team (u44), het plan and
// de agenda (u48) are already carded — used freely.
// plannen (to plan) is a verb made from het plan; the same spelling is also its plural —
// said in the hint, not a lexeme clash.
// Refills: de leidinggevende, de opdracht, samenwerken, de prioriteit, de stap, de fase,
// bijhouden, de werkdruk, de notulen, het verslag, de presentatie, inleveren, achterlopen.
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT56 = {
  id: "nl-u56",
  lang: "nl",
  title: "Werk en werkwijze",
  order: 56,
  stage: "b1",
  lessons: [
    {
      id: "nl-u56l1",
      unit: 56,
      lesson: 1,
      title: "How work is organised",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Say which department you work in, who your manager is, what you are responsible for and who you work with.",
      items: [
        { id: "nl-u56l1-afdeling", type: "vocab", front: "de afdeling", reading: "deafdeling", meaning: "department", example: { jp: "Ik werk op een kleine afdeling, maar ik heb ook veel contact met andere afdelingen.", en: "I work in a small department, but I also have a lot of contact with other departments." }, accept: ["section", "division", "ward (hospital)"], drill: { jp: "De afdeling heeft een nieuwe baas", en: "The department has a new boss" }, hint: "AF-day-ling. Plural: afdelingen. Op een afdeling werken (op!). In a hospital it's a ward; in a big shop a department." },
        { id: "nl-u56l1-leidinggevende", type: "vocab", front: "de leidinggevende", reading: "deleidinggevende", meaning: "manager (supervisor)", example: { jp: "Als je ziek bent, moet je je leidinggevende vóór negen uur opbellen.", en: "If you're ill, you have to call your manager before nine o'clock." }, accept: ["supervisor", "line manager", "boss (formal)"], drill: { jp: "De leidinggevende is op vakantie", en: "The manager is on holiday" }, hint: "LAY-ding-ghe-ven-de. Plural: leidinggevenden. Literally 'leadership-giving one'. The formal, neutral word; de baas (u20) is the everyday one, de manager the English loan." },
        { id: "nl-u56l1-project", type: "vocab", front: "het project", reading: "hetproject", meaning: "project", example: { jp: "Het project duurt een jaar, en daarna besluiten we of we verder gaan.", en: "The project runs for a year, and after that we'll decide whether to continue." }, accept: ["scheme", "undertaking", "piece of work"], drill: { jp: "Het project is bijna klaar", en: "The project is almost finished" }, hint: "pro-YEKT — the j is a y-sound here. A het-word; plural projecten. Aan een project werken = to work on a project." },
        { id: "nl-u56l1-opdracht", type: "vocab", front: "de opdracht", reading: "deopdracht", meaning: "assignment", example: { jp: "Onze baas gaf ons een duidelijke opdracht, zodat iedereen wist wat hij moest doen.", en: "Our boss gave us a clear assignment, so everyone knew what they had to do." }, accept: ["task (given)", "commission", "instruction"], drill: { jp: "De opdracht is heel duidelijk", en: "The assignment is very clear" }, hint: "OP-drakht. Plural: opdrachten. A job you're given — by a boss, a teacher, a client. In opdracht van = commissioned by." },
        { id: "nl-u56l1-verantwoordelijk", type: "vocab", front: "verantwoordelijk", reading: "verantwoordelijk", meaning: "responsible", example: { jp: "Sanne is verantwoordelijk voor het project, dus alle vragen gaan naar haar.", en: "Sanne is responsible for the project, so all questions go to her." }, accept: ["in charge", "accountable", "liable"], drill: { jp: "Wie is hier verantwoordelijk", en: "Who is responsible here" }, hint: "ver-ant-WOHR-de-luk. Verantwoordelijk voor = responsible for (voor!). -e form: de verantwoordelijke collega. The noun, de verantwoordelijkheid, is u58's." },
        { id: "nl-u56l1-samenwerken", type: "vocab", front: "samenwerken", reading: "samenwerken", meaning: "to work together", example: { jp: "Als we goed samenwerken, kunnen we het project vóór de zomer afronden.", en: "If we work well together, we can finish the project before the summer." }, accept: ["cooperate", "collaborate", "team up"], drill: { jp: "Wij moeten beter samenwerken", en: "We need to work together better" }, hint: "SAA-men-wer-ken. Separable: we werken samen, werkten samen, hebben samengewerkt. De samenwerking = cooperation." },
      ],
    },
    {
      id: "nl-u56l2",
      unit: 56,
      lesson: 2,
      title: "Planning",
      cefr: "B1",
      dominantMode: "produce",
      canDo: "Plan a piece of work in steps and phases, set priorities and sort out the practical side: De volgende stap is… Ik regel het.",
      items: [
        { id: "nl-u56l2-plannen", type: "vocab", front: "plannen", reading: "plannen", meaning: "to plan", example: { jp: "We moeten het verhuizen goed plannen, want we hebben maar één weekend.", en: "We have to plan the move carefully, because we only have one weekend." }, accept: ["schedule", "organise (in advance)", "map out", "organize (in advance)"], drill: { jp: "Ik wil de reis zelf plannen", en: "I want to plan the trip myself" }, hint: "PLEN-nen — the a is often said as in English 'plan'. plande, heeft gepland. The same spelling is the plural of het plan (u48): de plannen = the plans." },
        { id: "nl-u56l2-deadline", type: "vocab", front: "de deadline", reading: "dedeadline", meaning: "deadline", example: { jp: "De deadline is vrijdag, dus ik heb deze week weinig tijd voor andere dingen.", en: "The deadline is Friday, so this week I have little time for other things." }, accept: ["due date", "cut-off date", "time limit"], drill: { jp: "Ik werk tot laat voor de deadline", en: "I'm working late for the deadline" }, hint: "DED-lain, said as in English. Plural: deadlines. Een deadline halen = to make a deadline; missen (u22) = to miss it." },
        { id: "nl-u56l2-prioriteit", type: "vocab", front: "de prioriteit", reading: "deprioriteit", meaning: "priority", example: { jp: "Op dit moment heeft het project prioriteit, dus de rest moet even wachten.", en: "At the moment the project has priority, so the rest will have to wait a while." }, accept: ["top concern", "first concern", "precedence"], drill: { jp: "De prioriteit ligt bij de klant", en: "The priority is the customer" }, hint: "pree-o-ree-TAYT, stress at the end. Plural: prioriteiten. Prioriteit hebben = to have priority; prioriteiten stellen = to set priorities." },
        { id: "nl-u56l2-stap", type: "vocab", front: "de stap", reading: "destap", meaning: "step", example: { jp: "De eerste stap is een plan maken, en daarna kijken we wie wat doet.", en: "The first step is to make a plan, and after that we'll see who does what." }, accept: ["stage (step)", "move", "pace"], drill: { jp: "De stap naar een nieuwe baan is groot", en: "The step to a new job is a big one" }, hint: "STAP. Plural: stappen. Both a footstep and a stage in a process. Stap voor stap = step by step. The verb stappen also means (informally) to go out for drinks." },
        { id: "nl-u56l2-fase", type: "vocab", front: "de fase", reading: "defase", meaning: "phase (stage)", example: { jp: "Het project zit nu in de laatste fase, dus over een maand zijn we klaar.", en: "The project is now in its final phase, so in a month we'll be done." }, accept: ["stage", "period (phase)", "point in a process"], drill: { jp: "Nu begint de fase van uitvoeren", en: "Now the implementation phase begins" }, hint: "FAA-ze. Plural: fasen or fases. In deze fase = at this stage." },
        { id: "nl-u56l2-regelen", type: "vocab", front: "regelen", reading: "regelen", meaning: "to arrange (sort out)", example: { jp: "Ik regel de kaartjes voor het concert, en jij zorgt voor het eten.", en: "I'll sort out the concert tickets, and you take care of the food." }, accept: ["sort out", "organise", "see to", "organize"], drill: { jp: "Kun jij het hotel regelen", en: "Can you arrange the hotel" }, hint: "RAY-ghe-len. regelde, heeft geregeld. The great Dutch 'sort it out' verb: ik regel het! = I'll sort it. Made from de regel (u32); geregeld also means 'regularly'." },
      ],
    },
    {
      id: "nl-u56l3",
      unit: 56,
      lesson: 3,
      title: "Getting it done",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Talk about how the work gets done — carrying out, checking, keeping track, finishing — and say when the workload is too high.",
      items: [
        { id: "nl-u56l3-werkwijze", type: "vocab", front: "de werkwijze", reading: "dewerkwijze", meaning: "way of working (method)", example: { jp: "Elke afdeling heeft een eigen werkwijze, waardoor het soms moeilijk is om samen te werken.", en: "Every department has its own way of working, which sometimes makes it hard to work together." }, accept: ["working method", "procedure", "approach"], drill: { jp: "De werkwijze is nu anders", en: "The way of working is different now" }, hint: "WERK-way-ze. Plural: werkwijzen. de wijze = the manner (a formal word for manier, u50). How a team or a person does the work." },
        { id: "nl-u56l3-uitvoeren", type: "vocab", front: "uitvoeren", reading: "uitvoeren", meaning: "to carry out", example: { jp: "Het plan is goed, maar het is moeilijk om het uit te voeren, omdat we te weinig mensen hebben.", en: "The plan is good, but it's hard to carry out, because we have too few people." }, accept: ["execute", "implement", "perform (a task)"], drill: { jp: "Wie gaat de opdracht uitvoeren", en: "Who is going to carry out the assignment" }, hint: "UYT-voo-ren. Separable: ik voer uit, voerde uit, heeft uitgevoerd — and with te it splits: uit te voeren. To carry out a plan, a task, an order. Also: to export goods." },
        { id: "nl-u56l3-controleren", type: "vocab", front: "controleren", reading: "controleren", meaning: "to check", example: { jp: "Controleer altijd de cijfers, voordat je het verslag naar de baas stuurt.", en: "Always check the figures before you send the report to the boss." }, accept: ["verify", "inspect", "double-check"], drill: { jp: "Ik moet alles nog controleren", en: "I still have to check everything" }, hint: "kon-tro-LAY-ren. controleerde, heeft gecontroleerd. A false friend: controleren = to CHECK, not to control. De controle = the check." },
        { id: "nl-u56l3-afronden", type: "vocab", front: "afronden", reading: "afronden", meaning: "to finish (wrap up)", example: { jp: "Ik wil dit project eerst afronden, voordat ik aan iets nieuws begin.", en: "I want to finish this project first, before I start on something new." }, accept: ["complete", "wrap up", "round off"], drill: { jp: "Kun je het verslag vandaag afronden", en: "Can you finish the report today" }, hint: "AF-ron-den. Separable: ik rond af, rondde af, heeft afgerond. To finish something off properly — and to round a number up or down." },
        { id: "nl-u56l3-bijhouden", type: "vocab", front: "bijhouden", reading: "bijhouden", meaning: "to keep track of (keep up)", example: { jp: "Ik houd mijn uren bij in een app, zodat ik precies weet hoeveel ik heb gewerkt.", en: "I keep track of my hours in an app, so that I know exactly how much I've worked." }, accept: ["keep up", "track", "keep a record of"], drill: { jp: "Ik kan het werk niet bijhouden", en: "I can't keep up with the work" }, hint: "BAY-how-den. Separable: ik houd bij, hield bij, heeft bijgehouden. Two senses: to keep a record (de uren bijhouden) and to keep up with (ik kan het niet bijhouden)." },
        { id: "nl-u56l3-werkdruk", type: "vocab", front: "de werkdruk", reading: "dewerkdruk", meaning: "workload (pressure)", example: { jp: "De werkdruk is zo hoog dat veel collega's zich ziek melden.", en: "The workload is so heavy that many colleagues call in sick." }, accept: ["work pressure", "workload", "pressure at work"], drill: { jp: "De werkdruk is te hoog", en: "The workload is too heavy" }, hint: "WERK-druk. Uncountable. de druk = pressure. A big topic in Dutch workplaces: een hoge werkdruk = a heavy workload." },
      ],
    },
    {
      id: "nl-u56l4",
      unit: 56,
      lesson: 4,
      title: "Meetings and reports",
      cefr: "B1",
      dominantMode: "recognize",
      canDo: "Follow the paperwork around a meeting: the overleg, the notulen, a verslag or presentatie, what to hand in, and whether you're behind.",
      items: [
        { id: "nl-u56l4-overleg", type: "vocab", front: "het overleg", reading: "hetoverleg", meaning: "consultation (meeting)", example: { jp: "Na overleg met het team hebben we besloten om de deadline een week te verzetten.", en: "After consulting the team we decided to move the deadline by a week." }, accept: ["consultation", "talks", "discussion (meeting)"], drill: { jp: "Het overleg begint om tien uur", en: "The meeting starts at ten" }, hint: "O-ver-lekh. A het-word. Both the talking-over and the meeting itself: ik zit in een overleg = I'm in a meeting. Overleggen = to consult." },
        { id: "nl-u56l4-notulen", type: "vocab", front: "de notulen", reading: "denotulen", meaning: "minutes (of a meeting)", example: { jp: "Wie maakt vandaag de notulen, zodat we later weten wat we hebben afgesproken?", en: "Who's taking the minutes today, so we know later what we agreed?" }, accept: ["meeting notes", "minutes", "record of a meeting"], drill: { jp: "Lees de notulen van vorige week", en: "Read last week's minutes" }, hint: "NOH-tuu-len. Plural only: de notulen zijn… The person who takes them is de notulist. A very Dutch office word — every overleg has notulen." },
        { id: "nl-u56l4-verslag", type: "vocab", front: "het verslag", reading: "hetverslag", meaning: "report (account)", example: { jp: "Na de reis schreef ik een kort verslag, zodat mijn collega's wisten wat er was gebeurd.", en: "After the trip I wrote a short report, so my colleagues knew what had happened." }, accept: ["account", "write-up", "summary (report)"], drill: { jp: "Ik lees het verslag morgen", en: "I'll read the report tomorrow" }, hint: "ver-SLAKH. A het-word; plural verslagen. A written or spoken account — of a meeting, a trip, a match. A school report is het rapport (u24)." },
        { id: "nl-u56l4-presentatie", type: "vocab", front: "de presentatie", reading: "depresentatie", meaning: "presentation", example: { jp: "Mijn presentatie ging goed, hoewel ik eerst heel zenuwachtig was.", en: "My presentation went well, although I was very nervous at first." }, accept: ["talk (presentation)", "demo", "pitch"], drill: { jp: "De presentatie duurt twintig minuten", en: "The presentation lasts twenty minutes" }, hint: "pray-zen-TAA-tsee. Plural: presentaties. Een presentatie geven or houden = to give a presentation. Presenteren = to present." },
        { id: "nl-u56l4-inleveren", type: "vocab", front: "inleveren", reading: "inleveren", meaning: "to hand in", example: { jp: "Je moet het verslag vóór vrijdag inleveren, anders krijg je geen cijfer.", en: "You have to hand in the report before Friday, otherwise you won't get a mark." }, accept: ["submit", "turn in", "give in"], drill: { jp: "Wanneer moet ik het inleveren", en: "When do I have to hand it in" }, hint: "IN-lay-ve-ren. Separable: ik lever in, leverde in, heeft ingeleverd. Hand in homework, keys, a report. Also: to give something up (salaris inleveren = take a pay cut)." },
        { id: "nl-u56l4-achterlopen", type: "vocab", front: "achterlopen", reading: "achterlopen", meaning: "to be behind (run slow)", example: { jp: "We lopen een week achter, omdat twee collega's ziek waren.", en: "We're a week behind, because two colleagues were ill." }, accept: ["fall behind", "lag behind", "run late"], drill: { jp: "We mogen niet verder achterlopen", en: "We mustn't fall further behind" }, hint: "AKH-ter-loh-pen. Separable: we lopen achter, liepen achter, hebben achtergelopen. Behind schedule — or a clock that is slow. Opposite: voorlopen." },
      ],
    },
  ],
};
