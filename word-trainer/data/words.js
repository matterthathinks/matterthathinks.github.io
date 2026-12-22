/* Word list. One object per word. [brackets] mark the word inside its example. */
const BASE = [
  {
    "w": "egoist",
    "s": 1,
    "p": "EE-goh-ist",
    "r": [
      "ego"
    ],
    "m": "a person who puts their own interest first",
    "e": "Ever the [egoist], he asked what was in it for him before agreeing to help."
  },
  {
    "w": "egotist",
    "s": 1,
    "p": "EE-goh-tist",
    "r": [
      "ego"
    ],
    "m": "a person who keeps talking about how great they are",
    "e": "The [egotist] turned every conversation back to his own achievements."
  },
  {
    "w": "altruist",
    "s": 1,
    "p": "AL-troo-ist",
    "r": [
      "alter"
    ],
    "m": "a person who puts others' welfare ahead of their own",
    "e": "An [altruist] at heart, she spent her bonus on a stranger's hospital bill."
  },
  {
    "w": "introvert",
    "s": 1,
    "p": "IN-truh-vurt",
    "r": [
      "intro",
      "verto"
    ],
    "m": "a person whose attention turns mostly inward",
    "e": "As an [introvert], Ravi recharges with a quiet evening alone."
  },
  {
    "w": "extrovert",
    "s": 1,
    "p": "EKS-truh-vurt",
    "r": [
      "extro",
      "verto"
    ],
    "m": "a person whose attention turns mostly outward, to people and action",
    "e": "The office [extrovert] knew everyone by name within a week."
  },
  {
    "w": "ambivert",
    "s": 1,
    "p": "AM-bi-vurt",
    "r": [
      "ambi",
      "verto"
    ],
    "m": "a person who is partly introvert and partly extrovert",
    "e": "An [ambivert] can enjoy the party and also enjoy leaving it."
  },
  {
    "w": "misanthrope",
    "s": 1,
    "p": "MIS-un-throhp",
    "r": [
      "misein",
      "anthropos"
    ],
    "m": "a person who hates or distrusts people in general",
    "e": "After years of betrayal, the old [misanthrope] trusted only his dog."
  },
  {
    "w": "misogynist",
    "s": 1,
    "p": "mi-SOJ-uh-nist",
    "r": [
      "misein",
      "gyne"
    ],
    "m": "a person who hates or looks down on women",
    "e": "His remarks about female colleagues showed him to be a [misogynist]."
  },
  {
    "w": "misogamist",
    "s": 1,
    "p": "mi-SOG-uh-mist",
    "r": [
      "misein",
      "gamos"
    ],
    "m": "a person who hates marriage",
    "e": "A confirmed [misogamist], she called every wedding invitation a warning."
  },
  {
    "w": "ascetic",
    "s": 1,
    "p": "uh-SET-ik",
    "r": [
      "asketes"
    ],
    "m": "a person who lives very simply and denies themselves comforts",
    "e": "He lived like an [ascetic]: one mat, one meal, no phone."
  },
  {
    "w": "egocentric",
    "s": 2,
    "p": "ee-goh-SEN-trik",
    "r": [
      "ego",
      "centrum"
    ],
    "m": "seeing yourself as the centre of everything",
    "e": "It was [egocentric] to assume the meeting had been moved just for him."
  },
  {
    "w": "egomaniac",
    "s": 2,
    "p": "ee-goh-MAY-nee-ak",
    "r": [
      "ego",
      "mania"
    ],
    "m": "a person obsessed with themselves to an unhealthy degree",
    "e": "The director was an [egomaniac] who put his face on every poster."
  },
  {
    "w": "altruism",
    "s": 2,
    "p": "AL-troo-iz-um",
    "r": [
      "alter"
    ],
    "m": "unselfish concern for other people",
    "e": "Donating blood to a stranger is a simple act of [altruism]."
  },
  {
    "w": "alternate",
    "s": 2,
    "p": "AWL-ter-nayt",
    "r": [
      "alter"
    ],
    "m": "to take turns, or to switch between two things",
    "e": "The two sisters [alternate] in cooking dinner."
  },
  {
    "w": "alternative",
    "s": 2,
    "p": "awl-TUR-nuh-tiv",
    "r": [
      "alter"
    ],
    "m": "another choice",
    "e": "With the road flooded, the train was the only [alternative]."
  },
  {
    "w": "alteration",
    "s": 2,
    "p": "awl-tuh-RAY-shun",
    "r": [
      "alter"
    ],
    "m": "a change made to something",
    "e": "The tailor charged extra for the [alteration]."
  },
  {
    "w": "altercation",
    "s": 2,
    "p": "awl-ter-KAY-shun",
    "r": [
      "alter"
    ],
    "m": "a heated argument",
    "e": "A parking dispute grew into a loud [altercation]."
  },
  {
    "w": "alter ego",
    "s": 2,
    "p": "AWL-ter EE-goh",
    "r": [
      "alter",
      "ego"
    ],
    "m": "a second self; a friend very like you",
    "e": "Meera is so like me that my family calls her my [alter ego]."
  },
  {
    "w": "ambidextrous",
    "s": 3,
    "p": "am-bi-DEK-strus",
    "r": [
      "ambi",
      "dexter"
    ],
    "m": "able to use both hands equally well",
    "e": "Being [ambidextrous], he wrote with his left hand while his right rested."
  },
  {
    "w": "dexterous",
    "s": 3,
    "p": "DEK-strus",
    "r": [
      "dexter"
    ],
    "m": "skilful, especially with the hands",
    "e": "The [dexterous] watchmaker fitted a screw smaller than a rice grain."
  },
  {
    "w": "sinister",
    "s": 3,
    "p": "SIN-uh-ster",
    "r": [
      "sinister"
    ],
    "m": "suggesting evil or danger",
    "e": "There was something [sinister] about the unsigned note."
  },
  {
    "w": "gauche",
    "s": 3,
    "p": "GOHSH",
    "r": [
      "gauche"
    ],
    "m": "socially clumsy or tactless",
    "e": "Asking about her salary at the funeral was painfully [gauche]."
  },
  {
    "w": "adroit",
    "s": 3,
    "p": "uh-DROYT",
    "r": [
      "droit"
    ],
    "m": "clever and skilful in handling situations",
    "e": "Her [adroit] answer pleased both sides without promising anything."
  },
  {
    "w": "anthropology",
    "s": 3,
    "p": "an-thruh-POL-uh-jee",
    "r": [
      "anthropos",
      "logos"
    ],
    "m": "the study of humankind and its development",
    "e": "She studied [anthropology] to learn how early societies lived."
  },
  {
    "w": "philanthropist",
    "s": 3,
    "p": "fi-LAN-thruh-pist",
    "r": [
      "philein",
      "anthropos"
    ],
    "m": "a person who gives money or time to help people",
    "e": "A local [philanthropist] paid for the school's new library."
  },
  {
    "w": "gynecologist",
    "s": 3,
    "p": "gy-nuh-KOL-uh-jist",
    "r": [
      "gyne",
      "logos"
    ],
    "m": "a doctor who specialises in women's health",
    "e": "She booked an appointment with a [gynecologist]."
  },
  {
    "w": "monogamy",
    "s": 3,
    "p": "muh-NOG-uh-mee",
    "r": [
      "monos",
      "gamos"
    ],
    "m": "marriage to one person at a time",
    "e": "[monogamy] is the legal norm in most countries."
  },
  {
    "w": "bigamy",
    "s": 3,
    "p": "BIG-uh-mee",
    "r": [
      "bi",
      "gamos"
    ],
    "m": "marrying someone while still married to another",
    "e": "He was charged with [bigamy] after a second wedding surfaced."
  },
  {
    "w": "polygamy",
    "s": 3,
    "p": "puh-LIG-uh-mee",
    "r": [
      "polys",
      "gamos"
    ],
    "m": "having more than one spouse at a time",
    "e": "The novel is set in a society that allowed [polygamy]."
  },
  {
    "w": "polygyny",
    "s": 3,
    "p": "puh-LIJ-uh-nee",
    "r": [
      "polys",
      "gyne"
    ],
    "m": "one man having several wives",
    "e": "Historians note that the king practised [polygyny]."
  },
  {
    "w": "polyandry",
    "s": 3,
    "p": "POL-ee-an-dree",
    "r": [
      "polys",
      "andros"
    ],
    "m": "one woman having several husbands",
    "e": "The anthropologist documented [polyandry] in a mountain village."
  },
  {
    "w": "misanthropy",
    "s": 3,
    "p": "mi-SAN-thruh-pee",
    "r": [
      "misein",
      "anthropos"
    ],
    "m": "hatred or distrust of people",
    "e": "His [misanthropy] softened once his neighbours nursed him through a fever."
  },
  {
    "w": "misogyny",
    "s": 3,
    "p": "mi-SOJ-uh-nee",
    "r": [
      "misein",
      "gyne"
    ],
    "m": "hatred of or prejudice against women",
    "e": "The campaign called out [misogyny] in online abuse."
  },
  {
    "w": "misogamy",
    "s": 3,
    "p": "mi-SOG-uh-mee",
    "r": [
      "misein",
      "gamos"
    ],
    "m": "hatred of marriage",
    "e": "His jokes about weddings hid a real [misogamy]."
  },
  {
    "w": "asceticism",
    "s": 3,
    "p": "uh-SET-uh-siz-um",
    "r": [
      "asketes"
    ],
    "m": "a life of strict self-denial",
    "e": "The monk's [asceticism] meant no bed, only a wooden board."
  }
];
