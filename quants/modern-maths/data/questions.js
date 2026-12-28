// Modern Maths — 2 official CAT 2025 QA questions (Slots 1 & 3)
// Pure offline semantic HTML + Unicode math (zero raw LaTeX).
window.MODERN_MATHS_QUESTIONS = [
  // ===== SLOT 1 (1 Q) =====
  {
    id: "cat-full-2025-s1__qa-56",
    topic: "Permutations & Combinations",
    subtopic: "multiplication-principle",
    topics: ["permutations-combinations"],
    examTag: "CAT 2025 · Slot 1 · Q56",
    type: "mcq",
    prompt: "A cafeteria offers 5 types of sandwiches. For each type, a customer can choose one of 4 breads and opt for either small or large size. Optionally, the customer may also add up to 2 out of 6 available sauces. The number of different ways in which an order can be placed for a sandwich is:",
    options: ["840", "800", "880", "600"],
    answer: 2,
    explanation: "Sauce options (“up to 2 out of 6”) = <sup>6</sup>C<sub>0</sub> + <sup>6</sup>C<sub>1</sub> + <sup>6</sup>C<sub>2</sub> = 1 + 6 + 15 = 22 ways.<br>Total independent choices = 5 (sandwich) × 4 (bread) × 2 (size) × 22 (sauces) = 40 × 22 = <strong>880 ways</strong>.",
    hook: "Trap: ‘Optionally up to 2’ includes choosing ZERO sauces (<sup>6</sup>C<sub>0</sub> = 1)!"
  },

  // ===== SLOT 3 (1 Q) =====
  {
    id: "cat-full-2025-s3__qa-53",
    topic: "Set Theory & Venn Diagrams",
    subtopic: "three-set-optimization",
    topics: ["set-theory"],
    examTag: "CAT 2025 · Slot 3 · Q53",
    type: "mcq",
    prompt: "In a class of 150 students, 75 chose Physics, 111 chose Mathematics, and 40 chose Chemistry. Every student chose at least one subject, and at least one chose all three. The number who chose both Physics and Chemistry equals the number who chose both Chemistry and Mathematics, and this is half the number who chose both Physics and Mathematics. The maximum possible number of students who chose Physics but not Mathematics is:",
    options: ["35", "30", "40", "55"],
    answer: 0,
    explanation: "Let |P ∩ C| = |C ∩ M| = u, |P ∩ M| = 2u, and |P ∩ M ∩ C| = x ≥ 1.<br>Inclusion–exclusion: 150 = 75 + 111 + 40 − (2u + u + u) + x ⇒ 4u − x = 76.<br>Since x ≥ 1: 4u ≥ 77 ⇒ u ≥ 20.<br>We want |P but not M| = |P| − |P ∩ M| = 75 − 2u.<br>To maximize 75 − 2u, minimize u = 20 ⇒ max = 75 − 40 = <strong>35</strong>.<br>(Feasibility check at u = 20, x = 4: P only = 19, M only = 55, C only = 4, PM only = 36, PC only = 16, CM only = 16 — all ≥ 0 and total = 150 ✓.)",
    hook: "Shortcut: |P but not M| = 75 − 2u directly — you just need the smallest integer u making x = 4u − 76 ≥ 1 (u = 20)!"
  }
];
