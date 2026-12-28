// Number System — 6 official CAT 2025 QA questions (Slots 1, 2 & 3)
// Pure offline semantic HTML + Unicode math (zero raw LaTeX).
window.NUMBER_SYSTEM_QUESTIONS = [
  // ===== SLOT 1 (1 Q) =====
  {
    id: "cat-full-2025-s1__qa-60",
    topic: "Factors of a Composite Number",
    subtopic: "min-number-factors",
    topics: ["factors-of-composite-numbers", "number-system-basics"],
    examTag: "CAT 2025 · Slot 1 · Q60",
    type: "tita",
    prompt: "In a 3-digit number N, the digits are non-zero and distinct such that none of the digits is a perfect square, and only one of the digits is a prime number. Then the number of factors of the minimum possible value of N is:",
    answer: "6",
    answerText: "6",
    explanation: "Remove 0 and perfect squares {1, 4, 9} → allowed digits are {2, 3, 5, 6, 7, 8}.<br>Only two non-prime digits exist: 6 and 8 — so we MUST use both 6 and 8, plus the smallest prime digit 2.<br>Minimum arrangement: N = 268 = 2<sup>2</sup> × 67<sup>1</sup>.<br>Total factors = (2 + 1)(1 + 1) = <strong>6</strong>.",
    hook: "Shortcut: Spot that only {6, 8} are composite non-square digits — so the digit set is forced to {2, 6, 8}!"
  },

  // ===== SLOT 2 (3 Qs) =====
  {
    id: "cat-full-2025-s2__qa-63",
    topic: "Factors of a Composite Number",
    subtopic: "divisors-mod-3",
    topics: ["factors-of-composite-numbers", "digits-and-remainders"],
    examTag: "CAT 2025 · Slot 2 · Q63",
    type: "tita",
    prompt: "The number of divisors of (2<sup>6</sup> × 3<sup>5</sup> × 5<sup>3</sup> × 7<sup>2</sup>) which are of the form (3r + 1), where r is a non-negative integer, is:",
    answer: "42",
    answerText: "42",
    explanation: "Divisors ≡ 1 (mod 3) cannot include any power of 3 (so exponent of 3 is fixed at 0).<br>Check mod 3 residues: 2 ≡ −1, 5 ≡ −1, 7 ≡ +1 (mod 3).<br>Thus 2<sup>a</sup> · 5<sup>c</sup> · 7<sup>e</sup> ≡ (−1)<sup>a+c</sup> (mod 3), which is +1 iff (a + c) is even.<br>• a ∈ {0..6} (7 choices: 4 even, 3 odd)<br>• c ∈ {0..3} (4 choices: 2 even, 2 odd)<br>• e ∈ {0..2} (3 choices).<br>Even (a + c) pairs = 4×2 + 3×2 = 14. Total divisors = 14 × 3 = <strong>42</strong>.<br><em>Note:</em> The source PDF’s key table prints a typo (“4”), while its own step-by-step solution correctly yields <strong>42</strong>.",
    hook: "Shortcut: Whenever one prime has an equal number of even/odd exponents (c has 2 even, 2 odd), exactly half of all (a, c) pairs give even sum!"
  },
  {
    id: "cat-full-2025-s2__qa-66",
    topic: "Digit Sums & Remainder Theorems",
    subtopic: "digit-sum-powers",
    topics: ["digits-and-remainders"],
    examTag: "CAT 2025 · Slot 2 · Q66",
    type: "tita",
    prompt: "The sum of digits of the number (625)<sup>65</sup> × (128)<sup>36</sup> is:",
    answer: "25",
    answerText: "25",
    explanation: "Rewrite as prime powers: (5<sup>4</sup>)<sup>65</sup> × (2<sup>7</sup>)<sup>36</sup> = 5<sup>260</sup> × 2<sup>252</sup>.<br>Pair into tens: (2 × 5)<sup>252</sup> × 5<sup>8</sup> = 10<sup>252</sup> × 3,90,625.<br>Trailing zeros contribute 0. Sum of digits = 3 + 9 + 0 + 6 + 2 + 5 = <strong>25</strong>.",
    hook: "Shortcut: Always pull out (2 × 5)<sup>min</sup> — only the leftover 5<sup>8</sup> (= 625<sup>2</sup> = 390,625) affects digit sum."
  },
  {
    id: "cat-full-2025-s2__qa-68",
    topic: "Factors of a Composite Number",
    subtopic: "integer-factor-pairs",
    topics: ["factors-of-composite-numbers", "linear-equations"],
    examTag: "CAT 2025 · Slot 2 · Q68",
    type: "tita",
    prompt: "If m and n are integers such that (m + 2n)(2m + n) = 27, then the maximum possible value of (2m − 3n) is:",
    answer: "17",
    answerText: "17",
    explanation: "Let x = m + 2n and y = 2m + n so xy = 27.<br>Notice 3m = 2y − x and 3n = 2x − y (both must be multiples of 3 ⇒ x ≡ y mod 3).<br>Valid factor pairs of 27: (3, 9), (9, 3), (−3, −9), (−9, −3).<br>Express 2m − 3n = [2(2y − x) − 3(2x − y)] / 3 = (7y − 8x) / 3:<br>• (3, 9) → 13<br>• (9, 3) → −17<br>• (−3, −9) → −13<br>• (−9, −3) → <strong>17</strong> (at m = 1, n = −5).",
    hook: "Trap: Never forget NEGATIVE factor pairs (−9, −3) when the question says ‘integers’ instead of ‘natural numbers’!"
  },

  // ===== SLOT 3 (2 Qs) =====
  {
    id: "cat-full-2025-s3__qa-49",
    topic: "Digit Sums & Remainder Theorems",
    subtopic: "digit-constraints",
    topics: ["digits-and-remainders"],
    examTag: "CAT 2025 · Slot 3 · Q49",
    type: "mcq",
    prompt: "For a 4-digit number (greater than 1000), the sum of the digits in the thousands, hundreds, and tens places is 15. The sum of the digits in the hundreds, tens, and units places is 16. Also, the digit in the tens place is 6 more than the digit in the units place. The difference between the largest and smallest possible value of the number is:",
    options: ["811", "4078", "735", "3289"],
    answer: 0,
    explanation: "Let the number be abcd:<br>• a + b + c = 15, b + c + d = 16 ⇒ d − a = 1 (so d = a + 1).<br>• c = d + 6 ⇒ c = a + 7.<br>Since c ≤ 9 and a ≥ 1, only two cases exist: a = 1 or a = 2!<br>• a = 1 ⇒ d = 2, c = 8, b = 6 → 1682<br>• a = 2 ⇒ d = 3, c = 9, b = 4 → 2493.<br>Difference = 2493 − 1682 = <strong>811</strong>.",
    hook: "Shortcut: Notice subtracting the first two equations gives d = a + 1 instantly — chaining to c = a + 7 leaves only 2 cases!"
  },
  {
    id: "cat-full-2025-s3__qa-57",
    topic: "Digit Sums & Remainder Theorems",
    subtopic: "power-of-ten-subtraction",
    topics: ["digits-and-remainders"],
    examTag: "CAT 2025 · Slot 3 · Q57",
    type: "mcq",
    prompt: "The sum of all the digits of the number (10<sup>50</sup> + 10<sup>25</sup> − 123) is:",
    options: ["324", "255", "212", "221"],
    answer: 3,
    explanation: "10<sup>25</sup> − 123 produces 22 nines followed by 877 (1000 − 123 = 877).<br>Adding 10<sup>50</sup> merely places a single leading 1 far to the left with zeros in between.<br>Sum of digits = 1 + (22 × 9) + 8 + 7 + 7 = 1 + 198 + 22 = <strong>221</strong>.",
    hook: "Shortcut: Count carefully: 10<sup>25</sup> − 123 has 25 digits — 3 end digits (877) leave exactly 22 nines."
  }
];
