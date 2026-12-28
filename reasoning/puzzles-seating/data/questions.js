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
  }
];
