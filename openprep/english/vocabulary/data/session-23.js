/* Session 23. Everything for this session is in this one file. */
addSession(23, {
  title: "The good side of things",
  intro: "After all that malus, here is bene, good and well. We also meet faith, finish the families of dictate and volo, and calm things down with plac and dono. About an hour; you can stop after any lesson and resume.",

  // New roots: "root": ["meaning", "language"]
  roots: {
    "bene": ["well", "Latin"],
    "bonus": ["good", "Latin"],
    "fides": ["faith, trust", "Latin"],
  },

  // [brackets] mark the word inside its example sentence.
  words: [
    {
      word: "benign",
      say: "bih-NYNE",
      roots: ["bene"],
      meaning: "kindly and harmless; of a tumour, not cancerous",
      example: "Our watchman's [benign] smile greets even the people who forget his name.",
    },
    {
      word: "benediction",
      say: "ben-uh-DIK-shun",
      roots: ["bene", "dico"],
      meaning: "a blessing",
      example: "Before leaving for the interview, she touched her grandfather's feet and received his [benediction].",
    },
    {
      word: "beneficent",
      say: "buh-NEF-uh-sunt",
      roots: ["bene", "facio"],
      meaning: "doing good; bringing real benefit",
      example: "The [beneficent] work of the free evening school changed many lives in the basti.",
    },
    {
      word: "benefactor",
      say: "BEN-uh-fak-ter",
      roots: ["bene", "facio"],
      meaning: "a person who helps others, especially with money or support",
      example: "An unnamed [benefactor] paid the hospital bill of the injured driver.",
    },
    {
      word: "beneficiary",
      say: "ben-uh-FISH-ee-er-ee",
      roots: ["bene", "facio"],
      meaning: "a person who receives a benefit, money or help",
      example: "He named his mother as the [beneficiary] of his insurance policy.",
    },
    {
      word: "benevolent",
      say: "buh-NEV-uh-lunt",
      roots: ["bene", "volo"],
      meaning: "wishing others well; kind and generous",
      example: "Our [benevolent] landlady sends up payasam on every festival.",
    },
    {
      word: "bona fide",
      say: "BOH-nuh fyde",
      roots: ["bonus", "fides"],
      meaning: "genuine; in good faith",
      example: "The college asked for proof that I was a [bona fide] student before issuing the bus pass.",
    },
    {
      word: "fidelity",
      say: "fih-DEL-uh-tee",
      roots: ["fides"],
      meaning: "faithfulness; also, accuracy to an original",
      example: "The translator kept great [fidelity] to the tone of the Odia original.",
    },
    {
      word: "infidel",
      say: "IN-fuh-dul",
      roots: ["in", "fides"],
      meaning: "an insulting old word for a person who does not share one's religious faith",
      example: "In the historical novel, each army called the other side [infidel].",
    },
    {
      word: "infidelity",
      say: "in-fuh-DEL-uh-tee",
      roots: ["in", "fides"],
      meaning: "unfaithfulness, especially to a husband, wife or partner",
      example: "The serial's entire plot turned on one suspected [infidelity].",
    },
    {
      word: "dictatorial",
      say: "dik-tuh-TOR-ee-ul",
      roots: ["dico"],
      meaning: "giving orders as if no one else's view counts",
      example: "The new committee head's [dictatorial] style upset even his own friends.",
    },
    {
      word: "volition",
      say: "voh-LISH-un",
      roots: ["volo"],
      meaning: "one's own free will or choice",
      example: "Nobody asked Kiran to clean the common room; he did it of his own [volition].",
    },
    {
      word: "condonation",
      say: "kon-doh-NAY-shun",
      roots: ["con", "dono"],
      meaning: "the act of overlooking or forgiving a wrong",
      example: "The committee's silence looked like [condonation] of the misuse of funds.",
    },
    {
      word: "placation",
      say: "play-KAY-shun",
      roots: ["plac"],
      meaning: "the act of calming someone who is angry",
      example: "No amount of [placation] would work until the delivery boy returned with the right order.",
    },
    {
      word: "placable",
      say: "PLAK-uh-bul",
      roots: ["plac"],
      meaning: "able to be calmed; ready to forgive",
      example: "Luckily my father is [placable], especially after a good meal.",
    },
    {
      word: "implacable",
      say: "im-PLAK-uh-bul",
      roots: ["in", "plac"],
      meaning: "impossible to calm or soften; relentless",
      example: "The activist was an [implacable] opponent of the plan to cut down the old grove.",
    },
    {
      word: "placid",
      say: "PLAS-id",
      roots: ["plac"],
      meaning: "calm and peaceful; not easily disturbed",
      example: "The reservoir lay [placid] in the early morning, without a single ripple.",
    },
    {
      word: "complacent",
      say: "kum-PLAY-sunt",
      roots: ["con", "plac"],
      meaning: "so satisfied with yourself that you stop trying or stop noticing risks",
      example: "After two good mock tests, I became [complacent] and the third one humbled me.",
    },
  ],

  // Each lesson: a story, the words it teaches, one check question.
  lessons: [
    {
      heading: "Gentle, and blessed",
      words: ["benign", "benediction"],
      text: [
        "Bonus is Latin for good, and bene means well. Where mal- words frown, bene words smile.",
        "Benign (bih-NYNE) means kindly and harmless: a benign old teacher, a benign climate. In medicine a benign tumour is one that is not cancerous, which makes it one of the happiest words a report can contain. The g is silent.",
        "Its noun is benignity (bih-NIG-nuh-tee). There is also benignant (bih-NIG-nunt), a less common way of saying benign or gracious, with the noun benignancy (bih-NIG-nun-see).",
        "Add dico, to say, and you get benediction (ben-uh-DIK-shun): a \"saying well\", or blessing. It is the exact opposite of malediction. The describing word is benedictory (ben-uh-DIK-tuh-ree), as in a few benedictory words at a wedding.",
        "When an elder places a hand on your head and says \"khush raho\", that is a benediction.",
        "Easy to confuse: benign looks as if it should be read \"beg-nin\". Say bih-NYNE. And benign is the opposite of both malign and malignant.",
      ],
      question: "The doctor smiles and says the lump is harmless and not cancerous. She would call it…",
      options: ["benign", "malignant", "dictatorial"], // the first one is correct
      why: "Bene, well: the medical opposite of malignant.",
    },
    {
      heading: "Doing good, getting good, wishing good",
      words: ["beneficent", "benefactor", "beneficiary", "benevolent"],
      text: [
        "Put bene with facio, to do or make. Beneficent (buh-NEF-uh-sunt) means doing good, and the noun is beneficence (buh-NEF-uh-sunce).",
        "The person who does it is a benefactor (BEN-uh-fak-ter), and the good deed or gift is a benefaction (ben-uh-FAK-shun). The person at the receiving end is the beneficiary. You will see that word on bank forms, insurance papers and government schemes.",
        "Picture a retired teacher who pays a girl's college fees. He is the benefactor, the fees are a benefaction and she is the beneficiary.",
        "Now put bene with volo, to wish. Benevolent (buh-NEV-uh-lunt) is wishing well, and benevolence is that goodwill itself.",
        "Easy to confuse: benevolent is in the heart, beneficent is in the deed, just like malevolent and maleficent. Beneficial simply means useful or good for you: walking is beneficial. And the benefactor gives while the beneficiary gets.",
      ],
      question: "Because of a stranger's donation, Sunita gets a free hearing aid. Sunita is the…",
      options: ["beneficiary", "benefactor", "benediction"], // the first one is correct
      why: "She receives the good that was done.",
    },
    {
      heading: "Keeping faith, and breaking it",
      words: ["bona fide", "fidelity", "infidel", "infidelity"],
      text: [
        "Fides is faith or trust. With bonus it makes bona fide (BOH-nuh fyde), \"in good faith\": real and honest. A bona fide offer, a bona fide customer, and the famous \"bonafide certificate\" that Indian students queue for, usually written there as one word.",
        "Fidelity (fih-DEL-uh-tee) is faithfulness: to a partner, a friend, a cause or a promise. It also means being true to an original, which is why people speak of a high-fidelity, or hi-fi, sound system.",
        "In-, not, gives infidelity (in-fuh-DEL-uh-tee), unfaithfulness, most often in a marriage or relationship.",
        "An infidel (IN-fuh-dul) is literally one without the faith. People have used it to condemn those of another religion, or of none. It is loaded and insulting, so learn it for reading history, not for using on anyone.",
        "You may remember Fido as a name for a dog in old English stories: the faithful one.",
        "Easy to confuse: an infidel is a person, judged by belief. Infidelity is an act or state of being unfaithful. A person guilty of infidelity is not called an infidel for it.",
      ],
      question: "A shop checks that a buyer is a real student and not someone pretending, to give the discount. It wants a…",
      options: ["bona fide student", "benign student", "placable student"], // the first one is correct
      why: "Good faith: genuine, with no pretence.",
    },
    {
      heading: "Orders, and your own choice",
      words: ["dictatorial", "volition"],
      text: [
        "Dico, to say, is in dictate, dictation and dictator. Dictatorial (dik-tuh-TOR-ee-ul) describes someone who speaks as if their word is law. The class monitor who is handed a piece of chalk and immediately becomes an emperor is being dictatorial.",
        "Dico has a wide family. To predict is to say beforehand. To contradict is to say against. Even addiction comes from it, from the idea of being given over to something by a formal saying.",
        "Volo, to wish, gave you malevolent and benevolent. Volition (voh-LISH-un) is the power or act of choosing for yourself. It is usually met in the phrase \"of one's own volition\".",
        "Voluntary, involuntary and volunteer are its cousins. A volunteer comes by choice, and a sneeze is involuntary.",
        "Easy to confuse: volition is not violation, which is breaking a rule. And dictatorial is not the same as firm. A firm leader can decide clearly after listening, while a dictatorial one does not listen.",
      ],
      question: "No one forced or even asked her, yet she returned the extra money. She did it of her own…",
      options: ["volition", "condonation", "placation"], // the first one is correct
      why: "Volo: it was her own wish.",
    },
    {
      heading: "Can this anger be cooled?",
      words: ["placation", "placable", "implacable"],
      text: [
        "Plac- is about pleasing and soothing, and you know placate. The act is placation (play-KAY-shun). The describing words are placative (PLAK-uh-tiv or PLAY-kuh-tiv) and placatory (PLAK-uh-tor-ee or PLAY-kuh-tor-ee), for anything meant to soothe, such as a placatory cup of tea.",
        "Someone who can be calmed is placable (PLAK-uh-bul), with the noun placability (plak-uh-BIL-uh-tee).",
        "In- becomes im- before p, so the opposite is implacable (im-PLAK-uh-bul). No apology, gift or sad face will move an implacable person. The noun is implacability (im-plak-uh-BIL-uh-tee).",
        "The word can be admiring or grim: an implacable enemy of corruption, or an implacable moneylender who refuses one more week.",
        "You may also hear PLAY- in place of PLAK- in these words. Easy to confuse: implacable is not impeccable, which means faultless.",
      ],
      question: "Her friend has sent flowers, apologised twice and baked a cake, but she will not soften at all. She is…",
      options: ["implacable", "placable", "benevolent"], // the first one is correct
      why: "In-, not, plus plac: she cannot be calmed.",
    },
    {
      heading: "Calm, smug, and letting it slide",
      words: ["placid", "complacent", "condonation"],
      text: [
        "Placid (PLAS-id) is calm and undisturbed: a placid lake, a placid baby, a placid cow chewing in the middle of traffic. The noun is placidity (pluh-SID-uh-tee).",
        "Add con-, which appears as com-. Complacent (kum-PLAY-sunt) is pleased with yourself, and the sting is that you are too pleased. The nouns are complacency and complacence.",
        "The batsman who relaxes after reaching fifty, the company that stops improving because it is on top, the driver who skips the helmet because nothing has happened so far: all complacent.",
        "Finally, dono, to give, which you met in condone. The noun condonation (kon-doh-NAY-shun) is the act of letting a wrong go. It is common in legal language.",
        "Donor, donate and donation come from dono too.",
        "Easy to confuse: placid is pleasant calm, complacent is risky satisfaction. Also look out for complaisant (kum-PLAY-zunt), which means eager to please others, not pleased with oneself.",
      ],
      question: "The team has won five matches, has stopped practising and is sure the sixth is already theirs. They are…",
      options: ["complacent", "placid", "placable"], // the first one is correct
      why: "Pleased with themselves to the point of danger.",
    },
  ],

  // Yes / No practice: ["question", correct answer, "reason"]
  yesNo: [
    ["Is a benign person likely to do you harm?", false, "Benign means kindly and harmless."],
    ["Would a priest's blessing at the end of a service be a benediction?", true, "Bene plus dico."],
    ["Is building a free library a beneficent act?", true, "It does real good."],
    ["Does the beneficiary give the money?", false, "The beneficiary receives it."],
    ["Would a benevolent neighbour be glad to see you succeed?", true, "Bene plus volo: wishing well."],
    ["Is a forged identity card bona fide?", false, "It is not genuine."],
    ["Does fidelity mean loyalty that holds?", true, "Fides is faith."],
    ["Is infidel a polite word for a person of another religion?", false, "It is loaded and insulting."],
    ["Does a dictatorial boss usually invite everyone's opinion?", false, "He simply gives orders."],
    ["If you are pushed into a car against your wishes, did you get in of your own volition?", false, "Volition is free choice."],
    ["Can placation involve a sincere apology?", true, "It is the act of calming someone."],
    ["Is a placable person likely to hold a grudge for ever?", false, "Such a person can be calmed."],
    ["Is implacable hostility easy to soften?", false, "In- means not."],
    ["Is a placid sea full of crashing waves?", false, "Placid means calm."],
    ["Could complacency make you skip revision before an exam?", true, "Too much self-satisfaction lowers your guard."],
    ["Do benefactor and malefactor share a root?", true, "Both contain facio."],
  ],
});
