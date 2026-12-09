// NL Unit 54 — Twijfel en onzekerheid ("Doubt and uncertainty") — B1
// Slot u54: probably/perhaps, doubt, assuming and guessing, hedging in speech.
// mogelijk (u50), misschien (u12) and schijnen (u39) are already carded — used freely.
// zeker weten is zeker (u50) + weten (u13) and is taught in the zeker hint — not re-carded.
// Refills: vast, onwaarschijnlijk, kennelijk, ongetwijfeld, het gerucht, aannemen, raden,
// schatten, de indruk, ergens, min of meer, op zich, als het goed is, in feite, voor zover.
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT54 = {
  id: "nl-u54",
  lang: "nl",
  title: "Twijfel en onzekerheid",
  order: 54,
  stage: "b1",
  lessons: [
    {
      id: "nl-u54l1",
      unit: 54,
      lesson: 1,
      title: "Probably and perhaps",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Say how likely something is, from 'bound to' to 'unlikely': Hij komt waarschijnlijk. Dat lukt vast wel.",
      items: [
        { id: "nl-u54l1-waarschijnlijk", type: "vocab", front: "waarschijnlijk", reading: "waarschijnlijk", meaning: "probably", example: { jp: "Het regent morgen waarschijnlijk, dus we kunnen beter naar het museum gaan dan naar het strand.", en: "It'll probably rain tomorrow, so we'd better go to the museum rather than the beach." }, accept: ["likely", "most likely", "in all likelihood"], drill: { jp: "Hij komt waarschijnlijk wat later", en: "He's probably coming a bit later" }, hint: "waar-SKHAYN-luk — sch = s + throat ch. The everyday word for probably. -e form: de waarschijnlijke oorzaak." },
        { id: "nl-u54l1-vermoedelijk", type: "vocab", front: "vermoedelijk", reading: "vermoedelijk", meaning: "presumably", example: { jp: "De trein heeft vermoedelijk een uur vertraging, omdat er een probleem op de brug is.", en: "The train is presumably an hour late, because there's a problem on the bridge." }, accept: ["supposedly", "in all probability", "it is assumed"], drill: { jp: "Het museum is vermoedelijk morgen dicht", en: "The museum is presumably closed tomorrow" }, hint: "ver-MOO-de-luk, oe = oo. Formal — you hear it on the news. Made from het vermoeden (a suspicion), in lesson 2." },
        { id: "nl-u54l1-wellicht", type: "vocab", front: "wellicht", reading: "wellicht", meaning: "perhaps (formal)", example: { jp: "Wellicht is het beter om eerst een e-mail te sturen, voordat u langskomt.", en: "Perhaps it's better to send an email first, before you come by." }, accept: ["possibly", "conceivably", "maybe (formal)"], drill: { jp: "Wellicht kunnen we morgen afspreken", en: "Perhaps we can meet tomorrow" }, hint: "wel-LIKHT, stress at the end. Formal and written — e-mails, letters, work. In speech: misschien (u12)." },
        { id: "nl-u54l1-vast", type: "vocab", front: "vast", reading: "vast", meaning: "surely (bound to)", example: { jp: "Je bent vast moe na de lange reis, dus ga maar lekker slapen.", en: "You must be tired after the long journey, so go and get some sleep." }, accept: ["certainly", "no doubt", "I bet"], drill: { jp: "Dat lukt vast wel", en: "That'll surely work out" }, hint: "VAST. As a sentence word it means 'I'm pretty sure': hij komt vast = he's bound to come. It also means fixed, firm: een vaste baan = a permanent job — and vastmaken (u46) = to fasten." },
        { id: "nl-u54l1-onwaarschijnlijk", type: "vocab", front: "onwaarschijnlijk", reading: "onwaarschijnlijk", meaning: "unlikely", example: { jp: "Het is onwaarschijnlijk dat we vandaag winnen, want onze beste speler is ziek.", en: "It's unlikely we'll win today, because our best player is ill." }, accept: ["improbable", "not likely", "doubtful"], drill: { jp: "Een nieuwe kans is onwaarschijnlijk", en: "A new chance is unlikely" }, hint: "ON-waar-skhayn-luk. on- + waarschijnlijk. Often: het is onwaarschijnlijk dat… — and the verb goes to the end of the dat-clause." },
        { id: "nl-u54l1-kennelijk", type: "vocab", front: "kennelijk", reading: "kennelijk", meaning: "evidently", example: { jp: "Er staat niemand bij de halte, dus de bus is kennelijk al vertrokken.", en: "There's nobody at the stop, so the bus has evidently already left." }, accept: ["clearly", "obviously", "as it appears"], drill: { jp: "Hij heeft het kennelijk vergeten", en: "He's evidently forgotten it" }, hint: "KEN-ne-luk. Based on what you can see: kennelijk = evidently. Very close to blijkbaar (coming in lesson 3); kennelijk is a bit more formal." },
      ],
    },
    {
      id: "nl-u54l2",
      unit: 54,
      lesson: 2,
      title: "Doubt and suspicion",
      cefr: "B1",
      dominantMode: "produce",
      canDo: "Say that you are in doubt, unsure, or suspect something — or that there is no doubt at all: Ik twijfel of… Ik heb het vermoeden dat…",
      items: [
        { id: "nl-u54l2-twijfelen", type: "vocab", front: "twijfelen", reading: "twijfelen", meaning: "to doubt", example: { jp: "Ik twijfel of ik de baan aanneem, omdat ik dan elke dag naar Rotterdam moet.", en: "I'm in two minds about taking the job, because then I'd have to go to Rotterdam every day." }, accept: ["be unsure", "hesitate", "have doubts"], drill: { jp: "Ik blijf twijfelen over de prijs", en: "I keep doubting about the price" }, hint: "TWAY-fe-len. twijfelde, heeft getwijfeld. Twijfelen of… = to be unsure whether; twijfelen aan iets = to doubt something." },
        { id: "nl-u54l2-twijfel", type: "vocab", front: "de twijfel", reading: "detwijfel", meaning: "doubt", example: { jp: "Als je twijfels hebt, kun je het beter nog een keer aan de dokter vragen.", en: "If you have doubts, you'd better ask the doctor again." }, accept: ["uncertainty", "hesitation", "misgiving"], drill: { jp: "De twijfel bij Sanne was groot", en: "Sanne's doubt was great" }, hint: "TWAY-fel. Plural: twijfels. Zonder twijfel = without a doubt. Bij twijfel… = if in doubt…" },
        { id: "nl-u54l2-ongetwijfeld", type: "vocab", front: "ongetwijfeld", reading: "ongetwijfeld", meaning: "undoubtedly", example: { jp: "Dit is ongetwijfeld het beste restaurant van de stad, maar het is ook het duurste.", en: "This is undoubtedly the best restaurant in town, but it's also the most expensive." }, accept: ["without a doubt", "no doubt", "doubtless"], drill: { jp: "Zij weet het ongetwijfeld al", en: "She undoubtedly knows already" }, hint: "on-ghe-TWAY-felt. Literally 'un-doubted'. Formal-ish and strong — stronger than vast." },
        { id: "nl-u54l2-onzeker", type: "vocab", front: "onzeker", reading: "onzeker", meaning: "uncertain (insecure)", example: { jp: "Ze is nog onzeker over haar Nederlands, hoewel ze het eigenlijk heel goed spreekt.", en: "She's still insecure about her Dutch, although she actually speaks it very well." }, accept: ["unsure", "insecure", "not sure"], drill: { jp: "De toekomst is nog onzeker", en: "The future is still uncertain" }, hint: "ON-zay-ker. on- + zeker (u50). About a person: insecure, unsure; about a thing: uncertain. De onzekerheid = uncertainty." },
        { id: "nl-u54l2-vermoeden", type: "vocab", front: "het vermoeden", reading: "hetvermoeden", meaning: "suspicion (hunch)", example: { jp: "Ik heb het vermoeden dat Bram een verrassing voor mijn verjaardag heeft.", en: "I have a feeling that Bram has a surprise for my birthday." }, accept: ["hunch", "guess", "presumption"], drill: { jp: "Het vermoeden klopte helemaal", en: "The hunch was completely right" }, hint: "ver-MOO-den. A het-word: the verb vermoeden (to suspect) used as a noun. Ik heb het vermoeden dat… = I have a feeling that…" },
        { id: "nl-u54l2-gerucht", type: "vocab", front: "het gerucht", reading: "hetgerucht", meaning: "rumour", example: { jp: "Er gaat een gerucht dat de supermarkt gaat sluiten, maar niemand weet of het waar is.", en: "There's a rumour the supermarket is going to close, but nobody knows whether it's true." }, accept: ["rumor", "gossip", "hearsay"], drill: { jp: "Het gerucht is niet waar", en: "The rumour isn't true" }, hint: "ghe-RUKHT, two throat sounds. A het-word; plural geruchten. Er gaat een gerucht = there's a rumour going round." },
      ],
    },
    {
      id: "nl-u54l3",
      unit: 54,
      lesson: 3,
      title: "Assuming and guessing",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Say what you assume, estimate or guess, and what your impression is: Ik ga ervan uit dat… Ik schat dat…",
      items: [
        { id: "nl-u54l3-ervanuitgaan", type: "vocab", front: "ervan uitgaan", reading: "ervanuitgaan", meaning: "to assume (take as given)", example: { jp: "Ik ga ervan uit dat je morgen komt, tenzij je nog iets laat weten.", en: "I'm assuming you're coming tomorrow, unless you let me know otherwise." }, accept: ["take it that", "presume", "count on it"], drill: { jp: "We kunnen ervan uitgaan dat het klopt", en: "We can assume that it's right" }, hint: "er-VAN UYT-ghaan. Separable, and ervan splits off too: ik ga ervan uit dat… / ik ga er niet van uit. Ging uit, is uitgegaan. Usually followed by dat." },
        { id: "nl-u54l3-aannemen", type: "vocab", front: "aannemen", reading: "aannemen", meaning: "to suppose (also: accept)", example: { jp: "Ik neem aan dat je al gegeten hebt, want het is al negen uur.", en: "I suppose you've already eaten, because it's already nine o'clock." }, accept: ["accept", "take on", "suppose"], drill: { jp: "Ik wil de baan graag aannemen", en: "I'd like to accept the job" }, hint: "AAN-nay-men. Separable: ik neem aan, nam aan, heeft aangenomen. Ik neem aan dat… = I suppose that… Also: to accept (een baan aannemen) and to take on staff." },
        { id: "nl-u54l3-raden", type: "vocab", front: "raden", reading: "raden", meaning: "to guess", example: { jp: "Ik kon niet raden wat er in het pakketje zat, omdat het zo klein was.", en: "I couldn't guess what was in the parcel, because it was so small." }, accept: ["make a guess", "work out (by guessing)", "have a guess"], drill: { jp: "Je mag drie keer raden", en: "You get three guesses" }, hint: "RAA-den. raadde, heeft geraden. Raad eens! = Guess what! Do not confuse with de raad (advice, also a council)." },
        { id: "nl-u54l3-schatten", type: "vocab", front: "schatten", reading: "schatten", meaning: "to estimate", example: { jp: "Ik schat dat we nog een uur nodig hebben, maar het kan ook langer duren.", en: "I estimate we need another hour, but it could take longer." }, accept: ["reckon", "judge (estimate)", "guess roughly"], drill: { jp: "Kun jij de prijs schatten", en: "Can you estimate the price" }, hint: "SKHAT-ten. schatte, heeft geschat. Also: to value (ik schat haar hoog). De schatting = the estimate; de schat = treasure (and 'darling')." },
        { id: "nl-u54l3-indruk", type: "vocab", front: "de indruk", reading: "deindruk", meaning: "impression", example: { jp: "Ik heb de indruk dat hij niet gelukkig is, maar hij zegt er niets over.", en: "I get the impression he's not happy, but he says nothing about it." }, accept: ["sense", "feeling (impression)", "idea (impression)"], drill: { jp: "De indruk was heel goed", en: "The impression was very good" }, hint: "IN-druk. Plural: indrukken. Indruk maken = to make an impression. Onder de indruk = impressed." },
        { id: "nl-u54l3-blijkbaar", type: "vocab", front: "blijkbaar", reading: "blijkbaar", meaning: "apparently", example: { jp: "Blijkbaar is de vergadering verzet, want er is nog niemand in de kamer.", en: "Apparently the meeting has been moved, because there's no one in the room yet." }, accept: ["seemingly", "it seems", "as it turns out"], drill: { jp: "Blijkbaar is de winkel dicht", en: "Apparently the shop is closed" }, hint: "BLAYK-baar. From blijken (to turn out): something you've found out or noticed. Close to kennelijk (lesson 1); blijkbaar is the everyday one." },
      ],
    },
    {
      id: "nl-u54l4",
      unit: 54,
      lesson: 4,
      title: "Hedging when you speak",
      cefr: "B1",
      dominantMode: "recognize",
      canDo: "Soften what you say so it is not too absolute: op zich, min of meer, ergens heb je gelijk, voor zover ik weet, als het goed is.",
      items: [
        { id: "nl-u54l4-ergens", type: "vocab", front: "ergens", reading: "ergens", meaning: "somewhere (in a way)", example: { jp: "Ergens heb je gelijk, maar ik vind het toch niet eerlijk.", en: "In a way you're right, but I still don't think it's fair." }, accept: ["somehow", "in some way", "someplace"], drill: { jp: "Mijn sleutel ligt hier ergens", en: "My key is somewhere around here" }, hint: "ER-ghens. Somewhere (ergens in de stad) and, as a hedge, in a way: ergens heb je gelijk. Ergens over praten = to talk about something." },
        { id: "nl-u54l4-minofmeer", type: "vocab", front: "min of meer", reading: "minofmeer", meaning: "roughly (give or take)", example: { jp: "Het plan is min of meer klaar, maar we moeten nog over de prijs praten.", en: "The plan is more or less ready, but we still have to talk about the price." }, accept: ["approximately", "sort of", "pretty much"], drill: { jp: "Ik begrijp het min of meer", en: "I more or less understand it" }, hint: "MIN of mayr — literally 'less or more', the Dutch order for 'more or less'. min = less, as in minus. Het klopt min of meer = it's more or less right." },
        { id: "nl-u54l4-opzich", type: "vocab", front: "op zich", reading: "opzich", meaning: "in itself (as such)", example: { jp: "Op zich is het een goed idee, maar ik weet niet of we er tijd voor hebben.", en: "In itself it's a good idea, but I don't know if we have time for it." }, accept: ["as such", "per se", "in itself"], drill: { jp: "De film was op zich niet slecht", en: "The film wasn't bad in itself" }, hint: "op ZIKH. Short for op zichzelf. The 'yes, but' hedge: op zich vind ik het prima, maar… = in itself it's fine, but…" },
        { id: "nl-u54l4-alshetgoedis", type: "vocab", front: "als het goed is", reading: "alshetgoedis", meaning: "if all is well", example: { jp: "Als het goed is, komt het pakketje vandaag, want ik heb het maandag besteld.", en: "If all goes well the parcel arrives today, because I ordered it on Monday." }, accept: ["all being well", "if everything's right", "normally"], drill: { jp: "Ze is thuis als het goed is", en: "She should be at home" }, hint: "als het GHOOT is. Literally 'if it is good': if all is as it should be. Very common, and it leaves a small way out — you expect it, but you don't promise." },
        { id: "nl-u54l4-infeite", type: "vocab", front: "in feite", reading: "infeite", meaning: "in fact (in reality)", example: { jp: "Hij zegt dat er weinig verandert, maar in feite is alles anders.", en: "He says little is changing, but in fact everything is different." }, accept: ["in reality", "effectively", "as a matter of fact"], drill: { jp: "In feite heb je gelijk", en: "In fact you're right" }, hint: "in FAY-te. An old case form of het feit (the fact), frozen in this phrase. Formal-ish; in speech eigenlijk (u29)." },
        { id: "nl-u54l4-voorzover", type: "vocab", front: "voor zover", reading: "voorzover", meaning: "as far as", example: { jp: "Voor zover ik weet, is de winkel op zondag gesloten.", en: "As far as I know, the shop is closed on Sundays." }, accept: ["insofar as", "to the extent that", "so far as"], drill: { jp: "Voor zover ik weet klopt het", en: "As far as I know it's right" }, hint: "vohr ZO-ver. Subordinating: the verb goes to the end (voor zover ik weet). Voor zover ik weet = as far as I know — the safest hedge there is." },
      ],
    },
  ],
};
