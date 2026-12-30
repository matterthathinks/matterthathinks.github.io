// Analytical LR & DS — 4 topics (pure offline HTML + Unicode)
window.SITE_RULES = [
  {
    "id": 1,
    "slug": "arrangements-grouping",
    "title": "Arrangements & Grouping",
    "trick": "Translate conditional team rules into crisp arrows: ‘If A then B’ = A → B (and its contrapositive ¬B → ¬A!). Whenever B is out, A is automatically out.",
    "formulas": [
      {
        "label": "Contrapositive rule",
        "html": "A → B &nbsp;⇔&nbsp; <strong>¬B → ¬A</strong>"
      },
      {
        "label": "Mutual exclusion (‘cannot go together’)",
        "html": "A ↔ ¬B (at most one of A, B in the team)"
      },
      {
        "label": "Matrix distribution layout",
        "html": "Rows = people, Columns = fixed attributes; mark ✓ / ✗ cleanly."
      },
      {
        "label": "Truth-teller / liar sets",
        "html": "Pick the pair with directly contradictory statements—exactly one is true!"
      },
      {
        "label": "Eligibility decision-tree matrix (Banking)",
        "html": "Make a row checklist: <code>(i) (ii) (iii) (iv) (v) | Exc A | Exc B</code>. Mark <strong>?</strong> immediately if department/date is missing → check if <em>Data Inadequate</em> applies before assuming ‘No’."
      },
      {
        "label": "4×4 card / suit elimination grid",
        "html": "When 4 players each hold all 4 ranks &amp; all 4 suits, lock fixed clues first and eliminate by row/column uniqueness — the final player fills automatically."
      }
    ]
  },
  {
    "id": 2,
    "slug": "routes-networks",
    "title": "Routes, Networks & Clocks",
    "trick": "Check directed arrows carefully (one-way vs two-way). For clock angle questions, keep the single master formula: |30H − 5.5M|.",
    "formulas": [
      {
        "label": "Clock angle between hands",
        "html": "θ = |30H − <span class=\"frac\"><span>11</span><span>2</span></span>M| &emsp; (reflex angle = 360° − θ)"
      },
      {
        "label": "Hands coincide / opposite per 12h",
        "html": "Coincide (0°): 11 times · Opposite (180°): 11 times · Right angle (90°): 22 times"
      },
      {
        "label": "Calendar odd-day cycle",
        "html": "Normal year = +1 odd day · Leap year = +2 odd days"
      },
      {
        "label": "Shortest path / min flow",
        "html": "List edges chronologically from source node; prune any branch exceeding current best."
      }
    ]
  },
  {
    "id": 3,
    "slug": "visual-reasoning",
    "title": "Visual Reasoning & Cubes",
    "trick": "On a painted n × n × n cube, count sub-cubes by face count using 4 instant formulas—never count one by one.",
    "formulas": [
      {
        "label": "3 faces painted (corners)",
        "html": "Always <strong>8</strong> (for n ≥ 2)"
      },
      {
        "label": "2 faces painted (edges)",
        "html": "12 × (n − 2)"
      },
      {
        "label": "1 face painted (centers)",
        "html": "6 × (n − 2)<sup>2</sup>"
      },
      {
        "label": "0 faces painted (inner core)",
        "html": "(n − 2)<sup>3</sup> &emsp; (check sum = n<sup>3</sup>!)"
      }
    ]
  },
  {
    "id": 4,
    "slug": "lr-ds",
    "title": "Data Sufficiency (LR & QA)",
    "trick": "Never solve to the final number if you don’t have to—only check UNIQUENESS! Always test Statement I alone (forget II completely), then II alone (forget I completely), and combine only if both fail solo.",
    "formulas": [
      {
        "label": "Uniqueness test",
        "html": "Two different valid answers = <strong>NOT sufficient</strong> (even if both are neat numbers)."
      },
      {
        "label": "Yes/No DS trap",
        "html": "A definite <strong>‘NO’</strong> IS sufficient! Only ‘Maybe Yes, Maybe No’ fails."
      },
      {
        "label": "Solo-isolation discipline",
        "html": "Cover Statement I with your thumb when checking Statement II alone."
      },
      {
        "label": "Banking 5-option check",
        "html": "Read option order carefully—SBI/IBPS often swaps ‘Either’ vs ‘Both’."
      }
    ]
  }
];
