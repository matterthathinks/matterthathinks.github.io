/* Session 7. Everything for this session is in this one file. */
addSession(7, {
  title: "Who does what",
  intro: "Seven new practitioners, for the mind, the back, the feet, handwriting and old age, plus a quick visit to three you already know. About 25 minutes; you can stop and resume.",

  // New roots: "root": ["meaning", "language"]
  roots: {
    "analyein": ["to loosen, take apart", "Greek"],
    "osteon": ["bone", "Greek"],
    "pathos": ["suffering, disease", "Greek"],
    "cheir": ["hand", "Greek"],
    "praktikos": ["practical, doing", "Greek"],
    "podos": ["of the foot", "Greek"],
    "geron": ["old man", "Greek"],
  },

  // [brackets] mark the word inside its example sentence.
  words: [
    {
      word: "psychologist",
      say: "sy-KOL-uh-jist",
      roots: ["psyche", "logos"],
      meaning: "an expert in how people think, feel and behave",
      example: "The school [psychologist] helped him find out why exams made him freeze.",
    },
    {
      word: "psychoanalyst",
      say: "sy-koh-AN-uh-list",
      roots: ["psyche", "analyein"],
      meaning: "a therapist trained in Freud's method of exploring the unconscious mind",
      example: "Her [psychoanalyst] kept returning to what she remembered from childhood.",
    },
    {
      word: "osteopath",
      say: "OS-tee-uh-path",
      roots: ["osteon", "pathos"],
      meaning: "a practitioner trained in treatment that includes working on muscles and joints by hand",
      example: "While working in the US, Kabir saw an [osteopath] as his regular family doctor.",
    },
    {
      word: "chiropractor",
      say: "KY-ruh-prak-ter",
      roots: ["cheir", "praktikos"],
      meaning: "a practitioner who treats joints, especially of the spine, by adjusting them with the hands",
      example: "After weeks at a bad chair, he wondered whether to try a [chiropractor].",
    },
    {
      word: "podiatrist",
      say: "puh-DY-uh-trist",
      roots: ["podos", "iatreia"],
      meaning: "a specialist who treats problems of the feet",
      example: "The [podiatrist] took one look at her shoes and then at her corns.",
    },
    {
      word: "graphologist",
      say: "gra-FOL-uh-jist",
      roots: ["graphein", "logos"],
      meaning: "a person who studies handwriting, claiming to read character from it",
      example: "At the college fest, a [graphologist] said my slanted letters showed ambition.",
    },
    {
      word: "gerontologist",
      say: "jair-un-TOL-uh-jist",
      roots: ["geron", "logos"],
      meaning: "an expert who studies ageing and the lives of old people",
      example: "A [gerontologist] spoke about loneliness among parents whose children work abroad.",
    },
  ],

  // Each lesson: a story, the words it teaches, one check question.
  lessons: [
    {
      heading: "Two kinds of mind experts",
      words: ["psychologist", "psychoanalyst"],
      text: [
        "Psyche means mind, and you met it in psychiatrist. Add logos, study, and you have a psychologist: someone who studies how people think, feel and behave. The subject is psychology and the describing word is psychological.",
        "A psychologist might work in a school, a company or a clinic. Many offer counselling or therapy. The one helping a nervous Class 12 student is doing this work.",
        "Analyein is Greek for loosening or taking apart. A psychoanalyst takes the mind apart, gently and over a long time, using the method Sigmund Freud began. The method is psychoanalysis.",
        "The idea is that old memories and hidden wishes shape today's fears. The person talks freely, and the analyst helps to make sense of it. Many newer therapies exist today.",
        "The trap: a psychologist is not automatically a medical doctor. The psychiatrist is, and can prescribe medicines. A psychoanalyst may come from either background.",
      ],
      question: "She uses Freud's method to explore a client's unconscious mind. She is a…",
      options: ["psychoanalyst", "graphologist", "podiatrist"], // the first one is correct
      why: "Psychoanalysis is Freud's method.",
    },
    {
      heading: "Healing with the hands",
      words: ["osteopath", "chiropractor"],
      text: [
        "Osteon is bone and pathos is suffering or disease. An osteopath was named for the idea that trouble in the bones and their surroundings causes illness. The practice is osteopathy.",
        "The meaning has moved a long way. In the United States, osteopathic physicians are fully licensed doctors. In many other countries, osteopaths mainly do hands-on treatment and are not medical doctors. You will not often meet one in India.",
        "Cheir is Greek for hand, and praktikos means practical or doing. A chiropractor is, literally, one who works by hand. The field is called chiropractic.",
        "Chiropractors mostly adjust joints of the spine, and people usually go to them for back or neck pain. They are not medical doctors, and the evidence for helping with other illnesses is weak.",
        "The trap: an osteopath is not the same as an orthopedist. The orthopedist is the medical specialist and surgeon for bones and joints.",
      ],
      question: "Someone whose name comes from the Greek for hand, and who adjusts the spine, is a…",
      options: ["chiropractor", "psychologist", "gerontologist"], // the first one is correct
      why: "Cheir means hand.",
    },
    {
      heading: "Feet and handwriting",
      words: ["podiatrist", "graphologist"],
      text: [
        "Podos means \"of the foot\", and iatreia is medical healing. A podiatrist looks after feet: corns, bunions, ingrown nails and fallen arches. For someone with diabetes, careful foot care really matters.",
        "The field is podiatry and the describing word is podiatric. You may also hear chiropodist, an older name that joins hand and foot.",
        "Graphein is to write, as in cardiograph. A graphologist studies handwriting and claims to read personality from it. The practice is graphology.",
        "It is fun at a college fest, but studies have not shown that handwriting reliably reveals character. Checking whether a signature is forged is a different job, done by forensic document examiners.",
        "The trap: pod here is a Greek foot, like the ped in pedestrian is a Latin one. But the ped in pediatrician is a child. Read the whole word before guessing.",
      ],
      question: "A painful corn has made walking difficult. The specialist for this is a…",
      options: ["podiatrist", "graphologist", "osteopath"], // the first one is correct
      why: "Podos, foot, plus healing.",
    },
    {
      heading: "Growing old, and three old friends",
      words: ["gerontologist"],
      text: [
        "Geron is Greek for old man, a close relative of geras, old age. A gerontologist studies ageing: money after retirement, loneliness, housing, family life and health. The subject is gerontology.",
        "Compare the geriatrician you met last time. The geriatrician is a doctor who treats old people. The gerontologist studies ageing more widely and is often not a doctor.",
        "Now three familiar faces that belong in this group too. The orthodontist straightens teeth. Orthos is straight and odontos is tooth.",
        "The optometrist measures your sight and gives you your number. The optician makes and fits the spectacles. At many Indian shops you meet both at one counter.",
        "The trap: gerontologist and geriatrician sound alike. Think of -ologist as the one who studies, and the -iatr- words as the ones who heal.",
      ],
      question: "A researcher studies how retired people cope with living alone. He is a…",
      options: ["gerontologist", "geriatrician", "orthodontist"], // the first one is correct
      why: "He studies ageing; he does not treat patients.",
    },
  ],

  // Yes / No practice: ["question", correct answer, "reason"]
  yesNo: [
    ["Must every psychologist be a medical doctor?", false, "Psychologists study behaviour; they need not be doctors."],
    ["Does a psychoanalyst explore the unconscious?", true, "That is the heart of Freud's method."],
    ["Does an orthodontist straighten teeth?", true, "Orthos, straight, plus odontos, tooth."],
    ["Can an optometrist test your eyesight?", true, "Metron means measure."],
    ["Is an optician the person who operates on eyes?", false, "An optician makes and fits glasses."],
    ["Are American osteopathic physicians licensed doctors?", true, "They have full medical licences."],
    ["Is a chiropractor a medical doctor?", false, "Chiropractors are not medical doctors."],
    ["Would you take a bunion to a podiatrist?", true, "Podiatry is foot care."],
    ["Is graphology a proven test of character?", false, "Studies have not shown it to be reliable."],
    ["Is a gerontologist mainly interested in teenagers?", false, "Gerontology studies ageing."],
  ],
});
