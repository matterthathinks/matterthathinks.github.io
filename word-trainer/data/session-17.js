/* Session 17. Everything for this session is in this one file. */
addSession(17, {
  title: "Knowing and the herd",
  intro: "Two Latin families: scio, to know, hiding inside unconscionable, and grex, herd or flock, inside egregious. We also pick up glib again. About 45 minutes; you can stop after any lesson and resume.",

  // New roots: "root": ["meaning", "language"]
  roots: {
    "un": ["not", "Old English"],
    "sciens": ["knowing (a form of scio)", "Latin"],
    "omnis": ["all", "Latin"],
    "pre": ["before", "Latin"],
    "ne": ["not", "Latin"],
    "se": ["apart, aside", "Latin"],
    "ad": ["to, toward", "Latin"],
  },

  // [brackets] mark the word inside its example sentence.
  words: [
    {
      word: "unconscionability",
      say: "un-kon-shuh-nuh-BIL-uh-tee",
      roots: ["un", "con", "scio"],
      meaning: "the quality of being so unfair or cruel that no conscience could accept it",
      example: "The tenant's lawyer argued the [unconscionability] of a clause that let the landlord keep the whole deposit for one late payment.",
    },
    {
      word: "omniscient",
      say: "om-NISH-unt",
      roots: ["omnis", "sciens"],
      meaning: "knowing everything",
      example: "Our neighbourhood aunty seems [omniscient]; she knew about my results before I did.",
    },
    {
      word: "prescient",
      say: "PRESH-unt or PREE-shunt",
      roots: ["pre", "sciens"],
      meaning: "knowing or correctly sensing what will happen before it happens",
      example: "Dadi's [prescient] advice to carry an umbrella saved us on a perfectly sunny morning.",
    },
    {
      word: "nescient",
      say: "NESH-unt",
      roots: ["ne", "sciens"],
      meaning: "not knowing; ignorant",
      example: "I was completely [nescient] about farming until I spent a sowing season in my uncle's village.",
    },
    {
      word: "glibness",
      say: "GLIB-nis",
      roots: ["glibberig"],
      meaning: "smooth, quick talk that sounds convincing but lacks depth or sincerity",
      example: "The salesman's [glibness] made us more suspicious of the water purifier, not less.",
    },
    {
      word: "egregiousness",
      say: "ih-GREE-jus-nis",
      roots: ["ex", "grex"],
      meaning: "the quality of being shockingly and obviously bad",
      example: "The [egregiousness] of the error, three wrong totals on one marksheet, forced the board to apologise.",
    },
    {
      word: "gregarious",
      say: "gruh-GAIR-ee-us",
      roots: ["grex"],
      meaning: "fond of company; happiest among other people",
      example: "My [gregarious] cousin boards a train alone and gets down with five new friends.",
    },
    {
      word: "congregate",
      say: "KONG-gruh-gayt",
      roots: ["con", "grex"],
      meaning: "to come together in a crowd or group",
      example: "Every evening the office crowd would [congregate] around the chai stall.",
    },
    {
      word: "segregate",
      say: "SEG-ruh-gayt",
      roots: ["se", "grex"],
      meaning: "to separate people or things from the rest",
      example: "Our society asks every flat to [segregate] wet waste from dry waste.",
    },
    {
      word: "aggregate",
      say: "AG-ruh-gayt (verb), AG-ruh-git (noun or adjective)",
      roots: ["ad", "grex"],
      meaning: "to gather into a total; also, the total or whole made up of many parts",
      example: "Her [aggregate] across all six semesters was high enough for the interview.",
    },
  ],

  // Each lesson: a story, the words it teaches, one check question.
  lessons: [
    {
      heading: "What your conscience knows",
      words: ["unconscionability", "omniscient"],
      text: [
        "Scio is Latin for \"to know\", and its partner form sciens means \"knowing\". Put con-, together or with, in front and you get the family of conscience: the inner knowing of right and wrong that pokes you when you pocket the extra change the shopkeeper gave by mistake.",
        "You already know unconscionable: un-, not, plus that conscience idea. An unconscionable act is one a working conscience would never allow. Its noun is unconscionability (un-kon-shuh-nuh-BIL-uh-tee), and you may also see unconscionableness. Think of a hospital that will not release a body until a poor family pays an inflated bill. The unconscionability of it is what makes people furious. In law, the word is used for contract terms that are grossly unfair to one side.",
        "Two everyday relatives: conscious (KON-shus) means awake and aware, and science is organised knowledge, built on evidence rather than guesswork.",
        "Now add omnis, all. Omniscient (om-NISH-unt) is all-knowing, and the noun is omniscience (om-NISH-uns). People use it for God, for the narrator of a novel who can see inside every character's head, and, jokingly, for a father who somehow knows you reached home late though he was \"asleep\".",
        "Easy to confuse: conscience is your sense of right and wrong. Conscious is being awake or aware. \"I was conscious of my mistake, and my conscience troubled me.\" Also, conscientious (kon-shee-EN-shus) means careful and hardworking, like the student who revises even the footnotes.",
      ],
      question: "A narrator in a novel knows every character's secrets, past and private thoughts. This narrator is…",
      options: ["omniscient", "gregarious", "nescient"], // the first one is correct
      why: "Omnis, all, plus sciens, knowing.",
    },
    {
      heading: "Knowing early, or not knowing at all",
      words: ["prescient", "nescient"],
      text: [
        "Keep sciens, knowing, and change what comes before it. Pre- means before, so prescient is knowing beforehand. You will hear PRESH-unt and PREE-shunt, and some people say PRESH-ee-unt. The noun is prescience (PRESH-uns or PREE-shuns).",
        "A prescient person reads where things are heading. Your friend who said, two years before everyone else, that the small tea shop near college would become the most crowded spot in town was being prescient. No magic is needed. Often it is just sharp observation.",
        "Now put ne-, not, in front. Nescient (NESH-unt) means not knowing, and the noun is nescience (NESH-uns). It is a rare, bookish word. In daily talk you would say \"ignorant\" or \"unaware\", but it is good to recognise it when you read.",
        "Nescient can be gentler than \"ignorant\", which in India and elsewhere is often heard as an insult. We are all nescient about something. Hand me a cricket bat and a lecture on field placements, and watch my nescience shine.",
        "Easy to confuse: prescient and omniscient both end in -scient. Prescient knows something ahead of time; omniscient knows everything. And prescient is not the same as present, though they look alike when you read quickly.",
      ],
      question: "Years ago, Meera warned that the lake road would flood once the wetland was filled in. It did. Her warning was…",
      options: ["prescient", "nescient", "glib"], // the first one is correct
      why: "Pre-, before, plus sciens: she knew ahead of time.",
    },
    {
      heading: "Slippery talk and standout blunders",
      words: ["glibness", "egregiousness"],
      text: [
        "Glib goes back to an idea of slipperiness, as in the related word glibberig, slippery. A glib talker slides past every hard question without getting stuck. The noun is glibness (GLIB-nis).",
        "Picture an agent who is asked, \"What if the builder delays the flat?\" and replies at once, \"Sir, no tension, everything is fully sorted.\" It is quick, it is smooth, and it tells you nothing. That is glibness.",
        "Next, grex (its other form is gregis) means herd or flock. Egregious has e-, the short form of ex-, out: something that stands out from the herd. Today it stands out for being bad. The noun is egregiousness (ih-GREE-jus-nis).",
        "Forgetting to add salt to the dal is a mistake. Adding sugar instead, on the day your in-laws visit, is an egregious one. The egregiousness lies in how glaring it is. Long ago egregious could be praise, meaning remarkably good, but please don't use it that way now.",
        "Easy to confuse: glib is not the same as fluent. Fluent is a compliment about flowing speech, while glib suspects there is nothing solid underneath. And egregious sounds a bit like gregarious, but one is about a shocking fault and the other about loving company.",
      ],
      question: "Asked why the refund is three months late, an executive instantly says, \"Totally understand, sir, it's absolutely in process!\" and explains nothing. This is…",
      options: ["glibness", "prescience", "segregation"], // the first one is correct
      why: "Smooth, ready words with nothing solid behind them.",
    },
    {
      heading: "With the herd",
      words: ["gregarious", "congregate"],
      text: [
        "Stay with grex, herd or flock. A gregarious (gruh-GAIR-ee-us) person likes to be with the flock. The noun is gregariousness (gruh-GAIR-ee-us-nis). Animals that live in groups, such as elephants, are also called gregarious.",
        "You know the type: at a wedding they are dancing with the groom's side, chatting with the caterer and collecting phone numbers, all before lunch. Extroverts are usually gregarious.",
        "Add con-, together, and you get congregate (KONG-gruh-gayt): to flock together. Pigeons congregate where someone scatters grain, and students congregate outside the exam hall to ask, \"What did you write for question four?\"",
        "The noun is congregation (kong-gruh-GAY-shun). It can mean any gathering, but very often means the people assembled for worship, say at a church service or a gurdwara.",
        "Easy to confuse: gregarious describes someone's nature, while congregate is something people do. A shy person can still congregate with others at a bus stop without being the least bit gregarious. Don't mix up congregate with congratulate either.",
      ],
      question: "Ravi feels dull after one evening alone and is always organising a group outing. Ravi is…",
      options: ["gregarious", "egregious", "nescient"], // the first one is correct
      why: "Grex, flock: he likes being among others.",
    },
    {
      heading: "Out of the herd, into the total",
      words: ["segregate", "aggregate"],
      text: [
        "Two more from grex. Se- means apart, so to segregate (SEG-ruh-gayt) is to set apart from the flock. The noun is segregation (seg-ruh-GAY-shun).",
        "You segregate recyclables from kitchen waste, and a hospital may segregate patients with an infectious disease. When the word is about people divided by race, religion or community, it usually points to something unjust, such as separate water taps or separate seating.",
        "Now ad-, to or toward. Before g it changes to ag-, giving aggregate: to bring toward the flock. The verb (AG-ruh-gayt) means to collect into one mass or total. An app may aggregate news from many papers, or your monthly UPI spends may aggregate to a figure you would rather not see.",
        "The noun (AG-ruh-git) is the total or whole: \"Her aggregate was 82 per cent.\" The same spelling also works as a describing word, as in \"aggregate marks\". The act or result of gathering is aggregation (ag-ruh-GAY-shun). Builders also use aggregate for the sand, gravel and crushed stone mixed into concrete.",
        "Easy to confuse: segregate pulls apart, aggregate piles together, and congregate is people coming together on their own. Also, an aggregate is a total, not an average. Marks of 70, 80 and 90 give an aggregate of 240 out of 300 and an average of 80.",
      ],
      question: "A clerk adds the sales of all twelve months into one yearly figure. She has found the…",
      options: ["aggregate", "segregation", "congregation"], // the first one is correct
      why: "Ad-, toward, plus grex: many parts gathered into a whole.",
    },
  ],

  // Yes / No practice: ["question", correct answer, "reason"]
  yesNo: [
    ["Would charging a flood victim ten times the usual price for drinking water show unconscionability?", true, "No healthy conscience would accept it."],
    ["Is conscience the same thing as being awake?", false, "Being awake and aware is being conscious."],
    ["Would an omniscient student need to look up an answer?", false, "Omniscient means knowing everything."],
    ["Can a forecast that later proves right be called prescient?", true, "Pre- means before, sciens means knowing."],
    ["Is a nescient person well informed on the matter?", false, "Nescient means not knowing."],
    ["Does glibness come with careful, honest detail?", false, "It is smooth talk without depth."],
    ["Is printing the wrong photo on hundreds of admit cards an egregious blunder?", true, "It is glaringly bad."],
    ["Would a gregarious person enjoy a crowded family function?", true, "Such a person likes company."],
    ["Do people congregate by going off in different directions?", false, "Con- means together."],
    ["Can a crowd of worshippers be called a congregation?", true, "They have flocked together."],
    ["Does segregating waste mean mixing it all in one bin?", false, "Se- means apart."],
    ["Is your aggregate the same as your average?", false, "The aggregate is the total."],
    ["Does ad- change to ag- in aggregate?", true, "It adjusts to the g that follows."],
    ["Do gregarious, segregate and egregious share a root?", true, "All three contain grex."],
  ],
});
