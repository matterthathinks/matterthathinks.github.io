# The Number Ledger (`number-table`)

An interactive reference and active-recall practice tool for multiplication tables (`1–30`, up to `×20`), squares & square roots (`1–100`), cubes & cube roots (`1–20`), and fraction-to-percentage conversion (`1/x` to `5/x` for `x ≤ 30`).

## Files
- `index.html` — layout, sliding tabs, mobile bottom nav, reference bands, and shortcut cards
- `style.css` — theme tokens (dark default + light toggle), vertical cards, interactive matrix heatmap, visual fraction bars, and responsive mobile nav
- `app.js` — view switchers, reverse-lookup search, clickable derivations, adaptive drill engine, Web Audio feedback (muted by default), and `localStorage` persistence

## Highlights
- **Reimagined Tables Section:** Switch between **Banded Vertical Cards** (`1–10`, `11–20`, `21–30` with `×10 / ×12 / ×20`), **Single-Focus Ledger** (live mental splits, `Space` peek toggle, `←/→` stepping, one-tap Drill), and **Interactive Heatmap Grid** (row/col highlight + Practice accuracy tinting).
- **Filter & Reverse Search:** Filter by `All`, `Hard / Primes`, or `Needs work`; search `17`, `17x8`, or `136` to reverse-lookup factor pairs instantly.
- **Seamless Navigation:** Sticky sliding segmented tabs on desktop, thumb-friendly bottom nav on mobile, URL hash syncing (`#tables` → `#practice`), and keyboard shortcuts (`1–5`, `/`, `←`/`→`, `Space`).
- **Balanced Reference + Clickable Derivations:** Squares grouped into `1–25` Core, `26–40` Mirror (`+100d`), and `41–50` Countdown (plus `51–100`); Cubes split into `1–10` and `11–20`; Fractions include inline proportional bars and a visual explorer with reverse-percentage tips.
- **Smarter Practice Engine:** Direct auto-submit numeric input for Tables/Squares/Cubes, bidirectional MCQ for Fractions (`n/x ↔ %`), **Weak Spots** mode with weakest-5 strip, range & reverse-only toggles, `10 / 25 / Endless` rounds, daily streak, personal best avg speed, missed-items review, and **Retry missed**.
