/* Session 45. Everything for this session is in this one file. */
addSession(45, {
  title: "Ten ways to be 'full of'",
  intro: "Our final chapter revolves around one small Latin ending, -ous, meaning 'full of'. Here are ten vivid adjectives for personal states and habits: full of servile bowing, complaints, snobbery, racket, empty pockets, knightly manners, harmlessness, drink, gaunt pallor and grief. About 40 minutes; you can stop after any lesson and resume.",

  // New roots: "root": ["meaning", "language"]
  roots: {
    "sequor": ["to follow", "Latin"],
    "queror": ["to complain", "Latin"],
    "cilium": ["eyelid", "Latin"],
    "strepo": ["to make a noise", "Latin"],
    "pecus": ["cattle (wealth)", "Latin"],
    "cheval": ["horse", "French"],
    "noceo": ["to injure, to harm", "Latin"],
    "bibo": ["to drink", "Latin"],
    "cado": ["to fall", "Latin"],
    "doleo": ["to suffer, to grieve", "Latin"],
  },

  // [brackets] mark the word inside its example sentence.
  words: [
    { word: "obsequious", say: "ub-SEE-kwee-us", roots: ["ob", "sequor"],
      meaning: "excessively eager to please, obey or flatter; servilely polite",
      example: "The [obsequious] assistant rushed to open every door and laughed at every weak joke the director told." },
    { word: "querulous", say: "KWER-yoo-lus", roots: ["queror"],
      meaning: "constantly complaining, whining and fretful; never satisfied",
      example: "Even on a pleasant hill-station trip, one [querulous] cousin grumbled about the tea, the view and the clouds." },
    { word: "supercilious", say: "soo-pur-SIL-ee-us", roots: ["super", "cilium"],
      meaning: "arrogant, snobbish and disdainful, as if looking down one's nose at others",
      example: "The [supercilious] clerk glanced at her handwritten form as though it were a nuisance." },
    { word: "obstreperous", say: "ub-STREP-ur-us", roots: ["ob", "strepo"],
      meaning: "noisy, unruly, rowdy and hard to control",
      example: "The tired guard struggled to calm an [obstreperous] crowd surging outside the ticket window." },
    { word: "impecunious", say: "im-puh-KYOO-nee-us", roots: ["in", "pecus"],
      meaning: "habitually short of money; broke or having very little cash",
      example: "As an [impecunious] student, he mastered making dinners out of bread, egg and chutney." },
    { word: "chivalrous", say: "SHIV-ul-rus", roots: ["cheval"],
      meaning: "gallant, courteous, honourable and protective, especially in the old knightly tradition",
      example: "It was [chivalrous] of him to give up his lower berth to the elderly couple boarding at midnight." },
    { word: "innocuous", say: "ih-NOK-yoo-us", roots: ["in", "noceo"],
      meaning: "completely harmless; unlikely to hurt, offend or cause trouble",
      example: "What sounded like an [innocuous] remark about cricket started a forty-minute hostel debate." },
    { word: "bibulous", say: "BIB-yoo-lus", roots: ["bibo"],
      meaning: "overly fond of alcoholic drink; inclined to drink too much (often humorous)",
      example: "Our [bibulous] uncle always disappeared near the drinks counter before the wedding toast." },
    { word: "cadaverous", say: "kuh-DAV-ur-us", roots: ["cado"],
      meaning: "looking pale, thin, gaunt and hollow, like a corpse",
      example: "Two weeks of severe dengue left him weak and [cadaverous]." },
    { word: "dolorous", say: "DOH-luh-rus", roots: ["doleo"],
      meaning: "deeply sorrowful, mournful and heavy with grief or pain",
      example: "The house felt quiet and [dolorous] on the evening the grandfather's room was packed away." },
  ],

  // Each lesson: a story, the words it teaches, one check question.
  lessons: [
    {
      heading: "Too eager to bow, and always grumbling",
      words: ["obsequious", "querulous"],
      text: [
        "Open Chapter 16 with two sharp character portraits you have surely met in an office lobby or on a long train ride.",
        "Obsequious (ub-SEE-kwee-us) pairs ob- (towards, after) with Latin sequor (to follow — the same root previewing subsequent, sequel, sequence and obsequies in Session 46). Someone obsequious bends over backwards to follow every whim of a boss, VIP or wealthy guest: too flattering, too submissive, smiling far too hard. It is polite only on the outside; underneath it feels sycophantic.",
        "Beside it sits querulous (KWER-yoo-lus), from Latin queror (to complain). A querulous person is full of complaints: fretful, whiny, never pleased even when the dosa arrives crisp, hot and free. Notice the sharp spelling trap: querulous has nothing to do with \"curious\" (eager to learn) or \"quarrelsome\" (eager to fight, though querulous people do test everyone's patience!).",
        "Easy to confuse: obsequious starts with ob- and means servilely fawning; watch out so you never mix it up with Lesson 2's noisy ob- word, obstreperous!",
      ],
      question: "A hotel guest complains loudly about the pillow height, the clock tick, the tea colour and the lobby carpet all before breakfast. He sounds…",
      options: ["querulous", "obsequious", "chivalrous"], // the first one is correct
      why: "Queror means to complain; querulous means full of complaints.",
    },
    {
      heading: "Raised eyebrows and loud tantrums",
      words: ["supercilious", "obstreperous"],
      text: [
        "Here are two vivid \"attitude\" words built on body parts and racket.",
        "Supercilious (soo-pur-SIL-ee-us) puts Latin super (above) over cilium (eyelid). What sits right above your eyelid? Your eyebrow! Picture a snob arching one eyebrow in quiet contempt at someone's hometown accent, old scooter or plastic lunchbox — cold, haughty, convinced they stand miles above ordinary mortals.",
        "Now flip from icy snobbery to loud chaos: obstreperous (ub-STREP-ur-us) combines ob- (against) with Latin strepo (to make a noise). An obstreperous child, fan or commuter is noisy, defiant, rowdy and nearly impossible to calm down.",
        "Easy to confuse: both obsequious and obstreperous begin with ob-, yet act like total opposites — obsequious is overly meek and bowing, while obstreperous is loud and rebellious. And do not mix up supercilious (snobbish) with \"suspicious\" (distrustful) or \"superstitious\" (believing in omens).",
      ],
      question: "The VIP raised one eyebrow and waved away the waiter without even glancing up from his phone. That manner was…",
      options: ["supercilious", "obstreperous", "obsequious"], // the first one is correct
      why: "Super (above) + cilium (eyelid) pictures a raised, sneering eyebrow.",
    },
    {
      heading: "Short of cash and gallant on horseback",
      words: ["impecunious", "chivalrous"],
      text: [
        "Money and manners take centre stage next — through cows and horses!",
        "Impecunious (im-puh-KYOO-nee-us) joins negative in- (changing to im- before p) with Latin pecus (cattle). Long before UPI or paper notes, wealth meant how many cattle stood in your field! Today, impecunious means habitually short of funds — stretched, broke, hunting for the cheapest canteen plate (we will meet its cousin pecuniary in Session 46). Notice it is lighter and often warmer than Session 40's destitute or penury: an impecunious young poet may still sleep safely with friends and laugh over chai.",
        "Now climb into the saddle with chivalrous (SHIV-ul-rus), from French cheval (horse — related to cavalcade, cavalier, cavalry, chivalry, chivalric and chivalrousness in Session 46). In medieval Europe, only knights rode horses, and the ideal knight promised fairness, courage and protective courtesy. Today, chivalrous describes gallant, considerate manners — offering a seat, shielding someone from a bully, speaking politely without expecting a reward.",
        "Easy to confuse: impecunious means broke (habitually short of cash), NOT stingy (that is parsimonious or penurious from Session 40). And save \"cavalier\" for Session 46 — oddly enough, cavalier flipped completely negative to mean offhand and arrogant!",
      ],
      question: "A college theatre actor who is constantly broke between gigs and borrows bus fare till month-end is…",
      options: ["impecunious", "parsimonious", "supercilious"], // the first one is correct
      why: "In- (not) + pecus (cattle/wealth) means habitually short of money.",
    },
    {
      heading: "Harmless jokes and fond of a drink",
      words: ["innocuous", "bibulous"],
      text: [
        "Meet two more -ous adjectives — one reassuring, one cheeky.",
        "Innocuous (ih-NOK-yoo-us) pairs in- (not) with Latin noceo (to injure or harm — the root behind innocent and Session 46's noxious, poisonous!). Something innocuous poses zero danger: a mild herbal tea, a harmless white lizard on the ceiling, a polite remark that somehow triggers a huge group-chat argument.",
        "Next, meet bibulous (BIB-yoo-lus), from Latin bibo (to drink — previewing imbibe and even a baby's bib in Session 46!). Usually delivered with a light smile, bibulous describes someone a little too fond of liquor — lingering by the bar long after dinner starts.",
        "Easy to confuse: innocuous means harmless (safe!), while noxious means harmful or toxic — never drop that tiny in-! And bibulous describes heavy drinking, NOT \"bilingual\" or \"verbose\".",
      ],
      question: "The biology teacher assured nervous students that the little house gecko behind the fan was completely…",
      options: ["innocuous", "noxious", "obstreperous"], // the first one is correct
      why: "In- (not) + noceo (harm) means harmless.",
    },
    {
      heading: "Gaunt as a ghost, heavy with grief",
      words: ["cadaverous", "dolorous"],
      text: [
        "We close Session 45 on a quiet, dramatic pair — how illness and sorrow show on a face.",
        "Cadaverous (kuh-DAV-ur-us) comes from Latin cado (to fall) — picturing death as our final fall (previewing cadaver, a corpse, plus decadent and decadence in Session 46!). Used figuratively of living people, cadaverous describes someone shockingly pale, hollow-cheeked, bony and gaunt, like a patient stepping out after weeks of high fever.",
        "Finally, dolorous (DOH-luh-rus) comes from Latin doleo (to suffer or grieve — the root behind dolor, doleful, condole and condolence in Session 46, and a close cousin to Session 42's commiserate!). A dolorous song, sigh or expression feels heavy with genuine sadness and pain.",
        "Easy to confuse: cadaverous is about a gaunt, pale, corpse-like appearance — do NOT confuse it with \"cavernous\" (huge and hollow like a cave). And dolorous sounds deeply sorrowful, whereas \"doleful\" (coming up in Session 46) often adds a slightly playful or exaggerated droop.",
      ],
      question: "After a month of typhoid and lost appetite, the marathon runner looked pale and…",
      options: ["cadaverous", "bibulous", "innocuous"], // the first one is correct
      why: "Cado (fall) gives cadaver (corpse) and cadaverous (gaunt, corpse-like).",
    },
  ],

  // Yes / No practice: ["question", correct answer, "reason"]
  yesNo: [
    ["Does an obsequious clerk treat the boss with bold, rude defiance?", false, "Obsequious means overly eager to follow and flatter."],
    ["Is a querulous traveller easy to satisfy?", false, "Queror means to complain; querulous means fretful and whining."],
    ["Does cilium in supercilious mean 'eyelid'?", true, "Super (above) + cilium (eyelid) pictures a raised eyebrow."],
    ["Is an obstreperous crowd calm, silent and orderly?", false, "Strepo means to make noise; obstreperous means unruly and loud."],
    ["Are obsequious and obstreperous synonyms?", false, "Obsequious is fawningly meek; obstreperous is noisy and defiant."],
    ["Does impecunious mean habitually short of cash?", true, "In- (not) + pecus (cattle/wealth)."],
    ["Does pecus in impecunious originally mean 'cattle'?", true, "Early wealth was counted in livestock."],
    ["Does chivalrous grow from a French word for horse?", true, "Cheval means horse — from knightly riders."],
    ["Is an innocuous comment meant to cause serious injury?", false, "In- (not) + noceo (harm) means harmless."],
    ["Is a bibulous guest a strict teetotaler who never touches alcohol?", false, "Bibo means to drink; bibulous means overly fond of liquor."],
    ["Does cadaverous describe a glowing, rosy picture of health?", false, "It means pale, thin, gaunt and corpse-like."],
    ["Does dolorous mean cheerful and bubbly?", false, "Doleo means to grieve; dolorous means sorrowful."],
    ["Do condolence and dolorous share the root doleo?", true, "Both come from Latin doleo, to suffer or grieve."],
    ["Is supercilious a synonym for suspicious?", false, "Supercilious means snobbish and disdainful."],
    ["Is cavernous the same word as cadaverous?", false, "Cavernous means cave-like; cadaverous means gaunt and pale."],
    ["Does the suffix -ous generally mean 'full of'?", true, "Every main word in Session 45 follows that pattern."],
  ],
});
