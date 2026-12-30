/* Session 9. Everything for this session is in this one file. */
addSession(9, {
  title: "Teeth, measures, feet and hands",
  intro: "Four kinds of dentists, three measuring instruments, a few things with feet and some words about hands. It is a longer session, about 35 minutes; you can stop and resume.",

  // New roots: "root": ["meaning", "language"]
  roots: {
    "peri": ["around, surrounding", "Greek"],
    "endon": ["inner, within", "Greek"],
    "ex": ["out", "Greek"],
    "therme": ["heat", "Greek"],
    "baros": ["weight", "Greek"],
    "sphygmos": ["pulse", "Greek"],
    "manos": ["thin, not dense", "Greek"],
    "okto": ["eight", "Greek"],
    "platys": ["broad, flat", "Greek"],
    "tri": ["three", "Greek"],
    "manteia": ["prophecy, foretelling", "Greek"],
  },

  // [brackets] mark the word inside its example sentence.
  words: [
    {
      word: "pedodontist",
      say: "pee-doh-DON-tist",
      roots: ["paidos", "odontos"],
      meaning: "a dentist who specialises in children's teeth",
      example: "The [pedodontist] let Anu hold the little mirror before looking into her mouth.",
    },
    {
      word: "periodontist",
      say: "pair-ee-oh-DON-tist",
      roots: ["peri", "odontos"],
      meaning: "a dentist who specialises in the gums and the other tissues around the teeth",
      example: "Dadaji's gums bled every morning, so he was sent to a [periodontist].",
    },
    {
      word: "endodontist",
      say: "en-doh-DON-tist",
      roots: ["endon", "odontos"],
      meaning: "a dentist who treats the inside of the tooth, especially by root canal",
      example: "The pain kept him up all night, and the [endodontist] said the pulp was infected.",
    },
    {
      word: "exodontist",
      say: "eks-oh-DON-tist",
      roots: ["ex", "odontos"],
      meaning: "a dentist who specialises in taking teeth out",
      example: "Her wisdom tooth was stuck at an angle, a job for an [exodontist].",
    },
    {
      word: "thermometer",
      say: "ther-MOM-uh-ter",
      roots: ["therme", "metron"],
      meaning: "an instrument that measures temperature",
      example: "Ma did not trust her palm on my forehead and went to find the [thermometer].",
    },
    {
      word: "barometer",
      say: "buh-ROM-uh-ter",
      roots: ["baros", "metron"],
      meaning: "an instrument that measures the pressure of the air around us",
      example: "The [barometer] at the weather station began falling before the cyclone arrived.",
    },
    {
      word: "sphygmomanometer",
      say: "sfig-moh-muh-NOM-uh-ter",
      roots: ["sphygmos", "manos", "metron"],
      meaning: "an instrument that measures blood pressure",
      example: "The nurse wrapped the cuff of the [sphygmomanometer] around Papa's arm.",
    },
    {
      word: "octopus",
      say: "OK-tuh-pus",
      roots: ["okto", "podos"],
      meaning: "a soft-bodied sea animal with eight arms",
      example: "At the aquarium, the [octopus] squeezed itself into a gap no wider than a cup.",
    },
    {
      word: "platypus",
      say: "PLAT-uh-pus",
      roots: ["platys", "podos"],
      meaning: "an Australian egg-laying mammal with a bill like a duck's and webbed feet",
      example: "My nephew refused to believe that a [platypus] is a real animal.",
    },
    {
      word: "podium",
      say: "POH-dee-um",
      roots: ["podos"],
      meaning: "a small raised platform for a speaker, winner or conductor",
      example: "His knees shook as he climbed the [podium] on Annual Day.",
    },
    {
      word: "tripod",
      say: "TRY-pod",
      roots: ["tri", "podos"],
      meaning: "a stand with three legs, often for a camera or phone",
      example: "We set the phone on a [tripod] so that everyone could be in the Diwali photo.",
    },
    {
      word: "chiropodist",
      say: "kuh-ROP-uh-dist",
      roots: ["cheir", "podos"],
      meaning: "another, older name for a podiatrist, who treats foot problems",
      example: "The old signboard still said [chiropodist], though everyone called her the foot doctor.",
    },
    {
      word: "chirography",
      say: "ky-ROG-ruh-fee",
      roots: ["cheir", "graphein"],
      meaning: "handwriting, or the art of writing by hand",
      example: "Nana's [chirography] was so graceful that we framed one of his letters.",
    },
    {
      word: "chiromancy",
      say: "KY-ruh-man-see",
      roots: ["cheir", "manteia"],
      meaning: "palm reading: claiming to tell the future from the lines of the hand",
      example: "At the mela, an old man offered to tell my future by [chiromancy].",
    },
  ],

  // Each lesson: a story, the words it teaches, one check question.
  lessons: [
    {
      heading: "Little teeth and tender gums",
      words: ["pedodontist", "periodontist"],
      text: [
        "You already know the orthodontist: orthos is straight, odontos is tooth. The work is called orthodontia (or orthodontics), and the describing word is orthodontic, as in \"orthodontic braces\". Keep odontos in your pocket, because four more dentists are built on it.",
        "Paidos means child, the same root you met in pediatrician. A pedodontist looks after children's teeth. The specialty is pedodontia (pee-doh-DON-sha) and the describing word is pedodontic. Today you will more often see \"pediatric dentist\" on the board.",
        "Peri means around, as in perimeter, the distance around a field. The gums surround the teeth, so a periodontist is the gum specialist. The specialty is periodontia (pair-ee-oh-DON-sha), more often called periodontics now, and the describing word is periodontic.",
        "Easy to confuse: pedodontist and periodontist differ by only a few letters. Peri has an r, and you can think of it as going round the tooth. Also, pedo here is a child, not a foot, so a pedodontist never touches your toes.",
      ],
      question: "Six-year-old Ishaan has a cavity and is scared. The dentist who specialises in children like him is a…",
      options: ["pedodontist", "periodontist", "podiatrist"], // the first one is correct
      why: "Paidos, child, plus odontos, tooth.",
    },
    {
      heading: "Inside the tooth, and out it goes",
      words: ["endodontist", "exodontist"],
      text: [
        "Endon means inner or within. An endodontist works inside the tooth, on the soft pulp where the nerve sits. If you have heard someone groan about a root canal, this is the specialist for it. The specialty is endodontia, now usually endodontics, and the describing word is endodontic.",
        "Ex means out, as in exit. An exodontist takes teeth out. The specialty is exodontia and the describing word is exodontic. In everyday life you will hear \"oral surgeon\" or just \"the dentist pulled it\" far more often.",
        "The trap: endo and exo are opposites in this pair. An endodontist usually tries to save the tooth by treating it from inside. An exodontist removes it.",
      ],
      question: "A dentist cleans out the infected pulp and fills the root canal, so the tooth can stay. She is working as an…",
      options: ["endodontist", "exodontist", "orthodontist"], // the first one is correct
      why: "Endon means within: the work is inside the tooth.",
    },
    {
      heading: "Measuring heat, air and pulse",
      words: ["thermometer", "barometer", "sphygmomanometer"],
      text: [
        "Metron means measure. You met it in optometrist, the person who measures vision. The field is optometry and the describing word is optometric. The same root sits in the metric system, the units of metres, litres and grams we use every day. Metric is the describing word.",
        "Therme is heat. A thermometer measures temperature, whether it is a child's fever or the milk for setting curd. You can see therme again in a thermos flask, which keeps your chai hot.",
        "Baros is weight. Air has weight and presses down on us, and a barometer measures that pressure. The describing word is barometric (bair-uh-MET-rik). A falling barometric pressure can be a sign of stormy weather. People also say \"a barometer of public mood\", meaning a sign of how things stand.",
        "Now the long one. Sphygmos is pulse, manos means thin or not dense (it gives us manometer, a pressure gauge), and metron is measure. A sphygmomanometer is the blood pressure instrument with the cuff. Say it in pieces: sfig, moh, muh, NOM, uh, ter. Most people just say \"BP machine\".",
        "Easy to confuse: a thermometer is for heat, a barometer is for air pressure, and a sphygmomanometer is for blood pressure.",
      ],
      question: "A sailor wants to know whether the air pressure is dropping. He should look at the…",
      options: ["barometer", "thermometer", "sphygmomanometer"], // the first one is correct
      why: "Baros, weight: it measures how heavily the air presses.",
    },
    {
      heading: "Things with feet",
      words: ["octopus", "platypus", "podium", "tripod"],
      text: [
        "First, two old friends. Osteon is bone, and the osteopath's practice is osteopathy (os-tee-OP-uh-thee). The describing word is osteopathic. Do not let osteon fool you: if you want an expert on bones, go to the orthopedist, not the osteopathic physician.",
        "Pous or podos means foot. The podiatrist practises podiatry (puh-DY-uh-tree), and the describing word is podiatric (poh-dee-AT-rik). Now watch the same foot walk into some surprising words.",
        "Okto is eight, so an octopus is literally \"eight-foot\", though we call them arms. The usual plural is octopuses. Platys is broad or flat, so a platypus is a \"flat-foot\".",
        "A podium is a place for the feet: you stand on it. The ending -ium often marks a place, as in stadium and auditorium. Strictly, the slanted stand that holds your speech is a lectern, though many people call that a podium too.",
        "Tri means three, as in triangle and tricolour. A tripod has three feet. Think of the wedding photographer balancing his camera on one while the relatives argue about who stands where.",
      ],
      question: "The medal winners stepped up onto the…",
      options: ["podium", "tripod", "platypus"], // the first one is correct
      why: "A podium is a raised place to stand on.",
    },
    {
      heading: "What hands do",
      words: ["chiropodist", "chirography", "chiromancy"],
      text: [
        "Cheir means hand, and in English it usually appears as chiro. You met it in chiropractor, whose work is chiropractic (ky-roh-PRAK-tik). That word can name the field or describe it, as in \"chiropractic treatment\".",
        "A chiropodist joins hand and foot. It is the older title for a podiatrist, still used in many places, and the work is chiropody (kuh-ROP-uh-dee). The name dates from a time when people who worked with their hands often had hard skin on both hands and feet.",
        "Add graphein, to write, and you get chirography, handwriting. An expert penman is a chirographer (ky-ROG-ruh-fer) and the describing word is chirographic (ky-roh-GRAF-ik). These are rare, bookish words. In daily talk, say handwriting or calligraphy.",
        "Add manteia, foretelling, and you get chiromancy, or palm reading. The reader is a chiromancer (KY-ruh-man-ser) and the describing word is chiromantic (ky-roh-MAN-tik). It is a popular custom, but there is no scientific evidence that palm lines predict the future.",
        "The trap: chiropodist, chiropractor and chiromancer all begin with chiro. The first treats feet, the second adjusts joints, the third reads palms. And a graphologist studies handwriting for character, while a chirographer is skilled at producing it.",
      ],
      question: "A woman looks at your palm and tells you that you will travel abroad. She is practising…",
      options: ["chiromancy", "chirography", "chiropody"], // the first one is correct
      why: "Cheir, hand, plus manteia, foretelling.",
    },
  ],

  // Yes / No practice: ["question", correct answer, "reason"]
  yesNo: [
    ["Would you take a toddler with a toothache to a pedodontist?", true, "Pedodontists look after children's teeth."],
    ["Is a periodontist mainly concerned with your feet?", false, "A periodontist treats gums; peri plus odontos, around the tooth."],
    ["Does an endodontist usually work on the pulp inside a tooth?", true, "Endon means within."],
    ["Is an exodontist the person you see to get braces?", false, "That is an orthodontist. An exodontist takes teeth out."],
    ["Can a thermometer tell you whether you have a fever?", true, "It measures temperature."],
    ["Would a doctor use a barometer to check your blood pressure?", false, "A barometer measures air pressure; blood pressure needs a sphygmomanometer."],
    ["Does a sphygmomanometer have something to do with blood?", true, "It measures blood pressure."],
    ["Are the metric system and optometry linked by the root for measure?", true, "Both contain metron."],
    ["Is an osteopathic physician the same as an orthopedist?", false, "The orthopedist is the bone and joint specialist."],
    ["Is a platypus a kind of fish?", false, "It is a mammal that lays eggs."],
    ["Does the okto in octopus point to the number of its arms?", true, "Okto means eight."],
    ["Would a tripod help you keep a camera steady?", true, "It is a three-legged stand."],
    ["Might a chiropodist treat a painful corn?", true, "Chiropodist is another name for podiatrist."],
    ["Is chirography a way of predicting the future?", false, "It is handwriting. Palm reading is chiromancy."],
    ["Has science shown that chiromancy can predict your life?", false, "There is no scientific evidence for it."],
  ],
});
