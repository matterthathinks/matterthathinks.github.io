// Puzzles & Seating — 4 original concept-check drills (real exam PYQs linked in Mock Portal)
window.PUZZLES_SEATING_QUESTIONS = [
  {
    "id": "ps-01",
    "topic": "Linear Seating",
    "examTag": "Concept Check",
    "prompt": "Six friends sit in a straight row facing North. P sits at an extreme end. Two persons sit between P and Q. R sits immediately to the right of Q. S sits at the other extreme end. If P is on the left end, which position from the left does R occupy?",
    "options": [
      "2nd",
      "3rd",
      "4th",
      "5th"
    ],
    "answer": 3,
    "explanation": "Row positions 1–6 (left to right): P = 1. Two between P and Q ⇒ Q = 4. R is immediately right of Q ⇒ R = <strong>5th</strong>. S = 6.",
    "hook": "‘2 between’ means index difference 3: 1 + 3 = 4 (Q), +1 = 5 (R).",
    "type": "mcq",
    "topics": [
      "linear-seating"
    ],
    "subtopic": "linear-seating"
  },
  {
    "id": "ps-02",
    "topic": "Circular & Table Seating",
    "examTag": "Concept Check",
    "prompt": "Eight people sit evenly around a circular table facing the center. A sits directly opposite E. B sits 2nd to the right of A. C sits 3rd to the left of E. How many people sit between B and C (shorter arc)?",
    "options": [
      "0 (adjacent)",
      "1",
      "2",
      "3"
    ],
    "answer": 0,
    "explanation": "Put A at seat 1 ⇒ E = 5. Facing center, right = anticlockwise: B = 1 + 2 = 3. Left of E = clockwise: C = 5 − 3 = 2. Seats 2 and 3 are adjacent ⇒ <strong>0 people</strong> between B and C.",
    "hook": "Number seats 1–8 anticlockwise: right = +k, left = −k (facing center).",
    "type": "mcq",
    "topics": [
      "circular-seating"
    ],
    "subtopic": "circular-seating"
  },
  {
    "id": "ps-03",
    "topic": "Floor & Flat Puzzles",
    "examTag": "Concept Check",
    "prompt": "In a 5-floor building (Ground = 1, Top = 5), K lives on an even floor. Only two people live between K and L. M lives immediately above L. Which floor does M occupy?",
    "options": [
      "2nd",
      "3rd",
      "4th",
      "5th"
    ],
    "answer": 0,
    "explanation": "K ∈ {2, 4}. If K = 2, two between forces L = 5, leaving no floor above L for M (eliminated). So K = 4, L = 1, and M (immediately above L) = <strong>2nd floor</strong>.",
    "hook": "Eliminate K = 2 immediately because L = 5 leaves zero space above L for M!",
    "type": "mcq",
    "topics": [
      "floor-flat"
    ],
    "subtopic": "floor-flat"
  },
  {
    "id": "ps-04",
    "topic": "Scheduling & Box Stacks",
    "examTag": "Concept Check",
    "prompt": "Five boxes A, B, C, D, E are stacked vertically (1 = bottom, 5 = top). Two boxes sit between A and D. E is immediately above D at the top. B is not adjacent to A. Which box is at the bottom?",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "answer": 0,
    "explanation": "E is at the top (5) ⇒ D = 4 (immediately below E). Two boxes between A and D ⇒ A = <strong>1st (bottom)</strong>. Then B = 3 (not adjacent to A) and C = 2.",
    "hook": "Always test edge positions of the 4-slot block [A _ _ D] first.",
    "type": "mcq",
    "topics": [
      "scheduling-box"
    ],
    "subtopic": "scheduling-box"
  },
  {
    "id": "ps-05",
    "topic": "Linear Seating",
    "examTag": "SBI PO Pattern",
    "prompt": "An uncertain number of persons sit in a row facing North. A sits 3rd from the left end. Two persons sit between A and B. C sits 4th to the right of B. Only 3 persons sit to the right of C. How many total persons sit in the row?",
    "options": [
      "11",
      "12",
      "13",
      "14"
    ],
    "answer": 2,
    "explanation": "A = 3 (left end). B = 3 + 3 = 6 (cannot be left of A). C = 6 + 4 = 10. Three persons to the right of C ⇒ total = 10 + 3 = <strong>13 persons</strong>.",
    "hook": "Chain absolute positions left-to-right: 3 → (+3) 6 → (+4) 10 → (+3) 13!",
    "type": "mcq",
    "topics": ["linear-seating"],
    "subtopic": "uncertain-number"
  },
  {
    "id": "ps-06",
    "topic": "Circular & Table Seating",
    "examTag": "SBI PO Pattern",
    "prompt": "Six persons sit around a circular table: P, Q, R face inside; S, T, U face outside. P sits opposite S. Q sits 2nd to the right of P. T sits 2nd to the left of S. Who sits directly opposite Q?",
    "options": [
      "T",
      "U",
      "R",
      "P"
    ],
    "answer": 0,
    "explanation": "Number seats 1–6 clockwise. Place P = 1 (inside) ⇒ opposite S = 4 (outside). Facing inside, right = anticlockwise ⇒ Q = 5. Facing outside, left = anticlockwise ⇒ T = 2. Directly opposite seat 5 is seat 2 = <strong>T</strong>.",
    "hook": "Clockwise seat numbering: Inside-right = −1, Outside-left = −1 (same visual turn!).",
    "type": "mcq",
    "topics": ["circular-seating"],
    "subtopic": "in-out-mixed"
  },
  {
    "id": "ps-07",
    "topic": "Floor & Flat Puzzles",
    "examTag": "SBI PO Pattern",
    "prompt": "A building has 3 floors (1=Ground, 3=Top) and 2 flats per floor (Flat A west of Flat B). P lives on an even floor in Flat A. Q lives immediately above P in Flat B. R lives on the same floor as P. Who lives in Floor 3, Flat B?",
    "options": [
      "P",
      "Q",
      "R",
      "Cannot be determined"
    ],
    "answer": 1,
    "explanation": "Only even floor = 2 ⇒ P = (2, A). R shares floor 2 ⇒ R = (2, B). Q lives on floor 3 directly above P’s floor in Flat B ⇒ <strong>Q = (3, B)</strong>.",
    "hook": "Lock the 3×2 grid [Floor | Flat A | Flat B] and fill forced even/odd clues first!",
    "type": "mcq",
    "topics": ["floor-flat"],
    "subtopic": "floor-and-flat"
  },
  {
    "id": "ps-08",
    "topic": "Scheduling & Box Stacks",
    "examTag": "SBI PO Pattern",
    "prompt": "Four exams (M, N, O, P) are held in April, May, June, and July (one per month). M is held in a 30-day month after May. One exam occurs between M and N. O is held immediately after N. Which month is O held in?",
    "options": [
      "May",
      "June",
      "July",
      "April"
    ],
    "answer": 0,
    "explanation": "30-day months: April &amp; June. Since M is after May ⇒ <strong>M = June</strong>. One exam between M and N ⇒ <strong>N = April</strong>. O immediately after N ⇒ <strong>O = May</strong> (leaving P = July).",
    "hook": "Write 30/31 beside months at t = 0: June is the only 30-day month after May!",
    "type": "mcq",
    "topics": ["scheduling-box"],
    "subtopic": "month-date-puzzle"
  }
];
