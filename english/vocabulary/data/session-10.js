/* Session 10. Everything for this session is in this one file. */
addSession(10, {
  title: "Writing and growing old",
  intro: "Two big families to finish this set of practitioners: words built on writing, and words about age. It ends with a few review questions. About 35 minutes; you can stop and resume.",

  // New roots: "root": ["meaning", "language"]
  roots: {
    "kallos": ["beauty", "Greek"],
    "pyge": ["buttocks", "Greek"],
    "kakos": ["bad, harsh", "Greek"],
    "photos": ["light", "Greek"],
    "phone": ["sound", "Greek"],
    "tele": ["distance, far off", "Greek"],
    "bios": ["life", "Greek"],
    "senex": ["old, old man", "Latin"],
  },

  // [brackets] mark the word inside its example sentence.
  words: [
    {
      word: "graphology",
      say: "gra-FOL-uh-jee",
      roots: ["graphein", "logos"],
      meaning: "the study of handwriting in the belief that it shows character",
      example: "After reading one article on [graphology], Sameer began judging everyone's signatures.",
    },
    {
      word: "calligraphy",
      say: "kuh-LIG-ruh-fee",
      roots: ["kallos", "graphein"],
      meaning: "beautiful handwriting, or the art of producing it",
      example: "The names on the wedding cards were done in [calligraphy].",
    },
    {
      word: "callipygian",
      say: "kal-uh-PIJ-ee-un",
      roots: ["kallos", "pyge"],
      meaning: "having beautifully shaped buttocks",
      example: "The museum guide explained why one ancient statue of Venus is called [callipygian].",
    },
    {
      word: "cacography",
      say: "ka-KOG-ruh-fee",
      roots: ["kakos", "graphein"],
      meaning: "bad or unreadable handwriting",
      example: "The chemist stared at the prescription, defeated by the doctor's [cacography].",
    },
    {
      word: "photograph",
      say: "FOH-tuh-graf",
      roots: ["photos", "graphein"],
      meaning: "a picture made by the action of light on a camera's film or sensor",
      example: "The only [photograph] of my grandparents' wedding hangs in the hall.",
    },
    {
      word: "phonograph",
      say: "FOH-nuh-graf",
      roots: ["phone", "graphein"],
      meaning: "an early machine for recording and playing sound",
      example: "Thatha still talks about the neighbour's [phonograph] and its scratchy songs.",
    },
    {
      word: "telegraph",
      say: "TEL-uh-graf",
      roots: ["tele", "graphein"],
      meaning: "a system for sending coded messages over long distances, usually by wire",
      example: "News of the birth reached the village by [telegraph].",
    },
    {
      word: "biography",
      say: "by-OG-ruh-fee",
      roots: ["bios", "graphein"],
      meaning: "an account of someone's life, written by another person",
      example: "She borrowed a [biography] of Savitribai Phule from the library.",
    },
    {
      word: "gerontology",
      say: "jair-un-TOL-uh-jee",
      roots: ["geron", "logos"],
      meaning: "the study of ageing and of the problems and lives of old people",
      example: "Her interest in [gerontology] began when she saw how lonely her grandmother was.",
    },
    {
      word: "senile",
      say: "SEE-nyle",
      roots: ["senex"],
      meaning: "showing the weakening of mind or body linked with very old age",
      example: "\"I forgot my keys, I haven't gone [senile],\" Nani snapped.",
    },
    {
      word: "senescent",
      say: "suh-NES-unt",
      roots: ["senex"],
      meaning: "ageing; in the process of growing old",
      example: "The [senescent] mango tree in our yard gives less fruit every summer.",
    },
    {
      word: "senior",
      say: "SEEN-yer",
      roots: ["senex"],
      meaning: "older, or higher in rank or length of service",
      example: "A [senior] student showed the freshers where the mess was.",
    },
    {
      word: "senate",
      say: "SEN-it",
      roots: ["senex"],
      meaning: "a council or upper house that makes laws or decisions; originally a council of elders",
      example: "The university [senate] met to discuss the new exam rules.",
    },
  ],

  // Each lesson: a story, the words it teaches, one check question.
  lessons: [
    {
      heading: "Writing that reveals, writing that shines",
      words: ["graphology", "calligraphy"],
      text: [
        "Graphein, to write, is one of the hardest-working roots in English. You have already met the graphologist. The practice is graphology and the describing word is graphological (graf-uh-LOJ-i-kul). Remember the warning from earlier: reading character from handwriting is not supported by good evidence.",
        "Now add kallos, beauty. Calligraphy is beautiful writing, the kind you see on certificates, wedding invitations and old manuscripts. Long before printing presses, scribes and monks worked at it for hours.",
        "The artist is a calligrapher (kuh-LIG-ruh-fer) and the describing word is calligraphic (kal-uh-GRAF-ik). If a friend letters all the farewell cards in the office, she is the calligrapher of the team.",
        "Easy to confuse: graphology studies what writing might say about you. Calligraphy is about how lovely the writing looks. Chirography, from last session, is simply handwriting, good or bad.",
      ],
      question: "Farhan practises shaping elegant letters with a flat-tipped pen every Sunday. His hobby is…",
      options: ["calligraphy", "graphology", "biography"], // the first one is correct
      why: "Kallos, beauty, plus graphein, writing.",
    },
    {
      heading: "Beauty again, and its opposite",
      words: ["callipygian", "cacography"],
      text: [
        "Kallos turns up in a word that surprises people. Pyge means buttocks, so callipygian means having a shapely behind. It is mostly used about art, such as a well-known ancient statue called the Callipygian Venus.",
        "Know it for reading, but be careful using it. Remarks about a real person's body can easily embarrass or hurt, however fancy the word is.",
        "Kakos means bad or harsh. Cacography is bad handwriting: the scrawl in the margin that even its owner cannot read the night before the exam.",
        "The person with such writing is a cacographer (ka-KOG-ruh-fer), and the describing word is cacographic (kak-uh-GRAF-ik). \"Sorry for my cacographic notes\" sounds far grander than \"sorry, my writing is terrible\".",
        "The trap: calli and caco look like neighbours but point opposite ways. Calli is beautiful, caco is bad.",
      ],
      question: "Nobody in the class can read Rohit's notes, including Rohit. His problem is…",
      options: ["cacography", "calligraphy", "graphology"], // the first one is correct
      why: "Kakos, bad, plus graphein, writing.",
    },
    {
      heading: "Writing with light, sound and distance",
      words: ["photograph", "phonograph", "telegraph", "biography"],
      text: [
        "You know these already, but now you can see inside them. Photos is light, so a photograph is \"light writing\". The same graphein sits in cardiograph, the \"heart writer\" you met with the cardiologist.",
        "Phone is sound. A phonograph \"writes sound\": early ones cut the sound as a groove that a needle could play back. Today you are more likely to meet one in an old film or an antique shop.",
        "Tele means far off. A telegraph is \"distance writing\". In India, the telegram service ran for over a century and a half before closing in 2013. Many families remember how a knock with a telegram made everyone nervous.",
        "Bios is life. A biography is \"life writing\", a life story told by another person. When people write about their own life, it is an autobiography.",
        "Easy to confuse: a photograph is the picture, a photographer is the person, and photography is the art. Also, telegraph is the system, while the message that arrived was a telegram.",
      ],
      question: "Meher is reading a book about a scientist's life, written by a journalist. It is a…",
      options: ["biography", "photograph", "phonograph"], // the first one is correct
      why: "Bios, life, plus graphein, writing.",
    },
    {
      heading: "The study of old age, and two words to use gently",
      words: ["gerontology", "senile", "senescent"],
      text: [
        "Geras is old age and geron is old man. You met the gerontologist, whose subject is gerontology, with the describing word gerontological (jair-un-tuh-LOJ-i-kul). The medical side, treating the old, is geriatrics.",
        "Latin had its own word for old: senex. From it comes senile, used for a mind or body that age has badly weakened. Its noun form is senility (suh-NIL-uh-tee).",
        "Please be careful with senile. It can sound cruel, and memory loss is not just \"what happens\" to every old person. A grandparent who is often confused should see a doctor, who may check for dementia and other causes.",
        "Senescent is calmer and more scientific: simply growing old. The noun is senescence (suh-NES-uns). The ending -escent means becoming, so an adolescent is becoming a grown-up, and a convalescent is slowly getting well.",
        "The trap: senescent means ageing, which happens to all living things. Senile suggests that abilities have badly weakened.",
      ],
      question: "A biologist writes about leaves that are simply growing old before they fall. The fitting word is…",
      options: ["senescent", "senile", "callipygian"], // the first one is correct
      why: "Senescent means ageing. Senile is used of people and suggests decline.",
    },
    {
      heading: "Old can mean respected",
      words: ["senior", "senate"],
      text: [
        "Senex has a proud side too. Senior is the Latin for \"older\". In college, your senior may be only a year older, but somehow knows where every good photocopy shop is. At work it can mean higher in rank.",
        "The noun is seniority (seen-YOR-uh-tee). \"Promotions here go by seniority\" means that longer service counts.",
        "A senate was first a council of older men, expected to be wiser. Ancient Rome had one. Today the United States has a Senate, and many universities have a senate that decides academic matters. India's upper house is called the Rajya Sabha, not a senate.",
        "Easy to confuse: senior is about age or rank, with no hint of weakness. Senile comes from the same root, but you would never swap one for the other.",
      ],
      question: "Priya has worked at the bank six years longer than you. In the staff list she is your…",
      options: ["senior", "senate", "senile"], // the first one is correct
      why: "Senior means older or longer in service.",
    },
  ],

  // Yes / No practice: ["question", correct answer, "reason"]
  yesNo: [
    ["Is graphology mainly about checking spelling and grammar?", false, "It looks at the handwriting itself, in search of character."],
    ["Would a calligrapher care about the shape of each letter?", true, "Calligraphy is writing as an art."],
    ["Is callipygian a word about someone's handwriting?", false, "It describes shapely buttocks; kallos plus pyge."],
    ["Would a teacher struggle to mark cacographic answers?", true, "Cacographic writing is hard to read."],
    ["Does the photos in photograph mean light?", true, "A photograph is made by light."],
    ["Is a phonograph used to see faraway things?", false, "It records and plays sound."],
    ["Did the telegraph carry messages over long distances?", true, "Tele means far off."],
    ["Is a biography your own life story written by you?", false, "That is an autobiography."],
    ["Might gerontology look at housing for retired people?", true, "It studies the lives and problems of old people."],
    ["Is every person over seventy senile?", false, "Old age alone does not mean a weakened mind."],
    ["Are senescent things growing younger?", false, "Senescent means growing old."],
    ["Do senate and senior share a root?", true, "Both come from senex, old."],
    ["Review: is psychosomatic pain just pretending?", false, "The pain is real; mind and body are linked."],
    ["Review: would a periodontist help with sore gums?", true, "Peri plus odontos, around the tooth."],
    ["Review: does a podiatrist mainly treat hands?", false, "Podos means foot."],
    ["Review: does a sphygmomanometer measure blood pressure?", true, "Sphygmos means pulse."],
  ],
});
