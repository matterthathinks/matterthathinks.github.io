// Verbal & Banking Logic — 7 topics (pure offline HTML + Unicode)
window.SITE_RULES = [
  {
    "id": 1,
    "slug": "syllogism",
    "title": "Syllogism",
    "trick": "Draw the MINIMUM-overlap Venn diagram for definite conclusions. For ‘Possibility’, ask: can I redraw it without violating any statement? For ‘Either–Or’, check: both false individually + same subject/predicate + complementary pair (Some + No, or Some + Some not).",
    "formulas": [
      {
        "label": "‘Only a few A are B’",
        "html": "Means BOTH: <strong>Some A are B</strong> AND <strong>Some A are NOT B</strong>."
      },
      {
        "label": "‘Only A are B’",
        "html": "Invert it: <strong>All B are A</strong>, and B cannot touch anything outside A."
      },
      {
        "label": "Either–Or valid pairs",
        "html": "Some + No &emsp;|&emsp; Some + Some not &emsp; (Never All + No!)"
      },
      {
        "label": "Possibility rule",
        "html": "No conflict between A and B ⇒ any overlap between A and B is a valid possibility."
      }
    ]
  },
  {
    "id": 2,
    "slug": "inequalities-coded",
    "title": "Inequalities (Direct & Coded)",
    "trick": "Open-gate rule: you can walk from A to B only if every gate along the chain points the same way. Priority order: strict (&gt; / &lt;) beats weak (≥ / ≤) beats equal (=). Any opposing signs ⇒ no definite relation.",
    "formulas": [
      {
        "label": "Priority ladder",
        "html": "1st: <strong>&gt; or &lt;</strong> &emsp;&gt;&emsp; 2nd: <strong>≥ or ≤</strong> &emsp;&gt;&emsp; 3rd: <strong>=</strong>"
      },
      {
        "label": "Opposite signs check",
        "html": "A &gt; B &lt; C &nbsp;⇒&nbsp; blocked (no definite relation between A and C)"
      },
      {
        "label": "Coded inequality speed move",
        "html": "Write a tiny 2×2 key table once on rough paper (&gt;, ≥, =, ≤, &lt;) before solving the 5-Q set."
      },
      {
        "label": "Either–Or check (blocked pair)",
        "html": "All three outcomes covered (&gt;, =, &lt;) across the two conclusions ⇒ Either–Or!"
      }
    ]
  },
  {
    "id": 3,
    "slug": "blood-relations",
    "title": "Blood Relations",
    "trick": "Use fixed notation: <strong>[+]</strong> Male, <strong>[−]</strong> Female, <strong>=</strong> Married couple, <strong>|</strong> Parent-child, <strong>—</strong> Siblings. Never assume gender from a name!",
    "formulas": [
      {
        "label": "Generation levels",
        "html": "Draw vertically: Grandparents → Parents → Self/Siblings → Children"
      },
      {
        "label": "‘Pointing to’ hack",
        "html": "Start from the word <strong>‘MY’</strong> and work backwards word-by-word."
      },
      {
        "label": "Coded blood relations",
        "html": "Check target gender first to eliminate 2–3 wrong options instantly."
      },
      {
        "label": "‘Only son/daughter’ trap",
        "html": "‘Only son of A’ still allows A to have daughters!"
      }
    ]
  },
  {
    "id": 4,
    "slug": "direction-sense",
    "title": "Direction Sense",
    "trick": "Track net North–South (Δy) and East–West (Δx) instead of drawing messy zig-zags. Final straight distance is simply √(Δx² + Δy²).",
    "formulas": [
      {
        "label": "Shortest distance",
        "html": "d = √(Δx<sup>2</sup> + Δy<sup>2</sup>) &emsp; (memorise triplets: 3–4–5, 5–12–13, 8–15–17)"
      },
      {
        "label": "90° turn rule",
        "html": "Left turn = −90° (anticlockwise) · Right turn = +90° (clockwise)"
      },
      {
        "label": "Morning shadow (Sun in East)",
        "html": "Shadow falls toward <strong>West</strong> (left if facing North, right if facing South)"
      },
      {
        "label": "Evening shadow (Sun in West)",
        "html": "Shadow falls toward <strong>East</strong>"
      }
    ]
  },
  {
    "id": 5,
    "slug": "coding-decoding",
    "title": "Coding–Decoding",
    "trick": "Memorise EJOTY (5, 10, 15, 20, 25) and opposite-letter pairs (Sum = 27: A↔Z, B↔Y, C↔X, D↔W, E↔V, F↔U, G↔T, H↔S, I↔R, J↔Q, K↔P, L↔O, M↔N).",
    "formulas": [
      {
        "label": "EJOTY anchor positions",
        "html": "E=5 &nbsp; J=10 &nbsp; O=15 &nbsp; T=20 &nbsp; Y=25"
      },
      {
        "label": "Opposite letter rule",
        "html": "Position(letter) + Position(opposite) = <strong>27</strong>"
      },
      {
        "label": "Chinese (substitution) coding",
        "html": "Compare pairs of sentences to cancel common words—only write the asked word’s code!"
      },
      {
        "label": "Mains new-pattern coding",
        "html": "Always test: (1) letter count, (2) 1st/last vowel-consonant symbol, (3) letter shift from 1st/last letter."
      },
      {
        "label": "Conditional symbol-table coding (SBI/IBPS)",
        "html": "Check <strong>ALL conditions (i)–(v)</strong> before substituting symbols. Watch for priority lines like <em>‘if only ONE condition applies…’</em> and exact positions (2nd vs 2nd-last)."
      },
      {
        "label": "Fixed-middle half-reversal pattern",
        "html": "Odd-length words often lock the middle letter and permute both halves identically (e.g., <code>1-2-3-4-5 → 5-4-1-3-2</code> in <em>GERMINATION → IMGRENNOAIT</em>)."
      }
    ]
  },
  {
    "id": 6,
    "slug": "alpha-numeric-series",
    "title": "Alphanumeric Series",
    "trick": "Direction combo formula: <strong>Different ends (Left + Right) → ADD</strong>; <strong>Same end (Left − Left or Right − Right) → SUBTRACT</strong>. Always evaluate from the end mentioned LAST.",
    "formulas": [
      {
        "label": "Opposite ends (e.g. 5th right of 12th left)",
        "html": "12 + 5 = <strong>17th from LEFT</strong>"
      },
      {
        "label": "Same end (e.g. 4th left of 15th left)",
        "html": "15 − 4 = <strong>11th from LEFT</strong>"
      },
      {
        "label": "Exact middle between positions a and b",
        "html": "(a + b) / 2 (when both measured from same end)"
      },
      {
        "label": "Letter-pair gap check",
        "html": "Count forward AND backward unless the question states ‘only forward’. Fast check: <strong>|pos(j) − pos(i)| = |j − i|</strong> (e.g., <em>PLANTS</em> → PT, LN, TS)."
      }
    ]
  },
  {
    "id": 7,
    "slug": "order-ranking",
    "title": "Order, Ranking & Input–Output",
    "trick": "Don’t overthink ranking: <strong>Total = Left + Right − 1</strong>. For minimum people with overlap: <strong>Total = Left + Right − Between − 2</strong>.",
    "formulas": [
      {
        "label": "Single person position",
        "html": "Total = Rank<sub>Left</sub> + Rank<sub>Right</sub> − 1"
      },
      {
        "label": "Maximum total (no overlap)",
        "html": "Total<sub>max</sub> = L + R + Between"
      },
      {
        "label": "Minimum total (overlap)",
        "html": "Total<sub>min</sub> = L + R − Between − 2 &nbsp; (valid when Between &lt; min(L, R) − 1)"
      },
      {
        "label": "Input–Output shortcut",
        "html": "Compare Input directly with Final Step first to spot the sorting rule before tracing Steps I–V."
      }
    ]
  }
];
