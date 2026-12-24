/* Session 32. Everything for this session is in this one file. */
addSession(32, {
  title: "Words of high praise",
  intro: "After a run of crimes, manias and unpleasant people, a kinder chapter: adjectives you would be happy to hear about yourself. About 45 minutes; you can stop after any lesson and resume.",

  // New roots: "root": ["meaning", "language"]
  roots: {
    "vivo": ["to live", "Latin"],
    "fatigo": ["to tire out", "Latin"],
    "ingenuus": ["freeborn, frank", "Latin"],
    "specto": ["to look", "Latin"],
    "stoa": ["a porch", "Greek"],
    "trepido": ["to tremble", "Latin"],
    "scintilla": ["a spark", "Latin"],
    "urbs": ["city", "Latin"],
  },

  // [brackets] mark the word inside its example sentence.
  words: [
    { word: "convivial", say: "kun-VIV-ee-ul", roots: ["con", "vivo"],
      meaning: "cheerful, friendly and fond of good company",
      example: "The mess was unusually [convivial] on the night before the holidays." },
    { word: "indefatigable", say: "in-duh-FAT-uh-guh-bul", roots: ["in", "fatigo"],
      meaning: "never seeming to get tired",
      example: "Our [indefatigable] fest coordinator was still on her feet at four in the morning." },
    { word: "ingenuous", say: "in-JEN-yoo-us", roots: ["ingenuus"],
      meaning: "frank, innocent and without any pretence",
      example: "With an [ingenuous] smile, the child told the guests that we had hidden the good sweets." },
    { word: "perspicacious", say: "pur-spi-KAY-shus", roots: ["per", "specto"],
      meaning: "quick to see and understand what others miss",
      example: "A [perspicacious] teacher noticed that the loudest boy in class was also the loneliest." },
    { word: "versatile", say: "VUR-suh-tul", roots: ["verto"],
      meaning: "able to do many different things well",
      example: "She is so [versatile] that she codes, sings and fixes the hostel geyser." },
    { word: "stoical", say: "STOH-i-kul", roots: ["stoa"],
      meaning: "bearing pain or trouble without complaint",
      example: "He stayed [stoical] through two injections and one very long queue." },
    { word: "intrepid", say: "in-TREP-id", roots: ["in", "trepido"],
      meaning: "fearless and bold",
      example: "An [intrepid] volunteer went in to remove the snake from the library." },
    { word: "scintillating", say: "SIN-tuh-lay-ting", roots: ["scintilla"],
      meaning: "sparkling with wit and cleverness",
      example: "His [scintillating] stories kept us at the tea stall long after the cups were empty." },
    { word: "urbane", say: "ur-BAYN", roots: ["urbs"],
      meaning: "polished, courteous and at ease in any company",
      example: "The [urbane] host steered two quarrelling guests onto the subject of mangoes." },
  ],

  // Each lesson: a story, the words it teaches, one check question.
  lessons: [
    {
      heading: "Full of life",
      words: ["convivial", "indefatigable"],
      text: [
        "Vivo is Latin for to live, and con- is together. Convivial (kun-VIV-ee-ul) is living it up together: the word grew from the Latin for a feast.",
        "A convivial person is the one who says \"Chai?\" before you have sat down, and by evening has turned two visitors into a party with pakoras.",
        "Fatigo is to tire out, which gives you fatigue. In- means not, and -able means able to be. So indefatigable (in-duh-FAT-uh-guh-bul) is literally \"not able to be tired out\".",
        "Think of an aunt at a wedding: up before the priest, supervising the caterer, dancing at night and asking who wants to go shopping tomorrow.",
        "Easy to confuse: convivial is about enjoying company, not merely being polite. And indefatigable praises staying power. It does not mean the person cannot feel tired, only that it never seems to stop them.",
      ],
      question: "She campaigns door to door all day and is still full of energy at night. She is…",
      options: ["indefatigable", "ingenuous", "stoical"], // the first one is correct
      why: "Nothing seems to tire her.",
    },
    {
      heading: "Open and sharp",
      words: ["ingenuous", "perspicacious"],
      text: [
        "Ingenuus in Latin meant freeborn, and from there frank and honest, as a free person could afford to be. Ingenuous (in-JEN-yoo-us) describes someone open, simple and without trickery, much like a child.",
        "Ask an ingenuous friend whether your haircut looks good, and you will get the truth, delivered with real affection and no padding at all.",
        "Specto is to look, and per- is through. A perspicacious (pur-spi-KAY-shus) person looks through things: the excuse, the sales pitch, the brave face.",
        "Your mother hears one \"Haan, all fine\" on the phone and asks what went wrong. That is perspicacity at work.",
        "Easy to confuse: ingenuous is frank, while ingenious is clever and inventive. One letter or two can turn praise for honesty into praise for a gadget. And ingenuous is kinder than gullible, which means easily fooled.",
      ],
      question: "He sees at once the real motive behind a very generous-looking offer. He is…",
      options: ["perspicacious", "ingenuous", "convivial"], // the first one is correct
      why: "He looks through things.",
    },
    {
      heading: "Many talents, few complaints",
      words: ["versatile", "stoical"],
      text: [
        "Verto, to turn, is an old friend. A versatile (VUR-suh-tul) person can turn to one thing after another and do each well. An object can be versatile too: a gamchha is towel, scarf, sun cover and shopping bag.",
        "A stoa is a porch. The philosopher Zeno taught from one in Athens, and his followers were called Stoics. They aimed not to be ruled by joy or grief.",
        "So stoical (STOH-i-kul) means enduring hardship without complaining. Think of a grandfather with aching knees who climbs the temple steps and remarks only on the view.",
        "Remember magnanimous, the big-hearted forgiver? It belongs in this company of praise too.",
        "Easy to confuse: stoical is not the same as feeling nothing. It is about how one bears the feeling. Nor is silence always best; asking for help when you are in pain is sensible.",
      ],
      question: "The same actor is excellent in comedy, tragedy and villain's roles. He is…",
      options: ["versatile", "stoical", "urbane"], // the first one is correct
      why: "He can turn to anything.",
    },
    {
      heading: "Courage, sparkle and polish",
      words: ["intrepid", "scintillating", "urbane"],
      text: [
        "Trepido is to tremble. With in-, not, you get intrepid (in-TREP-id): not trembling. It suits explorers, reporters, rescuers and whoever volunteers to tell the landlord about the leak.",
        "Scintilla is a spark. Scintillating (SIN-tuh-lay-ting) talk throws off sparks of wit. After an evening of it you go home repeating the best lines.",
        "Urbs is city. Urbane (ur-BAYN) means smooth, courteous and socially at ease, qualities once thought to come from city life. The urbane guest knows what to say to the chief guest and to the man serving water, and is polite to both.",
        "Easy to confuse: urban is about cities, as in urban transport; urbane is about polished manners, and a villager can be perfectly urbane. Intrepid is not reckless: it speaks of courage, not of foolishness.",
      ],
      question: "He is gracious, tactful and comfortable in any gathering. He is…",
      options: ["urbane", "intrepid", "indefatigable"], // the first one is correct
      why: "Polished manners.",
    },
  ],

  // Yes / No practice: ["question", correct answer, "reason"]
  yesNo: [
    ["Would a convivial person avoid every get-together?", false, "He loves good company."],
    ["Does an indefatigable worker give up after an hour?", false, "She hardly seems to tire."],
    ["Is an ingenuous person scheming?", false, "He is frank and simple."],
    ["Is ingenious the same word as ingenuous?", false, "Ingenious means inventive."],
    ["Is a perspicacious person hard to fool?", true, "She sees through things."],
    ["Can one tool with many uses be called versatile?", true, "It turns to many jobs."],
    ["Does a stoical patient complain at every step?", false, "He bears it quietly."],
    ["Does stoical come from a Greek word for porch?", true, "Stoa."],
    ["Would an intrepid trekker be easily frightened?", false, "Intrepid means fearless."],
    ["Is scintillating conversation dull?", false, "It sparkles."],
    ["Is urbane a compliment?", true, "It praises polish and courtesy."],
    ["Does convivial come from a Latin word about living?", true, "Vivo, to live."],
    ["Do perspicacious people look closely at things?", true, "Specto, to look."],
    ["Is a magnanimous person likely to nurse a grudge?", false, "A big heart forgives."],
  ],
});
