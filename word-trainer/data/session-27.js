/* Session 27. Everything for this session is in this one file. */
addSession(27, {
  title: "Belly, back, sleep and walking",
  intro: "From the belly side to the back side, by way of a kindly uncle, a sleepless night and a gentle stroll. This one is long, about an hour; you can stop after any lesson and resume.",

  // New roots: "root": ["meaning", "language"]
  roots: {
    "auris": ["ear", "Latin"],
    "dorsum": ["back", "Latin"],
    "avunculus": ["uncle on the mother's side", "Latin"],
    "somnus": ["sleep", "Latin"],
    "sopor": ["deep sleep", "Latin"],
    "ambulo": ["to walk", "Latin"],
    "per": ["through", "Latin"],
  },

  // [brackets] mark the word inside its example sentence.
  words: [
    {
      word: "ventral",
      say: "VEN-trul",
      roots: ["venter"],
      meaning: "on or relating to the belly or front side",
      example: "The lizard on the window pane showed us its pale [ventral] side.",
    },
    {
      word: "ventricle",
      say: "VEN-tri-kul",
      roots: ["venter"],
      meaning: "a hollow chamber, especially one of the two lower chambers of the heart",
      example: "The left [ventricle] pumps blood out to the whole body.",
    },
    {
      word: "auricle",
      say: "AW-ri-kul",
      roots: ["auris"],
      meaning: "an ear-shaped part of the heart's upper chamber; also the outer ear",
      example: "In the old diagram, each [auricle] sits above a ventricle.",
    },
    {
      word: "dorsal",
      say: "DOR-sul",
      roots: ["dorsum"],
      meaning: "on or relating to the back",
      example: "All we saw of the fish was its [dorsal] fin.",
    },
    {
      word: "endorse",
      say: "en-DORS",
      roots: ["dorsum"],
      meaning: "to support or approve; to sign on the back of a cheque",
      example: "The whole hostel committee refused to [endorse] the new mess timings.",
    },
    {
      word: "avuncular",
      say: "uh-VUNG-kyuh-lur",
      roots: ["avunculus"],
      meaning: "like a kindly uncle",
      example: "The old watchman gave every first-year some [avuncular] advice about the monsoon and the monkeys.",
    },
    {
      word: "somniferous",
      say: "som-NIF-uh-rus",
      roots: ["somnus", "fero"],
      meaning: "bringing on sleep",
      example: "The [somniferous] drone of the ceiling fan finished off my study plan.",
    },
    {
      word: "soporific",
      say: "sop-uh-RIF-ik",
      roots: ["sopor", "facio"],
      meaning: "causing sleep; also, a thing that does so",
      example: "A heavy rice lunch and a warm room are a powerfully [soporific] combination.",
    },
    {
      word: "insomnia",
      say: "in-SOM-nee-uh",
      roots: ["in", "somnus"],
      meaning: "inability to fall or stay asleep",
      example: "Exam-week [insomnia] had me reorganising my cupboard at three in the morning.",
    },
    {
      word: "somnolent",
      say: "SOM-nuh-lunt",
      roots: ["somnus"],
      meaning: "sleepy or drowsy",
      example: "The [somnolent] passengers did not notice the train had reached Jharsuguda.",
    },
    {
      word: "somnambulism",
      say: "som-NAM-byuh-liz-um",
      roots: ["somnus", "ambulo"],
      meaning: "walking in one's sleep",
      example: "His [somnambulism] once took him to the kitchen, where he stood staring at the pressure cooker.",
    },
    {
      word: "ambulatory",
      say: "AM-byuh-luh-tor-ee",
      roots: ["ambulo"],
      meaning: "able to walk about, especially after illness",
      example: "Two days after the operation, Nani was [ambulatory] and inspecting the other patients.",
    },
    {
      word: "perambulate",
      say: "puh-RAM-byuh-layt",
      roots: ["per", "ambulo"],
      meaning: "to walk through or around at an easy pace",
      example: "After dinner, the elders [perambulate] the colony and review everyone's balcony.",
    },
    {
      word: "amble",
      say: "AM-bul",
      roots: ["ambulo"],
      meaning: "to walk slowly in a relaxed way",
      example: "We had time to spare, so we chose to [amble] towards the lecture hall.",
    },
    {
      word: "preamble",
      say: "PREE-am-bul",
      roots: ["pre", "ambulo"],
      meaning: "an introduction; something that comes before",
      example: "The [Preamble] to our Constitution begins with \"We, the people of India\".",
    },
  ],

  // Each lesson: a story, the words it teaches, one check question.
  lessons: [
    {
      heading: "The belly and the heart",
      words: ["ventral", "ventricle", "auricle"],
      text: [
        "You met venter, belly, in ventriloquist. Ventral (VEN-trul) means on the belly side. A crocodile's ventral skin is its underside.",
        "A ventricle (VEN-tri-kul) is, by its root, a little belly: a hollow chamber. The heart has two lower ones, and the brain has four. The adjective is ventricular (ven-TRIK-yuh-lur), which can also mean bulging like a belly.",
        "Auris is ear. An auricle (AW-ri-kul) is named for looking a bit like one. The adjective is auricular (aw-RIK-yuh-lur), which can also mean to do with hearing or the ear.",
        "In the older school description, blood from the veins enters the auricles, goes down into the ventricles and is pumped into the arteries. Today's biology books call the upper chambers atria, and use auricle for the small ear-like flap on each atrium, and also for the outer ear.",
        "Notice the pattern: many nouns ending in -cle make adjectives ending in -cular. Vehicle gives vehicular, circle gives circular, and clavicle, your collarbone, gives clavicular.",
        "Easy to confuse: auricle is about the ear shape, while oracle is a source of wise predictions. And ventricles are the lower chambers, the pumping ones.",
      ],
      question: "A frog is lying on its back, showing its belly. You are looking at its…",
      options: ["ventral side", "dorsal side", "auricle"], // the first one is correct
      why: "Venter means belly.",
    },
    {
      heading: "Backs, and a kindly uncle",
      words: ["dorsal", "endorse", "avuncular"],
      text: [
        "Dorsum is back. Dorsal (DOR-sul) is the opposite of ventral. A shark's dorsal fin is the one that ruins a swim.",
        "To endorse (en-DORS) was to write on the back. You still endorse a cheque by signing its reverse. By extension, to endorse an idea is to back it. The noun is endorsement (en-DORS-munt). A cricketer's endorsement of a biscuit is him backing it, for a fee.",
        "Avunculus is a mother's brother, your mama. Avuncular (uh-VUNG-kyuh-lur) means behaving like a good uncle: kind, indulgent, protective and ready with advice.",
        "The canteen owner who says \"Eat first, pay later, and why are you looking so thin?\" is being avuncular. He need not be anyone's uncle.",
        "Easy to confuse: endorse is support, not merely permission. You may allow something that you would never endorse. And avuncular is warm praise; it does not mean old-fashioned or interfering.",
      ],
      question: "The senior professor is fatherly, patient and full of gentle tips. His manner is…",
      options: ["avuncular", "dorsal", "somnolent"], // the first one is correct
      why: "He behaves like a kind uncle.",
    },
    {
      heading: "Things that put you to sleep",
      words: ["somniferous", "soporific"],
      text: [
        "Somnus is sleep, and you know fero, to carry. Somniferous (som-NIF-uh-rus) means sleep-carrying, so sleep-bringing.",
        "Sopor is another Latin word for sleep. Add the -fic that comes from facio, to make, and you get soporific (sop-uh-RIF-ik): sleep-making. It is also a noun, because a sleeping pill is a soporific.",
        "The 2 p.m. class after lunch, the hum of an AC, a relative's slow account of his property papers: all excellent soporifics, no prescription needed.",
        "Easy to confuse: both of these describe what causes sleep, not the person who is sleepy. The lecture is soporific; the student is drowsy. Outside medicine, calling something soporific or somniferous usually means it is boring.",
      ],
      question: "A speech so flat that half the hall nods off is…",
      options: ["soporific", "ambulatory", "avuncular"], // the first one is correct
      why: "It makes sleep.",
    },
    {
      heading: "Awake, drowsy and walking asleep",
      words: ["insomnia", "somnolent", "somnambulism"],
      text: [
        "In- means not. Insomnia (in-SOM-nee-uh) is not being able to sleep when you want to. Someone who suffers from it is an insomniac (in-SOM-nee-ak). To describe the sleepless state there is also insomnious (in-SOM-nee-us).",
        "You know the night: the phone says 2:47, you calculate how much sleep is still possible, and the calculation keeps you up.",
        "Somnolent (SOM-nuh-lunt) means drowsy. The nouns are somnolence (SOM-nuh-luns) and somnolency. A somnolent little town on a May afternoon has shutters down and dogs stretched out.",
        "Join somnus to ambulo, to walk, and you get somnambulism (som-NAM-byuh-liz-um). The walker is a somnambulist, and the adjective is somnambulistic (som-nam-byuh-LIS-tik).",
        "Easy to confuse: insomnia is failing to sleep, while somnolence is being ready to drop off. The same person may suffer the first at night and show the second in class. Somnambulism is walking while asleep, not wandering about because you can't sleep.",
      ],
      question: "Meera rises while fast asleep, walks to the door and returns, remembering nothing. This is…",
      options: ["somnambulism", "insomnia", "a preamble"], // the first one is correct
      why: "Sleep plus walking.",
    },
    {
      heading: "On foot",
      words: ["ambulatory", "perambulate", "amble", "preamble"],
      text: [
        "Ambulo, to walk, goes a long way. An ambulatory (AM-byuh-luh-tor-ee) patient is out of bed and able to walk about.",
        "Per- means through. To perambulate (puh-RAM-byuh-layt) is to walk through or around, to stroll. The noun is perambulation, and a perambulator, shortened to pram, is what a baby is strolled about in.",
        "To amble (AM-bul) is to walk in an easy, unhurried way, with no great purpose. Cows on a village road have mastered it.",
        "Pre- means before. A preamble (PREE-am-bul) walks in front: the introduction to a document or speech, or an event that leads up to a bigger one. \"Without any preamble, she asked for the money back.\"",
        "An ambulance also comes from this root, from the days when army field hospitals moved along with the troops.",
        "While we are on nouns, here are some from earlier words. Inarticulate gives inarticulateness. To articulate (ar-TIK-yuh-layt) is to express clearly, its noun is articulation, and an articulate (ar-TIK-yuh-lit) person is good with words. Banal gives banality. Vociferous gives vociferousness, and its verb is vociferate (voh-SIF-uh-rayt), to shout forcefully, with the noun vociferation.",
        "Easy to confuse: amble is slow and relaxed, while ramble is to wander, on foot or in talk. A preamble is an opening, not a summary at the end.",
      ],
      question: "Before getting to the point, the chairman spoke briefly about why the meeting was called. That opening was a…",
      options: ["preamble", "perambulator", "ventricle"], // the first one is correct
      why: "It walks before the main matter.",
    },
  ],

  // Yes / No practice: ["question", correct answer, "reason"]
  yesNo: [
    ["Is the ventral side of a fish its back?", false, "It is the belly side."],
    ["Are the ventricles the lower chambers of the heart?", true, "They do the pumping."],
    ["Does auricle have a connection with the ear?", true, "Auris means ear."],
    ["Is a dorsal fin on the animal's back?", true, "Dorsum, back."],
    ["If you endorse a plan, are you opposing it?", false, "You are backing it."],
    ["Would an avuncular man be harsh and distant?", false, "He is kindly, like a good uncle."],
    ["Is a somniferous talk likely to keep you alert?", false, "It brings sleep."],
    ["Can a tablet be called a soporific?", true, "If it causes sleep."],
    ["Does an insomniac drop off easily?", false, "Sleep will not come."],
    ["Is a somnolent child ready for bed?", true, "Somnolent means drowsy."],
    ["Does a somnambulist walk while asleep?", true, "Somnus and ambulo."],
    ["Is an ambulatory patient confined to bed?", false, "He can walk about."],
    ["Is to amble the same as to sprint?", false, "Ambling is slow and easy."],
    ["If you perambulate a garden, are you strolling in it?", true, "Per, through, and ambulo, walk."],
    ["Does a preamble come after the main event?", false, "Pre means before."],
    ["Do ambulance and amble share a root?", true, "Both come from ambulo."],
    ["Is to vociferate to whisper?", false, "It is to shout with force."],
  ],
});
