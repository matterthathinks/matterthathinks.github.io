/* Session 4. Everything for this session is in this one file. */
addSession(4, {
  title: "Which doctor?",
  intro: "Nine doctors, from tummy trouble to troubled minds, and the Greek and Latin hiding in their titles. About 25 minutes; you can stop and resume.",

  // New roots: "root": ["meaning", "language"]
  roots: {
    "internus": ["inside", "Latin"],
    "obstetrix": ["midwife", "Latin"],
    "paidos": ["child", "Greek"],
    "iatreia": ["medical healing", "Greek"],
    "derma": ["skin", "Greek"],
    "ophthalmos": ["eye", "Greek"],
    "orthos": ["straight, correct", "Greek"],
    "kardia": ["heart", "Greek"],
    "neuron": ["nerve", "Greek"],
    "psyche": ["mind, soul", "Greek"],
  },

  // [brackets] mark the word inside its example sentence.
  words: [
    {
      word: "internist",
      say: "in-TUR-nist",
      roots: ["internus"],
      meaning: "a doctor who diagnoses and treats diseases of the internal organs in adults, without surgery",
      example: "After three weeks of unexplained fever, Papa was sent to an [internist].",
    },
    {
      word: "obstetrician",
      say: "ob-stuh-TRISH-un",
      roots: ["obstetrix"],
      meaning: "a doctor who looks after pregnancy and childbirth",
      example: "Didi's [obstetrician] told her to walk every evening until the baby arrived.",
    },
    {
      word: "pediatrician",
      say: "pee-dee-uh-TRISH-un",
      roots: ["paidos", "iatreia"],
      meaning: "a doctor who treats babies and children",
      example: "The [pediatrician] let my nephew hold the stethoscope so he would stop crying.",
    },
    {
      word: "dermatologist",
      say: "dur-muh-TOL-uh-jist",
      roots: ["derma", "logos"],
      meaning: "a doctor who treats diseases of the skin",
      example: "Instead of trying one more home remedy, she showed the rash to a [dermatologist].",
    },
    {
      word: "ophthalmologist",
      say: "off-thal-MOL-uh-jist",
      roots: ["ophthalmos", "logos"],
      meaning: "a medical doctor who treats the eyes and can operate on them",
      example: "Nani's cataract was removed by an [ophthalmologist] at the district hospital.",
    },
    {
      word: "orthopedist",
      say: "awr-thuh-PEE-dist",
      roots: ["orthos", "paidos"],
      meaning: "a doctor who treats bones, joints and related muscles",
      example: "One bad fall from the scooter, and he was waiting to see an [orthopedist].",
    },
    {
      word: "cardiologist",
      say: "kar-dee-OL-uh-jist",
      roots: ["kardia", "logos"],
      meaning: "a doctor who treats the heart and blood vessels",
      example: "The [cardiologist] studied the ECG and asked how often the chest pain came.",
    },
    {
      word: "neurologist",
      say: "noo-ROL-uh-jist",
      roots: ["neuron", "logos"],
      meaning: "a doctor who treats diseases of the brain, spinal cord and nerves",
      example: "His hands had begun to tremble, so the family took him to a [neurologist].",
    },
    {
      word: "psychiatrist",
      say: "sy-KY-uh-trist",
      roots: ["psyche", "iatreia"],
      meaning: "a medical doctor who treats mental and emotional illness",
      example: "A [psychiatrist] helped her understand why sleep had become so difficult.",
    },
  ],

  // Each lesson: a story, the words it teaches, one check question.
  lessons: [
    {
      heading: "What's wrong inside, and who's on the way",
      words: ["internist", "obstetrician"],
      text: [
        "Picture an uncle who has been tired for a month, is losing weight, and has a folder full of reports that nobody at home can read. The doctor who sits with that folder and works out what is going on inside is an internist. Internus is Latin for inside.",
        "In India you will rarely see \"internist\" on a signboard. People say \"physician\", and the board usually reads MD (Medicine). It is the same kind of doctor: an expert in finding the cause, who treats without operating.",
        "Now the happier visit. An obstetrician cares for a woman through pregnancy, delivery and the weeks just after. Obstetrix is Latin for midwife, the woman who stood by to receive the baby. The ending -ician means a skilled person, as in musician or electrician.",
        "You already know gynecologist, the doctor for women's reproductive health. Many doctors do both jobs, which is why hospital boards say \"Obstetrics and Gynaecology\", or just OBG. A handy split: obstetrics is about the baby on the way, gynecology is about the woman's body, pregnant or not.",
        "The trap: an internist is not an intern. An intern is a fresh medical graduate still training in a hospital. An internist is a fully qualified specialist.",
      ],
      question: "Meera is seven months pregnant. The doctor who will deliver her baby is her…",
      options: ["obstetrician", "internist", "pediatrician"], // the first one is correct
      why: "Pregnancy and childbirth belong to obstetrics.",
    },
    {
      heading: "Little patients and itchy skin",
      words: ["pediatrician", "dermatologist"],
      text: [
        "Once the baby arrives, a new doctor takes over: the pediatrician. Paidos is Greek for child and iatreia is medical healing, so the word is simply \"child-healer\".",
        "This is the doctor of vaccination cards, growth charts and 2 a.m. phone calls about fever. In India and Britain you will often see it spelled paediatrician.",
        "A dermatologist is a skin doctor. Derma is Greek for skin, and logos, study, you have met already. Pimples before a cousin's wedding, a fungal itch in the monsoon, hair falling out in clumps: all of these can go to a dermatologist, since hair and nails are part of the job too.",
        "Once you know derma, other words open up. Dermatitis is an inflamed skin, and the epidermis is its outermost layer.",
        "The trap: the \"ped\" in pediatrician means child, but the \"ped\" in pedal and pedestrian comes from a Latin word for foot. Same three letters, two different families. A pediatrician is not a foot doctor.",
      ],
      question: "A six-month-old is due for a vaccine and has a slight cold. Her parents take her to a…",
      options: ["pediatrician", "dermatologist", "obstetrician"], // the first one is correct
      why: "Paidos, child, plus iatreia, healing.",
    },
    {
      heading: "Seeing clearly, standing straight",
      words: ["ophthalmologist", "orthopedist"],
      text: [
        "Ophthalmos is Greek for eye, so an ophthalmologist studies and treats eyes. This is a medical doctor who can prescribe medicines and operate, for cataract or glaucoma, for example.",
        "Don't mix up the three eye people. The ophthalmologist is the doctor. The optometrist tests your vision and prescribes glasses, but is not a medical doctor. The optician makes and fits the glasses, like the friendly man at the spectacle shop who bends your frame back into shape.",
        "Orthos means straight or correct, and paidos is child again. An orthopedist was first someone who straightened children's bodies. Today this doctor treats bones and joints at every age: a cricketer's shoulder, Dadi's knees, a slipped disc from years at a bad desk. In everyday Indian speech, this is \"the ortho\".",
        "So pediatrician and orthopedist are cousins. Both carry paidos, even though your grandmother's orthopedist is clearly not treating a child. Words often outgrow their beginnings. You may also see the spelling orthopaedist, and orthopaedic surgeon is very common.",
        "The traps: spell ophthalmologist with ph before th, a letter pair many people drop. And an orthopedist straightens bones, while an orthodontist straightens teeth.",
      ],
      question: "Your grandfather needs surgery for a cataract. He should see an…",
      options: ["ophthalmologist", "optician", "orthopedist"], // the first one is correct
      why: "Eye surgery needs a medical eye doctor.",
    },
    {
      heading: "Heart, nerves and mind",
      words: ["cardiologist", "neurologist", "psychiatrist"],
      text: [
        "Kardia is Greek for heart. A cardiologist treats the heart and blood vessels, reads ECGs, and is the person a worried family looks for when someone says their chest feels tight. You can hear the same root in cardiac.",
        "Neuron means nerve. A neurologist treats the brain, spinal cord and nerves: migraine, epilepsy, stroke, a hand that will not stop shaking. When an operation is needed, that is usually the work of a neurosurgeon.",
        "Psyche is Greek for mind or soul, and iatreia is healing once more. A psychiatrist is a doctor for the mind, who treats conditions such as depression and severe anxiety. Seeing one is as ordinary a piece of healthcare as seeing a doctor for your knees.",
        "A simple way to separate the last two: the neurologist looks after diseases of the nervous system itself, while the psychiatrist looks after troubles of mood, thought and behaviour. The two areas do overlap, and doctors often refer patients to each other.",
        "The trap: a psychiatrist and a psychologist are not the same. A psychiatrist has a medical degree and can prescribe medicines. A psychologist studies the mind and may offer therapy, but usually does not prescribe.",
      ],
      question: "After a stroke, a man has weakness on one side of his body. The specialist for this is a…",
      options: ["neurologist", "psychiatrist", "cardiologist"], // the first one is correct
      why: "A stroke injures the brain, part of the nervous system.",
    },
  ],

  // Yes / No practice: ["question", correct answer, "reason"]
  yesNo: [
    ["Is an internist the same as an intern?", false, "An intern is still in training."],
    ["Would an obstetrician help deliver a baby?", true, "Childbirth is the obstetrician's field."],
    ["Would you take a toddler's ear infection to a pediatrician?", true, "Pediatricians treat children."],
    ["Is a dermatologist the right doctor for a fractured wrist?", false, "Bones go to an orthopedist."],
    ["Can an optician operate on your eyes?", false, "An optician makes and fits glasses."],
    ["Does an orthopedist treat only children?", false, "Orthopedists treat bones and joints at any age."],
    ["Would a cardiologist be interested in your ECG?", true, "It records the heart."],
    ["Can a psychiatrist prescribe medicines?", true, "A psychiatrist is a medical doctor."],
  ],
});
