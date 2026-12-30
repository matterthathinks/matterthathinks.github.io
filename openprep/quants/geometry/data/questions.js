// Geometry & Mensuration — 9 official CAT 2025 QA questions (Slots 1, 2 & 3)
// Pure offline semantic HTML + Unicode math (zero raw LaTeX).
window.GEOMETRY_QUESTIONS = [
  // ===== SLOT 1 (3 Qs) =====
  {
    id: "cat-full-2025-s1__qa-49",
    topic: "Circles",
    subtopic: "parallel-chords-trapezium",
    topics: ["circles", "mensuration-2d"],
    examTag: "CAT 2025 · Slot 1 · Q49",
    type: "mcq",
    prompt: "In a circle with centre C and radius 6√2 cm, PQ and SR are two parallel chords separated by one of the diameters. If ∠PQC = 45° and the ratio of the perpendicular distances of PQ and SR from C is 3 : 2, then the area (in sq. cm) of quadrilateral PQRS is:",
    options: ["20(3 + √14)", "4(3 + √14)", "4(3√2 + √7)", "20(3√2 + √7)"],
    answer: 0,
    explanation: "In isosceles △PCQ (CP = CQ = 6√2), ∠PQC = 45° makes it a 45-45-90 right triangle.<br>Altitude d<sub>PQ</sub> = 6√2 × cos 45° = 6 cm, and half-chord = 6 cm ⇒ PQ = 12 cm.<br>By 3 : 2 ratio, d<sub>SR</sub> = 4 cm. Half-chord of SR = √[(6√2)<sup>2</sup> − 4<sup>2</sup>] = √(72 − 16) = √56 = 2√14 ⇒ SR = 4√14 cm.<br>Opposite sides of the centre ⇒ height h = 6 + 4 = 10 cm.<br>Area = (1/2)(12 + 4√14) × 10 = <strong>20(3 + √14) sq. cm</strong>.",
    hook: "Shortcut: Opposite sides of the diameter ⇒ ADD the two perpendicular distances (6 + 4 = 10)."
  },
  {
    id: "cat-full-2025-s1__qa-59",
    topic: "Coordinate Geometry",
    subtopic: "parallelogram-diagonals",
    topics: ["coordinate-geometry"],
    examTag: "CAT 2025 · Slot 1 · Q59",
    type: "mcq",
    prompt: "The (x, y) coordinates of vertices P, Q, and R of a parallelogram PQRS are (−3, −2), (1, −5), and (9, 1), respectively. If the diagonal SQ intersects the x-axis at (a, 0), then the value of a is:",
    options: ["10/3", "29/9", "13/4", "27/7"],
    answer: 1,
    explanation: "Diagonals bisect each other: midpoint of PR = ((−3 + 9)/2, (−2 + 1)/2) = (3, −1/2).<br>Use Q(1, −5) and midpoint M(3, −1/2) directly (no need to find S!).<br>Slope of QM = (−1/2 + 5) / (3 − 1) = (9/2) / 2 = 9/4.<br>Line through Q(1, −5) hits y = 0 at (a, 0): (0 + 5)/(a − 1) = 9/4 ⇒ 9a − 9 = 20 ⇒ a = <strong>29/9</strong>.",
    hook: "Shortcut: Diagonal SQ passes through the midpoint of PR — skip computing vertex S entirely."
  },
  {
    id: "cat-full-2025-s1__qa-67",
    topic: "Mensuration — 2D Figures",
    subtopic: "rhombus-diagonals",
    topics: ["mensuration-2d", "simplification"],
    examTag: "CAT 2025 · Slot 1 · Q67",
    type: "tita",
    prompt: "If the length of a side of a rhombus is 36 cm and the area of the rhombus is 396 sq. cm, then the absolute value of the difference between the lengths (in cm) of the diagonals is:",
    answer: "60",
    answerText: "60",
    explanation: "In a rhombus of side s: d<sub>1</sub><sup>2</sup> + d<sub>2</sub><sup>2</sup> = 4s<sup>2</sup> = 4(36<sup>2</sup>) = 5,184.<br>Area = (1/2)d<sub>1</sub>d<sub>2</sub> = 396 ⇒ d<sub>1</sub>d<sub>2</sub> = 792 ⇒ 2d<sub>1</sub>d<sub>2</sub> = 1,584.<br>(d<sub>1</sub> − d<sub>2</sub>)<sup>2</sup> = 5,184 − 1,584 = 3,600 ⇒ |d<sub>1</sub> − d<sub>2</sub>| = <strong>60 cm</strong>.",
    hook: "Shortcut: Never solve for d<sub>1</sub> and d<sub>2</sub> individually — compute (d<sub>1</sub> − d<sub>2</sub>)<sup>2</sup> = 4s<sup>2</sup> − 4·Area directly!"
  },

  // ===== SLOT 2 (3 Qs) =====
  {
    id: "cat-full-2025-s2__qa-48",
    topic: "Polygons",
    subtopic: "regular-hexagon-area",
    topics: ["polygons", "mensuration-2d"],
    examTag: "CAT 2025 · Slot 2 · Q48",
    type: "mcq",
    prompt: "Let ABCDEF be a regular hexagon, and P and Q be the midpoints of AB and CD, respectively. Then the ratio of the areas of trapezium PBCQ and hexagon ABCDEF is:",
    options: ["6 : 19", "5 : 24", "7 : 24", "6 : 25"],
    answer: 1,
    explanation: "Let side = s. Hexagon area = 6 × (√3/4)s<sup>2</sup> = (3√3/2)s<sup>2</sup>.<br>By symmetry, PQ ∥ BC at half the centre-to-BC altitude: h = (1/2)(√3/2)s = (√3/4)s.<br>Projection of PQ along BC: s/2 + s + s/2 = 3s/2 (Wait — check 60° angle: cos 60° = 1/2, so each half-side projects as (s/2)(1/2) = s/4 ⇒ PQ = s + 2(s/4) = 3s/2 ✓!).<br>Area(PBCQ) = (1/2)(s + 3s/2)(√3/4)s = (5√3/16)s<sup>2</sup>.<br>Ratio = (5√3/16) / (3√3/2) = <strong>5 : 24</strong>.",
    hook: "Shortcut: Set s = 2; hexagon = 6√3, BC = 2, PQ = 3, h = √3/2 ⇒ PBCQ = (5√3)/4 ⇒ ratio = 5 : 24!"
  },
  {
    id: "cat-full-2025-s2__qa-56",
    topic: "Circles",
    subtopic: "tangents-incenter",
    topics: ["circles", "triangles"],
    examTag: "CAT 2025 · Slot 2 · Q56",
    type: "tita",
    prompt: "Two tangents drawn from a point P touch a circle with centre O at points Q and R. Points A and B lie on PQ and PR, respectively, such that AB is also a tangent to the same circle. If ∠AOB = 50°, then ∠APB (in degrees) equals:",
    answer: "80",
    answerText: "80",
    explanation: "For the triangle PAB, the circle is an <strong>excircle</strong> opposite vertex P (and O is the excentre).<br>Standard excentre angle theorem: ∠AOB = 90° − (1/2)∠APB.<br>Substitute ∠AOB = 50°: 50° = 90° − (1/2)∠APB ⇒ (1/2)∠APB = 40° ⇒ ∠APB = <strong>80°</strong>.",
    hook: "Shortcut: Remember excentre angle ∠AOB = 90° − ∠P/2 (just as incentre angle is 90° + ∠P/2)!"
  },
  {
    id: "cat-full-2025-s2__qa-62",
    topic: "Triangles",
    subtopic: "mass-point-geometry",
    topics: ["triangles", "ratio-proportion"],
    examTag: "CAT 2025 · Slot 2 · Q62",
    type: "mcq",
    prompt: "In △ABC, points D and E are on sides BC and AC, respectively. BE and AD intersect at point T such that AD : AT = 4 : 3 and BE : BT = 5 : 4. Point F lies on AC such that DF is parallel to BE. Then BD : CD is:",
    options: ["9 : 4", "7 : 4", "15 : 4", "11 : 4"],
    answer: 3,
    explanation: "By Mass Point Geometry:<br>• AT : TD = 3 : 1 and BT : TE = 4 : 1.<br>• Set mass(T) = 4? Balance AD: let m(A) = 1, m(D) = 3. Balance BE: let m(B) = 1, m(E) = 4.<br>To make m(T) match: AT/TD = m(D)/m(A) = 3/1 (sum = 4); BT/TE = m(E)/m(B) = 4/1 (sum = 5).<br>Make both sums equal to LCM(4, 5) = 20:<br>• On AD: m(A) = 5, m(D) = 15.<br>• On BE: m(B) = 4, m(E) = 16.<br>Since D sits on BC: m(C) = m(D) − m(B) = 15 − 4 = 11.<br>Therefore BD : CD = m(C) : m(B) = <strong>11 : 4</strong>.",
    hook: "Shortcut: Mass Points solve intersecting-cevian ratios in 10 seconds with zero coordinates or parallel lines!"
  },

  // ===== SLOT 3 (3 Qs) =====
  {
    id: "cat-full-2025-s3__qa-58",
    topic: "Triangles",
    subtopic: "isosceles-altitudes",
    topics: ["triangles", "mensuration-2d"],
    examTag: "CAT 2025 · Slot 3 · Q58",
    type: "tita",
    prompt: "A triangle ABC is formed with AB = AC = 50 cm and BC = 80 cm. Then the sum of the lengths (in cm) of all three altitudes of △ABC is:",
    answer: "126",
    answerText: "126",
    explanation: "Half-base = 40 cm. Using the 3-4-5 triplet (×10): altitude to BC is 30 cm.<br>Area = (1/2) × 80 × 30 = 1,200 sq. cm.<br>Each equal side (50 cm) has altitude = 2 × 1,200 / 50 = 48 cm.<br>Sum of all three altitudes = 30 + 48 + 48 = <strong>126 cm</strong>.",
    hook: "Shortcut: Spot 30-40-50 (3-4-5 triplet × 10) instantly — skips Heron’s formula completely!"
  },
  {
    id: "cat-full-2025-s3__qa-64",
    topic: "Mensuration — 2D Figures",
    subtopic: "inscribed-circle-trapezium",
    topics: ["mensuration-2d", "circles"],
    examTag: "CAT 2025 · Slot 3 · Q64",
    type: "mcq",
    prompt: "ABCD is a trapezium in which AB ∥ DC, AD ⊥ AB, and AB = 3DC. If a circle inscribed in the trapezium touching all sides has radius 3 cm, then the area (in sq. cm) of the trapezium is:",
    options: ["30√3", "54", "48", "36√2"],
    answer: 2,
    explanation: "Height AD = diameter = 6 cm. Let DC = x ⇒ AB = 3x.<br>Tangential quadrilateral rule (sum of opposite sides equal): AB + DC = AD + BC ⇒ 4x = 6 + BC ⇒ BC = 4x − 6.<br>Drop CE ⊥ AB: BE = 2x, CE = 6.<br>By Pythagoras: (4x − 6)<sup>2</sup> = (2x)<sup>2</sup> + 6<sup>2</sup> ⇒ 12x<sup>2</sup> − 48x = 0 ⇒ x = 4.<br>So DC = 4, AB = 12. Area = (1/2)(4 + 12) × 6 = <strong>48 sq. cm</strong>.",
    hook: "Shortcut: Area of any tangential polygon = r × semi-perimeter, or use AB + DC = AD + BC to write BC = 4x − 6."
  },
  {
    id: "cat-full-2025-s3__qa-65",
    topic: "Circles",
    subtopic: "concyclic-power-of-point",
    topics: ["circles", "triangles"],
    examTag: "CAT 2025 · Slot 3 · Q65",
    type: "mcq",
    prompt: "In △ABC, AB = AC = 12 cm and D is a point on side BC such that AD = 8 cm. If AD is extended to a point E such that ∠ACB = ∠AEB, then the length (in cm) of AE is:",
    options: ["16", "18", "20", "14"],
    answer: 1,
    explanation: "Since ∠ACB = ∠AEB subtend the same segment AB, points A, B, C, E are <strong>concyclic</strong>.<br>By chord-power theorem at D: AD × DE = BD × DC.<br>For any isosceles triangle with AB = AC, recall AB<sup>2</sup> = AD<sup>2</sup> + BD × DC ⇒ BD × DC = 12<sup>2</sup> − 8<sup>2</sup> = 144 − 64 = 80.<br>(Also instant via symmetry: placing D at midpoint gives BD = DC = √80.)<br>Thus DE = 80 / 8 = 10 ⇒ AE = 8 + 10 = <strong>18 cm</strong>.",
    hook: "Shortcut: Equal angles standing on the same chord AB mean A, B, C, E lie on one circle — apply AB<sup>2</sup> = AD × AE directly (144 / 8 = 18)!"
  }
];
