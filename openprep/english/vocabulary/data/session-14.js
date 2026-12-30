/* Session 14. Everything for this session is in this one file. */
addSession(14, {
  title: "Ten kinds of liar",
  intro: "A new set begins: words about lies and liars. You will learn ten strong describing words that work far beyond lying. About 30 minutes; you can stop and resume.",

  // New roots: "root": ["meaning", "language"]
  roots: {
    "notus": ["known", "Latin"],
    "con": ["with, together", "Latin"],
    "summus": ["highest", "Latin"],
    "in": ["not", "Latin"],
    "corrigo": ["to correct, set straight", "Latin"],
    "vetus": ["old", "Latin"],
    "chronos": ["time", "Greek"],
    "scio": ["to know", "Latin"],
    "glibberig": ["slippery", "Low German"],
    "grex": ["flock, herd", "Latin"],
  },

  // [brackets] mark the word inside its example sentence.
  words: [
    {
      word: "notorious",
      say: "noh-TOR-ee-us",
      roots: ["notus"],
      meaning: "widely known for something bad",
      example: "That crossing is [notorious] for traffic jams.",
    },
    {
      word: "consummate",
      say: "KON-suh-mut",
      roots: ["con", "summus"],
      meaning: "highly skilled; complete and perfect",
      example: "Watching my mother bargain is watching a [consummate] artist at work.",
    },
    {
      word: "incorrigible",
      say: "in-KOR-i-juh-bul",
      roots: ["in", "corrigo"],
      meaning: "impossible to correct or reform",
      example: "My cousin is an [incorrigible] latecomer, even to his own birthday dinner.",
    },
    {
      word: "inveterate",
      say: "in-VET-uh-rut",
      roots: ["vetus"],
      meaning: "fixed in a habit by long practice",
      example: "Appa is an [inveterate] newspaper reader and will not start the day without one.",
    },
    {
      word: "congenital",
      say: "kun-JEN-i-tul",
      roots: ["con", "genesis"],
      meaning: "present from birth; by extension, seeming to have been there always",
      example: "The baby was born with a [congenital] heart condition and was treated early.",
    },
    {
      word: "chronic",
      say: "KRON-ik",
      roots: ["chronos"],
      meaning: "lasting a long time or coming back again and again",
      example: "The colony has a [chronic] water shortage every May.",
    },
    {
      word: "pathological",
      say: "path-uh-LOJ-i-kul",
      roots: ["pathos", "logos"],
      meaning: "caused by or showing disease; compulsive and beyond reason",
      example: "He has a [pathological] fear of being left out of the family group.",
    },
    {
      word: "unconscionable",
      say: "un-KON-shuh-nuh-bul",
      roots: ["con", "scio"],
      meaning: "going against all conscience; shockingly unfair or wrong",
      example: "Charging flood victims ten times the price for water is [unconscionable].",
    },
    {
      word: "glib",
      say: "glib",
      roots: ["glibberig"],
      meaning: "speaking smoothly and easily, but without sincerity or much thought",
      example: "The salesman had a [glib] answer for every doubt we raised.",
    },
    {
      word: "egregious",
      say: "ih-GREE-jus",
      roots: ["ex", "grex"],
      meaning: "standing out as shockingly bad",
      example: "Printing the groom's name wrong on the wedding card was an [egregious] mistake.",
    },
  ],

  // Each lesson: a story, the words it teaches, one check question.
  lessons: [
    {
      heading: "Well known, and very good at it",
      words: ["notorious", "consummate"],
      text: [
        "We all know one. The friend whose \"I'm just five minutes away\" means he has not yet had his bath. This session gives you words to say exactly what kind of liar, or latecomer, or mistake you are dealing with.",
        "Notorious comes from Latin notus, known. A notorious liar is famous for lying: everyone has been warned. The same notus sits in notice and notify.",
        "Easy to confuse: famous and notorious. A singer is famous for her voice. A road is notorious for potholes. Praise someone as a \"notorious teacher\" and you will get a strange look.",
        "Consummate comes from con, together or completely, and summus, highest. It means taken to the top. A consummate liar is so skilled that you believe every word. Unlike most words here, it is often a compliment: a consummate professional.",
        "Watch the sound. The describing word is KON-suh-mut. The action word, to consummate, meaning to complete something such as a deal, is KON-suh-mayt.",
      ],
      question: "A snack stall is known all over town, sadly, for giving people upset stomachs. It is…",
      options: ["notorious", "consummate", "glib"], // the first one is correct
      why: "Notorious means widely known for something bad.",
    },
    {
      heading: "Beyond fixing, deep in habit",
      words: ["incorrigible", "inveterate"],
      text: [
        "Corrigo is Latin for correct or set straight, and in- here means not. Incorrigible means \"cannot be set straight\". Scold him, catch him, show him the proof, and tomorrow he does it again.",
        "It can be said with a smile. \"You're incorrigible!\" is what you tell the uncle who has been told no sweets and is reaching for a second jalebi.",
        "Vetus is old. An inveterate habit has grown old with you. An inveterate liar lies the way others reach for their morning chai, without planning to. You can also be an inveterate walker or an inveterate hoarder of carry bags.",
        "Easy to confuse: incorrigible is about reform failing. Inveterate is about how old and settled the habit is. And do not mix up inveterate with invertebrate, an animal without a backbone.",
      ],
      question: "Despite fines, warnings and promises, he still parks across the neighbour's gate. He is…",
      options: ["incorrigible", "consummate", "congenital"], // the first one is correct
      why: "Nothing corrects him.",
    },
    {
      heading: "From birth, and again and again",
      words: ["congenital", "chronic"],
      text: [
        "Con- means with or together, and genesis is birth, which you met in psychogenic. Congenital means present from birth. Doctors use it seriously for conditions a baby is born with.",
        "A \"congenital liar\" is exaggeration: it is as if he lied in his first cry. Be gentle with the medical sense. Congenital is also not quite the same as genetic, which means carried in the genes.",
        "Chronos is time. Chronic means going on and on, or returning often. A chronic liar does not lie once in a while; it is a regular feature. A chronic cough is one that stays.",
        "The trap: chronic does not mean severe or terrible. A mild headache that visits every week for years is chronic. A sudden, short illness is called acute.",
      ],
      question: "Ramesh has had the same back pain, off and on, for six years. It is…",
      options: ["chronic", "egregious", "glib"], // the first one is correct
      why: "Chronos, time: it goes on and keeps returning.",
    },
    {
      heading: "Sickness and conscience",
      words: ["pathological", "unconscionable"],
      text: [
        "Pathos is disease and logos is study, so pathology is the study of disease, and a path lab is where your blood sample goes. Pathological describes something diseased. A pathological liar lies compulsively, often with nothing to gain.",
        "In daily speech people stretch it to mean extreme, as in \"pathological neatness\". It is not something to diagnose your flatmate with.",
        "Scio means to know. With con it gives conscience, your inner sense of right and wrong. Unconscionable means no conscience could allow it. An unconscionable liar ruins people and feels nothing.",
        "You can call an act unconscionable too: an unconscionable delay in paying daily-wage workers.",
        "Easy to confuse: unconscionable and unconscious. Unconscious means not awake or not aware.",
      ],
      question: "A contractor uses weak cement in a school building to save money. This is…",
      options: ["unconscionable", "chronic", "inveterate"], // the first one is correct
      why: "No decent conscience could permit it.",
    },
    {
      heading: "Too smooth, and shockingly bad",
      words: ["glib", "egregious"],
      text: [
        "Glib goes back to a Germanic word for slippery. A glib person slides past every question. Ask why the report is late and the answer arrives before you finish: polished, quick and a little too neat.",
        "Fluent is praise. Glib is suspicion. \"Don't worry, sir, it's all taken care of\" is the classic glib line.",
        "Grex is Latin for a flock or herd, and e-, a short form of ex, means out. Egregious means standing out from the flock, for the worst reason. An egregious lie is bad even by liars' standards.",
        "Long ago it could mean outstanding in a good way, but today it is firmly negative. Use it for errors, lies and unfairness, not for achievements.",
        "The trap: egregious is not gregarious. Both have grex. A gregarious person loves company.",
      ],
      question: "A bank statement shows one customer's entire savings under another's name. This is an … error.",
      options: ["egregious", "consummate", "incorrigible"], // the first one is correct
      why: "It stands out as shockingly bad.",
    },
  ],

  // Yes / No practice: ["question", correct answer, "reason"]
  yesNo: [
    ["Would a town be proud to be notorious for its crime?", false, "Notorious is fame for something bad."],
    ["Is it praise to call a surgeon a consummate professional?", true, "It means highly skilled."],
    ["Does an incorrigible prankster stop after one warning?", false, "Incorrigible means correction fails."],
    ["Is an inveterate reader someone who took up books last week?", false, "Inveterate habits are long settled."],
    ["Can a congenital condition be present in a newborn?", true, "Congenital means from birth."],
    ["Does chronic always mean very severe?", false, "It refers to time: lasting or recurring."],
    ["Does pathology have to do with disease?", true, "Pathos means suffering or disease."],
    ["Would cheating a helpless old person be unconscionable?", true, "Conscience could not allow it."],
    ["Is a glib reply usually slow and stumbling?", false, "Glib is smooth and quick."],
    ["Is a tiny spelling slip in a private diary an egregious error?", false, "Egregious is for glaringly bad mistakes."],
    ["Is calling someone notorious the same as calling them famous?", false, "Famous can be good; notorious is not."],
    ["Do congenital and unconscionable both contain con?", true, "Con, with or together, is in both."],
  ],
});
