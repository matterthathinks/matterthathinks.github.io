/* Session 24. Everything for this session is in this one file. */
addSession(24, {
  title: "How people talk",
  intro: "The silent one, the chatterer, the one who makes a brilliant point: a new chapter on ways of speaking, with the Latin and Greek behind each word. About 45 minutes; you can stop after any lesson and resume.",

  // New roots: "root": ["meaning", "language"]
  roots: {
    "taceo": ["to be silent", "Latin"],
    "Laconia": ["the region around Sparta, known for short speech", "Greek"],
    "articulus": ["a joint, a small connected part", "Latin"],
    "garrio": ["to chatter", "Latin"],
    "ban": ["a public order or proclamation", "Old French"],
    "verbum": ["word", "Latin"],
    "volvo": ["to roll", "Latin"],
    "cogo": ["to drive together, to compel", "Latin"],
    "loquor": ["to speak", "Latin"],
  },

  // [brackets] mark the word inside its example sentence.
  words: [
    {
      word: "taciturn",
      say: "TAS-uh-turn",
      roots: ["taceo"],
      meaning: "habitually quiet and unwilling to talk",
      example: "Our [taciturn] neighbour answers every greeting with a single nod.",
    },
    {
      word: "laconic",
      say: "luh-KON-ik",
      roots: ["Laconia"],
      meaning: "using very few words, often with a lot packed into them",
      example: "I sent a long, worried message and got a [laconic] \"All fine\" in return.",
    },
    {
      word: "inarticulate",
      say: "in-ar-TIK-yuh-lit",
      roots: ["in", "articulus"],
      meaning: "unable to express oneself clearly, especially under strong feeling",
      example: "He was so overwhelmed at seeing his name on the list that he became [inarticulate].",
    },
    {
      word: "garrulous",
      say: "GAIR-uh-lus",
      roots: ["garrio"],
      meaning: "talking on and on, mostly about small things",
      example: "A [garrulous] co-passenger told me about all his cousins between Sambalpur and Cuttack.",
    },
    {
      word: "banal",
      say: "buh-NAHL or BAY-nul",
      roots: ["ban"],
      meaning: "dull because it has been said or done too often",
      example: "The speech was full of [banal] lines about youth being the future.",
    },
    {
      word: "verbose",
      say: "ver-BOHS",
      roots: ["verbum"],
      meaning: "using more words than are needed",
      example: "My first cover letter was so [verbose] that the actual point appeared on page two.",
    },
    {
      word: "voluble",
      say: "VOL-yuh-bul",
      roots: ["volvo"],
      meaning: "speaking quickly, easily and at length",
      example: "Ask her about old Hindi film songs and the shy girl turns [voluble].",
    },
    {
      word: "cogent",
      say: "KOH-junt",
      roots: ["cogo"],
      meaning: "clear, logical and convincing",
      example: "She made such a [cogent] case for a later deadline that the professor agreed.",
    },
    {
      word: "loquacious",
      say: "loh-KWAY-shus",
      roots: ["loquor"],
      meaning: "very talkative; fond of talking",
      example: "The [loquacious] barber had covered cricket, prices and politics before my haircut was half done.",
    },
  ],

  // Each lesson: a story, the words it teaches, one check question.
  lessons: [
    {
      heading: "Few words, or hardly any",
      words: ["taciturn", "laconic"],
      text: [
        "Taceo is Latin for to be silent. A taciturn (TAS-uh-turn) person is quiet by habit and temperament. The noun is taciturnity.",
        "You probably know one: the uncle who sits through an entire wedding lunch, says \"hmm\" twice and leaves. Being quiet for one evening because you are tired does not make you taciturn. The word describes how someone usually is.",
        "Laconia was the region around Sparta in ancient Greece, whose people were famous for not wasting words. Laconic (luh-KON-ik) means brief and to the point. The nouns are laconicism and laconism.",
        "You write three paragraphs asking whether your friend can lend you notes, attend the fest and share a cab. She replies, \"Yes. No. Maybe.\" Beautifully laconic.",
        "Easy to confuse: taciturn is about disliking talk, while laconic is about how few words are used. A laconic remark can be witty and friendly. A taciturn person may seem cold, even when he is only shy.",
      ],
      question: "Asked how the long trek went, Ravi says only, \"Uphill.\" His reply is…",
      options: ["laconic", "verbose", "garrulous"], // the first one is correct
      why: "One word, and it says plenty.",
    },
    {
      heading: "Stuck for words, or never stopping",
      words: ["inarticulate", "garrulous"],
      text: [
        "Articulus means a joint. To articulate is to join sounds and words smoothly, so someone inarticulate (in-ar-TIK-yuh-lit) can't get them to join up. In- means not. The noun is inarticulateness.",
        "Anger, grief, joy or stage fright can do it. You rehearse a perfect complaint, reach the counter and manage, \"The thing… you people… yesterday!\"",
        "The opposite, articulate, is high praise: an articulate person puts ideas into words clearly.",
        "Garrio is to chatter. Garrulous (GAIR-uh-lus) means talking and talking, usually about unimportant things. The noun is garrulity (guh-ROO-luh-tee) or garrulousness.",
        "Think of the shopkeeper who, while wrapping one bar of soap, tells you about his knee, his nephew's job and the rain in 1999.",
        "Easy to confuse: inarticulate does not mean having nothing to say. Often there is too much to say. And garrulous is mildly critical, so don't use it as a compliment.",
      ],
      question: "Furious at the unfair marks, she can only splutter half-sentences. For the moment she is…",
      options: ["inarticulate", "laconic", "cogent"], // the first one is correct
      why: "Her words will not join together.",
    },
    {
      heading: "Stale, and too long",
      words: ["banal", "verbose"],
      text: [
        "A ban in Old French was a lord's public order. Things such as the village oven, which everyone had to use under that order, were called banal. From \"common to all\" the word slid to \"ordinary and stale\".",
        "Banal (buh-NAHL or BAY-nul) talk has nothing fresh in it. The noun is banality (buh-NAL-uh-tee). \"Everything happens for a reason\", said for the tenth time, is a banality.",
        "Verbum means word, as in verb and verbal. Verbose (ver-BOHS) means wordy. The noun is verbosity (ver-BOS-uh-tee) or verboseness.",
        "\"I am writing this to inform you that, owing to the fact that I am unwell, I will not be in a position to attend\" is verbose. \"I am ill and can't come\" does the job.",
        "Easy to confuse: banal is about tired ideas, verbose about too many words. A very short remark can be banal. A long, verbose answer might even contain a fresh idea, buried somewhere. And banal has nothing to do with banning things today.",
      ],
      question: "A student writes eighty words to say what eight would cover. The answer is…",
      options: ["verbose", "laconic", "taciturn"], // the first one is correct
      why: "Verbum, word: far too many of them.",
    },
    {
      heading: "Flowing, convincing, chatty",
      words: ["voluble", "cogent", "loquacious"],
      text: [
        "Volvo (nothing to do with the bus) is Latin for I roll. Voluble (VOL-yuh-bul) speech rolls out smoothly and fast. The noun is volubility. Revolve and evolve share the root.",
        "Cogo means to drive together or force. A cogent (KOH-junt) argument pushes you towards agreement by the strength of its reasons. The noun is cogency (KOH-jun-see). A cogent answer in an interview has a point, a reason and an example, in that order.",
        "Loquor is to speak. Loquacious (loh-KWAY-shus) means fond of talking a lot. The noun is loquacity (loh-KWAS-uh-tee) or loquaciousness.",
        "Put them side by side. The loquacious person likes to talk. The voluble one talks fast and fluently. The garrulous one rambles about trifles. The verbose one pads. And the cogent one convinces you, whether in five sentences or fifty.",
        "Remember vociferous, from the last chapter? That is the loud and insistent talker, so it belongs to this family of speakers too.",
        "Easy to confuse: voluble sounds like valuable, and also like volume, but it is about flow, not worth or loudness. Cogent is not the same as urgent.",
      ],
      question: "Her argument is so logical and well supported that even her opponents nod. It is…",
      options: ["cogent", "banal", "inarticulate"], // the first one is correct
      why: "It drives you towards agreement.",
    },
  ],

  // Yes / No practice: ["question", correct answer, "reason"]
  yesNo: [
    ["Does a taciturn guest keep the whole table chatting?", false, "Taceo means to be silent."],
    ["Can a laconic reply carry a lot of meaning?", true, "It is brief and packed."],
    ["Is \"Done.\" a laconic answer?", true, "One word does the work."],
    ["Can strong emotion leave a person inarticulate?", true, "The words stop joining up."],
    ["Does a garrulous man usually stick to important matters?", false, "He chatters about small things."],
    ["Is a banal greeting card message original?", false, "Banal means stale."],
    ["Would an editor probably shorten a verbose paragraph?", true, "It has more words than it needs."],
    ["Does a voluble speaker struggle to find each word?", false, "The words roll out easily."],
    ["Is a cogent reason easy to brush aside?", false, "It is convincing."],
    ["Does a loquacious person enjoy talking?", true, "Loquor means to speak."],
    ["Are taciturn and loquacious opposites?", true, "One avoids talk and the other loves it."],
    ["Is verbose a compliment on someone's writing?", false, "It means wordy."],
    ["Does verbose come from the Latin for \"word\"?", true, "Verbum."],
    ["Do voluble and revolve share a root?", true, "Both come from volvo, to roll."],
  ],
});
