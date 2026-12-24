/* Session 21. Everything for this session is in this one file. */
addSession(21, {
  title: "Balance, night, horses and voices",
  intro: "Aequus, equal, runs through fairness, calm and balance. Along the way we meet night, horses (which only look like \"equal\") and loud voices. About an hour; you can stop after any lesson and resume.",

  // New roots: "root": ["meaning", "language"]
  roots: {
    "nox": ["night", "Latin"],
    "animus": ["mind", "Latin"],
    "libra": ["balance, pair of scales, pound", "Latin"],
    "latus": ["side", "Latin"],
    "equus": ["horse", "Latin"],
    "fero": ["to carry, to bear", "Latin"],
  },

  // [brackets] mark the word inside its example sentence.
  words: [
    {
      word: "equity",
      say: "EK-wuh-tee",
      roots: ["aequus"],
      meaning: "fairness and justice; in finance, a share of ownership",
      example: "For the sake of [equity], the committee gave extra reading time to students who could not see well.",
    },
    {
      word: "inequity",
      say: "in-EK-wuh-tee",
      roots: ["in", "aequus"],
      meaning: "unfairness or injustice",
      example: "Paying women less than men for the same harvest work is a plain [inequity].",
    },
    {
      word: "iniquity",
      say: "ih-NIK-wuh-tee",
      roots: ["in", "aequus"],
      meaning: "wickedness, or a seriously immoral act",
      example: "The old storyteller spoke of a king whose [iniquity] finally cost him his throne.",
    },
    {
      word: "equinox",
      say: "EE-kwuh-noks",
      roots: ["aequus", "nox"],
      meaning: "either of the two times a year when day and night are about equal in length",
      example: "Around the March [equinox], we noticed the evenings in the village stretching out.",
    },
    {
      word: "nocturnal",
      say: "nok-TUR-nul",
      roots: ["nox"],
      meaning: "active at night, or happening at night",
      example: "My roommate is so [nocturnal] that he starts studying when I start yawning.",
    },
    {
      word: "nocturne",
      say: "NOK-turn",
      roots: ["nox"],
      meaning: "a dreamy piece of music, or a painting, that evokes the night",
      example: "She played a soft [nocturne] on the piano while the rain came down outside.",
    },
    {
      word: "equanimity",
      say: "ee-kwuh-NIM-uh-tee",
      roots: ["aequus", "animus"],
      meaning: "calmness of mind, especially under strain",
      example: "He read his low mock score with [equanimity] and began listing the mistakes.",
    },
    {
      word: "equable",
      say: "EK-wuh-bul",
      roots: ["aequus"],
      meaning: "even-tempered and not easily upset; of climate, steady without extremes",
      example: "Our bus conductor has such an [equable] nature that even the rush hour does not fluster him.",
    },
    {
      word: "equilibrium",
      say: "ee-kwuh-LIB-ree-um",
      roots: ["aequus", "libra"],
      meaning: "a state of balance, especially between opposing forces",
      example: "She wobbled on the wet stepping stone but soon regained her [equilibrium].",
    },
    {
      word: "equilibrist",
      say: "ih-KWIL-uh-brist",
      roots: ["aequus", "libra"],
      meaning: "a performer who does balancing acts, such as tightrope walking",
      example: "At the village fair, a young [equilibrist] crossed the rope with a pot on her head.",
    },
    {
      word: "equilateral",
      say: "ee-kwuh-LAT-er-ul",
      roots: ["aequus", "latus"],
      meaning: "having all sides equal",
      example: "The teacher asked us to draw an [equilateral] triangle using only a compass and a ruler.",
    },
    {
      word: "equestrian",
      say: "ih-KWES-tree-un",
      roots: ["equus"],
      meaning: "connected with horse riding; also, a horse rider",
      example: "An [equestrian] statue of the warrior stands at the main crossing.",
    },
    {
      word: "equine",
      say: "EE-kwyne",
      roots: ["equus"],
      meaning: "relating to or like a horse; also, a horse",
      example: "The vet at the stud farm specialises in [equine] health.",
    },
    {
      word: "vociferous",
      say: "voh-SIF-er-us",
      roots: ["vox", "fero"],
      meaning: "loud and forceful in saying what you want or think",
      example: "The residents made a [vociferous] protest when the water supply was cut again.",
    },
    {
      word: "vocal",
      say: "VOH-kul",
      roots: ["vox"],
      meaning: "relating to the voice; also, ready to speak your views openly",
      example: "Priya has always been [vocal] about the poor lighting on our street.",
    },
    {
      word: "vocalize",
      say: "VOH-kuh-lyze",
      roots: ["vox"],
      meaning: "to express with the voice; to say or sing aloud",
      example: "It took him weeks to [vocalize] what had been bothering him about the new job.",
    },
    {
      word: "vocalist",
      say: "VOH-kuh-list",
      roots: ["vox"],
      meaning: "a singer",
      example: "The band's [vocalist] lost her voice a day before the college fest.",
    },
  ],

  // Each lesson: a story, the words it teaches, one check question.
  lessons: [
    {
      heading: "Fair, unfair and downright wicked",
      words: ["equity", "inequity", "iniquity"],
      text: [
        "Aequus is Latin for equal, and in English it usually appears as equ-. Equity (EK-wuh-tee) is fairness. The describing word is equitable (EK-wuh-tuh-bul), as in an equitable share of the family land.",
        "Equity is not always the same as giving everyone an identical thing. Three children of different heights watching a match over a wall are treated equally if each gets one stool, and equitably if each gets enough stools to see.",
        "You have also met the word in the stock market. Equities are shares, pieces of ownership in a company. Your equity in a flat is the part of its value that is truly yours after subtracting the loan.",
        "Add in-, not. Inequity (in-EK-wuh-tee) is unfairness, and the describing word is inequitable (in-EK-wuh-tuh-bul). A rule that lets only those with fast internet apply for a scholarship is inequitable.",
        "Now change one letter. Iniquity (ih-NIK-wuh-tee) began with the same idea of unfairness but grew much darker: it means wickedness or a grave wrong. The describing word is iniquitous (ih-NIK-wuh-tus). People still joke about a \"den of iniquity\" when they mean a place of bad habits.",
        "Easy to confuse: inequity is about unfairness, iniquity about wickedness, and inequality simply about things not being equal. Two cousins of different heights show inequality, but nobody has committed an inequity.",
      ],
      question: "A landlord forges papers to throw an old widow out of her home. This is best called an act of…",
      options: ["iniquity", "equity", "equanimity"], // the first one is correct
      why: "It is not merely uneven; it is wicked.",
    },
    {
      heading: "Equal night, and the life after dark",
      words: ["equinox", "nocturnal", "nocturne"],
      text: [
        "Nox (also noctis) is Latin for night. Join it to aequus and you get equinox (EE-kwuh-noks), \"equal night\". It comes twice a year, around 20–21 March and 22–23 September, when day and night are nearly the same length. The describing word is equinoctial (ee-kwuh-NOK-shul).",
        "Nocturnal (nok-TUR-nul) describes whatever is active at night. Owls and bats are nocturnal. So is the friend who sends you memes at 3 a.m. and replies to nothing before noon. Flowers that open at night, such as raat ki rani, fit the word too.",
        "A nocturne (NOK-turn) is night turned into art: a gentle, dreamy piece of music, often for the piano. A picture that captures the mood of the night can carry the name too.",
        "Easy to confuse: an equinox is when day and night are about equal. A solstice is when the difference is greatest, giving the longest or shortest day. And nocturnal is the opposite of diurnal (dy-UR-nul), active in the daytime.",
      ],
      question: "An animal sleeps all day and hunts after sunset. It is…",
      options: ["nocturnal", "equinoctial", "equable"], // the first one is correct
      why: "Nox, night: it is active in the dark.",
    },
    {
      heading: "Keeping your balance, inside and out",
      words: ["equanimity", "equable", "equilibrium", "equilibrist"],
      text: [
        "Animus is mind. Equanimity (ee-kwuh-NIM-uh-tee, or ek-wuh-NIM-uh-tee) is an \"equal mind\": calm that does not swing about. Think of the mother who hears that twelve guests are coming for dinner and quietly puts more rice on.",
        "Equable (EK-wuh-bul) describes a person with that steady temper. The noun is equability (ek-wuh-BIL-uh-tee). It also describes weather without big extremes: Bengaluru was long praised for its equable climate.",
        "Libra means a pair of scales, and also a pound weight. That is why the zodiac sign Libra is shown as scales and why the pound is shortened to lb. Equilibrium (ee-kwuh-LIB-ree-um) is equal balance. Physics students meet it when forces cancel out. In daily life you can lose your equilibrium on a slippery floor or after shocking news.",
        "An equilibrist (ih-KWIL-uh-brist) is a professional balancer. The girl walking a rope between two bamboo poles at a roadside show is one.",
        "Easy to confuse: equable and equitable. An equable person is calm. An equitable decision is fair. A judge can be both, but they are different virtues.",
      ],
      question: "The server crashes minutes before the deadline, and Farhan calmly starts working out a backup plan. He shows…",
      options: ["equanimity", "iniquity", "inequity"], // the first one is correct
      why: "His mind stays level under pressure.",
    },
    {
      heading: "Equal sides, and a horse that only looks equal",
      words: ["equilateral", "equestrian", "equine"],
      text: [
        "Latus (also lateris) means side. Equilateral (ee-kwuh-LAT-er-ul) means equal-sided. An equilateral triangle has three equal sides and three angles of 60 degrees.",
        "The same aequus gives you equator, equation, equivalent and equidistant.",
        "Now a trap. Latin equus, with one difference in spelling from aequus, means horse. Equestrian (ih-KWES-tree-un) is about horse riding, and an equestrian is also a rider. A woman rider is sometimes called an equestrienne (ih-kwes-tree-EN).",
        "Equine (EE-kwyne) means horse-like or to do with horses, and it can also be a noun for the horse itself. It sits in a family with canine for dogs, feline for cats and bovine for cattle.",
        "Easy to confuse: in equality and equilateral, equ- means equal. In equestrian and equine, it means horse. Equestrian is about riding and riders, while equine is about the animal. And don't mix up equestrian with pedestrian, who goes on foot.",
      ],
      question: "A hospital ward that treats only horses would deal with…",
      options: ["equine patients", "equilateral patients", "equable patients"], // the first one is correct
      why: "Equus means horse.",
    },
    {
      heading: "Using your voice",
      words: ["vociferous", "vocal", "vocalize", "vocalist"],
      text: [
        "Vox (also vocis) is voice. Add fero, to carry, and you get vociferous (voh-SIF-er-us): carrying a lot of voice. A vociferous crowd at a cricket match, or vociferous demands from a child at the toy shop, cannot be ignored.",
        "Vocal (VOH-kul) can be a plain body word, as in vocal cords, the folds in your throat that make sound. It also describes someone who speaks up freely. Vocal music is music that is sung.",
        "To vocalize (VOH-kuh-lyze) is to give voice to something: a worry, an opinion, a tune. The noun is vocalization (voh-kuh-luh-ZAY-shun). Singers also vocalize as a warm-up, running up and down the notes.",
        "A vocalist (VOH-kuh-list) is a singer, as opposed to an instrumentalist, who plays the tabla, violin or guitar.",
        "Easy to confuse: vocal and vociferous are not equal in volume. A vocal critic speaks openly, perhaps quite politely. A vociferous one is loud and insistent. Also, a vocation is a calling or career. It comes from a related Latin word about calling, but it does not mean voice.",
      ],
      question: "Half the hostel shouts and bangs plates to complain about the mess food. Their complaint is…",
      options: ["vociferous", "nocturnal", "equilateral"], // the first one is correct
      why: "Vox plus fero: they carry plenty of voice.",
    },
  ],

  // Yes / No practice: ["question", correct answer, "reason"]
  yesNo: [
    ["Is an equitable rule a fair one?", true, "Aequus, equal, gives the idea of fairness."],
    ["Would cheating flood victims of their relief money be an iniquity?", true, "It is a wicked act."],
    ["Is inequity another word for justice?", false, "In- means not: it is unfairness."],
    ["Does an equinox bring the longest day of the year?", false, "Day and night are about equal then."],
    ["Is an early-rising sparrow a nocturnal bird?", false, "Nocturnal means active at night."],
    ["Is a nocturne a kind of morning exercise?", false, "It is night-inspired music or art."],
    ["Does a person of equanimity panic at every small problem?", false, "Equanimity is calmness of mind."],
    ["Would an equable person usually be easy to live with?", true, "Such a person is even-tempered."],
    ["Does a tightrope walker depend on equilibrium?", true, "Libra, balance."],
    ["Does an equilateral triangle have one side longer than the others?", false, "All its sides are equal."],
    ["Does equine have to do with horses?", true, "Equus means horse."],
    ["Is an equestrian someone who travels on foot?", false, "An equestrian rides a horse."],
    ["Is a vociferous objection hard to miss?", true, "It is loud and forceful."],
    ["If you vocalize a doubt, do you keep it to yourself?", false, "To vocalize is to voice it."],
    ["Is a vocalist a singer?", true, "Vox means voice."],
    ["Do equity and equine come from the same Latin root?", false, "Equity comes from aequus, equine from equus."],
  ],
});
