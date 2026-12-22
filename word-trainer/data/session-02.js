/* Session 2. Everything for this session is in this one file. */
addSession(2, {
  title: "Two roots, many words: ego and alter",
  intro: "Yesterday's words had relatives. Learn two Latin pieces, \"I\" and \"other\", and pick up a whole family. About 20 minutes.",

  // New roots: "root": ["meaning", "language"]
  roots: {
    "centrum": ["centre", "Latin"],
    "mania": ["madness", "Greek"],
  },

  // [brackets] mark the word inside its example sentence.
  words: [
    {
      word: "egocentric",
      say: "ee-goh-SEN-trik",
      roots: ["ego", "centrum"],
      meaning: "seeing yourself as the centre of everything",
      example: "It was [egocentric] to assume the meeting had been moved just for him.",
    },
    {
      word: "egomaniac",
      say: "ee-goh-MAY-nee-ak",
      roots: ["ego", "mania"],
      meaning: "a person obsessed with themselves to an unhealthy degree",
      example: "The director was an [egomaniac] who put his face on every poster.",
    },
    {
      word: "altruism",
      say: "AL-troo-iz-um",
      roots: ["alter"],
      meaning: "unselfish concern for other people",
      example: "Donating blood to a stranger is a simple act of [altruism].",
    },
    {
      word: "alternate",
      say: "AWL-ter-nayt",
      roots: ["alter"],
      meaning: "to take turns, or to switch between two things",
      example: "The two sisters [alternate] in cooking dinner.",
    },
    {
      word: "alternative",
      say: "awl-TUR-nuh-tiv",
      roots: ["alter"],
      meaning: "another choice",
      example: "With the road flooded, the train was the only [alternative].",
    },
    {
      word: "alteration",
      say: "awl-tuh-RAY-shun",
      roots: ["alter"],
      meaning: "a change made to something",
      example: "The tailor charged extra for the [alteration].",
    },
    {
      word: "altercation",
      say: "awl-ter-KAY-shun",
      roots: ["alter"],
      meaning: "a heated argument",
      example: "A parking dispute grew into a loud [altercation].",
    },
    {
      word: "alter ego",
      say: "AWL-ter EE-goh",
      roots: ["alter", "ego"],
      meaning: "a second self; a friend very like you",
      example: "Meera is so like me that my family calls her my [alter ego].",
    },
  ],

  // Each lesson: a story, the words it teaches, one check question.
  lessons: [
    {
      heading: "How far can \"I\" go?",
      words: ["egocentric", "egomaniac"],
      text: [
        "Ego on its own is now an English word: your picture of yourself. A harsh review can bruise it.",
        "Add centrum, \"centre\", and you get egocentric: someone who treats themselves as the middle of everything. The meeting was moved? It must be about them. The word is both adjective and noun.",
        "Add mania, \"madness\", and you get egomaniac: self-importance that has become an obsession. The adjective is egomaniacal.",
        "Think of a ladder: egoist (looks after self), egocentric (cannot see past self), egomaniac (consumed by self).",
        "You can hear the difference in a meeting. An egocentric colleague assumes every comment is about him. An egomaniac cannot allow a comment that is not.",
        "The trap: egocentric is not always cruel. Small children are naturally egocentric, simply because they have not yet learned to see from another chair.",
      ],
      question: "A ruler renames every city after himself and jails anyone who forgets his birthday. He is an…",
      options: ["egomaniac", "altruist", "ambivert"], // the first one is correct
      why: "This is self-obsession taken to an extreme.",
    },
    {
      heading: "\"Other\" as an idea",
      words: ["altruism", "alternate", "alternative", "alteration"],
      text: [
        "Alter means \"other\", and it hides inside many everyday words.",
        "Altruism is the principle the altruist lives by: concern for the other person. Adjective: altruistic.",
        "To alternate is to go from one to the other and back: odd days you cook, even days I do.",
        "An alternative is the other choice available. \"No alternative\" means no other road.",
        "An alteration makes a thing into something other than it was. The verb is alter.",
        "Notice the pronunciation shift too. To alternate, the action, ends in a clear 'nayt'. An alternate day or an alternate member ends in a soft 'nit'.",
        "The trap: an alteration is a change, an alternative is another choice. A tailor gives you the first; a menu gives you the second.",
      ],
      question: "The restaurant is full, so you suggest the café next door. You are offering an…",
      options: ["alternative", "alteration", "altercation"], // the first one is correct
      why: "It is another choice.",
    },
    {
      heading: "When the other person disagrees, or agrees",
      words: ["altercation", "alter ego"],
      text: [
        "An altercation is a heated argument: your view against the other person's, loudly. It is stronger than a disagreement and usually shorter than a feud.",
        "An alter ego is your \"other I\": a friend so like you that one of you can finish the other's order. It can also mean a second side of yourself, such as the bold stage character of a shy singer.",
        "Think of the last shouting match you saw at a ticket counter. That was an altercation. A quiet difference of opinion over tea is not.",
        "The trap: altercation, alteration and alternation sit close together in the dictionary. Say each slowly once before you write it.",
      ],
      question: "Two drivers shout at each other over a scratched bumper. This is an…",
      options: ["altercation", "alter ego", "alteration"], // the first one is correct
      why: "A loud quarrel.",
    },
  ],

  // Yes / No practice: ["question", correct answer, "reason"]
  yesNo: [
    ["Is an egocentric person good at seeing your point of view?", false, "They see from their own centre."],
    ["Does alternating mean doing the same thing every time?", false, "It means switching."],
    ["Can a tailor make an alteration?", true, "A change to the garment."],
    ["Is an altercation a calm discussion?", false, "It is heated."],
    ["Is your alter ego likely to share your tastes?", true, "They are your other self."],
    ["Is altruism a trait of selfish people?", false, "It is the opposite."],
  ],
});
