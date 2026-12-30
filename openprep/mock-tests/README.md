# OpenPrep — Mock Test Portal

Static, client-side mock test simulator, cross-paper topic drill, and zero-signup printable PYQ archive for MBA & Banking exams (CAT, XAT, SNAP, SBI, IBPS RRB, RBI). Deploys as-is to GitHub Pages under `/openprep/mock-tests/`.

## Try it locally
Browsers block `fetch()` on `file://` URLs, so run a local static server from the repo root:
```powershell
python -m http.server 8000
```
Open `http://localhost:8000/openprep/` (or `http://localhost:8000/openprep/mock-tests/`).

## Pages
- `index.html` — Unified exam hub (`MBA Entrance` & `Banking & Regulatory`), nested `family → post → stage` navigation, per-exam **Topic-Wise Practice** tab, TCS iON-style split-pane simulator, and full post-mock analysis suite.
- `topic-drill.html` — Cross-paper topic & subtopic drill supporting `?family=`, `?post=`, `?stage=`, `?exam=`, `?pillar=`, `?topic=`, `?subtopic=`, with live exam-scoped topic counts and duplicate skipping.
- `print.html` — Clean, watermark-free A4 printable PYQ / Answer Key / Full Solutions generator (`?paper=<id>&mode=questions|key|solutions`).
- `validate.html` — Browser-based catalog & schema validator.

## Normalized Paper Header Schema
Every paper JSON inside `data/papers/*.json` is the **single source of truth** and carries normalized hierarchy metadata:

```jsonc
{
  "id": "ibps-rrb-clerk-pre-2025-1206-shift-1", // IMMUTABLE (localStorage keys history by id)
  "family": "ibps-rrb",    // cat | xat | snap | sbi | ibps-rrb | ibps | rbi
  "post": "clerk",         // null (MBA) | clerk | po | grade-a | grade-b | assistant | combined
  "stage": "pre",          // pre | mains | full | sectional
  "kind": "pyq",           // pyq | mock | pet | drill | ga-pack
  "exam": "ibps-rrb-clerk",
  "examType": "IBPS RRB Clerk",
  "year": 2025,
  "date": "2025-12-06",
  "slot": "shift-1",
  "title": "IBPS RRB Clerk Prelims 2025 — 6 Dec, Shift 1",
  "sections": [ ... ]
}
```

- Passages **always** use `"text"` (never `"content"`).
- Zero raw LaTeX commands in JSON/HTML — use semantic HTML + Unicode + inline SVG/tables.
- `kind: "ga-pack"` files stay in `data/papers/` for Topic Drill & `print.html`, while being hidden from the main Mock Tests shelf and surfaced inside `../gk/#ga-sets`.

## Rebuilding Catalog & Topic Index
After adding or editing any paper JSON, run:
```powershell
python tools/rebuild_index.py
```
This validates every paper against `taxonomy.json`, checks IDs/passages/options/LaTeX, and regenerates minified `data/catalog.json` and compact `data/topic-index.json` (v2 with top-level `papers` lookup map).

Add `--check-only` to validate without writing files, or `--normalize-headers` to infer/write normalized hierarchy keys into new paper headers.
