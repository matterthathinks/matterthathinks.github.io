/* Session 28. Everything for this session is in this one file. */
addSession(28, {
  title: "What sort of person?",
  intro: "The drill-master, the flatterer, the dabbler, the flag-waver and more: ten labels for ten kinds of people, and where each one came from. About 50 minutes; you can stop after any lesson and resume.",

  // New roots: "root": ["meaning", "language"]
  roots: {
    "Martinet": ["Jean Martinet, a very strict French army drillmaster", "French"],
    "sykon": ["fig", "Greek"],
    "phanein": ["to show", "Greek"],
    "dilettare": ["to delight", "Italian"],
    "vir": ["man", "Latin"],
    "Chauvin": ["Nicolas Chauvin, a soldier famous for noisy patriotism", "French"],
    "eikon": ["a religious image", "Greek"],
    "klaein": ["to break", "Greek"],
    "theos": ["god", "Greek"],
    "lechier": ["to lick", "Old French"],
    "chondros": ["the cartilage of the breastbone", "Greek"],
  },

  // [brackets] mark the word inside its example sentence.
  words: [
    {
      word: "martinet",
      say: "mar-tuh-NET",
      roots: ["Martinet"],
      meaning: "a person who demands strict obedience to every rule",
      example: "Our hostel warden was such a [martinet] that he timed our baths.",
    },
    {
      word: "sycophant",
      say: "SIK-uh-funt",
      roots: ["sykon", "phanein"],
      meaning: "a person who flatters powerful people to gain something",
      example: "The office [sycophant] laughs at the boss's joke before the boss has finished it.",
    },
    {
      word: "dilettante",
      say: "dil-uh-TAHNT",
      roots: ["dilettare"],
      meaning: "a person who takes up an art or subject lightly, for pleasure",
      example: "A cheerful [dilettante], he has owned a guitar, a sketchbook and a telescope this year.",
    },
    {
      word: "virago",
      say: "vuh-RAH-go",
      roots: ["vir"],
      meaning: "an insulting word for a loud, fierce, quarrelsome woman",
      example: "The old play paints the innkeeper's wife as a [virago] who terrifies every customer.",
    },
    {
      word: "chauvinist",
      say: "SHOH-vuh-nist",
      roots: ["Chauvin"],
      meaning: "a person with an exaggerated belief that their own country or group is superior",
      example: "A food [chauvinist] insists that no other state knows how to cook fish.",
    },
    {
      word: "monomaniac",
      say: "mon-uh-MAY-nee-ak",
      roots: ["monos", "mania"],
      meaning: "a person obsessed with one single thing",
      example: "Since buying that cycle he has become a [monomaniac] who can discuss only gears.",
    },
    {
      word: "iconoclast",
      say: "eye-KON-uh-klast",
      roots: ["eikon", "klaein"],
      meaning: "a person who attacks accepted beliefs and traditions",
      example: "The young [iconoclast] asked why the eldest man must always be served first.",
    },
    {
      word: "atheist",
      say: "AY-thee-ist",
      roots: ["a", "theos"],
      meaning: "a person who does not believe that any god exists",
      example: "He is an [atheist], yet he happily helps his mother decorate for Diwali.",
    },
    {
      word: "lecher",
      say: "LECH-ur",
      roots: ["lechier"],
      meaning: "a man who shows excessive and offensive sexual interest",
      example: "The film's villain is a [lecher] whom everyone in the office avoids.",
    },
    {
      word: "hypochondriac",
      say: "hy-puh-KON-dree-ak",
      roots: ["hypos", "chondros"],
      meaning: "a person who is constantly and needlessly anxious about being ill",
      example: "A [hypochondriac] after one search online, I was sure my sneeze was something rare.",
    },
  ],

  // Each lesson: a story, the words it teaches, one check question.
  lessons: [
    {
      heading: "The rule-master and the flatterer",
      words: ["martinet", "sycophant"],
      text: [
        "Jean Martinet drilled the French army under King Louis XIV, and was so strict that his name became a word. A martinet (mar-tuh-NET) wants every rule obeyed to the last detail, however small or silly.",
        "Think of a teacher who cuts marks because your margin is two centimetres instead of two and a half. The answer may be brilliant. The margin has spoken.",
        "Sycophant (SIK-uh-funt) comes from sykon, fig, and phanein, to show: a \"fig-shower\". The story usually told is that it first meant an informer who reported people breaking rules about figs. Today it is someone who butters up the powerful.",
        "You have seen him. Sir says the meeting room is hot, and he is sweating. Sir says it is cold, and he is shivering.",
        "Easy to confuse: a strict person is not automatically a martinet; the word suggests harsh, petty strictness. And praise is not sycophancy when it is sincere. A sycophant praises for what he can get.",
      ],
      question: "Kunal praises every idea of the manager's, hoping for a better rating. He is a…",
      options: ["sycophant", "martinet", "iconoclast"], // the first one is correct
      why: "He flatters to gain.",
    },
    {
      heading: "The dabbler and the shouter",
      words: ["dilettante", "virago"],
      text: [
        "Dilettare is Italian for to delight. A dilettante (dil-uh-TAHNT) paints, sings or reads physics for the delight of it, without the hard training a serious practitioner puts in.",
        "Watercolours in June, the flute in August, pottery by October. There is nothing wrong with enjoying things. The word turns critical when the dabbler talks like an expert.",
        "Vir is Latin for man, as in virile. A virago (vuh-RAH-go) was once a woman with the strength and courage people thought of as manly. Today it usually means a loud, bad-tempered, bullying woman.",
        "Notice the old prejudice inside it. A man who shouts may be called forceful, while a woman who does the same gets this label. Understand it when you read it, and be slow to use it about anyone.",
        "Easy to confuse: a dilettante is not quite a beginner. A beginner may be working very hard to improve; a dilettante may have some talent but treats the art as a pastime.",
      ],
      question: "Ananya tries a new art every few months, just for fun, and never studies any deeply. She is a…",
      options: ["dilettante", "virago", "monomaniac"], // the first one is correct
      why: "Delight without depth.",
    },
    {
      heading: "Too much of one thing",
      words: ["chauvinist", "monomaniac"],
      text: [
        "Nicolas Chauvin, a soldier of Napoleon's time, is said to have praised his emperor so loudly and so endlessly that people laughed. A chauvinist (SHOH-vuh-nist) believes, noisily, that his own side is the best.",
        "The side can be a country, a religion, a state, a college or a sex. \"Male chauvinist\" is the phrase you have probably heard: a man who holds that men are superior.",
        "Monos is one, and mania is madness or craze, both old friends. A monomaniac (mon-uh-MAY-nee-ak) has one subject on his mind. Ask him about the weather and he will somehow reach cryptocurrency.",
        "Easy to confuse: a patriot loves his country; a chauvinist must also look down on others. And a keen hobbyist is not a monomaniac. The word is for someone whose one interest has pushed out nearly everything else.",
      ],
      question: "He is certain that his college is superior to every other and sneers at the rest. He is being a…",
      options: ["chauvinist", "dilettante", "hypochondriac"], // the first one is correct
      why: "My side is best, and yours is nothing.",
    },
    {
      heading: "Breaking images, doubting gods",
      words: ["iconoclast", "atheist"],
      text: [
        "Eikon is a religious image, and klaein is to break. An iconoclast (eye-KON-uh-klast) was, literally, a breaker of images. Now it means someone who attacks cherished beliefs or customs.",
        "The cousin who asks at a family gathering why horoscopes matter more than whether the couple like each other is being an iconoclast. The room goes quiet. Somebody offers more sweets.",
        "Theos is god, and a- means not or without. An atheist (AY-thee-ist) does not believe that any god exists.",
        "Easy to confuse: an atheist says there is no god; an agnostic holds that we cannot know either way. An iconoclast need not be an atheist, since one can believe in God and still challenge customs. And an atheist need not attack anyone's traditions.",
      ],
      question: "A writer delights in questioning customs that everyone else takes for granted. She is an…",
      options: ["iconoclast", "atheist", "sycophant"], // the first one is correct
      why: "She breaks accepted ideas.",
    },
    {
      heading: "Appetite and worry",
      words: ["lecher", "hypochondriac"],
      text: [
        "Lechier is Old French for to lick, a picture of greedy appetite. A lecher (LECH-ur) is a man who keeps pushing sexual attention where it is not wanted. It is a strong word of disgust.",
        "Hypos means under, and chondros is the cartilage of the breastbone. The Greeks thought that anxious, low moods started in the region below it. A hypochondriac (hy-puh-KON-dree-ak) keeps fearing illness even when doctors find nothing wrong.",
        "A headache becomes a tumour, a skipped heartbeat becomes heart disease, and the third doctor's \"You are fine\" only proves that a fourth is needed.",
        "The fear and the discomfort can be very real to the person, so it is not the same as pretending. Someone who fakes illness to skip work is malingering.",
        "Easy to confuse: lecher is not lecturer, so check your spelling before emailing the department. And someone who sensibly gets a lump checked is not a hypochondriac.",
      ],
      question: "Though every report is normal, Ravi is convinced that he is seriously ill. He is behaving like a…",
      options: ["hypochondriac", "lecher", "martinet"], // the first one is correct
      why: "Needless, lasting worry about health.",
    },
  ],

  // Yes / No practice: ["question", correct answer, "reason"]
  yesNo: [
    ["Would a martinet laugh off a late submission?", false, "Rules matter to him above all."],
    ["Does a sycophant flatter with a purpose?", true, "He wants something."],
    ["Does phanein mean to eat?", false, "It means to show."],
    ["Is a dilettante deeply trained in his art?", false, "He dabbles for pleasure."],
    ["Is virago a kind word to use for someone?", false, "It is an insult."],
    ["Does a chauvinist see other groups as equal to his own?", false, "He thinks his is superior."],
    ["Does a monomaniac have many balanced interests?", false, "One thing fills his mind."],
    ["Would an iconoclast question an old custom?", true, "That is what he does."],
    ["Does an atheist believe in one god?", false, "An atheist believes in none."],
    ["Does theos mean god?", true, "It is Greek."],
    ["Is calling a man a lecher a compliment?", false, "It is a word of disgust."],
    ["Can a hypochondriac be healthy and still worried?", true, "The worry is the trouble."],
    ["Do monomaniac and monogamy share a root?", true, "Monos, one."],
    ["Is chauvinist named after a person?", true, "Nicolas Chauvin."],
  ],
});
