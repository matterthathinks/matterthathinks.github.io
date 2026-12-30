/* Session 6. Everything for this session is in this one file. */
addSession(6, {
  title: "Bones, heart, nerves and mind",
  intro: "Straight teeth, heart tracings, aching nerves, the troubled mind and the care of the old. About 35 minutes; you can stop and resume.",

  // New roots: "root": ["meaning", "language"]
  roots: {
    "odontos": ["tooth", "Greek"],
    "gramma": ["something written", "Greek"],
    "graphein": ["to write", "Greek"],
    "algos": ["pain", "Greek"],
    "geras": ["old age", "Greek"],
  },

  // [brackets] mark the word inside its example sentence.
  words: [
    {
      word: "orthopedics",
      say: "awr-thuh-PEE-diks",
      roots: ["orthos", "paidos"],
      meaning: "the branch of medicine dealing with bones and joints",
      example: "The [orthopedics] ward had a row of plastered legs and very bored patients.",
    },
    {
      word: "orthodontia",
      say: "awr-thuh-DON-shuh",
      roots: ["orthos", "odontos"],
      meaning: "the straightening of teeth",
      example: "Two years of [orthodontia] gave her a smile she stopped hiding.",
    },
    {
      word: "orthodontist",
      say: "awr-thuh-DON-tist",
      roots: ["orthos", "odontos"],
      meaning: "a dentist who specialises in straightening teeth",
      example: "The [orthodontist] tightened his braces, and dinner that night was only curd rice.",
    },
    {
      word: "cardiology",
      say: "kar-dee-OL-uh-jee",
      roots: ["kardia", "logos"],
      meaning: "the branch of medicine dealing with the heart",
      example: "Visitors were asked to wait quietly outside [cardiology].",
    },
    {
      word: "cardiac",
      say: "KAR-dee-ak",
      roots: ["kardia"],
      meaning: "relating to the heart",
      example: "Chachaji has had a [cardiac] problem for years, so he avoids climbing stairs fast.",
    },
    {
      word: "cardiogram",
      say: "KAR-dee-uh-gram",
      roots: ["kardia", "gramma"],
      meaning: "the record of the heart's activity traced by a machine",
      example: "The doctor held the [cardiogram] up and studied the zigzag lines.",
    },
    {
      word: "cardiograph",
      say: "KAR-dee-uh-graf",
      roots: ["kardia", "graphein"],
      meaning: "the machine that records the heart's activity",
      example: "The clinic's [cardiograph] stopped working, so we were sent to the lab next door.",
    },
    {
      word: "neurology",
      say: "noo-ROL-uh-jee",
      roots: ["neuron", "logos"],
      meaning: "the branch of medicine dealing with the brain, spinal cord and nerves",
      example: "Her migraines were bad enough that she was referred to [neurology].",
    },
    {
      word: "neuralgia",
      say: "noo-RAL-juh",
      roots: ["neuron", "algos"],
      meaning: "sharp pain along a nerve",
      example: "With [neuralgia], even a light breeze on the cheek could make him wince.",
    },
    {
      word: "neuritis",
      say: "noo-RY-tis",
      roots: ["neuron"],
      meaning: "inflammation of a nerve",
      example: "The doctor said [neuritis] was behind the burning feeling in his arm.",
    },
    {
      word: "neurosis",
      say: "noo-ROH-sis",
      roots: ["neuron"],
      meaning: "an older term for emotional distress, such as constant anxiety, without loss of touch with reality",
      example: "In the novel, his [neurosis] shows itself in checking the lock again and again.",
    },
    {
      word: "neurotic",
      say: "noo-ROT-ik",
      roots: ["neuron"],
      meaning: "very anxious or obsessive; also, relating to neurosis",
      example: "I know it sounds [neurotic], but I checked my admit card five times.",
    },
    {
      word: "psychosis",
      say: "sy-KOH-sis",
      roots: ["psyche"],
      meaning: "a serious mental condition in which a person loses touch with reality",
      example: "With treatment, he recovered from the [psychosis] and returned to work.",
    },
    {
      word: "psychotic",
      say: "sy-KOT-ik",
      roots: ["psyche"],
      meaning: "relating to or experiencing psychosis",
      example: "During the [psychotic] episode, she heard voices that no one else could hear.",
    },
    {
      word: "psychiatry",
      say: "sy-KY-uh-tree",
      roots: ["psyche", "iatreia"],
      meaning: "the branch of medicine dealing with mental illness",
      example: "After her internship, Ananya wants to study [psychiatry].",
    },
    {
      word: "geriatrics",
      say: "jair-ee-AT-riks",
      roots: ["geras", "iatreia"],
      meaning: "the branch of medicine dealing with the health of old people",
      example: "As families live longer together, [geriatrics] matters more and more.",
    },
    {
      word: "geriatrician",
      say: "jair-ee-uh-TRISH-un",
      roots: ["geras", "iatreia"],
      meaning: "a doctor who specialises in the care of old people",
      example: "The [geriatrician] went through all of Nani's medicines, one strip at a time.",
    },
  ],

  // Each lesson: a story, the words it teaches, one check question.
  lessons: [
    {
      heading: "Making things straight",
      words: ["orthopedics", "orthodontia", "orthodontist"],
      text: [
        "Orthos means straight or correct. You met it in orthopedist, along with paidos, child. The field is orthopedics, once about straightening children's bodies and now about bones and joints at any age.",
        "Keep orthos and swap the child for odontos, tooth. Orthodontia is the straightening of teeth, and the person who does it is an orthodontist. Think of braces, rubber bands and the friend who couldn't eat chikki for a year.",
        "Today you will more often hear orthodontics for the field. Both words mean the same thing.",
        "The describing words are orthopedic and orthodontic: an orthopedic mattress, orthodontic treatment.",
        "The trap: orthopedics and orthodontia begin the same way. Listen for the middle. Ped here is the child, and odont is the tooth.",
      ],
      question: "A teenager wants braces to fix crooked teeth. She should see an…",
      options: ["orthodontist", "orthopedist", "ophthalmologist"], // the first one is correct
      why: "Orthos, straight, plus odontos, tooth.",
    },
    {
      heading: "Listening to the heart",
      words: ["cardiology", "cardiac", "cardiogram", "cardiograph"],
      text: [
        "Kardia is heart. Add logos and you have cardiology, the field of the cardiologist. Cardiac is the everyday describing word: cardiac arrest, a cardiac ward.",
        "Now two near twins. Gramma means something written, so a cardiogram is the heart's written record, the paper with the zigzag line. Graphein means to write, and a cardiograph is the machine that does the writing.",
        "In India, you will mostly hear ECG, short for electrocardiogram. So when someone says \"get an ECG done\", the sheet you carry back is the cardiogram.",
        "The same pattern helps elsewhere. A telegram was the message, and the telegraph was the system that sent it.",
        "The trap: gram is what you read, graph is what records it. Don't let the school graph paper confuse you here.",
      ],
      question: "The doctor is reading the printed tracing of your heartbeat. It is a…",
      options: ["cardiogram", "cardiograph", "cardiology"], // the first one is correct
      why: "Gramma is the thing written.",
    },
    {
      heading: "When nerves hurt",
      words: ["neurology", "neuralgia", "neuritis"],
      text: [
        "Neuron is nerve, so neurology is the study and treatment of the nervous system. The describing word is neurological.",
        "Algos means pain. Neuralgia is nerve pain, often sudden and stabbing, running along the path of a nerve.",
        "You already know -itis, inflammation, from dermatitis. So neuritis is an inflamed nerve.",
        "They can go together, but they say different things. Neuralgia tells you what you feel, which is pain. Neuritis tells you what is happening, which is inflammation.",
        "The trap: neuralgia is not a disease of the bones, even if the ache seems to sit deep in your jaw.",
      ],
      question: "A shooting pain runs along a nerve in his face. The word for that pain is…",
      options: ["neuralgia", "neurology", "cardiac"], // the first one is correct
      why: "Neuron, nerve, plus algos, pain.",
    },
    {
      heading: "Two words to handle with care",
      words: ["neurosis", "neurotic", "psychosis", "psychotic"],
      text: [
        "The ending -osis means a diseased or abnormal condition. Neurosis looks as if it should mean a nerve disease, but it has been used for emotional troubles such as constant worry, while the person still knows what is real.",
        "Doctors today mostly do not use neurosis as a diagnosis. They name the condition more exactly, for example an anxiety disorder. You will still meet the word in books. Neurotic survives in daily talk for someone who worries far too much.",
        "Psyche means mind or soul. Psychosis is a serious condition in which a person loses touch with reality, perhaps hearing voices or holding beliefs that are not true. It can be treated.",
        "Psychotic describes such a state or a person going through it. A rough way to hold the pair: in neurosis the worry is too big, in psychosis the picture of reality itself is disturbed.",
        "The trap: these are not insults. Calling a strict boss \"psychotic\" is inaccurate, and it can hurt someone who has lived through the real thing.",
      ],
      question: "A man is certain the television is sending him secret orders. This points to…",
      options: ["psychosis", "neuritis", "neuralgia"], // the first one is correct
      why: "He has lost touch with reality.",
    },
    {
      heading: "Caring for the mind and the old",
      words: ["psychiatry", "geriatrics", "geriatrician"],
      text: [
        "Psyche plus iatreia, healing, gives psychiatry: the medical care of the mind, and the field of the psychiatrist. The describing word is psychiatric.",
        "Geras is old age. Put it with iatreia and you get geriatrics, medicine for older people. The doctor is a geriatrician and the describing word is geriatric.",
        "Think of a grandparent with sugar, blood pressure, weak knees and a fading memory, seeing four different doctors. A geriatrician looks at the whole person and checks how all those medicines sit together.",
        "You have now met iatreia in three places: pediatrics for the young, psychiatry for the mind and geriatrics for the old. One root, three kinds of healing.",
        "The trap: geriatric is a medical word. Using it to mock an old person is rude.",
      ],
      question: "Your grandmother has several age-related problems at once. A good doctor for her is a…",
      options: ["geriatrician", "pediatrician", "orthodontist"], // the first one is correct
      why: "Geras, old age, plus healing.",
    },
  ],

  // Yes / No practice: ["question", correct answer, "reason"]
  yesNo: [
    ["Does orthopedics deal with bones and joints?", true, "That is its field."],
    ["Would an orthodontist set a broken leg?", false, "An orthodontist straightens teeth."],
    ["Is a cardiac patient someone with a heart problem?", true, "Cardiac refers to the heart."],
    ["Is a cardiograph the printed record itself?", false, "The record is the cardiogram."],
    ["Does neuralgia involve pain?", true, "Algos means pain."],
    ["Is neuritis an inflammation of a nerve?", true, "The ending -itis means inflammation."],
    ["Are neurosis and psychosis the same thing?", false, "Psychosis involves losing touch with reality."],
    ["Does geriatrics deal with newborn babies?", false, "It deals with old age."],
  ],
});
