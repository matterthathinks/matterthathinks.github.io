// Verbal & Banking Logic — 7 original concept-check drills (real exam PYQs linked in Mock Portal)
window.VERBAL_LOGIC_QUESTIONS = [
  {
    "id": "vl-01",
    "topic": "Syllogism",
    "examTag": "Concept Check",
    "prompt": "Statements: Only a few pens are books. All books are papers.<br>Conclusions: (I) Some pens are papers. (II) All pens being books is a possibility.",
    "options": [
      "Only I follows",
      "Only II follows",
      "Both I and II follow",
      "Neither follows"
    ],
    "answer": 0,
    "explanation": "Since some pens are books and all books are papers, those pens must be papers ⇒ <strong>I follows</strong>. ‘Only a few pens are books’ forces some pens NOT to be books ⇒ <strong>All pens being books is impossible</strong> (II fails).",
    "hook": "‘Only a few A are B’ instantly kills ‘All A can be B’!",
    "type": "mcq",
    "topics": [
      "syllogism"
    ],
    "subtopic": "syllogism"
  },
  {
    "id": "vl-02",
    "topic": "Inequalities (Direct & Coded)",
    "examTag": "Concept Check",
    "prompt": "Statement: P ≥ Q &gt; R = S ≤ T.<br>Conclusions: (I) P &gt; S &emsp;(II) Q &gt; T",
    "options": [
      "Only I follows",
      "Only II follows",
      "Both follow",
      "Neither follows"
    ],
    "answer": 0,
    "explanation": "Path P → S is ≥, &gt;, = (all point right, strict ‘&gt;’ dominates) ⇒ <strong>P &gt; S is true</strong>. Path Q → T has &gt;, =, ≤ (opposite signs) ⇒ <strong>II fails</strong>.",
    "hook": "One strict sign (&gt;) with no opposing signs upgrades the whole chain to &gt;.",
    "type": "mcq",
    "topics": [
      "inequalities-coded"
    ],
    "subtopic": "inequalities-coded"
  },
  {
    "id": "vl-03",
    "topic": "Blood Relations",
    "examTag": "Concept Check",
    "prompt": "Pointing to a photograph, Maya says, “He is the only son of my mother’s father.” How is the man related to Maya?",
    "options": [
      "Father",
      "Brother",
      "Maternal Uncle",
      "Grandfather"
    ],
    "answer": 2,
    "explanation": "Work from ‘my’: Maya’s mother’s father = Maya’s maternal grandfather. His only son = Maya’s mother’s brother = <strong>Maternal Uncle</strong>.",
    "hook": "Read ‘my X’s Y’ backwards from ‘my’ → zero confusion.",
    "type": "mcq",
    "topics": [
      "blood-relations"
    ],
    "subtopic": "blood-relations"
  },
  {
    "id": "vl-04",
    "topic": "Direction Sense",
    "examTag": "Concept Check",
    "prompt": "Rohan walks 6 km North, turns right and walks 8 km East, then stops. What is the shortest distance back to his starting point?",
    "options": [
      "10 km",
      "12 km",
      "14 km",
      "9 km"
    ],
    "answer": 0,
    "explanation": "Net Δx = 8, Δy = 6. By the 3–4–5 triplet (×2): √(6² + 8²) = √100 = <strong>10 km</strong>.",
    "hook": "Spot scaled Pythagorean triplets (6–8–10) without squaring!",
    "type": "mcq",
    "topics": [
      "direction-sense"
    ],
    "subtopic": "direction-sense"
  },
  {
    "id": "vl-05",
    "topic": "Coding–Decoding",
    "examTag": "Concept Check",
    "prompt": "If CAT is coded as 24 (3+1+20), what is DOG coded as using the same alphabetical sum?",
    "options": [
      "24",
      "26",
      "28",
      "30"
    ],
    "answer": 1,
    "explanation": "D = 4, O = 15, G = 7 ⇒ 4 + 15 + 7 = <strong>26</strong>.",
    "hook": "Anchor O = 15 from EJOTY, then add D (4) + G (7) = 11 → 26.",
    "type": "mcq",
    "topics": [
      "coding-decoding"
    ],
    "subtopic": "coding-decoding"
  },
  {
    "id": "vl-06",
    "topic": "Alphanumeric Series",
    "examTag": "Concept Check",
    "prompt": "In the English alphabet A–Z, which letter is 6th to the right of the 11th letter from the left end?",
    "options": [
      "P",
      "Q",
      "R",
      "S"
    ],
    "answer": 1,
    "explanation": "Opposite directions (right of left) ⇒ ADD: 11 + 6 = 17th letter from the left = <strong>Q</strong> (since O=15, P=16, Q=17).",
    "hook": "Different → Add (11 + 6 = 17 → Q).",
    "type": "mcq",
    "topics": [
      "alpha-numeric-series"
    ],
    "subtopic": "alpha-numeric-series"
  },
  {
    "id": "vl-07",
    "topic": "Order, Ranking & Input–Output",
    "examTag": "Concept Check",
    "prompt": "In a row of 40 students, Asha is 15th from the left. What is her rank from the right end?",
    "options": [
      "24th",
      "25th",
      "26th",
      "27th"
    ],
    "answer": 2,
    "explanation": "Right rank = Total − Left + 1 = 40 − 15 + 1 = <strong>26th</strong>.",
    "hook": "Always add +1 when converting from one end to the other.",
    "type": "mcq",
    "topics": [
      "order-ranking"
    ],
    "subtopic": "order-ranking"
  },
  {
    "id": "vl-08",
    "topic": "Syllogism",
    "examTag": "SBI PO Pattern",
    "prompt": "Statements: Some rivers are lakes. No lake is an ocean.<br>Conclusions: (I) Some rivers are oceans. (II) No river is an ocean.",
    "options": [
      "Only I follows",
      "Only II follows",
      "Either I or II follows",
      "Neither follows"
    ],
    "answer": 2,
    "explanation": "Individually, neither I nor II is definite (rivers outside the lake circle may or may not touch ocean). Both share subject/predicate (rivers, ocean) and form a complementary pair (<strong>Some + No</strong>) ⇒ <strong>Either I or II follows</strong>.",
    "hook": "Both false + same terms + (Some + No) ⇒ instant Either–Or!",
    "type": "mcq",
    "topics": ["syllogism"],
    "subtopic": "either-or"
  },
  {
    "id": "vl-09",
    "topic": "Inequalities (Direct & Coded)",
    "examTag": "SBI PO Pattern",
    "prompt": "Code key: A @ B means A &gt; B; A # B means A ≥ B; A $ B means A = B.<br>Statement: K # L $ M @ N. Which conclusion is DEFINITELY true?",
    "options": [
      "K &gt; N",
      "K = M",
      "L = N",
      "K &lt; M"
    ],
    "answer": 0,
    "explanation": "Decode once: K ≥ L = M &gt; N. Every gate points right and includes a strict <strong>&gt;</strong> ⇒ <strong>K &gt; N</strong> is definitely true.",
    "hook": "Write the 2-second symbol map first, then scan the chain left-to-right.",
    "type": "mcq",
    "topics": ["inequalities-coded"],
    "subtopic": "coded-inequality"
  },
  {
    "id": "vl-10",
    "topic": "Blood Relations",
    "examTag": "SBI PO Pattern",
    "prompt": "If A + B means A is father of B, and A − B means A is sister of B, which expression shows <strong>P is the paternal aunt of R</strong>?",
    "options": [
      "P − Q + R",
      "P + Q − R",
      "Q − P + R",
      "R + Q − P"
    ],
    "answer": 0,
    "explanation": "Check gender first: paternal aunt requires P to be female (<strong>P − …</strong>), immediately eliminating options 2, 3, and 4! Verify P − Q + R: P is Q’s sister, and Q is R’s father ⇒ P is R’s paternal aunt.",
    "hook": "Gender filter kills 3 of 4 options in 2 seconds!",
    "type": "mcq",
    "topics": ["blood-relations"],
    "subtopic": "coded-blood-relations"
  },
  {
    "id": "vl-11",
    "topic": "Coding–Decoding",
    "examTag": "SBI PO Pattern",
    "prompt": "In a new-pattern code, each word becomes <code>[Number][Symbol][Letter]</code>: <em>BANK → 4@L</em>, <em>MIND → 4@E</em>, <em>APPLE → 5#F</em>. What is the code for <strong>GOLD</strong>?",
    "options": [
      "4@E",
      "4#E",
      "5@E",
      "4@H"
    ],
    "answer": 0,
    "explanation": "Decode each part: Number = letter count (GOLD = 4). Symbol: consonant-start = <code>@</code>, vowel-start = <code>#</code> (G → <code>@</code>). Letter = last letter + 1 (D + 1 = <strong>E</strong>). Code = <strong>4@E</strong>.",
    "hook": "Mains coding splits cleanly into 3 checks: length · vowel/consonant · ±1 shift.",
    "type": "mcq",
    "topics": ["coding-decoding"],
    "subtopic": "new-pattern-coding"
  },
  {
    "id": "vl-12",
    "topic": "Order, Ranking & Input–Output",
    "examTag": "SBI PO Pattern",
    "prompt": "A word machine rearranges words in alphabetical order across steps. Given <strong>Step I:</strong> <code>APPLE MANGO ZEBRA BALL KITE</code>, what is the 2nd word from the left in <strong>Step II</strong> if it moves one remaining word left per step?",
    "options": [
      "BALL",
      "KITE",
      "MANGO",
      "ZEBRA"
    ],
    "answer": 0,
    "explanation": "Step I already fixed <code>APPLE</code> at position 1. Step II pulls the next smallest word (<strong><code>BALL</code></strong>) to position 2: <code>APPLE BALL MANGO ZEBRA KITE</code>.",
    "hook": "Fix one word per step from the target end — never rewrite untouched elements!",
    "type": "mcq",
    "topics": ["order-ranking"],
    "subtopic": "input-output"
  }
];
