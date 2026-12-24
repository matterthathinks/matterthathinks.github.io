/* Session 39. Everything for this session is in this one file. */
addSession(39, {
  title: "Everyday happenings and hidden corners",
  intro: "Big Test 2 is behind you, and a new chapter opens with ten wonderfully varied words: dire poverty, secondhand thrills, fleeting fads, polite cover-up words, harmless banter, cow-like calm, bittersweet longing, ear-splitting noise, meat-eaters and hush-hush secrets. About 40 minutes; you can stop after any lesson and resume.",

  // New roots: "root": ["meaning", "language"]
  roots: {
    "penuria": ["need, neediness", "Latin"],
    "vicis": ["a change, a turn, a substitute", "Latin"],
    "ephemera": ["dayfly (from epi, for, and hemera, day)", "Greek"],
    "eu": ["good, well", "Greek"],
    "pheme": ["voice, speech", "Greek"],
    "badiner": ["to joke, to banter", "French"],
    "bovis": ["ox, cow", "Latin"],
    "nostos": ["a return home", "Greek"],
    "carnis": ["flesh, meat", "Latin"],
    "voro": ["to devour", "Latin"],
    "clam": ["secretly", "Latin"],
  },

  // [brackets] mark the word inside its example sentence.
  words: [
    { word: "penury", say: "PEN-yuh-ree", roots: ["penuria"],
      meaning: "extreme, desperate poverty; a severe lack of even basic necessities",
      example: "After the factory shut down, dozens of families slipped into sudden [penury]." },
    { word: "vicarious", say: "vy-KAIR-ee-us", roots: ["vicis"],
      meaning: "felt or experienced secondhand, through someone else's life, actions or story",
      example: "Watching travel vlogs gave him a [vicarious] thrill while he stayed home studying for finals." },
    { word: "ephemeral", say: "uh-FEM-uh-rul", roots: ["ephemera"],
      meaning: "lasting a very short time; quickly fading away",
      example: "Most social-media dance crazes prove [ephemeral] within a single fortnight." },
    { word: "euphemism", say: "YOO-fuh-miz-um", roots: ["eu", "pheme"],
      meaning: "a mild, polite or indirect word used in place of one that sounds harsh, blunt or awkward",
      example: "The email used 'downsizing' as a soft [euphemism] for firing forty employees." },
    { word: "badinage", say: "BAD-uh-nahzh", roots: ["badiner"],
      meaning: "light, playful, half-teasing banter meant to amuse rather than hurt",
      example: "Their morning walk was full of friendly [badinage] about whose tea tasted worse." },
    { word: "bovine", say: "BOH-vyn", roots: ["bovis"],
      meaning: "cow-like; slow, placid, unexcitable and dull (often slightly teasing when used of people)",
      example: "He met the breaking news with a [bovine] blink and went straight back to chewing toast." },
    { word: "nostalgia", say: "nuh-STAL-juh", roots: ["nostos", "algos"],
      meaning: "a bittersweet longing for home, past times or fond memories",
      example: "The smell of wet earth and fried pakoras filled her with sudden [nostalgia] for school days." },
    { word: "cacophony", say: "kuh-KOF-uh-nee", roots: ["kakos", "phone"],
      meaning: "a harsh, jarring, unpleasant mixture of loud sounds",
      example: "By six in the evening, the crossing turned into a [cacophony] of horns, sirens and megaphones." },
    { word: "carnivorous", say: "kar-NIV-uh-rus", roots: ["carnis", "voro"],
      meaning: "feeding mainly or entirely on flesh and meat",
      example: "Tigers, leopards and owls are all [carnivorous] hunters." },
    { word: "clandestine", say: "klan-DES-tin", roots: ["clam"],
      meaning: "kept secret and hidden, usually because it is improper, risky or illegal",
      example: "Police uncovered a [clandestine] warehouse stacked with counterfeit medicine." },
  ],

  // Each lesson: a story, the words it teaches, one check question.
  lessons: [
    {
      heading: "Empty pockets and borrowed thrills",
      words: ["penury", "vicarious"],
      text: [
        "We begin this fresh chapter of everyday happenings with two words about what we lack — money in the first, direct adventure in the second.",
        "Penury (PEN-yuh-ree) comes from Latin penuria, need or neediness. It is not merely running low on pocket money before the month ends or skipping a cafe coffee. Penury means grim, grinding poverty where basic food, shelter and medicine are hard to reach.",
        "Watch out for a funny twist in its adjective form, penurious (mentioned more closely in Session 40): though it can mean poor, people usually use penurious to mean fiercely stingy — spending so tightly that someone looks destitute even with cash in the bank.",
        "Next, meet vicarious (vy-KAIR-ee-us), from Latin vicis, a turn, change or substitute (the same root hiding inside vicar and vice-president, one who stands in for another). To feel something vicariously is to live it through somebody else: a parent glowing with pride at a child's graduation, or a reader gripping a chair during a thriller without ever leaving the charpoy.",
        "Easy to confuse: penury is harsher than being broke for a weekend — it describes deep, ongoing hardship. And vicarious is NOT the same as \"precarious\" (risky, unstable). A shaky balcony is precarious; feeling nervous for a climber on TV is vicarious.",
      ],
      question: "A retired coach cheers wildly from the sofa, feeling every thrill of his son's first match as if he were on the pitch himself. That joy is…",
      options: ["vicarious", "precarious", "penurious"], // the first one is correct
      why: "Vicis (substitute) means experiencing something secondhand through another person.",
    },
    {
      heading: "Gone in a day, and softer words",
      words: ["ephemeral", "euphemism"],
      text: [
        "Our next pair moves from vanishing moments to gentle wording.",
        "Ephemeral (uh-FEM-uh-rul) comes from Greek ephemera, the dayfly — built from epi- (for) and hemera (day) — an insect that lives for hardly twenty-four hours. So anything ephemeral arrives in a splash and vanishes almost immediately: a viral WhatsApp joke, chalk drawings after the first shower, or foam on top of filter coffee.",
        "Now meet two terrific Greek roots: eu- (good, well) and pheme (voice, speech). Put them together and you get euphemism (YOO-fuh-miz-um), literally \"something spoken in a good voice\". When blunt words feel harsh, embarrassing or painful — death, toilets, getting fired, bodily functions — we soften them with a euphemism: \"passed away\" instead of died, \"washroom\" instead of toilet, \"let go\" instead of sacked, or \"between jobs\" instead of unemployed.",
        "The adjective is euphemistic. Notice the family link to circumlocution (Session 25): a circumlocution talks around a point in extra words, and a euphemism does that specifically to be gentler or more polite.",
        "Easy to confuse: ephemeral is about lasting a short time, NOT being weak or invisible (that is \"ethereal\", airy and delicate). And do not confuse euphemism with \"eulogy\" (a praise speech at a funeral, coming up in Session 40) or \"euphony\" (a pleasant sound).",
      ],
      question: "Saying a relative 'passed away' instead of 'died' is an example of a…",
      options: ["euphemism", "cacophony", "badinage"], // the first one is correct
      why: "Eu- (good) + pheme (speech) swaps a blunt word for a softer one.",
    },
    {
      heading: "Light teasing and cow-like calm",
      words: ["badinage", "bovine"],
      text: [
        "Time for two lively descriptions you might catch inside a noisy hostel room or right outside on the street.",
        "Badinage (BAD-uh-nahzh) comes from French badiner, to joke or banter. It names light, breezy, harmless teasing — puns, mock insults over who burnt the Maggi, gentle leg-pulling between old friends. Nobody leaves badinage hurt or brooding; its whole point is playful amusement.",
        "Now glance out of the window at a cow calmly chewing its cud while three buses honk inches away. Bovine (BOH-vyn) comes from Latin bovis (ox or cow) plus -ine (like, similar to). Literally it means relating to cattle (\"bovine dairy breeds\"), and applied to a human it suggests someone unbothered, slow-moving, dull or placid — rarely moved to excitement or sharp emotion.",
        "Easy to confuse: badinage is affectionate and light; sarcasm or mockery cuts to wound. And bovine is NOT a compliment like stoical (Session 32): a stoic chooses calm endurance over pain, while a bovine person simply seems blank and vegetable-like.",
      ],
      question: "Over evening chai, two classmates swap harmless jokes and silly puns about each other's cricket bowling. That exchange is…",
      options: ["badinage", "animosity", "nostalgia"], // the first one is correct
      why: "Badinage means light, teasing, good-natured banter.",
    },
    {
      heading: "Aches for home and harsh noise",
      words: ["nostalgia", "cacophony"],
      text: [
        "Here are two Greek combinations that hit your feelings and your ears right away.",
        "Nostalgia (nuh-STAL-juh) combines Greek nostos (a return home) with our old friend algos (pain, from neuralgia in Session 8). Literally, it is \"return-home pain\" — the warm yet aching tug you feel when you pass your old school gate, hear a cassette-era film song, or open a tiffin box that smells just like your mother's kitchen. The adjective is nostalgic.",
        "Next, pair two more familiar Greek roots — kakos (bad, harsh, ugly) and phone (sound) — to build cacophony (kuh-KOF-uh-nee): a clashing racket with zero harmony. Think of wedding baraat drums meeting a traffic jam, scraping steel chairs on tiled floors, or three people speaking loudly on speakerphone in one railway coupe. The adjective is cacophonous.",
        "Bonus preview: swap kakos (bad) for our brand-new eu- (good) and you get its exact sweet opposite, euphony (pleasant sound), waiting for us in Session 40!",
        "Easy to confuse: nostalgia is wistful longing for the past, not ordinary memory (you can remember a boring Tuesday without feeling nostalgic). And cacophony means harsh, grating noise — not simply high volume; a lively brass band playing in tune is loud, not cacophonous.",
      ],
      question: "Ten auto-rickshaws honking alongside a roaring jackhammer and a howling speaker produce a…",
      options: ["cacophony", "euphemism", "nostalgia"], // the first one is correct
      why: "Kakos (harsh/bad) + phone (sound) names clashing, grating noise.",
    },
    {
      heading: "Meat-eaters and hush-hush secrets",
      words: ["carnivorous", "clandestine"],
      text: [
        "We wrap up Session 39 with one word from the jungle and one from the shadows.",
        "Carnivorous (kar-NIV-uh-rus) blends Latin carnis (flesh, meat) with voro (to devour). A carnivorous animal — or a carnivore — lives chiefly on meat: tigers, wolves, sharks and crocodiles. Contrast it with herbivorous (plant-eating, like cows and deer) and omnivorous (eating both plants and meat, like bears, crows and most humans).",
        "Finally, meet clandestine (klan-DES-tin), from Latin clam, meaning secretly. Clandestine marks something hidden on purpose because it is improper, forbidden, risky or illegal: a clandestine bribe passed inside a newspaper, a clandestine smuggling tunnel, a clandestine deal cut behind closed shutters.",
        "Notice the crisp difference between private and clandestine. Taking a bath, writing in a personal journal or chatting quietly with your spouse is private — nobody is ashamed of it, and no rule is broken. Hiding a fake ledger from tax inspectors or leaking exam papers in a parked car is clandestine.",
        "Easy to confuse: carnivorous is NOT the same as \"voracious\" (merely eating greedily in huge amounts, regardless of meat or vegetables — though both share voro!). And never call a harmless surprise birthday party truly clandestine unless you are teasing; the word usually hints at shady secrecy.",
      ],
      question: "Which word best fits a hidden deal where two officials secretly trade cash for a contract?",
      options: ["clandestine", "private", "ephemeral"], // the first one is correct
      why: "Clam (secretly) implies shady, concealed secrecy, not ordinary privacy.",
    },
  ],

  // Yes / No practice: ["question", correct answer, "reason"]
  yesNo: [
    ["Does penury describe having just a little less money than your neighbours?", false, "Penury means extreme, desperate poverty."],
    ["Is a vicarious adventure one you experience firsthand?", false, "Vicarious means experienced secondhand through someone else."],
    ["Does an ephemeral fashion trend usually last for decades?", false, "Ephemera is the dayfly; ephemeral means short-lived."],
    ["Is 'passed away' a euphemism for 'died'?", true, "Eu- (good) + pheme (speech) softens blunt terms."],
    ["Is badinage meant to hurt someone's feelings deeply?", false, "It is playful, harmless teasing and banter."],
    ["Would a nervous, excitable person usually be called bovine?", false, "Bovine means cow-like, slow and unexcitable."],
    ["Does nostalgia come from Greek roots meaning 'return home' and 'pain'?", true, "Nostos + algos."],
    ["Is cacophony sweet and melodious music?", false, "Kakos (harsh) + phone (sound) means jarring noise."],
    ["Is cacophonous the adjective form of cacophony?", true, "Yes, describing harsh, grating sounds."],
    ["Do carnivorous animals live mainly on leaves and grass?", false, "Carnis means flesh; voro means devour."],
    ["Are private activities like taking a bath called clandestine?", false, "Clandestine implies risky, improper or hidden secrecy."],
    ["Does eu- in euphemism mean 'good'?", true, "Yes, the opposite of kakos."],
    ["Does clam in clandestine have anything to do with the sea shellfish?", false, "It comes from Latin clam, meaning secretly."],
    ["Can watching a thrilling film give a viewer vicarious excitement?", true, "You share the characters' feelings secondhand."],
    ["Is a cow eating grass a carnivore?", false, "A cow is herbivorous; carnivores eat meat."],
    ["Can old photographs trigger nostalgia?", true, "They often stir bittersweet longing for the past."],
  ],
});
