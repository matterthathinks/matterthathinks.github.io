// Puzzles & Seating — 4 topics (pure offline HTML + Unicode)
window.SITE_RULES = [
  {
    "id": 1,
    "slug": "linear-seating",
    "title": "Linear Seating",
    "trick": "Facing North: Left ←, Right →. Facing South: Left →, Right ←. Always anchor clues mentioning ‘extreme end’ or fixed gaps before placing relative clues.",
    "formulas": [
      {
        "label": "Gap clue ‘n persons between A and B’",
        "html": "|Pos(A) − Pos(B)| = n + 1"
      },
      {
        "label": "Uncertain linear row count",
        "html": "Total = Left end to X + Right end to X − 1"
      },
      {
        "label": "Parallel rows (facing each other)",
        "html": "Row 1 faces South (left = East →) · Row 2 faces North (left = West ←)"
      },
      {
        "label": "Extreme-end dual check",
        "html": "Fix two mini-slots (A at Left End vs Right End); discard the branch that contradicts a gap clue."
      }
    ]
  },
  {
    "id": 2,
    "slug": "circular-seating",
    "title": "Circular & Table Seating",
    "trick": "Facing Center: clockwise = LEFT, anticlockwise = RIGHT. Facing Outward: clockwise = RIGHT, anticlockwise = LEFT. Start by putting the person facing center at 6 o’clock.",
    "formulas": [
      {
        "label": "Facing center (standard clock)",
        "html": "Right = Anticlockwise ↺ &emsp; Left = Clockwise ↻"
      },
      {
        "label": "Facing outward (inverted)",
        "html": "Right = Clockwise ↻ &emsp; Left = Anticlockwise ↺"
      },
      {
        "label": "Opposite person in n-seat even circle",
        "html": "Move exactly n / 2 seats in either direction"
      },
      {
        "label": "Square/rectangular table corners vs edges",
        "html": "Track direction per seat type explicitly before chaining ‘2nd to the right’."
      }
    ]
  },
  {
    "id": 3,
    "slug": "floor-flat",
    "title": "Floor & Flat Puzzles",
    "trick": "Always number floors top-to-bottom (top floor first, Ground = 1) so your eyes match real vertical clues like ‘above’ and ‘below’. Remember: ‘immediately above’ ≠ ‘above’.",
    "formulas": [
      {
        "label": "Odd / even floor anchor",
        "html": "List eligible floors first (e.g., 2, 4, 6) and branch immediately."
      },
      {
        "label": "‘k floors between A and B’",
        "html": "|Floor(A) − Floor(B)| = k + 1"
      },
      {
        "label": "Floor + Flat matrix",
        "html": "Keep columns fixed left-to-right (Flat A | Flat B); ‘just above’ means same flat unless stated otherwise."
      },
      {
        "label": "Zero-gap phrase check",
        "html": "‘A lives on the floor just above B’ allows different flats; ‘immediately above in same flat’ locks column."
      }
    ]
  },
  {
    "id": 4,
    "slug": "scheduling-box",
    "title": "Scheduling & Box Stacks",
    "trick": "Write month day-counts (30 vs 31) right beside the month name at t = 0. Clues like ‘in a month having 30 days’ instantly cut 60% of possibilities.",
    "formulas": [
      {
        "label": "30-day months shortcut",
        "html": "Apr · Jun · Sep · Nov (all others 31, except Feb 28/29)"
      },
      {
        "label": "Base-year age puzzle",
        "html": "Subtract birth years once at the top; check age differences—they stay constant."
      },
      {
        "label": "Box stack relative anchoring",
        "html": "Do not draw empty box slots until total count is fixed; link chains like [X _ _ Y]."
      },
      {
        "label": "Day-of-week wrap",
        "html": "Treat Monday = 1 … Sunday = 7; shift clues with mod 7."
      }
    ]
  }
];
