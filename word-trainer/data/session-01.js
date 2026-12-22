/* Session 1. Everything for this session is in this one file. */
addSession(1, {
  title: "Ten kinds of people",
  intro: "You already know these people. Today you get the exact word for each one. Read a page, answer its check, move on. About 20 minutes.",

  // New roots: "root": ["meaning", "language"]
  roots: {
    "ego": ["I, self", "Latin"],
    "alter": ["other", "Latin"],
    "intro": ["inside", "Latin"],
    "verto": ["to turn", "Latin"],
    "extro": ["outside", "Latin"],
    "ambi": ["both", "Latin"],
    "misein": ["to hate", "Greek"],
    "anthropos": ["humankind", "Greek"],
    "gyne": ["woman", "Greek"],
    "gamos": ["marriage", "Greek"],
    "asketes": ["monk, hermit", "Greek"],
  },

  // [brackets] mark the word inside its example sentence.
  words: [
    {
      word: "egoist",
      say: "EE-goh-ist",
      roots: ["ego"],
      meaning: "a person who puts their own interest first",
      example: "Ever the [egoist], he asked what was in it for him before agreeing to help.",
    },
    {
      word: "egotist",
      say: "EE-goh-tist",
      roots: ["ego"],
      meaning: "a person who keeps talking about how great they are",
      example: "The [egotist] turned every conversation back to his own achievements.",
    },
    {
      word: "altruist",
      say: "AL-troo-ist",
      roots: ["alter"],
      meaning: "a person who puts others' welfare ahead of their own",
      example: "An [altruist] at heart, she spent her bonus on a stranger's hospital bill.",
    },
    {
      word: "introvert",
      say: "IN-truh-vurt",
      roots: ["intro", "verto"],
      meaning: "a person whose attention turns mostly inward",
      example: "As an [introvert], Ravi recharges with a quiet evening alone.",
    },
    {
      word: "extrovert",
      say: "EKS-truh-vurt",
      roots: ["extro", "verto"],
      meaning: "a person whose attention turns mostly outward, to people and action",
      example: "The office [extrovert] knew everyone by name within a week.",
    },
    {
      word: "ambivert",
      say: "AM-bi-vurt",
      roots: ["ambi", "verto"],
      meaning: "a person who is partly introvert and partly extrovert",
      example: "An [ambivert] can enjoy the party and also enjoy leaving it.",
    },
    {
      word: "misanthrope",
      say: "MIS-un-throhp",
      roots: ["misein", "anthropos"],
      meaning: "a person who hates or distrusts people in general",
      example: "After years of betrayal, the old [misanthrope] trusted only his dog.",
    },
    {
      word: "misogynist",
      say: "mi-SOJ-uh-nist",
      roots: ["misein", "gyne"],
      meaning: "a person who hates or looks down on women",
      example: "His remarks about female colleagues showed him to be a [misogynist].",
    },
    {
      word: "misogamist",
      say: "mi-SOG-uh-mist",
      roots: ["misein", "gamos"],
      meaning: "a person who hates marriage",
      example: "A confirmed [misogamist], she called every wedding invitation a warning.",
    },
    {
      word: "ascetic",
      say: "uh-SET-ik",
      roots: ["asketes"],
      meaning: "a person who lives very simply and denies themselves comforts",
      example: "He lived like an [ascetic]: one mat, one meal, no phone.",
    },
  ],

  // Each lesson: a story, the words it teaches, one check question.
  lessons: [
    {
      heading: "The one who wants, and the one who boasts",
      words: ["egoist", "egotist"],
      text: [
        "Picture a group splitting a restaurant bill. One friend quietly works out how to pay the least. He is not loud about it. He simply asks, of every situation, \"What do I get?\" That is an egoist.",
        "Now another friend. She has not touched the bill, because she is still describing her promotion, her new phone and how everyone at work depends on her. That is an egotist.",
        "Both words start with ego, the Latin word for \"I\". The difference: an egoist acts for self, an egotist talks about self. A memory hook: the extra t in egotist is for talk. One person can be both, but they need not be. A very polite, silent person can still be a thorough egoist.",
        "Try it on people you know, silently. The colleague who always forwards praise to himself but forwards blame to the team is showing egoism. The one who tells you, unasked, how late he stayed to earn that praise is showing egotism.",
        "The trap: in everyday speech people use the two as if they were one word. Keep them apart and you will sound more precise than most.",
      ],
      question: "Arjun never brags, but he takes the best seat, the biggest slice and the easiest task every time. He is mainly an…",
      options: ["egoist", "egotist"], // the first one is correct
      why: "He acts in his own interest without talking about himself.",
    },
    {
      heading: "The one who puts others first",
      words: ["altruist"],
      text: [
        "A woman misses her train to help a stranger find a lost child, and does not mention it to anyone afterwards. The word for her is altruist.",
        "It comes from alter, Latin for \"other\". Set it beside egoist and you have a pair of opposites: one asks \"what about me?\", the other \"what about them?\"",
        "Altruism is not the same as politeness. It costs the person something: time, money or comfort.",
        "You will meet this word in obituaries, in award citations and in arguments about whether anyone is ever truly selfless. That argument is old, and you do not have to settle it to use the word well.",
        "The trap: a generous person is not automatically an altruist. Generosity can enjoy being seen. Altruism is about whose good comes first.",
      ],
      question: "Which act is altruistic?",
      options: ["Giving up your weekend to nurse a sick neighbour", "Holding a door because your boss is watching"], // the first one is correct
      why: "The first costs you something and helps someone else. The second is mostly for yourself.",
    },
    {
      heading: "Which way does your attention turn?",
      words: ["introvert", "extrovert", "ambivert"],
      text: [
        "After a long wedding, one cousin wants a dark, silent room. She enjoyed it, but people used up her energy and solitude restores it. She is an introvert. Her attention turns inward.",
        "Another cousin wants an after-party. Company charges him up, and a quiet evening feels flat. He is an extrovert. His attention turns outward.",
        "Most of us are somewhere between: lively on Friday, hiding on Saturday. That is an ambivert.",
        "All three share the Latin verto, \"to turn\". Intro means inward, extro outward, ambi both. Note that introvert does not mean shy or unkind. It describes where energy and attention go.",
        "A simple test is to ask what you do after a hard week. If you reach for quiet, you lean introvert. If you reach for company, you lean extrovert. If it depends on the week, welcome to the large middle.",
        "The trap: introverts can give fine speeches and extroverts can love books. These words describe a pull, not a cage.",
      ],
      question: "Neha loves leading a workshop, then needs two silent hours, and is equally happy either way. She is best called an…",
      options: ["ambivert", "introvert", "extrovert"], // the first one is correct
      why: "She draws on both directions.",
    },
    {
      heading: "Three things a person can hate",
      words: ["misanthrope", "misogynist", "misogamist"],
      text: [
        "The Greek misein means \"to hate\". Learn that once and three words open at once.",
        "A misanthrope has given up on the whole human race (anthropos, humankind). Think of the man who moves to a hill so he never has to speak to anyone and is glad of it.",
        "A misogynist hates or looks down on women (gyne, woman). This one shows in how someone talks to, interrupts or dismisses women.",
        "A misogamist hates marriage (gamos, marriage). Not someone who has simply not married: someone who is against the thing itself. Watch the spelling, because only one syllable separates misogynist from misogamist.",
        "These are strong words. Calling someone a misanthrope because he skipped one party is unfair; the word is for a settled attitude. The same goes for the other two.",
        "The trap: misogynist and misogamist look alike on the page. Gyne as in gynecologist is women. Gamos as in monogamy is marriage.",
      ],
      question: "A man says weddings are a trap and nobody should ever marry, though he is warm with friends of every gender. He is a…",
      options: ["misogamist", "misogynist", "misanthrope"], // the first one is correct
      why: "His target is marriage, not women or humanity.",
    },
    {
      heading: "Living with less, on purpose",
      words: ["ascetic"],
      text: [
        "Some people choose a thin mattress, plain food and no entertainment, not because they are poor but because they think self-denial sharpens the mind or spirit. Such a person is an ascetic.",
        "The Greek root asketes meant a monk or hermit, and the picture still fits. The key is choice: someone who has no money for comforts is not an ascetic.",
        "The word also works as an adjective: an ascetic diet, an ascetic room.",
        "Monks, some athletes before a big event, and the writer who locks herself in a bare room to finish a book may all be described this way.",
        "The trap: ascetic sounds like aesthetic, which is about beauty. They often point in opposite directions.",
      ],
      question: "Who is living like an ascetic?",
      options: ["A rich banker who sleeps on the floor by choice", "A student skipping dinner because her money ran out"], // the first one is correct
      why: "Asceticism is chosen self-denial.",
    },
  ],

  // Yes / No practice: ["question", correct answer, "reason"]
  yesNo: [
    ["Would an egotist be likely to interrupt your story with a better one of their own?", true, "Egotists keep steering talk back to themselves."],
    ["Does an altruist expect payment for helping?", false, "Altruism is unselfish."],
    ["Does an introvert necessarily dislike people?", false, "It is about where energy goes, not about liking."],
    ["Would a misanthrope enjoy a crowded festival?", false, "A misanthrope distrusts or hates people."],
    ["Is every unmarried person a misogamist?", false, "A misogamist is against marriage itself."],
    ["Would an ascetic turn down a luxury holiday?", true, "Ascetics deny themselves comforts."],
  ],
});
