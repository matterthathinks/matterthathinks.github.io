/* Session 11. Everything for this session is in this one file. */
addSession(11, {
  title: "Meet the scientists",
  intro: "Ten experts, from the one who studies stars to the one who counts the legs on a beetle. A new set begins here, about how we study the world. About 30 minutes; you can stop and resume.",

  // New roots: "root": ["meaning", "language"]
  roots: {
    "astron": ["star", "Greek"],
    "nomos": ["arrangement, law, order", "Greek"],
    "ge": ["earth", "Greek"],
    "botane": ["plant", "Greek"],
    "zoion": ["animal", "Greek"],
    "en": ["in", "Greek"],
    "tome": ["a cutting", "Greek"],
    "philein": ["to love", "Greek"],
    "sema": ["sign", "Greek"],
    "socius": ["companion", "Latin"],
  },

  // [brackets] mark the word inside its example sentence.
  words: [
    {
      word: "anthropologist",
      say: "an-thruh-POL-uh-jist",
      roots: ["anthropos", "logos"],
      meaning: "a scientist who studies how human beings and their cultures have developed",
      example: "An [anthropologist] spent a year in the village learning how its festivals had changed.",
    },
    {
      word: "astronomer",
      say: "uh-STRON-uh-mer",
      roots: ["astron", "nomos"],
      meaning: "a scientist who studies stars, planets and everything else in space",
      example: "The [astronomer] explained why the moon turns reddish during a total eclipse.",
    },
    {
      word: "geologist",
      say: "jee-OL-uh-jist",
      roots: ["ge", "logos"],
      meaning: "a scientist who studies what the earth is made of and how it was formed",
      example: "A [geologist] checked the rocks on the hillside before the road was widened.",
    },
    {
      word: "biologist",
      say: "by-OL-uh-jist",
      roots: ["bios", "logos"],
      meaning: "a scientist who studies living things",
      example: "The [biologist] showed the class an amoeba moving under the microscope.",
    },
    {
      word: "botanist",
      say: "BOT-uh-nist",
      roots: ["botane"],
      meaning: "a scientist who studies plants",
      example: "We sent a picture of the strange flower to a [botanist].",
    },
    {
      word: "zoologist",
      say: "zoh-OL-uh-jist",
      roots: ["zoion", "logos"],
      meaning: "a scientist who studies animals",
      example: "The [zoologist] has been following the same herd of elephants for three years.",
    },
    {
      word: "entomologist",
      say: "en-tuh-MOL-uh-jist",
      roots: ["en", "tome", "logos"],
      meaning: "a scientist who studies insects",
      example: "When pests attacked the cotton crop, the farmers called in an [entomologist].",
    },
    {
      word: "philologist",
      say: "fuh-LOL-uh-jist",
      roots: ["philein", "logos"],
      meaning: "a scholar of language, especially of how languages have changed over time",
      example: "The [philologist] traced how one word for mother travelled across several languages.",
    },
    {
      word: "semanticist",
      say: "suh-MAN-tuh-sist",
      roots: ["sema"],
      meaning: "a specialist in what words mean and what those meanings do to their hearers",
      example: "A [semanticist] might ask why \"pre-owned\" sounds nicer than \"used\".",
    },
    {
      word: "sociologist",
      say: "soh-see-OL-uh-jist",
      roots: ["socius", "logos"],
      meaning: "a scientist who studies how people live together in groups and societies",
      example: "The [sociologist] asked why so many young people in the town move to big cities.",
    },
  ],

  // Each lesson: a story, the words it teaches, one check question.
  lessons: [
    {
      heading: "People below, stars above",
      words: ["anthropologist", "astronomer"],
      text: [
        "Anthropos is humankind, a root you met long ago in misanthrope. With logos, study, it gives us the anthropologist, who asks how humans came to be the way we are: our bodies, tools, customs and beliefs. The field is anthropology.",
        "Why does one community exchange coconuts at a wedding and another exchange rings? That is the kind of question an anthropologist enjoys.",
        "Astron is star and nomos is arrangement or law. The astronomer studies how the heavens are arranged: planets, stars, galaxies. The field is astronomy.",
        "Easy to confuse: astronomer and astrologer. Both have astron. The astronomer is a scientist who observes and measures. The astrologer reads the influence of stars on your life, the person some families consult before fixing a wedding date. Astrology is not supported by scientific evidence.",
        "Also, an anthropologist is not the same as an archaeologist, who studies the past mainly through what has been dug up, like pots, walls and coins.",
      ],
      question: "She uses a large telescope to measure how far away a galaxy is. She is an…",
      options: ["astronomer", "anthropologist", "entomologist"], // the first one is correct
      why: "Astron means star; the heavens are her field.",
    },
    {
      heading: "The ground and the living",
      words: ["geologist", "biologist"],
      text: [
        "Ge, which appears as geo- in English, means earth. A geologist studies the earth itself: rocks, mountains, soil, oil, groundwater and earthquakes. The field is geology.",
        "If your uncle wants to dig a borewell and someone has to judge where water may lie under all that rock, a geologist is a good person to ask.",
        "Bios is life, the same root you saw in biography. A biologist studies living things, from a single cell to a whale. The field is biology, probably your old school friend with its diagrams of the heart.",
        "Easy to confuse: geology and geography. Geology looks at what the earth is made of and how it formed. Geography describes and maps its surface: rivers, climate, cities and where people live.",
      ],
      question: "Before a tunnel is cut through a mountain, someone must study the rock inside. You would ask a…",
      options: ["geologist", "biologist", "sociologist"], // the first one is correct
      why: "Ge, earth, plus logos, study.",
    },
    {
      heading: "Leaves, legs and six legs",
      words: ["botanist", "zoologist", "entomologist"],
      text: [
        "Biology has big branches. Botane is plant, so a botanist studies plants: the tulsi in the courtyard, the banyan at the bus stop, mosses, seaweeds and crops. The field is botany. Janaki Ammal is a well-known Indian botanist.",
        "Zoion is animal. A zoologist studies animals, and the field is zoology. Say it with both o's heard: zoh-OL-uh-jee. The zoo where you watched the tiger is short for \"zoological garden\", and that one is said in a single syllable.",
        "Now the insects. En means in and tome means a cutting. An insect's body looks \"cut into\" parts: head, thorax and abdomen. An entomologist studies them, and the field is entomology. Mosquitoes, ants, bees and that cockroach in the kitchen are all on the list.",
        "A spider has eight legs and is not an insect, so strictly it belongs to someone else, an arachnologist.",
        "The trap: entomologist and etymologist. The entomologist has an n, and studies insects. An etymologist studies where words come from, which is what you are doing right now.",
      ],
      question: "Termites are eating the wooden cupboards in a museum. The expert on these insects is an…",
      options: ["entomologist", "botanist", "astronomer"], // the first one is correct
      why: "Entomology is the study of insects.",
    },
    {
      heading: "Words and what they do to us",
      words: ["philologist", "semanticist"],
      text: [
        "Philein is to love, and logos can mean word as well as study. A philologist is, by its roots, a lover of words. The work is philology: studying languages, their history and their family ties. Today you will more often hear linguistics, from the Latin lingua, tongue.",
        "Why do Hindi, Bengali and Marathi share so many words, while Tamil and Kannada form a different family? That is philologist territory.",
        "Sema is Greek for sign. A semanticist studies meaning: what words point to, and how they push our feelings. The field is semantics. A shop says \"limited offer\", not \"we want you to hurry\", and you hurry anyway.",
        "Easy to confuse: a philologist looks at language and its history. A semanticist zooms in on meaning and effect. And neither is a philosopher, who loves wisdom and asks big questions about truth and right.",
      ],
      question: "He studies why people react so differently to \"slum\" and \"informal settlement\", though both may name one place. He is a…",
      options: ["semanticist", "geologist", "zoologist"], // the first one is correct
      why: "His subject is meaning and the effect of words.",
    },
    {
      heading: "How we live together",
      words: ["sociologist"],
      text: [
        "Socius is Latin for companion. You can hear it in social, society and association. A sociologist studies people in groups: families, neighbourhoods, caste and class, religion, work and government. The field is sociology.",
        "Why are joint families changing? Who gets to sit where at a village meeting? How has the phone altered dinner at home? A sociologist would want data on all of these. M. N. Srinivas is a famous name in Indian sociology.",
        "Sociology and anthropology overlap a lot. Roughly, anthropology looks at humankind across all times and cultures, while sociology concentrates on how societies are organised and behave.",
        "The trap: a sociologist is not a social worker, who directly helps people in need, or a socialist, who holds a political belief about how wealth should be shared.",
      ],
      question: "She surveys a thousand households to see how city life changes family roles. She is a…",
      options: ["sociologist", "philologist", "botanist"], // the first one is correct
      why: "Families and social change are a sociologist's subject.",
    },
  ],

  // Yes / No practice: ["question", correct answer, "reason"]
  yesNo: [
    ["Might an anthropologist study the wedding customs of a community?", true, "Human culture is the anthropologist's field."],
    ["Is an astronomer the person who prepares your horoscope?", false, "That is an astrologer."],
    ["Would a geologist be interested in why earthquakes happen?", true, "The structure of the earth is geology."],
    ["Is a biologist's interest limited to human beings?", false, "Biology covers all living things."],
    ["Would a botanist be the one to identify an unknown leaf?", true, "Botane means plant."],
    ["Is a zoologist mainly a student of rocks?", false, "A zoologist studies animals."],
    ["Are bees part of an entomologist's work?", true, "Bees are insects."],
    ["Does an entomologist study the origins of words?", false, "That is an etymologist."],
    ["Could a philologist compare old forms of two languages?", true, "Language history is philology."],
    ["Is a semanticist interested in the feelings a word stirs up?", true, "Meaning and effect are the subject of semantics."],
    ["Is a sociologist another name for a socialist?", false, "One studies society; the other holds a political view."],
    ["Do anthropologist, geologist and zoologist all contain the root for study?", true, "All three use logos."],
  ],
});
