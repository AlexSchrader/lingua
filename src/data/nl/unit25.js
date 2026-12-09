// NL Unit 25 — Gezondheid ("Health") — A2
// Slot u25. Theme fixed by the A2 allocation: illness, the doctor, accidents
// and recovery. Conventions: nl/unit1.js.
//
// A1 (u11) already carded the body, de dokter, de pijn, ziek, gezond, moe,
// de koorts, het ziekenhuis and de apotheek, and u20 carded de afspraak — all
// used here, none re-carded.
// `beter worden` is carded as the phrase the allocation names; worden itself
// (to become) is taught in its hint, with its forms. `zich ziek melden`
// follows the zich vervelen pattern from u22: carded with zich.
// het recept (prescription) is skipped on purpose: u41 owns het recept (recipe),
// and one front cannot carry both — the prescription sense lives in medicijn's hint.
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT25 = {
  id: "nl-u25",
  lang: "nl",
  title: "Gezondheid",
  order: 25,
  stage: "a2",
  lessons: [
    {
      id: "nl-u25l1",
      unit: 25,
      lesson: 1,
      title: "Feeling unwell",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Say what is wrong with you: Ik ben verkouden, ik hoest en ik heb hoofdpijn.",
      items: [
        { id: "nl-u25l1-verkouden", type: "vocab", front: "verkouden", reading: "verkouden", meaning: "having a cold", example: { jp: "Ik ben verkouden, dus ik blijf vandaag thuis.", en: "I've got a cold, so I'm staying at home today." }, accept: ["with a cold", "have a cold", "got a cold", "stuffed up"], drill: { jp: "Bram is weer verkouden", en: "Bram has a cold again" }, hint: "ver-KOW-den, ou as in 'out'. An adjective: Ik ben verkouden = I've got a cold (zijn, not hebben). De verkoudheid = the cold itself. Ik heb het koud just means you are chilly." },
        { id: "nl-u25l1-hoesten", type: "vocab", front: "hoesten", reading: "hoesten", meaning: "to cough", example: { jp: "Het kind hoest de hele nacht.", en: "The child coughs all night." }, accept: ["cough", "have a cough", "keep coughing"], drill: { jp: "Ik moet veel hoesten", en: "I keep coughing a lot" }, hint: "HOOS-ten, oe says oo. Weak: hoestte, heeft gehoest. De hoest = the cough; de hoestsiroop = cough syrup." },
        { id: "nl-u25l1-niezen", type: "vocab", front: "niezen", reading: "niezen", meaning: "to sneeze", example: { jp: "In de lente nies ik de hele dag.", en: "In spring I sneeze all day." }, accept: ["sneeze", "let out a sneeze", "have a sneezing fit"], drill: { jp: "Ik moet niezen", en: "I need to sneeze" }, hint: "NIE-zen. Weak: niesde, heeft geniesd. After a sneeze, Dutch say Gezondheid! — the same word as 'health'." },
        { id: "nl-u25l1-griep", type: "vocab", front: "de griep", reading: "degriep", meaning: "flu", example: { jp: "Ik heb de griep en ik lig al drie dagen in bed.", en: "I've got the flu and I've been in bed for three days." }, accept: ["influenza", "flu virus", "grippe", "bug (flu)"], drill: { jp: "Sanne heeft de griep", en: "Sanne has the flu" }, hint: "KHRIEP, throat g. Usually with de: de griep hebben. No everyday plural. De buikgriep = stomach flu." },
        { id: "nl-u25l1-hoofdpijn", type: "vocab", front: "de hoofdpijn", reading: "dehoofdpijn", meaning: "headache", example: { jp: "Ik heb hoofdpijn, want ik heb slecht geslapen.", en: "I've got a headache, because I slept badly." }, accept: ["head pain", "sore head", "migraine (headache)"], drill: { jp: "Ik voel de hoofdpijn nog", en: "I can still feel the headache" }, hint: "HOOFT-payn: het hoofd (u11) + de pijn (u11). Usually no article: Ik heb hoofdpijn. Same pattern: keelpijn (sore throat), kiespijn (toothache)." },
        { id: "nl-u25l1-misselijk", type: "vocab", front: "misselijk", reading: "misselijk", meaning: "nauseous", example: { jp: "In de bus ben ik altijd misselijk.", en: "On the bus I always feel sick." }, accept: ["queasy", "nauseated", "sick to my stomach"], drill: { jp: "Ik ben een beetje misselijk", en: "I feel a bit sick" }, hint: "MIS-suh-luk; -lijk says 'luk'. -e form: misselijke. Ik ben misselijk = I feel sick, I might throw up. Ziek (u11) is ill in general." },
      ],
    },
    {
      id: "nl-u25l2",
      unit: 25,
      lesson: 2,
      title: "At the doctor's",
      cefr: "A2",
      dominantMode: "produce",
      canDo: "Get yourself seen and treated — heart, medicine, pills: Ik ga naar de huisarts. Het spreekuur is in de ochtend. Ik neem een pil.",
      items: [
        { id: "nl-u25l2-huisarts", type: "vocab", front: "de huisarts", reading: "dehuisarts", meaning: "GP (family doctor)", example: { jp: "Als je hoge koorts hebt, ga je naar de huisarts.", en: "If you have a high fever, you go to the GP." }, accept: ["family doctor", "general practitioner", "GP"], drill: { jp: "De huisarts heeft vandaag geen tijd", en: "The GP has no time today" }, hint: "HUYS-arts: het huis + de arts (doctor). Plural: huisartsen. In the Netherlands you always see the huisarts first; he or she sends you on to the hospital. De dokter (u11) is the everyday word." },
        { id: "nl-u25l2-tandarts", type: "vocab", front: "de tandarts", reading: "detandarts", meaning: "dentist", example: { jp: "Twee keer in het jaar ga ik naar de tandarts.", en: "I go to the dentist twice a year." }, accept: ["dentists", "dental surgeon", "the dentist's"], drill: { jp: "Ik ben bang voor de tandarts", en: "I'm afraid of the dentist" }, hint: "TANT-arts: de tand (u11) + de arts. Plural: tandartsen. Kiespijn (toothache) is what sends you there." },
        { id: "nl-u25l2-spreekuur", type: "vocab", front: "het spreekuur", reading: "hetspreekuur", meaning: "surgery hours (consulting time)", example: { jp: "Het spreekuur van de huisarts is van acht tot tien uur.", en: "The GP's surgery hours are from eight to ten." }, accept: ["consulting hours", "surgery (hours)", "office hours (doctor)"], drill: { jp: "Het spreekuur is in de ochtend", en: "Surgery hours are in the morning" }, hint: "SPRAYK-uur: spreken (u3) + het uur. Plural: spreekuren. The time the doctor sees patients. Ring early in the morning to get an afspraak." },
        { id: "nl-u25l2-patient", type: "vocab", front: "de patiënt", reading: "depatient", meaning: "patient (sick person)", example: { jp: "De dokter heeft vandaag twintig patiënten.", en: "The doctor has twenty patients today." }, accept: ["sick person", "patients", "patient (in care)"], drill: { jp: "De patiënt ligt in bed", en: "The patient is lying in bed" }, hint: "paa-SHENT: -tiënt says 'shent', and the ë (trema, u1) keeps i and e apart. Plural: patiënten. Never the adjective 'patient' — that is geduldig." },
        { id: "nl-u25l2-medicijn", type: "vocab", front: "het medicijn", reading: "hetmedicijn", meaning: "medicine", example: { jp: "Dit medicijn moet je na het eten nemen.", en: "You have to take this medicine after eating." }, accept: ["medication", "drug (medicine)", "pills (medicine)"], drill: { jp: "Het medicijn helpt niet", en: "The medicine isn't helping" }, hint: "may-die-SAYN, stress at the end. Plural: medicijnen. The doctor writes a recept (prescription) and you collect it at de apotheek (u11). Het geneesmiddel is the formal word." },
        { id: "nl-u25l2-pil", type: "vocab", front: "de pil", reading: "depil", meaning: "pill", example: { jp: "Ik neem een pil voor de hoofdpijn.", en: "I'm taking a pill for the headache." }, accept: ["tablet", "capsule", "pills"], drill: { jp: "De pil is heel klein", en: "The pill is very small" }, hint: "PIL, short i. Plural: pillen. De pil also means the contraceptive pill. Een tablet means the same as een pil." },
        { id: "nl-u25l2-hart", type: "vocab", front: "het hart", reading: "hethart", meaning: "heart", example: { jp: "Mijn opa heeft een zwak hart en neemt elke dag een pil.", en: "My grandpa has a weak heart and takes a pill every day." }, accept: ["heart (organ)", "ticker", "cardiac muscle"], drill: { jp: "Het hart is in de borst", en: "The heart is in the chest" }, hint: "HART. A het-word; plural harten. Also the emotional heart: met heel mijn hart = with all my heart. Hartelijk gefeliciteerd = warm congratulations." },
      ],
    },
    {
      id: "nl-u25l3",
      unit: 25,
      lesson: 3,
      title: "Accidents",
      cefr: "A2",
      dominantMode: "recognize",
      canDo: "Understand what happened in an accident: Er is een ongeluk gebeurd. De man is gewond. Zijn schouder is gebroken en er is bloed.",
      items: [
        { id: "nl-u25l3-gewond", type: "vocab", front: "gewond", reading: "gewond", meaning: "injured", example: { jp: "Na het ongeluk is de man gewond aan zijn been.", en: "After the accident the man has an injured leg." }, accept: ["hurt", "wounded", "harmed"], drill: { jp: "Is het kind gewond", en: "Is the child hurt" }, hint: "khuh-WONT, final d says t. Gewond aan = injured in (gewond aan zijn arm). De wond = the wound. Zwaargewond = seriously injured." },
        { id: "nl-u25l3-ongeluk", type: "vocab", front: "het ongeluk", reading: "hetongeluk", meaning: "accident", example: { jp: "Er is een ongeluk gebeurd bij het station.", en: "There has been an accident near the station." }, accept: ["crash", "mishap", "misfortune"], drill: { jp: "Ik zag het ongeluk", en: "I saw the accident" }, hint: "ON-khuh-luk: on- (un-) + het geluk (luck). Plural: ongelukken. Also bad luck in general. Per ongeluk = by accident." },
        { id: "nl-u25l3-bloeden", type: "vocab", front: "bloeden", reading: "bloeden", meaning: "to bleed", example: { jp: "Mijn hand bloedt, heb je een pleister?", en: "My hand is bleeding, have you got a plaster?" }, accept: ["bleed", "be bleeding", "lose blood"], drill: { jp: "Mijn neus begint te bloeden", en: "My nose is starting to bleed" }, hint: "BLOO-den, oe says oo. Weak: bloedde, heeft gebloed. Het bloed = blood." },
        { id: "nl-u25l3-breken", type: "vocab", front: "breken", reading: "breken", meaning: "to break", example: { jp: "Mijn zoon heeft zijn arm gebroken.", en: "My son has broken his arm." }, accept: ["break", "snap", "fracture"], drill: { jp: "Een ei kan makkelijk breken", en: "An egg can break easily" }, hint: "BRAY-ken. Strong: brak/braken, perfect heeft gebroken (is gebroken when it breaks by itself). Gebroken is for bones and glass; a broken machine is kapot." },
        { id: "nl-u25l3-pleister", type: "vocab", front: "de pleister", reading: "depleister", meaning: "plaster (for a cut)", example: { jp: "Ik doe een pleister op je hand.", en: "I'll put a plaster on your hand." }, accept: ["band-aid", "sticking plaster", "bandage (small)"], drill: { jp: "De pleister zit op mijn arm", en: "The plaster is on my arm" }, hint: "PLAY-ster, ei ≈ ay. Plural: pleisters. The little sticky one for a cut; a wall's plaster is het pleisterwerk." },
        { id: "nl-u25l3-ambulance", type: "vocab", front: "de ambulance", reading: "deambulance", meaning: "ambulance", example: { jp: "Na het ongeluk komt de ambulance heel snel.", en: "After the accident the ambulance comes very quickly." }, accept: ["ambulances", "emergency vehicle", "rescue vehicle"], drill: { jp: "De ambulance is er al", en: "The ambulance is already here" }, hint: "am-buu-LAN-se, stress on lan; c says s. Plural: ambulances. In an emergency in the Netherlands, call 112." },
        { id: "nl-u25l3-bloed", type: "vocab", front: "het bloed", reading: "hetbloed", meaning: "blood", example: { jp: "Mijn vinger bloedt — er is bloed op mijn broek.", en: "My finger is bleeding — there's blood on my trousers." }, accept: ["gore", "lifeblood", "blood (fluid)"], drill: { jp: "Het bloed is rood", en: "The blood is red" }, hint: "BLOOT: oe = oo, final d = t. A het-word, uncountable. Bloeden (this lesson) = to bleed; bloed geven = to give blood." },
        { id: "nl-u25l3-schouder", type: "vocab", front: "de schouder", reading: "deschouder", meaning: "shoulder", example: { jp: "Hij is gevallen en zijn schouder doet pijn.", en: "He has fallen and his shoulder hurts." }, accept: ["shoulders", "shoulder joint", "upper arm joint"], drill: { jp: "De schouder is gebroken", en: "The shoulder is broken" }, hint: "SKHOW-der — sch = s + throat ch, ou = ow. A de-word; plural schouders. Met de schouders ophalen = to shrug." },
      ],
    },
    {
      id: "nl-u25l4",
      unit: 25,
      lesson: 4,
      title: "Getting better",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Call in sick and talk about recovering: Ik meld me ziek. Je moet goed uitrusten, dan word je snel beter.",
      items: [
        { id: "nl-u25l4-beterworden", type: "vocab", front: "beter worden", reading: "beterworden", meaning: "to get better (recover)", example: { jp: "Je moet goed uitrusten, dan word je snel beter.", en: "You have to rest properly, then you'll soon get better." }, accept: ["recover", "get well", "improve (health)"], drill: { jp: "Je zult snel beter worden", en: "You'll get better soon" }, hint: "BAY-ter WOR-den. Worden = to become: ik word, jij wordt, hij wordt — past werd, perfect is geworden. Beter is 'better', from goed. Beterschap! = Get well soon!" },
        { id: "nl-u25l4-verpleegkundige", type: "vocab", front: "de verpleegkundige", reading: "deverpleegkundige", meaning: "nurse", example: { jp: "De verpleegkundige komt elke ochtend bij de patiënt.", en: "The nurse comes to the patient every morning." }, accept: ["nurses", "hospital nurse", "care nurse"], drill: { jp: "De verpleegkundige is heel aardig", en: "The nurse is very kind" }, hint: "ver-PLAYKH-kun-die-khe. Plural: verpleegkundigen. The official, gender-neutral word; in speech you also hear de verpleger (m) and de verpleegster (f)." },
        { id: "nl-u25l4-ziekte", type: "vocab", front: "de ziekte", reading: "deziekte", meaning: "illness", example: { jp: "Na de ziekte is mijn oma weer gezond.", en: "After the illness my grandma is healthy again." }, accept: ["disease", "sickness", "illnesses"], drill: { jp: "Ik ken de ziekte niet", en: "I don't know the illness" }, hint: "ZIEK-te. Plural: ziekten or ziektes. From ziek (u11). De ziektekosten = medical costs." },
        { id: "nl-u25l4-duizelig", type: "vocab", front: "duizelig", reading: "duizelig", meaning: "dizzy", example: { jp: "Als ik te snel opsta, word ik duizelig.", en: "When I get up too quickly, I get dizzy." }, accept: ["light-headed", "giddy", "woozy"], drill: { jp: "Oma is vaak duizelig", en: "Grandma is often dizzy" }, hint: "DUY-zuh-lukh: ui as in huis, -ig says 'ukh'. -e form: duizelige. Ik word duizelig = I'm getting dizzy." },
        { id: "nl-u25l4-buikpijn", type: "vocab", front: "de buikpijn", reading: "debuikpijn", meaning: "stomach ache", example: { jp: "Het kind heeft buikpijn en wil niet eten.", en: "The child has a stomach ache and won't eat." }, accept: ["tummy ache", "bellyache", "stomach pain"], drill: { jp: "De buikpijn is nu over", en: "The stomach ache has gone now" }, hint: "BUYK-payn: de buik (u11) + de pijn. Usually no article: Ik heb buikpijn. Over here means 'gone, finished'." },
        { id: "nl-u25l4-zichziekmelden", type: "vocab", front: "zich ziek melden", reading: "zichziekmelden", meaning: "to call in sick", example: { jp: "Ik heb koorts, dus ik meld me vandaag ziek.", en: "I've got a fever, so I'm calling in sick today." }, accept: ["report sick", "phone in sick", "report in sick"], drill: { jp: "Daan moet zich ziek melden", en: "Daan has to call in sick" }, hint: "zikh ZIEK MEL-den. Reflexive: ik meld me ziek, hij meldt zich ziek. Melden = to report. When you are well again: zich beter melden." },
      ],
    },
  ],
};
