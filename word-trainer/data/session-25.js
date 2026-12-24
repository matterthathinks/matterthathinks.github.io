/* Session 25. Everything for this session is in this one file. */
addSession(25, {
  title: "Unsaid, to oneself, the long way round",
  intro: "More ways of speaking and of not speaking: what everyone understands but nobody says, talking to yourself, throwing your voice, chatting the everyday way and going round in circles. About 40 minutes; you can stop after any lesson and resume.",

  // New roots: "root": ["meaning", "language"]
  roots: {
    "re": ["again, back", "Latin"],
    "solus": ["alone", "Latin"],
    "venter": ["belly", "Latin"],
    "circum": ["around", "Latin"],
  },

  // [brackets] mark the word inside its example sentence.
  words: [
    {
      word: "tacit",
      say: "TAS-it",
      roots: ["taceo"],
      meaning: "understood or agreed without being said",
      example: "There is a [tacit] rule at home that nobody touches Dadi's chair.",
    },
    {
      word: "reticent",
      say: "RET-uh-sunt",
      roots: ["re", "taceo"],
      meaning: "unwilling to say much about one's thoughts or feelings",
      example: "Meera will discuss any film for hours but is [reticent] about her exam result.",
    },
    {
      word: "soliloquy",
      say: "suh-LIL-uh-kwee",
      roots: ["solus", "loquor"],
      meaning: "a speech spoken to oneself, especially by a character in a play",
      example: "In the [soliloquy], the prince stands alone and argues with himself about what to do.",
    },
    {
      word: "ventriloquist",
      say: "ven-TRIL-uh-kwist",
      roots: ["venter", "loquor"],
      meaning: "a performer who speaks so that the voice seems to come from somewhere else",
      example: "The [ventriloquist] at the school annual day had a cheeky puppet who insulted the principal.",
    },
    {
      word: "colloquial",
      say: "kuh-LOH-kwee-ul",
      roots: ["con", "loquor"],
      meaning: "used in ordinary, informal conversation",
      example: "\"What's the scene tonight?\" is fine among friends, but too [colloquial] for an email to the dean.",
    },
    {
      word: "circumlocution",
      say: "sur-kum-loh-KYOO-shun",
      roots: ["circum", "loquor"],
      meaning: "a roundabout way of saying something, using many words where few would do",
      example: "\"We are going through a phase of reduced inflow\" was his [circumlocution] for \"We have no money.\"",
    },
  ],

  // Each lesson: a story, the words it teaches, one check question.
  lessons: [
    {
      heading: "What stays unsaid",
      words: ["tacit", "reticent"],
      text: [
        "You met taceo, to be silent, in taciturn (TAS-uh-turn). The noun, once more, is taciturnity (tas-uh-TUR-nuh-tee): a settled habit of not talking. Two more words grow from the same silence.",
        "Tacit (TAS-it) describes something that is understood although nobody has put it into words. The noun is tacitness (TAS-it-nus).",
        "Think of a hostel room. Nobody ever held a meeting about it, yet all three roommates know that the one with an exam tomorrow gets the table lamp. That is a tacit agreement. Or a father slides the TV remote towards his daughter when her serial starts. Tacit permission, not a syllable spent.",
        "Now add re-, again or back. In Latin, taceo changes its a to i after it, which gives us reticent (RET-uh-sunt). The \"again\" has mostly faded from the meaning. A reticent person holds back from speaking, perhaps out of shyness, caution or a wish to keep something private. The nouns are reticence (RET-uh-suns) and, less often, reticency (RET-uh-sun-see).",
        "You ask a friend how the interview went. She has been chattering all evening, and suddenly it is only \"It was okay\" and a long look at her chai. She is reticent about that one subject.",
        "Easy to confuse: tacit is for agreements, approval, understanding and the like. We don't call a person tacit. Taciturn is a person who generally talks little. Reticent is a person holding something back, and even a chatterbox can be reticent about salary or heartbreak. Reticent is also not quite the same as reluctant: you can be reluctant to wake up, but reticence is about speaking or revealing.",
      ],
      question: "Nobody has ever said it, but everyone in the office knows you don't call the manager during lunch. This understanding is…",
      options: ["tacit", "colloquial", "circumlocutory"], // the first one is correct
      why: "It is understood in silence.",
    },
    {
      heading: "Talking alone, and talking from the belly",
      words: ["soliloquy", "ventriloquist"],
      text: [
        "Loquor, to speak, gave you loquacious, with its nouns loquacity (loh-KWAS-uh-tee) and loquaciousness (loh-KWAY-shus-nus). The same root is busy in several other words.",
        "Join it to solus, alone (think of a solo song), and you get soliloquy (suh-LIL-uh-kwee): speaking alone. In a play, the character voices private thoughts so that the audience can hear them, while the other characters are taken not to. The person delivering it is a soliloquist (suh-LIL-uh-kwist), and the verb is to soliloquize (suh-LIL-uh-kwize).",
        "You soliloquize too. \"Keys. Where did I keep the keys? Fridge? Why would they be in the fridge?\"",
        "Venter means belly. A ventriloquist (ven-TRIL-uh-kwist) was, going by the roots, a belly-speaker, because people once imagined the voice came from the stomach. In fact the performer speaks while barely moving the lips, and the puppet gets the credit.",
        "The art is ventriloquism (ven-TRIL-uh-kwiz-um), the adjective is ventriloquistic (ven-tril-uh-KWIS-tik) and the verb is to ventriloquize (ven-TRIL-uh-kwize). A child hiding behind the sofa and making the teddy bear demand biscuits is attempting a ventriloquistic act, with mixed success.",
        "Easy to confuse: a soliloquy is not any long speech. A monologue is a long speech by one person and may be addressed to others, like your relative's lecture on engineering versus medicine. A soliloquy is meant for the speaker's own ears. And a ventriloquist is not a mimic: a mimic copies other people's voices, while a ventriloquist makes a voice seem to come from elsewhere.",
      ],
      question: "Alone on stage, a character wonders aloud whether to forgive her brother. She is delivering a…",
      options: ["soliloquy", "circumlocution", "colloquialism"], // the first one is correct
      why: "Solus plus loquor: speaking alone.",
    },
    {
      heading: "The everyday way and the long way",
      words: ["colloquial", "circumlocution"],
      text: [
        "Con- means with or together, and before the letter l it becomes col-. Speaking together is conversation, so colloquial (kuh-LOH-kwee-ul) language is the language of conversation: relaxed and informal.",
        "An expression of this kind is a colloquialism (kuh-LOH-kwee-uh-liz-um). \"I'm stuffed\" after the third helping of biryani is a colloquialism. \"I have eaten sufficiently\" is what you might say if the food inspector were listening.",
        "Now circum, around, as in circumference. Circumlocution (sur-kum-loh-KYOO-shun) is talking around a thing instead of naming it. The adjective is circumlocutory (sur-kum-LOK-yuh-tor-ee).",
        "You want to borrow money. You begin with the weather, move to rising prices, praise your friend's generosity, mention that month-ends are hard for everyone, and ten minutes later arrive at five hundred rupees. A magnificent circumlocution.",
        "Easy to confuse: colloquial does not mean wrong, rude or slangy. It is perfectly good English for a casual setting. Circumlocution is a cousin of verbose, but not a twin. Verbose means using too many words; circumlocution means going round the point, often to avoid saying it directly. And it has nothing to do with location.",
      ],
      question: "Asked whether he broke the cup, the boy talks about gravity, slippery floors and the cat. His answer is…",
      options: ["circumlocutory", "tacit", "taciturn"], // the first one is correct
      why: "He goes all around the point.",
    },
  ],

  // Yes / No practice: ["question", correct answer, "reason"]
  yesNo: [
    ["Is a tacit agreement written down and signed?", false, "Tacit means unspoken."],
    ["Can a nod give tacit approval?", true, "Approval without words."],
    ["Would a reticent person pour out her worries to a stranger?", false, "She holds back."],
    ["Can a talkative man be reticent about his salary?", true, "Reticence can cover just one subject."],
    ["Does taciturnity describe a habit of talking very little?", true, "Taceo, to be silent."],
    ["Does a soliloquist need someone to reply?", false, "The speech is to oneself."],
    ["If you soliloquize in the bathroom, are you talking to yourself?", true, "Solus, alone, and loquor, speak."],
    ["Does ventriloquism depend on moving the lips widely?", false, "The lips barely move."],
    ["Does venter mean voice?", false, "It means belly."],
    ["Is a colloquialism suited to a chat with friends?", true, "It is conversational language."],
    ["Is every colloquial expression a grammatical mistake?", false, "Informal is not the same as wrong."],
    ["Does a circumlocutory reply come straight to the point?", false, "It goes around it."],
    ["Do colloquial and circumlocution share a root?", true, "Both come from loquor."],
    ["Does loquacity mean fondness for talking?", true, "Loquor again."],
  ],
});
