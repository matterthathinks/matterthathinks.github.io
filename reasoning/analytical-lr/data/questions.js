// Analytical LR & DS — 4 original concept-check drills (real exam PYQs linked in Mock Portal)
window.ANALYTICAL_LR_QUESTIONS = [
  {
    "id": "al-01",
    "topic": "Arrangements & Grouping",
    "examTag": "Concept Check",
    "prompt": "Rule: If Anita is selected, Bala must be selected. If Bala is selected, Chitra cannot be selected. If Chitra IS selected in the team, who else is definitely NOT selected?",
    "options": [
      "Only Anita",
      "Only Bala",
      "Both Anita and Bala",
      "Cannot be determined"
    ],
    "answer": 2,
    "explanation": "Chitra IN ⇒ Bala OUT (rule 2) ⇒ Anita OUT (contrapositive of rule 1). So <strong>both Anita and Bala</strong> cannot be selected.",
    "hook": "Chain contrapositives backwards from the definite fact.",
    "type": "mcq",
    "topics": [
      "arrangements-grouping"
    ],
    "subtopic": "arrangements-grouping"
  },
  {
    "id": "al-02",
    "topic": "Routes, Networks & Clocks",
    "examTag": "Concept Check",
    "prompt": "What is the smaller angle between the hour and minute hands of a clock at 3:30?",
    "options": [
      "60°",
      "75°",
      "82.5°",
      "90°"
    ],
    "answer": 1,
    "explanation": "θ = |30(3) − 5.5(30)| = |90 − 165| = <strong>75°</strong>.",
    "hook": "30H − 5.5M handles every clock angle in 5 seconds.",
    "type": "mcq",
    "topics": [
      "routes-networks"
    ],
    "subtopic": "routes-networks"
  },
  {
    "id": "al-03",
    "topic": "Visual Reasoning & Cubes",
    "examTag": "Concept Check",
    "prompt": "A large cube is painted blue on all sides and cut into 64 identical smaller cubes (4×4×4). How many small cubes have NO face painted?",
    "options": [
      "4",
      "8",
      "12",
      "16"
    ],
    "answer": 1,
    "explanation": "n = 4 ⇒ Unpainted inner core = (n − 2)<sup>3</sup> = 2<sup>3</sup> = <strong>8 cubes</strong>.",
    "hook": "Peel off the outer layer on each axis: n becomes n − 2.",
    "type": "mcq",
    "topics": [
      "visual-reasoning"
    ],
    "subtopic": "visual-reasoning"
  },
  {
    "id": "al-04",
    "topic": "Data Sufficiency (LR & QA)",
    "examTag": "Concept Check",
    "prompt": "Is integer x positive?<br>(I) x<sup>2</sup> = 9.<br>(II) x &gt; 2.",
    "options": [
      "I alone sufficient",
      "II alone sufficient",
      "Both together sufficient",
      "Either I or II alone"
    ],
    "answer": 1,
    "explanation": "From I: x = +3 or −3 (Yes or No ⇒ NOT sufficient). From II: x &gt; 2 ⇒ strictly positive (definite Yes ⇒ <strong>II alone sufficient</strong>).",
    "hook": "Square equations always hide ± roots in Data Sufficiency!",
    "type": "mcq",
    "topics": [
      "lr-ds"
    ],
    "subtopic": "lr-ds"
  }
];
