/* Session 3. Everything for this session is in this one file. */
addSession(3, {
  title: "Hands, love and marriage",
  intro: "Old ideas about left and right, then words for loving people and counting spouses. About 30 minutes; you can stop and resume.",

  // New roots: "root": ["meaning", "language"]
  roots: {
    "dexter": ["right hand", "Latin"],
    "sinister": ["left hand", "Latin"],
    "gauche": ["left hand", "French"],
    "droit": ["right hand", "French"],
    "logos": ["study, word", "Greek"],
    "philein": ["to love", "Greek"],
    "monos": ["one", "Greek"],
    "bi": ["two", "Latin"],
    "polys": ["many", "Greek"],
    "andros": ["man, male", "Greek"],
  },

  // [brackets] mark the word inside its example sentence.
  words: [
    {
      word: "ambidextrous",
      say: "am-bi-DEK-strus",
      roots: ["ambi", "dexter"],
      meaning: "able to use both hands equally well",
      example: "Being [ambidextrous], he wrote with his left hand while his right rested.",
    },
    {
      word: "dexterous",
      say: "DEK-strus",
      roots: ["dexter"],
      meaning: "skilful, especially with the hands",
      example: "The [dexterous] watchmaker fitted a screw smaller than a rice grain.",
    },
    {
      word: "sinister",
      say: "SIN-uh-ster",
      roots: ["sinister"],
      meaning: "suggesting evil or danger",
      example: "There was something [sinister] about the unsigned note.",
    },
    {
      word: "gauche",
      say: "GOHSH",
      roots: ["gauche"],
      meaning: "socially clumsy or tactless",
      example: "Asking about her salary at the funeral was painfully [gauche].",
    },
    {
      word: "adroit",
      say: "uh-DROYT",
      roots: ["droit"],
      meaning: "clever and skilful in handling situations",
      example: "Her [adroit] answer pleased both sides without promising anything.",
    },
    {
      word: "anthropology",
      say: "an-thruh-POL-uh-jee",
      roots: ["anthropos", "logos"],
      meaning: "the study of humankind and its development",
      example: "She studied [anthropology] to learn how early societies lived.",
    },
    {
      word: "philanthropist",
      say: "fi-LAN-thruh-pist",
      roots: ["philein", "anthropos"],
      meaning: "a person who gives money or time to help people",
      example: "A local [philanthropist] paid for the school's new library.",
    },
    {
      word: "gynecologist",
      say: "gy-nuh-KOL-uh-jist",
      roots: ["gyne", "logos"],
      meaning: "a doctor who specialises in women's health",
      example: "She booked an appointment with a [gynecologist].",
    },
    {
      word: "monogamy",
      say: "muh-NOG-uh-mee",
      roots: ["monos", "gamos"],
      meaning: "marriage to one person at a time",
      example: "[monogamy] is the legal norm in most countries.",
    },
    {
      word: "bigamy",
      say: "BIG-uh-mee",
      roots: ["bi", "gamos"],
      meaning: "marrying someone while still married to another",
      example: "He was charged with [bigamy] after a second wedding surfaced.",
    },
    {
      word: "polygamy",
      say: "puh-LIG-uh-mee",
      roots: ["polys", "gamos"],
      meaning: "having more than one spouse at a time",
      example: "The novel is set in a society that allowed [polygamy].",
    },
    {
      word: "polygyny",
      say: "puh-LIJ-uh-nee",
      roots: ["polys", "gyne"],
      meaning: "one man having several wives",
      example: "Historians note that the king practised [polygyny].",
    },
    {
      word: "polyandry",
      say: "POL-ee-an-dree",
      roots: ["polys", "andros"],
      meaning: "one woman having several husbands",
      example: "The anthropologist documented [polyandry] in a mountain village.",
    },
    {
      word: "misanthropy",
      say: "mi-SAN-thruh-pee",
      roots: ["misein", "anthropos"],
      meaning: "hatred or distrust of people",
      example: "His [misanthropy] softened once his neighbours nursed him through a fever.",
    },
    {
      word: "misogyny",
      say: "mi-SOJ-uh-nee",
      roots: ["misein", "gyne"],
      meaning: "hatred of or prejudice against women",
      example: "The campaign called out [misogyny] in online abuse.",
    },
    {
      word: "misogamy",
      say: "mi-SOG-uh-mee",
      roots: ["misein", "gamos"],
      meaning: "hatred of marriage",
      example: "His jokes about weddings hid a real [misogamy].",
    },
    {
      word: "asceticism",
      say: "uh-SET-uh-siz-um",
      roots: ["asketes"],
      meaning: "a life of strict self-denial",
      example: "The monk's [asceticism] meant no bed, only a wooden board.",
    },
  ],

  // Each lesson: a story, the words it teaches, one check question.
  lessons: [
    {
      heading: "The praised right hand",
      words: ["ambidextrous", "dexterous"],
      text: [
        "Dexter is Latin for the right hand. Because most people do fine work with the right, \"right-handed\" came to mean skilful. That prejudice is frozen into the language.",
        "Dexterous means skilful, especially with the fingers: a surgeon, a tabla player. The noun is dexterity.",
        "Ambidextrous joins ambi, both, to it: as if both hands were right hands. The noun is ambidexterity. Spelling: ambidextrous has -trous, while dexterous is usually written with -ter-.",
        "Watch a street cook flip and catch without looking. That is dexterity. Watch someone sign with one hand and, when it tires, carry on just as neatly with the other. That is ambidexterity.",
        "The trap: dexterous is also spelled dextrous. Both are accepted.",
      ],
      question: "A juggler keeps five balls moving with quick, sure fingers. She is…",
      options: ["dexterous", "sinister", "gauche"], // the first one is correct
      why: "Skill with the hands.",
    },
    {
      heading: "The distrusted left hand",
      words: ["sinister", "gauche", "adroit"],
      text: [
        "Sinister is simply Latin for \"left\". In English it now means threatening or evil, which tells you how left-handers were once viewed. Left-handedness is perfectly normal; only the word kept the suspicion.",
        "Gauche is French for \"left\". In English it means socially clumsy: saying the wrong thing at the wrong moment. The noun is gaucherie.",
        "Droit is French for \"right\", and gives us adroit: clever at handling people and tricky moments. Dexterous usually praises the hands; adroit usually praises the mind. Adroit and gauche are near opposites.",
        "Imagine arriving at a condolence visit and asking about the property. Gauche. Imagine instead noticing the family has not eaten and quietly arranging food. Adroit, and kind.",
        "The trap: sinister is not merely sad or dark. It carries a hint that harm is coming.",
      ],
      question: "A host smoothly changes the topic just before two guests start to quarrel. That was…",
      options: ["adroit", "gauche", "sinister"], // the first one is correct
      why: "Skilful handling of a situation.",
    },
    {
      heading: "Humankind, and those who care for it",
      words: ["anthropology", "philanthropist", "gynecologist"],
      text: [
        "You met anthropos, humankind, in misanthrope. Add logos, study, and you have anthropology: the study of humans, their origins and cultures. The person is an anthropologist.",
        "Put philein, to love, in front and you have a philanthropist: a lover of humankind, who shows it with money or effort. The exact reverse of a misanthrope.",
        "You met gyne, woman, in misogynist. A gynecologist is a doctor for women's reproductive health. The field is gynecology, also spelled gynaecology in Indian and British English.",
        "Three words here share pieces you already own, which is the whole point of learning roots. You are no longer memorising; you are assembling.",
        "The trap: anthropology studies humans. It is not the study of ants, however tempting the sound.",
      ],
      question: "Someone funds free eye surgery for a whole district. She is a…",
      options: ["philanthropist", "anthropologist", "misanthrope"], // the first one is correct
      why: "Love of people shown in action.",
    },
    {
      heading: "Counting marriages",
      words: ["monogamy", "bigamy", "polygamy", "polygyny", "polyandry"],
      text: [
        "Keep gamos, marriage, and change the number in front.",
        "Monos, one: monogamy, one spouse at a time. Bi, two: bigamy, marrying again while still married, which is an offence in many places. Polys, many: polygamy, several spouses at once, whoever holds them.",
        "Polygamy has two specific kinds. Polygyny (many + woman): one husband, several wives. Polyandry (many + andros, man): one wife, several husbands. In the Mahabharata, Draupadi's marriage to the five Pandavas is the well-known example of polyandry.",
        "Draw it once on paper: a one, a two, a many. Then split the many into many wives and many husbands. That small picture is easier to recall than five separate definitions.",
        "The trap: polygamy is the broad word. People often say it when they mean polygyny.",
      ],
      question: "A king with four wives at once practises…",
      options: ["polygyny", "polyandry", "monogamy"], // the first one is correct
      why: "Many women, one husband.",
    },
    {
      heading: "Turning people into ideas",
      words: ["misanthropy", "misogyny", "misogamy", "asceticism"],
      text: [
        "English changes the ending to move from a person to their outlook. Misanthrope holds misanthropy. Misogynist holds misogyny. Misogamist holds misogamy. Ascetic practises asceticism.",
        "The patterns are worth keeping: -ist usually marks a person (misogynist, anthropologist), -y or -ism an attitude or practice (misogyny, asceticism), and -ic or -ous a description (misanthropic, monogamous).",
        "Once you see this, one word learned is three words known.",
        "When you read an opinion column, look for these abstract forms. They turn up far more often than the names of the people.",
        "The trap: check the middle of the word. Misogyny and misogamy differ by a couple of letters and mean very different things.",
      ],
      question: "\"His ___ showed in the way he mocked every woman who spoke.\"",
      options: ["misogyny", "misogamy", "misanthropy"], // the first one is correct
      why: "The target is women.",
    },
  ],

  // Yes / No practice: ["question", correct answer, "reason"]
  yesNo: [
    ["Is gaucherie a social asset?", false, "It is clumsiness."],
    ["Should a watch repairer be dexterous?", true, "The work needs fine skill."],
    ["Would a sinister smile reassure you?", false, "Sinister suggests danger."],
    ["Is a philanthropist likely to be altruistic?", true, "Both care for others."],
    ["Does polyandry mean one man with many wives?", false, "That is polygyny."],
    ["Is monogamy marriage to one person at a time?", true, "Monos means one."],
  ],
});
