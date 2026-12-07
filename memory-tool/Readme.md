# The Number Ledger

A single-page reference + active-recall practice tool for multiplication tables (1–30), squares & square roots, cubes & cube roots (1–20), and fraction-to-percentage recall (1/x to 5/x for x up to 30).

## Files
- `index.html` — structure, reference tabs, and mental shortcut cards
- `style.css` — theme tokens, dark-mode default (with light toggle), numeric input & MCQ layouts
- `app.js` — reference-table rendering, auto-submit numeric input engine, and adaptive timer

## What Changed in v2
- **Direct Numeric Input (No MCQ Elimination):** Tables, Squares & Roots, and Cubes & Roots now require typing the exact number—eliminating last-digit option guessing. Typing the exact digits auto-submits immediately (zero `Enter`-key delay), or press `Enter` / `Check` to submit early.
- **Reverse Root Drills:** Squares mode now mixes `n²` (up to `35²`) and `√N` (~45% roots), and Cubes mode mixes `n³` (up to `20³`) and `∛N` (~45% cube roots).
- **Fractions Kept as 4-Option MCQ:** `n/x → %` stays multiple-choice so you drill fast recognition (`1/11 → 9.09%`, `1/23 → 4.35%`) without decimal-rounding friction.
- **Removed "Focus Zone" Badges:** Stripped all explicit `— focus zone` labels and green highlight borders from the Tables tab while keeping non-trivial tables (`13–19, 21–24, 26–29`) weighted higher in the Practice algorithm.
- **Expanded Mental Shortcuts & Live Feedback Tips:** Added the 50-Base & 100-Base two-part square rules (`(50 ± d)² = (25 ± d) | d²` and `(N ± d)² = (N ± d) | d²`), instant last-digit root checks, split-addition rules for `13, 17, 19, 23, 29`, the 9–11 mirror swap, and contextual shortcut hints after questions.
- **Dark Mode Default:** Opens in dark mode by default while keeping the light-mode toggle intact.
