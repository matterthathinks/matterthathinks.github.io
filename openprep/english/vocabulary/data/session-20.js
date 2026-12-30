/* Session 20. Everything for this session is in this one file. */
addSession(20, {
  title: "Equal and unequal",
  intro: "Last time you met disparage and equivocate. Now we follow their roots, two Latin words for \"equal\", into gaps, equals, straight answers and slippery ones. About 40 minutes; you can stop after any lesson and resume.",

  // New roots: "root": ["meaning", "language"]
  roots: {
    "duplus": ["double", "Latin"],
    "intendere": ["to aim at, to mean", "Latin"],
  },

  // [brackets] mark the word inside its example sentence.
  words: [
    {
      word: "parity",
      say: "PAIR-uh-tee",
      roots: ["par"],
      meaning: "equality, especially in pay, position or value",
      example: "The contract teachers are asking for [parity] in pay with permanent staff doing the same work.",
    },
    {
      word: "disparity",
      say: "dis-PAIR-uh-tee",
      roots: ["dis", "par"],
      meaning: "a noticeable difference or inequality",
      example: "The [disparity] between the two schools was clear: one had a science lab, the other barely had benches.",
    },
    {
      word: "disparate",
      say: "DIS-puh-rit",
      roots: ["dis", "par"],
      meaning: "so different in kind that they can hardly be compared",
      example: "Our hostel wing brought together [disparate] people: a chess champion, a farmer's son and a heavy metal drummer.",
    },
    {
      word: "disparagement",
      say: "dis-PAIR-ij-munt",
      roots: ["dis", "par"],
      meaning: "the act of belittling; words that run someone or something down",
      example: "Years of [disparagement] from relatives had made him shy about showing his sketches.",
    },
    {
      word: "peer",
      say: "PEER",
      roots: ["par"],
      meaning: "a person who is your equal in age, rank or ability",
      example: "She finds it easier to ask a [peer] for help than to go to the professor.",
    },
    {
      word: "equivocation",
      say: "ih-kwiv-uh-KAY-shun",
      roots: ["aequus", "vox"],
      meaning: "deliberately vague talk that avoids committing to an answer",
      example: "After ten minutes of [equivocation], the builder still had not given us a handover date.",
    },
    {
      word: "equivocal",
      say: "ih-KWIV-uh-kul",
      roots: ["aequus", "vox"],
      meaning: "open to two readings, often on purpose; not clear either way",
      example: "His [equivocal] \"let's see\" left us unsure whether he was coming to Goa.",
    },
    {
      word: "unequivocal",
      say: "un-ih-KWIV-uh-kul",
      roots: ["un", "aequus", "vox"],
      meaning: "completely clear, leaving no room for doubt",
      example: "Amma gave an [unequivocal] no to the idea of a midnight bike ride.",
    },
    {
      word: "ambiguous",
      say: "am-BIG-yoo-us",
      roots: ["ambi"],
      meaning: "able to be understood in more than one way",
      example: "The message \"Call me when you are free, it's about the job\" felt worryingly [ambiguous].",
    },
    {
      word: "double entendre",
      say: "DOO-blahn-TAHN-druh",
      roots: ["duplus", "intendere"],
      meaning: "a word or remark with two meanings, one of them cheeky or suggestive",
      example: "The comedian's [double entendre] made the adults smirk while the children looked puzzled.",
    },
  ],

  // Each lesson: a story, the words it teaches, one check question.
  lessons: [
    {
      heading: "Level, or not level",
      words: ["parity", "disparity"],
      text: [
        "Par is Latin for equal. When you say your health is \"not up to par\", you mean it is not at its usual level. Golfers use par for the expected number of strokes.",
        "Parity (PAIR-uh-tee) is the state of being equal. You will meet it in news about money and work: pay parity between two groups of employees, or parity between the pension of old and new retirees.",
        "Put dis-, apart or away, in front and the level breaks. Disparity (dis-PAIR-uh-tee) is a gap or inequality. Think of the disparity between rent in Bengaluru and rent in a district town, or between what an advertisement promises and what arrives in the parcel.",
        "We usually speak of disparity between two things, or disparity in something: a disparity in income, in age, in marks.",
        "Easy to confuse: parity sounds like parody, which is a funny imitation, and like purity, which is being clean or unmixed. Also, not every difference is a disparity. Two friends liking different ice creams is just a difference. The word suits a gap in level or amount, often one that seems unfair or surprising.",
      ],
      question: "Two clerks do identical work, but one is paid almost double. The situation shows a…",
      options: ["disparity", "parity", "double entendre"], // the first one is correct
      why: "Dis-, apart, plus par: the two are not level.",
    },
    {
      heading: "Far apart, run down, and on your level",
      words: ["disparate", "disparagement", "peer"],
      text: [
        "Disparate (DIS-puh-rit) describes things that are different at the core. A thali can bring disparate tastes to one plate: bitter, sweet, sour and fiery. Notice the stress moves to the front: dis-PAIR-ity, but DIS-parate.",
        "You learned disparage as to belittle: to push someone below par. The noun is disparagement (dis-PAIR-ij-munt) and the describing word is disparaging. \"Oh, you still write poetry?\" said with a raised eyebrow is a disparaging remark. A steady supply of such remarks is disparagement.",
        "A peer (PEER) is someone on a par with you: your batchmate, a colleague at the same level. Peer pressure is the push you feel from equals, like buying an expensive phone because the whole group has one. Peer review means other experts in the field check a researcher's work.",
        "The family has more members. A pair is two matching things, such as chappals. To compare is to set things side by side to see how equal they are, with com- meaning together.",
        "Easy to confuse: in Britain a peer can also be a noble, such as a lord, which seems the opposite of an ordinary equal. To peer is also to look hard, as at tiny print. And disparate is not desperate (DES-puh-rit), which means having almost lost hope.",
      ],
      question: "Your batchmate, who joined the company on the same day in the same role, is your…",
      options: ["peer", "disparity", "disparagement"], // the first one is correct
      why: "Par, equal: you stand on the same level.",
    },
    {
      heading: "Two voices, or one clear voice",
      words: ["equivocation", "equivocal", "unequivocal"],
      text: [
        "Aequus means equal, and vox (also vocis) means voice. You already know equivocate, to speak with both voices so that nobody can pin you down.",
        "The noun is equivocation (ih-kwiv-uh-KAY-shun). The describing word is equivocal (ih-KWIV-uh-kul). Ask a friend whether he liked your cooking and hear, \"It was definitely something!\" That is equivocal. Test results that point neither way are also called equivocal, even though nobody is trying to fool you.",
        "Add un-, not. Unequivocal (un-ih-KWIV-uh-kul) means there is only one voice and it is loud and clear. An unequivocal yes, an unequivocal apology, unequivocal proof. The adverb is unequivocally.",
        "A good apology is unequivocal: \"I was wrong, and I am sorry.\" An equivocal one goes, \"I am sorry if you felt that something I may have said was hurtful.\" You have probably received both.",
        "Easy to confuse: equivocal looks as if it should mean \"equal\" or \"fair\". It means unclear. A fair division is equitable. Also, the opposite is unequivocal, so don't write \"inequivocal\".",
      ],
      question: "The principal says, \"Ragging will lead to expulsion. No exceptions.\" The statement is…",
      options: ["unequivocal", "equivocal", "disparate"], // the first one is correct
      why: "Un-, not, plus two equal voices: only one meaning is left.",
    },
    {
      heading: "Two meanings, by accident or by design",
      words: ["ambiguous", "double entendre"],
      text: [
        "Ambi- means both, as in ambivert and ambidextrous. Ambiguous (am-BIG-yoo-us) describes something that can go both ways. The noun is ambiguity (am-buh-GYOO-uh-tee).",
        "\"I saw the man with the binoculars.\" Did you use binoculars, or was he holding them? Nobody planned the puzzle; the sentence just allows both. That is ambiguity, and in exam instructions or rent agreements it can cause real trouble.",
        "The key difference: equivocal talk is usually vague on purpose, to dodge. Ambiguous wording is often an accident.",
        "A double entendre (DOO-blahn-TAHN-druh) is a phrase we borrowed from French. It comes from old words for \"double\" and \"to mean\", built on Latin duplus and intendere. One meaning is innocent and the other is naughty, and the speaker usually knows it. Old comedy films and some wedding songs are fond of them.",
        "Easy to confuse: a pun is any play on words and may be perfectly clean. A double entendre carries that cheeky second meaning. And ambiguous is not ambitious, which means eager to achieve.",
      ],
      question: "A notice reads, \"Visitors may not park here today.\" Readers can't tell if it means parking is banned or only uncertain. The notice is…",
      options: ["ambiguous", "unequivocal", "disparaging"], // the first one is correct
      why: "Ambi-, both: it can be read two ways without anyone meaning it to.",
    },
  ],

  // Yes / No practice: ["question", correct answer, "reason"]
  yesNo: [
    ["If two posts have parity of pay, does one earn far more?", false, "Parity means equality."],
    ["Is a huge gap between the rich and the poor a disparity?", true, "It is a marked inequality."],
    ["Are a tractor, a lullaby and a tax form disparate things?", true, "They are different at the core."],
    ["Is disparagement a form of praise?", false, "It runs a person down."],
    ["Is your class ten teacher your peer while you are her student?", false, "A peer is an equal in rank or position."],
    ["Can peer pressure come from friends of your own age?", true, "Peers are equals."],
    ["Does equivocation give the listener a firm answer?", false, "It avoids committing."],
    ["Could a shrug and \"maybe, maybe not\" be called equivocal?", true, "It points neither way."],
    ["Does an unequivocal statement leave you guessing?", false, "It is completely clear."],
    ["Can a sentence be ambiguous even if the writer did not mean it to be?", true, "Ambiguity is often accidental."],
    ["Does an ambiguous instruction have exactly one possible meaning?", false, "Ambi- means both."],
    ["Does a double entendre have a second, cheeky meaning?", true, "That is what sets it apart from plain ambiguity."],
    ["Do parity, disparity and peer share a root?", true, "All come from par, equal."],
    ["Do equivocal and unequivocal contain a root for \"voice\"?", true, "Vox means voice."],
  ],
});
