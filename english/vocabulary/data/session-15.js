/* Session 15. Everything for this session is in this one file. */
addSession(15, {
  title: "Fame, habit and family",
  intro: "The family members of last session's describing words, plus a set of words about birth, genes and ancestors. About 30 minutes; you can stop and resume.",

  // New roots: "root": ["meaning", "language"]
  roots: {
    "heres": ["heir", "Latin"],
  },

  // [brackets] mark the word inside its example sentence.
  words: [
    {
      word: "notoriety",
      say: "noh-tuh-RY-uh-tee",
      roots: ["notus"],
      meaning: "fame for something bad or scandalous",
      example: "The hostel cook gained [notoriety] for putting sugar in everything.",
    },
    {
      word: "consummation",
      say: "kon-suh-MAY-shun",
      roots: ["con", "summus"],
      meaning: "the completion of something, bringing it to its highest or final point",
      example: "The signing was the [consummation] of two years of talks.",
    },
    {
      word: "consummacy",
      say: "kun-SUM-uh-see",
      roots: ["con", "summus"],
      meaning: "the state of being highly skilled or perfect",
      example: "The [consummacy] of her Odissi performance left the hall silent.",
    },
    {
      word: "incorrigibility",
      say: "in-kor-i-juh-BIL-uh-tee",
      roots: ["in", "corrigo"],
      meaning: "the state of being beyond correction or reform",
      example: "After the fifth broken window, the boy's [incorrigibility] was the talk of the lane.",
    },
    {
      word: "inveteracy",
      say: "in-VET-uh-ruh-see",
      roots: ["vetus"],
      meaning: "the state of being long and firmly fixed in a habit",
      example: "Such is the [inveteracy] of his nail-biting that he does it in interviews.",
    },
    {
      word: "veteran",
      say: "VET-uh-run",
      roots: ["vetus"],
      meaning: "a person with long experience, especially someone who has served in the armed forces",
      example: "My grandfather, an army [veteran], still polishes his shoes every morning.",
    },
    {
      word: "genetics",
      say: "juh-NET-iks",
      roots: ["genesis"],
      meaning: "the science of how characteristics pass from parents to children",
      example: "A chapter on [genetics] explained why two brown-eyed parents can have a child with lighter eyes.",
    },
    {
      word: "gene",
      say: "jeen",
      roots: ["genesis"],
      meaning: "a unit of heredity: a stretch of DNA that carries instructions passed from parent to child",
      example: "Meera jokes that she got the [gene] for singing loudly, not well.",
    },
    {
      word: "genealogy",
      say: "jee-nee-AL-uh-jee",
      roots: ["genesis", "logos"],
      meaning: "the study of family descent and ancestors",
      example: "An old family register at Puri started his interest in [genealogy].",
    },
    {
      word: "genital",
      say: "JEN-i-tul",
      roots: ["genesis"],
      meaning: "to do with reproduction or the sex organs",
      example: "The doctor explained that a [genital] infection is common and treatable, and nothing to hide.",
    },
    {
      word: "genesis",
      say: "JEN-uh-sis",
      roots: ["genesis"],
      meaning: "the origin or beginning of something",
      example: "A broken lunch box was the [genesis] of her small tiffin business.",
    },
    {
      word: "hereditary",
      say: "huh-RED-i-ter-ee",
      roots: ["heres"],
      meaning: "passed from parents to children; also, passed down by right of birth",
      example: "His doctor asked whether diabetes was [hereditary] in the family.",
    },
  ],

  // Each lesson: a story, the words it teaches, one check question.
  lessons: [
    {
      heading: "Bad fame and finishing touches",
      words: ["notoriety", "consummation", "consummacy"],
      text: [
        "Last time you met the adjectives. Now meet their noun cousins. Notus is known, and notoriety is the reputation of a notorious person or thing. \"The road's notoriety\" is not something a town puts on its welcome board.",
        "A gentler relative is noted, meaning well known for something good. Compare childlike (sweet and innocent) with childish (silly): a small change of ending can turn praise into a complaint.",
        "Summus is highest. You can see it in summit, the top of a mountain, and in sum. To consummate (KON-suh-mayt) a deal is to complete it, and the completion is its consummation. Used about a marriage, it refers to the couple's first sexual union, so pick the context carefully.",
        "From the adjective consummate (KON-suh-mut) come two nouns for great skill: consummacy and consummateness. Both are rare. Most people would say \"mastery\".",
        "The trap: same spelling, two sounds. KON-suh-mut describes a person. KON-suh-mayt is something you do.",
      ],
      question: "A film star becomes known everywhere for a shameful scandal. He has gained…",
      options: ["notoriety", "consummacy", "genealogy"], // the first one is correct
      why: "Fame for something bad is notoriety.",
    },
    {
      heading: "Old habits and old hands",
      words: ["incorrigibility", "inveteracy", "veteran"],
      text: [
        "The ending -ity or -ness turns a description into a thing. Incorrigible gives incorrigibility, also called incorrigibleness: the quality of refusing all correction.",
        "Vetus is old. Inveterate gives inveteracy, or inveterateness, the deep-rootedness of a habit. If you have tried to stop checking your phone first thing and failed for a year, you know it well.",
        "A veteran also comes from vetus. It can be a former soldier or anyone long experienced: a veteran journalist, a veteran of twelve wedding seasons as a caterer. It works as a noun and a describing word.",
        "Easy to confuse: veteran and veterinarian. A veterinarian is an animal doctor. Also, veteran is usually respectful, while inveterate is usually a complaint.",
      ],
      question: "She has taught in the same school for thirty years and can calm any class. She is a … teacher.",
      options: ["veteran", "hereditary", "genital"], // the first one is correct
      why: "A veteran has long experience.",
    },
    {
      heading: "The science of what we inherit",
      words: ["genetics", "gene"],
      text: [
        "You met genesis, birth or origin, in psychogenic and congenital. Genetics studies how features travel from parents to children. The scientist is a geneticist (juh-NET-uh-sist) and the describing word is genetic.",
        "A gene (jeen) is one unit of that inheritance, a stretch of DNA. Many features depend on several genes together with food, surroundings and habits. So \"it's in my genes\" is rarely the whole story.",
        "Easy to confuse: gene and jeans. One you inherit; the other you might borrow from your sister without asking.",
      ],
      question: "A scientist studies why a certain blood disorder runs from parents to children. Her field is…",
      options: ["genetics", "genealogy", "genesis"], // the first one is correct
      why: "Genetics studies inheritance.",
    },
    {
      heading: "Origins, ancestors and family traits",
      words: ["genealogy", "genital", "genesis", "hereditary"],
      text: [
        "Genealogy is the study of family lines. The person is a genealogist and the describing word is genealogical (jee-nee-uh-LOJ-i-kul), as in a genealogical chart, or family tree. Spell it with -alogy, not -ology.",
        "Genital describes the organs of reproduction. It is a plain medical word, fine to use with a doctor.",
        "Genesis is the start of anything: the genesis of an idea, a quarrel, a company. Genesis is also the first book of the Bible, which tells of creation.",
        "Hereditary comes from the Latin heres, heir. A hereditary trait comes from parents through genes. A hereditary title or post passes down the family too.",
        "The trap: congenital and hereditary. Congenital means present at birth, whatever the cause, such as an infection during pregnancy. Hereditary means passed down in the family, and some such conditions appear only later in life. A condition can also be both.",
      ],
      question: "Ravi is drawing a family tree going back seven generations. He is interested in…",
      options: ["genealogy", "genetics", "consummation"], // the first one is correct
      why: "Genealogy is the study of ancestors and descent.",
    },
  ],

  // Yes / No practice: ["question", correct answer, "reason"]
  yesNo: [
    ["Is notoriety something most shopkeepers hope for?", false, "It is fame for something bad."],
    ["If a deal reaches consummation, has it been completed?", true, "Consummation is completion."],
    ["Does consummacy suggest clumsiness?", false, "It means great skill."],
    ["Does incorrigibility make reform easy?", false, "It means correction does not work."],
    ["Would a habit begun yesterday show inveteracy?", false, "Inveteracy takes a long time."],
    ["Can a person be a veteran of politics without having been a soldier?", true, "It can mean anyone with long experience."],
    ["Is a geneticist mainly a student of rocks?", false, "A geneticist studies inheritance."],
    ["Are genes passed from parents to children?", true, "They are the units of heredity."],
    ["Would a genealogist be interested in your great-grandparents?", true, "Ancestors are the subject."],
    ["Is the genesis of a project its final day?", false, "Genesis is the beginning."],
    ["Can a throne be hereditary?", true, "It can pass down a family."],
    ["Is every congenital condition inherited from the parents?", false, "Some arise during pregnancy from other causes."],
  ],
});
