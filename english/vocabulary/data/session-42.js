/* Session 42. Everything for this session is in this one file. */
addSession(42, {
  title: "What goes on: ten lively verbs",
  intro: "This new chapter shifts from nouns and adjectives to action — ten expressive verbs for what we do to ourselves and each other: draining our nerves, scolding sharply, denying ourselves, summing up, stalling out, faking interest, hinting, easing pain, sharing grief and wavering back and forth. About 40 minutes; you can stop after any lesson and resume.",

  // New roots: "root": ["meaning", "language"]
  roots: {
    "nervus": ["nerve", "Latin"],
    "castigare": ["to punish, to correct", "Latin"],
    "ab": ["away, from", "Latin"],
    "nego": ["to deny, to say no", "Latin"],
    "capitulum": ["little head, chapter heading", "Latin"],
    "vegeto": ["to live and grow", "Latin"],
    "simulo": ["to copy, to pretend", "Latin"],
    "intimus": ["innermost", "Latin"],
    "levis": ["light (not heavy)", "Latin"],
    "miser": ["wretched", "Latin"],
    "vacillo": ["to swing back and forth", "Latin"],
  },

  // [brackets] mark the word inside its example sentence.
  words: [
    { word: "enervate", say: "EN-ur-vayt", roots: ["ex", "nervus"],
      meaning: "to drain completely of energy, strength or nerve",
      example: "Two sleepless nights at the hospital ward left him utterly drained, the worry enough to [enervate] anyone." },
    { word: "castigate", say: "KAS-tuh-gayt", roots: ["castigare"],
      meaning: "to scold, criticise or punish severely, usually with harsh words",
      example: "The angry commuter began to [castigate] the helpline agent for a cancelled train." },
    { word: "self-abnegate", say: "self-AB-nuh-gayt", roots: ["ab", "nego"],
      meaning: "to deny oneself comfort, pleasure or reward for the sake of others or duty",
      example: "So many Indian mothers quietly [self-abnegate], serving everyone else first and eating whatever is left." },
    { word: "recapitulate", say: "ree-kuh-PICH-oo-layt", roots: ["re", "capitulum"],
      meaning: "to restate the main points of something briefly in order; to summarize",
      example: "Before the bell rang, the professor paused to [recapitulate] the three laws of motion." },
    { word: "vegetate", say: "VEJ-uh-tayt", roots: ["vegeto"],
      meaning: "to live in a dull, passive, unchanging routine with little growth or excitement",
      example: "If I spend another Sunday scrolling in bed, I will start to [vegetate]." },
    { word: "simulate", say: "SIM-yoo-layt", roots: ["simulo"],
      meaning: "to imitate or pretend to have a feeling, condition or real appearance",
      example: "He tried hard to [simulate] interest while his uncle read out a ten-year-old electricity bill." },
    { word: "intimate", say: "IN-tuh-mayt (verb)", roots: ["intimus"],
      meaning: "to hint, suggest or make something known indirectly without stating it outright",
      example: "The coach did not promise selection, yet he managed to [intimate] that her spot was nearly safe." },
    { word: "alleviate", say: "uh-LEE-vee-ayt", roots: ["ad", "levis"],
      meaning: "to make pain, worry, hardship or a burden lighter and easier to bear",
      example: "A warm bowl of khichdi and ginger tea helped [alleviate] her sore throat." },
    { word: "commiserate", say: "kuh-MIZ-uh-rayt", roots: ["con", "miser"],
      meaning: "to feel or express shared sorrow and sympathy with someone going through trouble",
      example: "Friends called to [commiserate] after the power cut wiped out three hours of his unsaved project." },
    { word: "vacillate", say: "VAS-uh-layt", roots: ["vacillo"],
      meaning: "to swing back and forth between choices or opinions; to waver indecisively",
      example: "Stop letting us [vacillate] between Goa and Coorg — flip a coin and book the tickets." },
  ],

  // Each lesson: a story, the words it teaches, one check question.
  lessons: [
    {
      heading: "Drained dry and told off",
      words: ["enervate", "castigate"],
      text: [
        "Start with one of the trickiest look-alikes in all of English: enervate (EN-ur-vayt). It looks so much like \"energize\" that learners often flip its meaning upside down! Yet Latin ex- (shortened to e-, out) plus nervus (nerve) literally means \"to take the nerves out\" — to sap someone's strength mentally, physically and emotionally until nothing feels left in the tank.",
        "Hard joyful work rarely enervates you the way worry, boredom and frustration do. Think of sitting through a humid afternoon waiting for a delayed hospital test, or chasing the same stamped signature across four office counters.",
        "Next, meet castigate (KAS-tuh-gayt), from Latin castigare, to punish or set straight. Once used for physical whipping too, today it almost always means a blistering verbal scolding — far stronger than mildly reminding someone. An angry motorist trying to castigate a polite traffic constable for issuing a challan is throwing a full tongue-lashing.",
        "Easy to confuse: enervate is the opposite of energize (we will meet energy's Greek root ergon in Session 43). And castigate is much harsher than gently \"correct\" or \"advise\".",
      ],
      question: "A humid, frustrating week of stalled approvals left the whole team completely exhausted and flat. The delays seemed to…",
      options: ["enervate them", "energize them", "recapitulate them"], // the first one is correct
      why: "E- (out) + nervus (nerve) means to drain of strength.",
    },
    {
      heading: "Saying no to yourself — and summing up",
      words: ["self-abnegate", "recapitulate"],
      text: [
        "Our next pair asks what happens when you push your own desires aside, and when you circle back to tie a talk together.",
        "Self-abnegate (self-AB-nuh-gayt) combines Latin ab- (away) with nego (to deny, say no — built deep down from neg-, not, and aio, I say). To self-abnegate is to keep saying \"No\" to your own comfort so others can have more: skipping the new saree, taking the smallest slice of mango, working double shifts so a younger sibling can study abroad. Its noun is self-abnegation.",
        "Now move to the classroom board with recapitulate (ree-kuh-PICH-oo-layt). Latin re- (again) joins capitulum (a little head, or chapter heading — from caput, head). To recapitulate is to run swiftly back through the main headings of what you just covered, leaving out side stories. In everyday speech we love its clipped nickname: \"recap\"!",
        "Easy to confuse: self-abnegate is NOT merely being shy or polite — it is active self-denial. And recapitulate is NOT the same as \"capitulate\" (without re-, meaning to surrender or give in, coming in Session 43!).",
      ],
      question: "In the last five minutes of the briefing, the manager quickly listed the four key decisions without repeating every debate. She paused to…",
      options: ["recapitulate", "vacillate", "vegetate"], // the first one is correct
      why: "Re- (again) + capitulum (heading) means summarizing main points in order.",
    },
    {
      heading: "Stuck in neutral — and faking interest",
      words: ["vegetate", "simulate"],
      text: [
        "Wake up on a grey Monday, stare at the ceiling fan, eat the same lunch, scroll the same reels and realise nothing fresh has happened in months — that dull, stalled feeling has a blunt verb: vegetate (VEJ-uh-tayt).",
        "It comes from Latin vegeto, to live and grow — which is all a cabbage or potato does, staying rooted in one patch of soil. Applied to people, vegetate means drifting along passively without curiosity, challenge or spark.",
        "Next, meet simulate (SIM-yoo-layt), from Latin simulo, to copy or imitate (from similis, like or similar). When a polite host nods eagerly through a guest's endless monologue about knee pain, they simulate enthusiasm. Beyond people, airlines train pilots in flight simulators, and shops sell \"simulated pearls\" — imitation pearls designed to look like real ones.",
        "Easy to confuse: vegetate is a harsh critique of stagnant routine, NOT simply taking one peaceful rest day after finals. And simulate (pretend to be like) should not be confused with \"stimulate\" (to excite or wake up) — one tiny t completely changes the meaning!",
      ],
      question: "He did not want to hurt his neighbour's feelings, so he smiled brightly and pretended to enjoy the boring slideshow. He chose to…",
      options: ["simulate enjoyment", "stimulate enjoyment", "castigate enjoyment"], // the first one is correct
      why: "Simulo means to copy or pretend to have a feeling.",
    },
    {
      heading: "Subtle hints and lighter loads",
      words: ["intimate", "alleviate"],
      text: [
        "Watch your pronunciation carefully on our next verb! You already know the adjective intimate (IN-tuh-mit), meaning close and warm, as in an intimate friendship or intimate gathering. Change the ending stress and sound to IN-tuh-mayt and you get a completely different verb: intimate (IN-tuh-mayt), to hint gently or suggest indirectly.",
        "Both share Latin intimus (innermost) — a quiet clue tucked deep inside a remark. When a senior colleague says, \"You might want to keep next quarter free for a bigger city,\" she did not make an official offer; she simply chose to intimate a possibility.",
        "Beside it sits alleviate (uh-LEE-vee-ayt), pairing ad- (to, shifting to al- before l) with Latin levis (light, not heavy). Think of painkillers, cool buttermilk on a scorching afternoon, or a friend helping carry heavy grocery bags up four stairs: they alleviate discomfort — making the load lighter, even when they cannot erase the whole problem overnight.",
        "Easy to confuse: say IN-tuh-mayt when using intimate as a verb (to hint), and IN-tuh-mit as an adjective (close/personal). And alleviate eases or lessens pain — it does NOT always cure the illness completely.",
      ],
      question: "A generous donor paid half the hostel fees, easing the family's heavy financial stress. The grant helped…",
      options: ["alleviate their burden", "castigate their burden", "enervate their burden"], // the first one is correct
      why: "Ad- (to) + levis (light) means to make pain or trouble lighter.",
    },
    {
      heading: "Sharing sorrow and swinging back and forth",
      words: ["commiserate", "vacillate"],
      text: [
        "We close Session 42 with one verb of warm human kindness and one of maddening indecision.",
        "Commiserate (kuh-MIZ-uh-rayt) joins con- (together, shifting to com- before m) with Latin miser (wretched — the same root inside misery and miserable). Literally, \"to be wretched together\". When a close friend suffers a loss, misses a dream cutoff by one mark, or watches a flooded shop ruin their stock, you call to commiserate — letting them know they are not carrying that weight alone.",
        "Finally, watch your spelling on vacillate (VAS-uh-layt): single c, double l! It comes from Latin vacillo, to swing back and forth. Physically, a pendulum or ceiling swing oscillates (we will meet that root in Session 44). Mentally, a person who cannot decide — engineering or design, Mumbai or Bengaluru, paneer or dal, yes or no — vacillates.",
        "Easy to confuse: commiserate is NOT the same as \"commemorate\" (honour a memory or past event, like Republic Day). And remember: minds vacillate; physical objects like swings and needles oscillate.",
      ],
      question: "All evening she switched back and forth between accepting the job offer and staying home to prepare for civil services. She continued to…",
      options: ["vacillate", "commiserate", "alleviate"], // the first one is correct
      why: "Vacillo means to swing back and forth in indecision.",
    },
  ],

  // Yes / No practice: ["question", correct answer, "reason"]
  yesNo: [
    ["Does enervate mean to fill someone with fresh energy?", false, "E- (out) + nervus (nerve) means to drain of strength."],
    ["Is a harsh verbal tongue-lashing a good example of castigating someone?", true, "Castigare means to punish or scold severely."],
    ["Does a self-abnegating person always put their own desires first?", false, "Ab- + nego means denying oneself."],
    ["When a teacher recapitulates a chapter, does she summarize the main points?", true, "Re- + capitulum (heading) means summarizing in order."],
    ["Is recapitulate the same verb as capitulate (to surrender)?", false, "No; re- turns 'heading' into 'restating headings'."],
    ["Does vegetating describe a bold, lively life full of new learning?", false, "It means living passively in a dull, unchanging routine."],
    ["Are simulated pearls real pearls taken straight from oysters?", false, "Simulo means to copy or imitate."],
    ["Does simulate mean the same thing as stimulate?", false, "Simulate means pretend/imitate; stimulate means excite."],
    ["When used as a verb, does intimate mean to hint indirectly?", true, "Pronounced IN-tuh-mayt, from intimus (innermost)."],
    ["Does alleviate always cure the underlying cause of a disease?", false, "Levis means light; it eases or lessens pain."],
    ["Do friends naturally commiserate with someone after a painful loss?", true, "Com- (with) + miser (wretched) means sharing sorrow."],
    ["Is commemorate the same word as commiserate?", false, "Commemorate honours a memory; commiserate shares grief."],
    ["Does a decisive leader usually vacillate for weeks over a tiny choice?", false, "Vacillo means swinging back and forth indecisively."],
    ["Is vacillate spelled with two l's and one c?", true, "Yes: v-a-c-i-l-l-a-t-e."],
    ["Does nego in self-abnegate mean 'to deny'?", true, "From neg- (not) + aio (I say)."],
    ["Does levis in alleviate mean 'heavy'?", false, "Levis means light."],
  ],
});
