/* Session 8. Everything for this session is in this one file. */
addSession(8, {
  title: "The mind and its words",
  intro: "Last time you met the psychologist and the psychoanalyst. Now meet the whole family of words around psyche, the mind: from psychology to psychotherapy. About 25 minutes; you can stop and resume.",

  // New roots: "root": ["meaning", "language"]
  roots: {
    "soma": ["body", "Greek"],
    "genesis": ["birth, origin", "Greek"],
    "therapeia": ["care, medical treatment", "Greek"],
  },

  // [brackets] mark the word inside its example sentence.
  words: [
    {
      word: "psychology",
      say: "sy-KOL-uh-jee",
      roots: ["psyche", "logos"],
      meaning: "the study of the mind and of how people think, feel and behave",
      example: "Riya chose [psychology] in college because she always wondered why people act the way they do.",
    },
    {
      word: "psyche",
      say: "SY-kee",
      roots: ["psyche"],
      meaning: "a person's mind and inner life, including how they see themselves",
      example: "Years of being compared with his cousin left a mark on his [psyche].",
    },
    {
      word: "psychic",
      say: "SY-kik",
      roots: ["psyche"],
      meaning: "beyond what physical laws can explain, such as mind reading; also, to do with the mind",
      example: "\"I'm not [psychic],\" said Amma. \"If you're hungry, you have to tell me.\"",
    },
    {
      word: "psychopath",
      say: "SY-kuh-path",
      roots: ["psyche", "pathos"],
      meaning: "a person with a severe personality disturbance, marked by little or no conscience or concern for others",
      example: "The villain in the web series was a charming [psychopath] who felt no guilt at all.",
    },
    {
      word: "psychosomatic",
      say: "sy-koh-suh-MAT-ik",
      roots: ["psyche", "soma"],
      meaning: "involving mind and body together, especially physical symptoms brought on or worsened by stress or emotion",
      example: "His stomach ache before every viva was [psychosomatic], but it hurt all the same.",
    },
    {
      word: "psychoanalysis",
      say: "sy-koh-uh-NAL-uh-sis",
      roots: ["psyche", "analyein"],
      meaning: "Freud's method of treating emotional troubles by exploring the unconscious mind",
      example: "In [psychoanalysis], a passing remark about a school prize day may be explored for weeks.",
    },
    {
      word: "psychogenic",
      say: "sy-koh-JEN-ik",
      roots: ["psyche", "genesis"],
      meaning: "starting in the mind or emotions, not in a physical cause",
      example: "After many tests, the doctors felt that her sudden loss of voice was [psychogenic].",
    },
    {
      word: "psychotherapy",
      say: "sy-koh-THAIR-uh-pee",
      roots: ["psyche", "therapeia"],
      meaning: "treatment of emotional and mental difficulties by psychological methods, mainly through talking",
      example: "A few months of [psychotherapy] helped him speak about his father without shouting.",
    },
  ],

  // Each lesson: a story, the words it teaches, one check question.
  lessons: [
    {
      heading: "The mind, and the study of it",
      words: ["psychology", "psyche"],
      text: [
        "Think of the relative who can tell, from the way you say \"I'm fine\", that you are anything but. We are all a little curious about minds. Psyche is the Greek word for soul or mind, and logos here means study. Put them together and you get psychology, the study of the mind and behaviour.",
        "You already know the person: the psychologist. The subject is psychology. The describing word is psychological (sy-kuh-LOJ-i-kul). \"Exam stress is not only about marks; the pressure is psychological too.\"",
        "Psyche is also an English word on its own, said SY-kee, in two syllables. It means your whole inner life: your feelings, your fears, and the picture you carry of yourself. A harsh remark from a teacher in Class 6 can stay in someone's psyche well into adulthood.",
        "Easy to confuse: psychology and psychiatry. Psychiatry has iatreia, medical healing, inside it. A psychiatrist is a medical doctor who can prescribe medicines. A psychologist is not automatically a doctor.",
        "Also watch the spelling and sound. The p at the start is silent, and psyche is not \"sike\". The slang \"psyched\", meaning very excited, is a casual cousin, so keep it out of a formal answer.",
      ],
      question: "Constant teasing about her height shaped how Meena saw herself. It affected her…",
      options: ["psyche", "psychology", "psychotherapy"], // the first one is correct
      why: "Her psyche is her inner life and self-image. Psychology is the subject that studies such things.",
    },
    {
      heading: "Mind reading, and a missing conscience",
      words: ["psychic", "psychopath"],
      text: [
        "Psychic (SY-kik) comes from psyche too. Its popular meaning is about powers that physics cannot explain: reading minds, seeing the future, a \"sixth sense\". The uncle who insists he dreamt the cricket result is claiming to be psychic. A word for such a claim is not proof that the power exists.",
        "It has a quieter meaning as well: to do with the mind, not the body. \"Psychic pain\" is emotional pain. You will meet this mostly in serious writing.",
        "Now add pathos, suffering or disease. A psychopath (SY-kuh-path) is a person who shows little guilt, empathy or conscience, and may lie or use people very smoothly. The describing word is psychopathic (sy-kuh-PATH-ik). The condition is psychopathy (sy-KOP-uh-thee). Notice how the stress jumps in that last one.",
        "Please use these with care. A psychopath is not simply someone who is angry, odd or unwell, and many are not violent. Calling your strict manager a psychopath in the office group is an insult, not a diagnosis.",
        "The trap: psychopathic and psychotic are different. Psychotic goes with psychosis, where a person loses touch with reality, for example by hearing voices that are not there. Also, pathos in osteopath did not mean the osteopath was ill, so read each word as a whole.",
      ],
      question: "He cheats old neighbours out of their savings, smiles about it and feels no guilt. In a story, he might be called a…",
      options: ["psychopath", "psychologist", "psychoanalyst"], // the first one is correct
      why: "Little or no conscience is the mark of a psychopath. The other two are people who study or treat the mind.",
    },
    {
      heading: "When the mind speaks through the body",
      words: ["psychosomatic", "psychoanalysis"],
      text: [
        "Soma is Greek for body. So psychosomatic joins mind and body. Many of us know the headache that arrives just as results are due, or the upset stomach on the morning of an interview. The worry is in the mind, and the body joins in.",
        "Here is the most important warning in this session: psychosomatic does not mean fake or \"all in your head\". The pain or the racing heart is really felt. Nor should anyone assume an illness is psychosomatic without seeing a doctor, because a physical cause has to be checked.",
        "Do not mix it up with pretending. A child who invents a stomach ache to skip a test is faking. A child whose stomach truly hurts from fear of the test has a psychosomatic complaint.",
        "Psychoanalysis is the method your psychoanalyst uses. Psyche is mind, and analyein is to take apart. The person talks freely about memories, dreams and whatever comes up, and the analyst helps to find hidden conflicts beneath today's worries.",
        "The describing word is psychoanalytic (sy-koh-an-uh-LIT-ik), as in \"a psychoanalytic reading of the hero\", which you might hear in a film discussion. It usually takes a long time, and many people now choose shorter therapies. So do not call every counselling session psychoanalysis.",
      ],
      question: "Every time Arjun has to speak on stage, he gets a real, painful headache brought on by nerves. The headache is…",
      options: ["psychosomatic", "psychic", "psychopathic"], // the first one is correct
      why: "Emotion is producing a real bodily symptom: mind plus body.",
    },
    {
      heading: "Where it starts, and how it is treated",
      words: ["psychogenic", "psychotherapy"],
      text: [
        "Genesis means birth or origin, and you may know it as the name of the first book of the Bible. Add psyche and you get psychogenic: born in the mind. It tells you where a problem starts.",
        "Psychogenic and psychosomatic are close, and people sometimes swap them. A handy difference: psychogenic points to the origin, which is emotional or mental. Psychosomatic points to the link, with mind and body affecting each other.",
        "Therapeia is Greek for care or treatment. So psychotherapy is treatment for the mind, mostly through guided conversation. There are many kinds, and psychoanalysis is just one of them.",
        "The person who gives it is a psychotherapist (sy-koh-THAIR-uh-pist), often shortened to therapist. The describing word is psychotherapeutic (sy-koh-thair-uh-PYOO-tik), as in \"psychotherapeutic methods\". A therapist may be a psychologist, a psychiatrist or another trained professional.",
        "The trap: \"therapist\" alone does not always mean a mind expert. A physiotherapist helps your body move again after, say, a fall from a scooter. A psychotherapist works with thoughts and feelings.",
      ],
      question: "Kavya meets a trained professional every week and talks through her anxiety. She is having…",
      options: ["psychotherapy", "psychology", "psychopathy"], // the first one is correct
      why: "Psychotherapy is the treatment. Psychology is the field of study.",
    },
  ],

  // Yes / No practice: ["question", correct answer, "reason"]
  yesNo: [
    ["Could a course in psychology include why people forget things?", true, "Psychology studies the mind and behaviour, memory included."],
    ["Is your psyche a part of the body that shows up on an X-ray?", false, "It means your mind and inner life, not an organ."],
    ["If someone claims to read your thoughts, are they claiming to be psychic?", true, "Psychic powers are the ones physics cannot explain."],
    ["Is every short-tempered person a psychopath?", false, "A psychopath lacks conscience and concern for others; temper alone is not that."],
    ["Does a psychosomatic pain actually hurt?", true, "The symptom is real, even when stress or emotion drives it."],
    ["Is psychoanalytic treatment built on Freud's ideas?", true, "Psychoanalysis is the method Freud began."],
    ["Would a broken wrist from a bike fall be called psychogenic?", false, "Its origin is the fall, not the mind."],
    ["Is psychotherapy mainly a kind of surgery?", false, "It works mostly through talking, not operations."],
    ["Can a psychotherapist use a method other than psychoanalysis?", true, "There are many kinds of psychotherapy."],
    ["Do psychotic and psychopathic mean the same thing?", false, "Psychotic is about losing touch with reality; psychopathic is about lacking conscience."],
  ],
});
