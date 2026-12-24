/* Session 19. Everything for this session is in this one file. */
addSession(19, {
  title: "Words for what people do",
  intro: "Ten verbs for running people down, dodging questions, buttering up, banning, forgiving and calming. We open up their Latin roots as we go. About 45 minutes; you can stop after any lesson and resume.",

  // New roots: "root": ["meaning", "language"]
  roots: {
    "par": ["equal", "Latin"],
    "aequus": ["equal", "Latin"],
    "vox": ["voice", "Latin"],
    "titillare": ["to tickle", "Latin"],
    "adulari": ["to fawn upon", "Latin"],
    "pro": ["before, in front of, publicly", "Latin"],
    "scribo": ["to write", "Latin"],
    "ob": ["in the way, against", "Latin"],
    "via": ["road, way", "Latin"],
    "militis": ["of a soldier", "Latin"],
    "malus": ["bad, evil", "Latin"],
    "dono": ["to give", "Latin"],
    "plac": ["to please, to calm", "Latin"],
  },

  // [brackets] mark the word inside its example sentence.
  words: [
    {
      word: "disparage",
      say: "dis-PAIR-ij",
      roots: ["dis", "par"],
      meaning: "to belittle; to speak of someone or something as if it has little worth",
      example: "Please don't [disparage] her diploma just because it isn't from a famous college.",
    },
    {
      word: "equivocate",
      say: "ih-KWIV-uh-kayt",
      roots: ["aequus", "vox"],
      meaning: "to be deliberately vague so that you don't commit to either side",
      example: "When we asked if the hostel fee would rise, the warden began to [equivocate].",
    },
    {
      word: "titillate",
      say: "TIT-uh-layt",
      roots: ["titillare"],
      meaning: "to excite or amuse in a light, pleasant way",
      example: "The trailer showed just enough of the mystery to [titillate] our curiosity.",
    },
    {
      word: "adulate",
      say: "AJ-uh-layt",
      roots: ["adulari"],
      meaning: "to praise or worship someone far more than is sensible",
      example: "Some fans [adulate] a film star so much that they will not hear one word against him.",
    },
    {
      word: "proscribe",
      say: "proh-SKRYBE",
      roots: ["pro", "scribo"],
      meaning: "to forbid, especially officially",
      example: "The new campus rules [proscribe] smoking anywhere near the library.",
    },
    {
      word: "obviate",
      say: "OB-vee-ayt",
      roots: ["ob", "via"],
      meaning: "to make something unnecessary by dealing with it in advance",
      example: "Booking the tickets online will [obviate] the long wait at the counter.",
    },
    {
      word: "militate",
      say: "MIL-uh-tayt",
      roots: ["militis"],
      meaning: "to work strongly against something (used with \"against\")",
      example: "Frequent power cuts [militate] against running a small workshop in that area.",
    },
    {
      word: "malign",
      say: "muh-LYNE",
      roots: ["malus"],
      meaning: "to say harmful, untrue or unfair things about someone",
      example: "It is cruel to [malign] a neighbour on the society WhatsApp group over a rumour.",
    },
    {
      word: "condone",
      say: "kun-DOHN",
      roots: ["con", "dono"],
      meaning: "to overlook or accept a wrong without objecting",
      example: "A teacher who smiles at copying seems to [condone] it.",
    },
    {
      word: "placate",
      say: "PLAY-kayt",
      roots: ["plac"],
      meaning: "to calm someone who is angry or upset",
      example: "I brought hot jalebis home to [placate] my sister after forgetting her birthday.",
    },
  ],

  // Each lesson: a story, the words it teaches, one check question.
  lessons: [
    {
      heading: "Running it down, or dodging the question",
      words: ["disparage", "equivocate"],
      text: [
        "Par is Latin for equal. You meet it in golf, and in \"on a par with\". Dis- pulls things down or away, so to disparage (dis-PAIR-ij) is to bring someone down below their proper level. The noun is disparagement, and the describing word is disparaging, as in \"a disparaging remark\".",
        "You have surely heard it at a family function. Someone says they have started a small baking business, and an uncle replies, \"Cakes? After an engineering degree?\" He has not argued anything. He has only made the work sound small.",
        "The next word also has \"equal\" in it, in another spelling: aequus, which shows up in English as equ-. Add vox, voice. To equivocate (ih-KWIV-uh-kayt) is to speak with two equal voices, one saying yes and one saying no.",
        "Ask a landlord, \"Will I get my full deposit back?\" and hear, \"See, we are like family only, these things are never a problem generally.\" That is equivocating. The noun is equivocation, the describing word is equivocal (ih-KWIV-uh-kul), and its opposite, unequivocal, means completely clear.",
        "Easy to confuse: something ambiguous can be read two ways, often by accident. Someone who equivocates is being unclear on purpose. Also, disparage is not the same as disparity, which means a gap or difference, although both grow from par.",
      ],
      question: "Asked directly whether the office will pay the promised bonus, the manager talks for five minutes without saying yes or no. He is trying to…",
      options: ["equivocate", "disparage", "proscribe"], // the first one is correct
      why: "He keeps both answers alive on purpose.",
    },
    {
      heading: "A little tickle, a lot of flattery",
      words: ["titillate", "adulate"],
      text: [
        "Titillare is Latin for to tickle. To titillate (TIT-uh-layt) is to tickle someone, usually not with fingers but through the mind or senses: a juicy bit of gossip, a clever riddle, the smell of pakoras on a rainy evening.",
        "The noun is titillation. A word of care: it often hints at cheap or mildly sexual excitement. \"The channel uses headlines to titillate viewers\" is a criticism.",
        "Adulari means to fawn upon, to behave like an eager puppy around someone. To adulate (AJ-uh-layt) is to admire far too much. The noun is adulation and the describing word is adulatory (AJ-uh-luh-tor-ee).",
        "Admiring your physics teacher is healthy. Agreeing that sir has never once made a mistake, copying how he holds the chalk and getting angry when someone questions him is adulation.",
        "Easy to confuse: titillate has one t in the middle and then a double l. And adulate is not adulterate, which means to spoil something by mixing in cheaper stuff, like water in milk. Nor has it anything to do with being an adult.",
      ],
      question: "A group treats their college senior as if he can do no wrong and praises every sentence he speaks. They…",
      options: ["adulate", "malign", "placate"], // the first one is correct
      why: "Praise and worship far beyond what is sensible.",
    },
    {
      heading: "Forbidding it, or clearing it off the road",
      words: ["proscribe", "obviate"],
      text: [
        "Scribo means to write, the root in scribble, script and describe. Pro- here means out in front, publicly. In ancient Rome, posting a person's name in public could mark him as an outlaw. To proscribe (proh-SKRYBE) is to forbid, and the noun is proscription (proh-SKRIP-shun). The describing word is proscriptive.",
        "A doctor may proscribe alcohol while you are on a certain medicine. A state may proscribe the sale of an item, and a government may proscribe an organisation, which means banning it by law.",
        "Now via, road, as in \"going to Puri via Bhubaneswar\", and ob-, in the way. To obviate (OB-vee-ayt) is to deal with an obstacle on the road before it can trouble you. The noun is obviation.",
        "Keeping a power bank in your bag can obviate the hunt for a charging point at the station. Filling in the form correctly the first time obviates a second trip to the office. Notice that you obviate a need, a problem or a worry, not a person.",
        "Easy to confuse, and this one matters: prescribe means to advise or order that something be used, while proscribe means to forbid it. One letter flips the meaning. Obviate is also not \"make obvious\", even though the two words are related through the same road.",
      ],
      question: "Sending the documents by email means nobody has to travel to the office at all. The email will…",
      options: ["obviate the trip", "proscribe the trip", "militate the trip"], // the first one is correct
      why: "It makes the trip unnecessary; nobody has banned it.",
    },
    {
      heading: "Fighting against, and speaking ill",
      words: ["militate", "malign"],
      text: [
        "Militis comes from the Latin word for soldier, the source of military and militia. To militate (MIL-uh-tayt) against something is to fight against it, though the fighter is usually a fact, a habit or a situation, not a person.",
        "Poor sleep militates against good revision. A very high price militates against a new phone selling well in small towns. We keep the word \"against\" with it. A related word, militant, describes someone who fights hard, even aggressively, for a cause, and the noun is militancy.",
        "Malus means bad. To malign (muh-LYNE) someone is to speak badly of them in a way that damages their name. \"He was maligned for a theft he never committed.\" The g is silent.",
        "Malign can also describe something harmful, as in \"a malign influence\". Its cousin malignant (muh-LIG-nunt), with the g sounded, is what doctors call a cancerous tumour. The opposite, benign, means kindly or harmless.",
        "Easy to confuse: militate and mitigate (MIT-uh-gayt). Mitigate means to make something bad less severe: shade trees mitigate the heat. Militate means to work against: the heat militates against an afternoon walk.",
      ],
      question: "Sneha's habit of missing deadlines works strongly against her chance of promotion. Her habit will…",
      options: ["militate against it", "malign it", "placate it"], // the first one is correct
      why: "A habit fighting against an outcome militates against it.",
    },
    {
      heading: "Letting it pass, and cooling things down",
      words: ["condone", "placate"],
      text: [
        "Dono means to give, the root of donate and donor. Con- here adds force, and the old sense is something like giving up one's complaint. To condone (kun-DOHN) is to let a wrong pass as though it were acceptable. The noun is condonation (kon-doh-NAY-shun).",
        "If a father jumps a red light with his child on the pillion and laughs about it, he condones rule-breaking more loudly than any lecture could undo. You will often see it in the negative: \"We do not condone violence.\"",
        "Plac- is about pleasing and calming. To placate (PLAY-kayt) is to cool someone's anger, with an apology, a kind word, a small gift or a promise. The noun is placation, and the describing words are placatory and placative.",
        "From the same root come placid, calm; implacable, impossible to calm; and complacent, so pleased with yourself that you stop trying.",
        "Easy to confuse: condone and condemn look alike and point opposite ways. To condemn is to say strongly that something is wrong. Also, understanding why someone did a thing is not the same as condoning it. And to placate is to calm the anger, which does not always fix what caused it.",
      ],
      question: "A customer is shouting about a late order. The shop owner apologises, offers tea and a discount, and the customer relaxes. The owner managed to…",
      options: ["placate him", "condone him", "adulate him"], // the first one is correct
      why: "Plac-, to calm: the anger has cooled.",
    },
  ],

  // Yes / No practice: ["question", correct answer, "reason"]
  yesNo: [
    ["If you disparage a friend's painting, are you praising it?", false, "To disparage is to belittle."],
    ["Does a person who equivocates avoid a clear yes or no?", true, "Two equal voices, pulling both ways."],
    ["Is an unequivocal refusal open to doubt?", false, "Unequivocal means completely clear."],
    ["Can a clever puzzle titillate the mind?", true, "It excites it pleasantly."],
    ["Do people who adulate a leader usually examine his faults closely?", false, "Adulation is worship without much judgement."],
    ["If a rule proscribes mobile phones in the exam hall, may you carry one in?", false, "Proscribe means forbid."],
    ["Is prescribing a medicine the same as proscribing it?", false, "One advises it, the other bans it."],
    ["Could carrying your own water bottle obviate the need to buy one?", true, "The need is dealt with in advance."],
    ["If something militates against a plan, does it help the plan?", false, "It works against it."],
    ["Can spreading a false story about a colleague malign her?", true, "Malus, bad: it damages her name."],
    ["Is a benign remark meant to do harm?", false, "Benign is the opposite of malign."],
    ["Does staying silent about repeated bullying risk seeming to condone it?", true, "The wrong is being let pass."],
    ["Would a sincere apology be a good way to placate an angry friend?", true, "It can calm the anger."],
    ["Do disparage and equivocate both contain a root meaning \"equal\"?", true, "Par and aequus."],
  ],
});
