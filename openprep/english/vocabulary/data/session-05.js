/* Session 5. Everything for this session is in this one file. */
addSession(5, {
  title: "Children, skin and eyes",
  intro: "The doctors' roots go to work: words about teaching and crowd-pulling, needles and elephants, spectacles and vaccines. About 40 minutes; you can stop and resume.",

  // New roots: "root": ["meaning", "language"]
  roots: {
    "agogos": ["leader, leading", "Greek"],
    "demos": ["people", "Greek"],
    "hypos": ["under", "Greek"],
    "epi": ["upon", "Greek"],
    "pachys": ["thick", "Greek"],
    "taxis": ["arrangement", "Greek"],
    "oculus": ["eye", "Latin"],
    "opsis": ["sight, vision", "Greek"],
    "metron": ["measure", "Greek"],
  },

  // [brackets] mark the word inside its example sentence.
  words: [
    {
      word: "intern",
      say: "IN-turn",
      roots: ["internus"],
      meaning: "a medical graduate getting supervised training in a hospital",
      example: "The [intern] had been on duty all night and was living on canteen chai.",
    },
    {
      word: "gynecology",
      say: "gy-nuh-KOL-uh-jee",
      roots: ["gyne", "logos"],
      meaning: "the branch of medicine dealing with women's reproductive health",
      example: "After her MBBS, she chose to specialise in [gynecology].",
    },
    {
      word: "obstetrics",
      say: "ob-STET-riks",
      roots: ["obstetrix"],
      meaning: "the branch of medicine dealing with pregnancy and childbirth",
      example: "The [obstetrics] ward was full of relatives carrying tiffin boxes.",
    },
    {
      word: "pediatrics",
      say: "pee-dee-AT-riks",
      roots: ["paidos", "iatreia"],
      meaning: "the branch of medicine dealing with children",
      example: "The walls in [pediatrics] were painted with cartoon animals to calm the children.",
    },
    {
      word: "pedagogy",
      say: "PED-uh-go-jee",
      roots: ["paidos", "agogos"],
      meaning: "the art and method of teaching",
      example: "Her [pedagogy] was simple: first a story, then the formula.",
    },
    {
      word: "pedagogue",
      say: "PED-uh-gog",
      roots: ["paidos", "agogos"],
      meaning: "a teacher, especially a strict, narrow and old-fashioned one",
      example: "The old [pedagogue] cared more about ruled margins than about ideas.",
    },
    {
      word: "demagogue",
      say: "DEM-uh-gog",
      roots: ["demos", "agogos"],
      meaning: "a leader who wins power by stirring up people's fears and prejudices",
      example: "The [demagogue] offered the crowd someone to blame and no plan at all.",
    },
    {
      word: "dermatology",
      say: "dur-muh-TOL-uh-jee",
      roots: ["derma", "logos"],
      meaning: "the branch of medicine dealing with the skin",
      example: "The queue outside [dermatology] grows longer every monsoon.",
    },
    {
      word: "hypodermic",
      say: "hy-puh-DUR-mik",
      roots: ["hypos", "derma"],
      meaning: "used for injecting under the skin",
      example: "One look at the [hypodermic] needle and the grown man turned pale.",
    },
    {
      word: "epidermis",
      say: "ep-uh-DUR-mis",
      roots: ["epi", "derma"],
      meaning: "the outermost layer of the skin",
      example: "A light scrape on the knee may damage only the [epidermis].",
    },
    {
      word: "pachyderm",
      say: "PAK-uh-durm",
      roots: ["pachys", "derma"],
      meaning: "a thick-skinned animal such as an elephant or rhinoceros",
      example: "The [pachyderm] at the temple gate waited patiently for bananas.",
    },
    {
      word: "taxidermist",
      say: "TAK-suh-dur-mist",
      roots: ["taxis", "derma"],
      meaning: "a person who prepares and stuffs animal skins so they look alive",
      example: "The museum's [taxidermist] spent weeks getting the leopard's face right.",
    },
    {
      word: "dermatitis",
      say: "dur-muh-TY-tis",
      roots: ["derma"],
      meaning: "inflammation of the skin",
      example: "A new detergent left him with [dermatitis] on both hands.",
    },
    {
      word: "ophthalmology",
      say: "off-thal-MOL-uh-jee",
      roots: ["ophthalmos", "logos"],
      meaning: "the branch of medicine dealing with the eyes",
      example: "The free camp was run by the [ophthalmology] department of the medical college.",
    },
    {
      word: "oculist",
      say: "OK-yuh-list",
      roots: ["oculus"],
      meaning: "an older word for an eye doctor",
      example: "In the old novel, the judge visits an [oculist] about his failing sight.",
    },
    {
      word: "ocular",
      say: "OK-yuh-ler",
      roots: ["oculus"],
      meaning: "relating to the eye",
      example: "Long hours at a screen can cause [ocular] strain.",
    },
    {
      word: "monocle",
      say: "MON-uh-kul",
      roots: ["monos", "oculus"],
      meaning: "a single lens worn for one eye",
      example: "The villain in the play adjusted his [monocle] and smiled.",
    },
    {
      word: "binoculars",
      say: "buh-NOK-yuh-lerz",
      roots: ["bi", "oculus"],
      meaning: "an instrument with a lens for each eye, used to see distant things",
      example: "We passed the [binoculars] around to spot the birds on Chilika lake.",
    },
    {
      word: "inoculate",
      say: "i-NOK-yuh-layt",
      roots: ["oculus"],
      meaning: "to protect against a disease by introducing a vaccine or germ into the body",
      example: "Health workers went door to door to [inoculate] the children.",
    },
    {
      word: "optometrist",
      say: "op-TOM-uh-trist",
      roots: ["opsis", "metron"],
      meaning: "a trained person who tests vision and prescribes glasses",
      example: "The [optometrist] kept asking, \"Better now, or before?\"",
    },
    {
      word: "optician",
      say: "op-TISH-un",
      roots: ["opsis"],
      meaning: "a person who makes, fits or sells spectacles",
      example: "The [optician] tightened the loose screw and refused to charge.",
    },
  ],

  // Each lesson: a story, the words it teaches, one check question.
  lessons: [
    {
      heading: "Inside the hospital",
      words: ["intern", "gynecology", "obstetrics"],
      text: [
        "Remember internus, inside, from internist? It also gives us intern: a young doctor who has finished the classroom years and is now learning inside the hospital. In India, MBBS students do a year of this before they are fully qualified.",
        "Last time you met the doctors. Now meet their fields. The gynecologist practises gynecology, and the obstetrician practises obstetrics. The person often ends in -ist or -ician, the subject in -y or -ics.",
        "Gyne is woman and logos is study. Obstetrix is the midwife. So gynecology covers women's reproductive health, and obstetrics covers pregnancy and delivery.",
        "To describe something, say gynecological, or obstetric (obstetrical also works). An obstetric emergency is one connected with childbirth.",
        "The trap: intern and internist look like near twins. The intern is still training. The internist finished long ago and is a specialist. As a verb, intern (said in-TURN) can also mean to lock people up, especially in wartime.",
      ],
      question: "A doctor who has just finished her classes and is training on the wards is an…",
      options: ["intern", "internist", "obstetrician"], // the first one is correct
      why: "She is still learning inside the hospital.",
    },
    {
      heading: "Leading children, leading crowds",
      words: ["pediatrics", "pedagogy", "pedagogue", "demagogue"],
      text: [
        "Paidos, child, plus iatreia, healing, gives pediatrics, the field of the pediatrician. The describing word is pediatric, as in a pediatric ward.",
        "Now add agogos, one who leads. Pedagogy is literally leading a child, and it means the craft of teaching. A B.Ed. student studies plenty of it. The describing word is pedagogical.",
        "A pedagogue was once simply a teacher. Today it usually stings: think of the master who cuts marks because your answer was right but not in his words. Use it carefully.",
        "Swap the child for demos, the people, and you get demagogue: a leader of the people who actually misleads them, by feeding anger and fear. What he does is demagoguery, and his speeches are demagogic. Demos also sits inside democracy.",
        "The trap: pedagogy is neutral or good, pedagogue is often an insult. And remember that the foot-ped in pedestrian, from Latin pedis, is no relation of the child-ped here.",
      ],
      question: "A politician wins votes by making one community fear another. He is a…",
      options: ["demagogue", "pedagogue", "pediatrician"], // the first one is correct
      why: "He leads the people by inflaming them.",
    },
    {
      heading: "What lies on and under the skin",
      words: ["dermatology", "hypodermic", "epidermis"],
      text: [
        "Derma is skin, so dermatology is the study and treatment of it. The describing word is dermatological: a dermatological cream is one meant for skin trouble.",
        "Put hypos, under, in front and you get hypodermic: under the skin. A hypodermic needle is the kind that goes through the skin to deliver an injection.",
        "Epi means upon. The epidermis is the layer lying on top, the part you can actually touch. Below it is the dermis, where the nerves and blood vessels sit.",
        "Picture it as a stack. Epidermis on top, dermis beneath it, and the hypodermic needle diving under. Three words, one root, and the little prefix tells you where you are.",
        "The trap: hypo means under or too little, while hyper means over or too much. One vowel changes the direction completely.",
      ],
      question: "The layer of skin you touch when you pat your own arm is the…",
      options: ["epidermis", "hypodermic", "dermatology"], // the first one is correct
      why: "Epi, upon, plus derma, skin.",
    },
    {
      heading: "Thick skins and sore skins",
      words: ["pachyderm", "taxidermist", "dermatitis"],
      text: [
        "Pachys means thick. A pachyderm is a thick-skin: the elephant, the rhinoceros, the hippopotamus. Writers like it when they have already said \"elephant\" once and want a change.",
        "Taxis means arrangement, so a taxidermist is someone who arranges skin. They prepare the skin of a dead animal and mount it so that it looks alive, the sort of thing you see behind glass in an old museum. The craft is taxidermy.",
        "The ending -itis means inflammation. Add it to derma and you have dermatitis: red, itchy, irritated skin. You have probably heard its cousins, tonsillitis and bronchitis.",
        "A trick for -itis: whatever comes before it is the part that is inflamed. Once you know that, many frightening words on a prescription become readable.",
        "The trap: a taxidermist is not a doctor, and has nothing to do with the taxi that brought you to the museum.",
      ],
      question: "His wrist became red and itchy under a new watch strap. This is probably…",
      options: ["dermatitis", "taxidermy", "pachyderm"], // the first one is correct
      why: "Derma, skin, plus -itis, inflammation.",
    },
    {
      heading: "All about eyes",
      words: ["ophthalmology", "oculist", "ocular", "monocle"],
      text: [
        "Greek and Latin each have their own word for eye. Greek ophthalmos gives ophthalmology, the field of the ophthalmologist. The describing word is ophthalmological.",
        "Latin oculus gives oculist, an older name for the same kind of doctor. You will meet it in old books more than on signboards.",
        "Ocular simply means to do with the eye: ocular pressure, ocular surgery. It is the formal, medical-report way of speaking.",
        "Monocle joins monos, one, to oculus: a lens for one eye. Think of the haughty gentleman in an old film, holding it in place with a raised eyebrow.",
        "The trap: ophthalmology has that ph before th. Say it slowly, off-thal, and the spelling is easier to remember.",
      ],
      question: "A report mentions an \"___ injury\". It means the eye was hurt.",
      options: ["ocular", "monocle", "oculist"], // the first one is correct
      why: "The sentence needs a describing word.",
    },
    {
      heading: "Two eyes, one jab, and the spectacle shop",
      words: ["binoculars", "inoculate", "optometrist", "optician"],
      text: [
        "Bi, two, plus oculus gives binoculars: one tube for each eye. It takes a plural verb, as in \"the binoculars are in the bag\".",
        "Inoculate also hides oculus, which is a surprise. In Latin, the \"eye\" of a plant was its bud, and the verb meant to graft a bud into another plant. Later it came to mean putting a little of something into the body to protect it from disease. The noun is inoculation.",
        "Opsis is sight and metron is measure, so an optometrist measures your sight. This is the person who makes you read shrinking letters and finds your number. The field is optometry.",
        "An optician works with the glasses themselves: making, fitting and repairing them. Optics is both this trade and the branch of physics that studies light, and optical describes anything to do with sight or light.",
        "The traps: inoculate has one n at the start and one c. And an optometrist and an optician are not medical doctors; for disease or surgery you need the ophthalmologist.",
      ],
      question: "You need your eyes tested for a new spectacle number. You visit an…",
      options: ["optometrist", "optician", "oculus"], // the first one is correct
      why: "Opsis, sight, plus metron, measure.",
    },
  ],

  // Yes / No practice: ["question", correct answer, "reason"]
  yesNo: [
    ["Is an intern a fully qualified specialist?", false, "An intern is still training."],
    ["Would a B.Ed. course include pedagogy?", true, "Pedagogy is the method of teaching."],
    ["Is it a compliment to call a teacher a pedagogue?", false, "It usually suggests narrow strictness."],
    ["Does a demagogue put the people's good first?", false, "A demagogue stirs people up for power."],
    ["Does a hypodermic needle go under the skin?", true, "Hypos means under."],
    ["Is a rhinoceros a pachyderm?", true, "It has very thick skin."],
    ["Does a taxidermist treat skin diseases?", false, "That is a dermatologist."],
    ["Is dermatitis an inflammation of the skin?", true, "The ending -itis means inflammation."],
    ["Can you hold a monocle up to both eyes at once?", false, "It is a single lens."],
    ["Is an optician a medical doctor?", false, "An optician makes and fits glasses."],
  ],
});
