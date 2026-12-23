/* Session 12. Everything for this session is in this one file. */
addSession(12, {
  title: "The sciences and their word families",
  intro: "Last time you met the scientists. Now learn what they study, plus a lot of star, earth and life words. This is a long one, about an hour; you can stop after any lesson and resume.",

  // New roots: "root": ["meaning", "language"]
  roots: {
    "nautes": ["sailor", "Greek"],
    "naus": ["ship", "Greek"],
    "kosmos": ["universe", "Greek"],
    "physis": ["nature", "Greek"],
    "dis": ["against", "Latin"],
    "autos": ["self", "Greek"],
  },

  // [brackets] mark the word inside its example sentence.
  words: [
    {
      word: "anthropology",
      say: "an-thruh-POL-uh-jee",
      roots: ["anthropos", "logos"],
      meaning: "the study of how human beings and their cultures have developed",
      example: "Her [anthropology] project compared harvest songs from two districts.",
    },
    {
      word: "astronomy",
      say: "uh-STRON-uh-mee",
      roots: ["astron", "nomos"],
      meaning: "the scientific study of stars, planets and space",
      example: "One night with his uncle's binoculars got Aman hooked on [astronomy].",
    },
    {
      word: "astrology",
      say: "uh-STROL-uh-jee",
      roots: ["astron", "logos"],
      meaning: "the belief that the positions of stars and planets influence human lives",
      example: "Nani reads the weekly [astrology] column before anything else in the paper.",
    },
    {
      word: "astronaut",
      say: "AS-truh-not",
      roots: ["astron", "nautes"],
      meaning: "a person trained to travel into space",
      example: "Every child in the class drew an [astronaut] floating beside a rocket.",
    },
    {
      word: "cosmonaut",
      say: "KOZ-muh-not",
      roots: ["kosmos", "nautes"],
      meaning: "an astronaut of the Russian, or earlier Soviet, space programme",
      example: "The museum displayed the suit worn by a Soviet [cosmonaut].",
    },
    {
      word: "nautical",
      say: "NOT-i-kul",
      roots: ["nautes", "naus"],
      meaning: "to do with sailors, ships or sailing",
      example: "The café by the harbour had a [nautical] theme, with ropes and anchors on the walls.",
    },
    {
      word: "aster",
      say: "AS-ter",
      roots: ["astron"],
      meaning: "a flower with petals spreading out like a star",
      example: "She tucked a purple [aster] into the little vase.",
    },
    {
      word: "asterisk",
      say: "AS-tuh-risk",
      roots: ["astron"],
      meaning: "the star-shaped mark (*), often pointing to a note",
      example: "The offer said \"free delivery\" with a tiny [asterisk] next to it.",
    },
    {
      word: "astrophysics",
      say: "as-troh-FIZ-iks",
      roots: ["astron", "physis"],
      meaning: "the branch of physics that studies the nature of stars and other bodies in space",
      example: "He wants to study [astrophysics] to learn what goes on inside a star.",
    },
    {
      word: "disaster",
      say: "di-ZAS-ter",
      roots: ["dis", "astron"],
      meaning: "a sudden event that causes great damage or loss; a complete failure",
      example: "The dinner was a [disaster]: the gas ran out and the guests came early.",
    },
    {
      word: "autonomy",
      say: "aw-TON-uh-mee",
      roots: ["autos", "nomos"],
      meaning: "self-government; the freedom to make your own decisions",
      example: "The new manager gave the team more [autonomy] over its work.",
    },
    {
      word: "metronome",
      say: "MET-ruh-nohm",
      roots: ["metron", "nomos"],
      meaning: "a device that ticks at a steady rate to keep time in music",
      example: "The music teacher set the [metronome] going and told us to stop rushing.",
    },
    {
      word: "geology",
      say: "jee-OL-uh-jee",
      roots: ["ge", "logos"],
      meaning: "the study of the earth's rocks, structure and history",
      example: "A trek in the hills made her curious about [geology].",
    },
    {
      word: "geometry",
      say: "jee-OM-uh-tree",
      roots: ["ge", "metron"],
      meaning: "the branch of mathematics dealing with points, lines, angles, shapes and solids",
      example: "I lost my compass the morning of the [geometry] exam.",
    },
    {
      word: "geography",
      say: "jee-OG-ruh-fee",
      roots: ["ge", "graphein"],
      meaning: "the study and description of the earth's surface, places and people",
      example: "Our [geography] teacher made us mark every major river on a blank map.",
    },
    {
      word: "biology",
      say: "by-OL-uh-jee",
      roots: ["bios", "logos"],
      meaning: "the science of living things",
      example: "In [biology] class we grew moong sprouts and measured them daily.",
    },
    {
      word: "autobiography",
      say: "aw-toh-by-OG-ruh-fee",
      roots: ["autos", "bios", "graphein"],
      meaning: "an account of one's own life, written by oneself",
      example: "In his [autobiography], Gandhi writes frankly about his own mistakes.",
    },
    {
      word: "biopsy",
      say: "BY-op-see",
      roots: ["bios", "opsis"],
      meaning: "the examination of a small piece of living tissue, usually under a microscope",
      example: "The doctor advised a [biopsy] of the lump to find out what it was.",
    },
    {
      word: "autopsy",
      say: "AW-top-see",
      roots: ["autos", "opsis"],
      meaning: "the medical examination of a dead body to find the cause of death",
      example: "The [autopsy] showed that the man had died of heart failure.",
    },
    {
      word: "botany",
      say: "BOT-uh-nee",
      roots: ["botane"],
      meaning: "the science of plants",
      example: "She took up [botany] because she could name every tree on her street.",
    },
    {
      word: "zoology",
      say: "zoh-OL-uh-jee",
      roots: ["zoion", "logos"],
      meaning: "the science of animals",
      example: "His [zoology] field trip was mostly about watching birds at a lake.",
    },
    {
      word: "zodiac",
      say: "ZOH-dee-ak",
      roots: ["zoion"],
      meaning: "a circular chart of the sky divided into twelve signs, used in astrology",
      example: "The wall painting showed all twelve signs of the [zodiac].",
    },
  ],

  // Each lesson: a story, the words it teaches, one check question.
  lessons: [
    {
      heading: "Humans, stars and horoscopes",
      words: ["anthropology", "astronomy", "astrology"],
      text: [
        "You have met the experts. Now meet their subjects and all the words that travel with them. Anthropos (humankind) with logos (study) gives anthropology. The describing word is anthropological (an-thruh-puh-LOJ-i-kul), as in \"an anthropological survey\".",
        "Astron is star, nomos is order. Astronomy studies the order of the heavens. The describing word is astronomical (as-truh-NOM-i-kul). Because distances in space are so huge, we also use it for any enormous figure: \"The wedding bill was astronomical.\"",
        "Astron plus logos gives astrology, which tries to read the influence of the stars on our lives. The person is an astrologer (uh-STROL-uh-jer) and the describing word is astrological (as-truh-LOJ-i-kul).",
        "The trap: by roots, astrology looks like the \"study of stars\", yet the science is astronomy. Astrology is a popular belief, and scientific tests have not supported its predictions.",
      ],
      question: "An uncle matches two horoscopes before agreeing to a wedding. He is relying on…",
      options: ["astrology", "astronomy", "anthropology"], // the first one is correct
      why: "Reading the stars' influence on people's lives is astrology.",
    },
    {
      heading: "Sailors of sky and sea",
      words: ["astronaut", "cosmonaut", "nautical"],
      text: [
        "Nautes is Greek for sailor. Add astron and you get astronaut, a \"sailor among the stars\". Kosmos means the universe, so a cosmonaut is a \"sailor of the universe\", the word used for Russian space travellers.",
        "India's Rakesh Sharma flew on a Soviet mission in 1984, so you may see him called both a cosmonaut and an astronaut.",
        "Nautes comes from naus, ship. So nautical describes anything about ships and sailing, such as a nautical mile. The same ship is hiding in nausea, which first meant seasickness. Anyone who has felt queasy on a ferry will understand.",
        "Easy to confuse: astronomer and astronaut. The astronomer studies space, mostly from here on earth. The astronaut actually goes there.",
      ],
      question: "A sea captain's map, compass and talk of tides all belong to the … world.",
      options: ["nautical", "astronomical", "anthropological"], // the first one is correct
      why: "Nautical is to do with ships and sailing.",
    },
    {
      heading: "Stars in surprising places",
      words: ["aster", "asterisk", "astrophysics", "disaster"],
      text: [
        "Astron scatters stars all over English. An aster is a star-shaped flower. An asterisk is the little star (*) in print. Say the ending as \"risk\", not \"rix\": AS-tuh-risk. When an advertisement carries one, read the small print.",
        "Astrophysics joins the stars with physics, a word from the Greek physis, nature. It asks what stars are made of, how they shine and how they die.",
        "Disaster has dis, meaning against here, and astron. People once believed that misfortune struck when the stars were against you. The describing word is disastrous (di-ZAS-trus). Notice that it has no e in the middle: not \"disasterous\".",
        "Today we use it for a cyclone or a flood, and also for smaller things, like a haircut you regret.",
      ],
      question: "A footnote is often signalled in a book by an…",
      options: ["asterisk", "aster", "astronaut"], // the first one is correct
      why: "The asterisk is the mark; the aster is the flower.",
    },
    {
      heading: "Making your own rules, keeping your own time",
      words: ["autonomy", "metronome"],
      text: [
        "Autos means self, and nomos is law or order. Autonomy is self-rule. The describing word is autonomous (aw-TON-uh-mus). You may hear of autonomous colleges in India, which have more say over their own courses and exams.",
        "It works at home too. A young adult who earns and decides for herself is asking for autonomy, even if Papa calls it \"not listening\".",
        "A metronome joins metron, measure, with nomos. It ticks steadily and keeps a learner's playing in order. A tabla student may use a metronome app to hold the laya, the tempo.",
        "Easy to confuse: autonomy and automatic. An autonomous body governs itself. An automatic washing machine just runs on its own settings.",
      ],
      question: "A state board that may frame its own rules without outside control enjoys…",
      options: ["autonomy", "astronomy", "geometry"], // the first one is correct
      why: "Autos, self, plus nomos, law.",
    },
    {
      heading: "The earth: rocks, shapes and maps",
      words: ["geology", "geometry", "geography"],
      text: [
        "Ge means earth. Geology is the study of the earth's rocks and history, and the describing word is geological (jee-uh-LOJ-i-kul).",
        "Geometry is ge plus metron: \"earth measuring\". It began with measuring land. Now it is the angles, triangles and circles in your school geometry box. The expert is a geometrician (jee-uh-muh-TRISH-un) and the describing word is geometric (jee-uh-MET-rik), as in the geometric patterns of a rangoli.",
        "Geography is ge plus graphein: writing about the earth. The expert is a geographer (jee-OG-ruh-fer) and the describing word is geographical (jee-uh-GRAF-i-kul). You will also see geographic.",
        "Keep them apart like this: geology digs into it, geometry measures shapes, and geography describes places.",
      ],
      question: "Proving that the angles of a triangle add up to 180 degrees is part of…",
      options: ["geometry", "geology", "geography"], // the first one is correct
      why: "It is the mathematics of shapes, born from measuring land.",
    },
    {
      heading: "Life stories and looking closely",
      words: ["biology", "autobiography", "biopsy", "autopsy"],
      text: [
        "Bios is life. Biology is the science of life, and the describing word is biological (by-uh-LOJ-i-kul).",
        "You met biography last time. The writer is a biographer (by-OG-ruh-fer) and the describing word is biographical (by-uh-GRAF-i-kul). Put autos, self, in front and you get autobiography. Its writer is an autobiographer (aw-toh-by-OG-ruh-fer), and the describing word is autobiographical (aw-toh-by-uh-GRAF-i-kul).",
        "Opsis is sight, which you know from optometrist. A biopsy is a look at living tissue: a tiny sample is taken and checked, often to see whether it is cancer. Hearing the word can be frightening, but many biopsy results show nothing harmful.",
        "An autopsy, \"seeing for oneself\", is done after death to learn what caused it. In India you will more often hear \"post-mortem\".",
        "The trap: biopsy and autopsy sound alike. Bio is life, so a biopsy is done with tissue from a living person, while an autopsy is on a body.",
      ],
      question: "Meera writes the story of her own childhood and career. It is her…",
      options: ["autobiography", "biopsy", "biology"], // the first one is correct
      why: "Autos, self, plus bios, life, plus graphein, writing.",
    },
    {
      heading: "Plants, animals and a circle of signs",
      words: ["botany", "zoology", "zodiac"],
      text: [
        "Botane is plant. The science is botany, and the describing word is botanical (buh-TAN-i-kul), as in a botanical garden.",
        "Zoion is animal. The science is zoology (zoh-OL-uh-jee), and the describing word is zoological (zoh-uh-LOJ-i-kul). Odisha's Nandankanan is a zoological park.",
        "The zodiac takes its name from the same root, because many of its signs are animals: the ram (Aries), the bull (Taurus), the crab (Cancer), the lion (Leo), the scorpion (Scorpio) and the fish (Pisces). Not every sign is an animal; Libra is a pair of scales.",
        "The describing word is zodiacal (zoh-DY-uh-kul). If you have heard someone ask \"What's your rashi?\", you have been in a zodiacal conversation.",
        "Easy to confuse: zoology is a science, and the zodiac belongs to astrology, even though both carry the animal root.",
      ],
      question: "A student who dissects flowers and presses leaves is probably studying…",
      options: ["botany", "zoology", "geology"], // the first one is correct
      why: "Botane means plant.",
    },
  ],

  // Yes / No practice: ["question", correct answer, "reason"]
  yesNo: [
    ["Would an anthropological study look at how a tribe builds its houses?", true, "Human cultures and customs are its subject."],
    ["Is a tiny sum of money called astronomical?", false, "Astronomical means enormously large."],
    ["Does astrology have the same scientific standing as astronomy?", false, "Astronomy is a science; astrology's predictions are not supported by tests."],
    ["Does an astronaut leave the earth to do the job?", true, "An astronaut travels into space."],
    ["Would a nautical chart help a sailor?", true, "Nautical is to do with ships and sailing."],
    ["Is an aster a punctuation mark?", false, "The aster is a flower; the mark is the asterisk."],
    ["Does the word disaster carry an old belief about the stars?", true, "Misfortune was blamed on unfriendly stars."],
    ["Is a puppet ruler a good example of autonomy?", false, "Someone else pulls the strings; autonomy is self-rule."],
    ["Might a singer use a metronome to stop speeding up?", true, "It gives a steady beat."],
    ["Is geometry mainly the study of rocks?", false, "That is geology; geometry deals with shapes."],
    ["Would a geographer care about where rivers flow?", true, "Geography describes the earth's surface."],
    ["Can you write someone else's autobiography as your own life story?", false, "An autobiography is about its writer."],
    ["Is a biopsy done to check tissue from a living person?", true, "Bios, life, plus opsis, sight."],
    ["Is an autopsy a treatment to cure a patient?", false, "It is an examination after death."],
    ["Does botany include the study of mosses?", true, "Mosses are plants."],
    ["Is every sign of the zodiac an animal?", false, "Libra, the scales, is one that is not."],
  ],
});
