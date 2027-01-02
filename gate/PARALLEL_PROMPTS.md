# GATE Physics (`/gate/physics/`) — Parallel Sub-Prompts Pack

> **How to use:** Open separate chats (or subagents) in parallel — **every prompt below writes to strictly disjoint files**, so there are zero merge conflicts.  
> **Never edit `catalog.json` or `topic-index.json` inside parallel chats.** Only run `rebuild_gate_index.py` in the **Final Gate Sync Prompt**.  
> **Shared Spec:** Every chat reads `C:\Users\nashu\Desktop\Matter That Thinks\gate\GATE_SPEC.md` and `C:\Users\nashu\Desktop\Matter That Thinks\gate\physics\data\taxonomy.json` first.

---

## Shared Hard Rules (Included in Every Task)
- **Privacy Hard Rule:** NEVER read, list, copy, or ingest `Score Cards\`, `GATE_2024_Application\`, `GATE_2025_Application\`, or `GATE_2026_Application\`.
- **Do NOT touch `openprep/`**, `mtt-sync.js`, or any unrelated folder.
- **NEVER run** `git add`, `git commit`, or `git push`.
- **Python:** `C:\Users\nashu\miniconda3\python.exe` (always `import pymupdf`, not `fitz`). PowerShell 5.1 (no `&&` / `||`). Deletions → Recycle Bin.
- **Key Precedence:** Official IIT/IISc final answer keys ALWAYS override coaching solutions. Flag disagreements in `keyNote` and preserve `"MTA"`.

---

## PART A — 5 Parallel PYQ Ingestion Sub-Prompts (Disjoint Year Chunks)

### Prompt A1 — PYQ Ingestion: `2007–2011` (`ph-2007.json` … `ph-2011.json`)
```text
You are ingesting GATE Physics (PH) papers 2007–2011 into Matter That Thinks.

Read first:
- C:\Users\nashu\Desktop\Matter That Thinks\gate\GATE_SPEC.md
- C:\Users\nashu\Desktop\Matter That Thinks\gate\physics\data\taxonomy.json

STRICT OUTPUT SCOPE (parallel-safe):
- Write ONLY: gate\physics\data\papers\ph-2007.json through ph-2011.json
- Optional cropped assets ONLY in: gate\physics\data\assets\ph-<year>\
- Do NOT touch catalog.json, topic-index.json, openprep/, or run git commands.

AUDIT NOTES FOR 2007–2011 (all 5 official PDFs are SCANNED/IMAGE — 0 selectable chars):
- Official PDFs: PH-PYQ\PH2007.pdf (17p), PH2008.pdf (20p), PH2009.pdf (14p), PH2010.pdf (24p), PH2011.pdf (14p)
- Render pages with: C:\Users\nashu\miniconda3\python.exe "C:\Users\nashu\Desktop\Matter That Thinks\gate\tools\extract_ph_pdf.py" render-pages <pdf> --dpi 150 --out-dir <scratch>
- Cross-check text & solutions using:
  - Recent_PYQ&Solution\Gate physics solution 2001 to 2025.pdf (SELECTABLE; TOC '07'..'11')
  - For 2010–2011, ALSO cross-check Topicwise_Fizics_2010-2017\ (all 9 PDFs SELECTABLE!)
- Visually verify EVERY math symbol, minus sign, exponent, diagram, and linked/common-data pair against rendered official PDF PNGs!
- Use commonData[] + commonDataId for pre-2013 linked/common-data questions.
- Verify every numerical calculation in Python with sympy/numpy; set keySource accurately ("official-embedded" only if visible on official scan, else "coaching-verified" and note discrepancies).
- Write crisp inline <svg> diagrams where clean (use CSS vars: var(--ink), var(--accent), var(--amber), var(--line)), else crop to assets\ph-<year>\.
- Every question gets the 5-part solution (intuition, derivation, sanityCheck, shortcut, wrongOptions) in warm, clear Physics prose with balanced KaTeX $...$ / $$...$$.
- Privacy rule: NEVER touch Score Cards\ or GATE_*_Application\.

Verify before finishing:
C:\Users\nashu\miniconda3\python.exe "C:\Users\nashu\Desktop\Matter That Thinks\gate\tools\validate_gate.py" gate\physics\data\papers\ph-2007.json gate\physics\data\papers\ph-2008.json gate\physics\data\papers\ph-2009.json gate\physics\data\papers\ph-2010.json gate\physics\data\papers\ph-2011.json
Report exact Q counts, key sources, common-data pairs, MTA/discrepancies, and asset list.
```

---

### Prompt A2 — PYQ Ingestion: `2012–2015` (`ph-2012.json` … `ph-2015.json`)
```text
You are ingesting GATE Physics (PH) papers 2012–2015 into Matter That Thinks.

Read first:
- C:\Users\nashu\Desktop\Matter That Thinks\gate\GATE_SPEC.md
- C:\Users\nashu\Desktop\Matter That Thinks\gate\physics\data\taxonomy.json

STRICT OUTPUT SCOPE (parallel-safe):
- Write ONLY: gate\physics\data\papers\ph-2012.json through ph-2015.json
- Optional cropped assets ONLY in: gate\physics\data\assets\ph-<year>\
- Do NOT touch catalog.json, topic-index.json, openprep/, or run git commands.

AUDIT NOTES FOR 2012–2015:
- PH2012.pdf (16p, SELECTABLE, avg 1894 chars): Official key table on p. 16 (NBSP formatting, includes 'Marks to All' -> isMTA: true, answer: "MTA", negMarks: 0).
- PH2013.pdf (13p, SELECTABLE, avg 2079 chars): Contains 'Key' text — verify whether full official key table is inside; cross-check against CE 2001–2025 & Topicwise Fiziks.
- PH2014.pdf (18p, SELECTABLE, avg 1657 chars): Official key table on p. 18 ('Key / Range', includes NAT ranges!).
- PH2015.pdf (27p, MIXED — 9 low-text pages, 237 imgs): TCS iON export format with inline 'Correct Answer :'. Render low-text/image pages to verify equations and diagrams!
- Use Topicwise_Fizics_2010-2017\ and Gate physics solution 2001 to 2025.pdf ONLY as secondary cross-check (official IIT key always wins!).
- Verify all NAT/numerical derivations with sympy/numpy. Keep inline <svg> crisp; crop only complex plots/circuits.
- Write full 5-part solution (intuition, derivation, sanityCheck, shortcut, wrongOptions) with balanced KaTeX $...$ / $$...$$.
- Privacy rule: NEVER touch Score Cards\ or GATE_*_Application\.

Verify before finishing with validate_gate.py on ph-2012.json..ph-2015.json. Report Q counts, MCQ/MSQ/NAT/MTA breakdown, key discrepancies, and any cropped assets.
```

---

### Prompt A3 — PYQ Ingestion: `2016–2019` (`ph-2016.json` … `ph-2019.json`)
```text
You are ingesting GATE Physics (PH) papers 2016–2019 into Matter That Thinks.

Read first:
- C:\Users\nashu\Desktop\Matter That Thinks\gate\GATE_SPEC.md
- C:\Users\nashu\Desktop\Matter That Thinks\gate\physics\data\taxonomy.json

STRICT OUTPUT SCOPE (parallel-safe):
- Write ONLY: gate\physics\data\papers\ph-2016.json through ph-2019.json
- Optional cropped assets ONLY in: gate\physics\data\assets\ph-<year>\
- Do NOT touch catalog.json, topic-index.json, openprep/, or run git commands.

AUDIT NOTES FOR 2016–2019:
- PH2016.pdf (15p, MIXED): Official key on p. 14–15 (uses 'a : b' NAT format!). GOTCHA: 2,089 of 2,095 images sit on pages 11–12 (rasterized formula glyphs) — render pages 11–12 to PNG to read formulas cleanly! Cross-check Recent_PYQ&Solution\2016.pdf (23p selectable).
- PH2017.pdf (20p, SELECTABLE, 84 imgs): Official key on p. 19–20. Cross-check Recent_PYQ&Solution\2017.pdf (26p selectable).
- PH2018.pdf (17p, SELECTABLE, 15 imgs): Official key on p. 15–17. Cross-check Recent_PYQ&Solution\2018.pdf (29p selectable).
- PH2019.pdf (21p, SCANNED/IMAGE, 0 avg chars): Render official pages to PNG! Cross-check prose via Recent_PYQ&Solution\2019.pdf (35p selectable, WARNING: 4,445 tiny equation glyph images — visually verify every formula against official PNGs!).
- Parse official keys via extract_ph_pdf.py parse-key (official key ALWAYS overrides Pravegaa/A. Singh!).
- Verify every numerical calculation with sympy/numpy. Prefer inline <svg> diagrams; crop complex figures to assets\ph-<year>\.
- Write full 5-part solution (intuition, derivation, sanityCheck, shortcut, wrongOptions) with balanced KaTeX.
- Privacy rule: NEVER touch Score Cards\ or GATE_*_Application\.

Verify before finishing with validate_gate.py on ph-2016.json..ph-2019.json. Report Q counts, MCQ/NAT/MTA breakdown, key discrepancies, and cropped assets.
```

---

### Prompt A4 — PYQ Ingestion: `2020–2022` (`ph-2020.json` … `ph-2022.json`)
```text
You are ingesting GATE Physics (PH) papers 2020–2022 into Matter That Thinks.

Read first:
- C:\Users\nashu\Desktop\Matter That Thinks\gate\GATE_SPEC.md
- C:\Users\nashu\Desktop\Matter That Thinks\gate\physics\data\taxonomy.json

STRICT OUTPUT SCOPE (parallel-safe):
- Write ONLY: gate\physics\data\papers\ph-2020.json through ph-2022.json
- Optional cropped assets ONLY in: gate\physics\data\assets\ph-<year>\
- Do NOT touch catalog.json, topic-index.json, openprep/, or run git commands.

AUDIT NOTES FOR 2020–2022 (NOTE: MSQ introduced in GATE 2021!):
- PH2020.pdf (17p, MIXED — 12/17 low-text pages): Official key on p. 16 (SELECTABLE)! Render question pages to PNG and cross-check prose via Recent_PYQ&Solution\2020.pdf (30p selectable, 1,710 small glyph images).
- PH2021.pdf (40p, SCANNED/IMAGE, 0 avg chars): Render pages to PNG. Cross-check prose via Recent_PYQ&Solution\2021.pdf (38p selectable, WARNING: 12,046 tiny equation glyph images — visually verify EVERY formula and MSQ option!). If no official key PDF is local, check publicly accessible official IIT Bombay GATE 2021 archive (NO login/CAPTCHA), else mark keySource: "coaching-verified".
- PH2022.pdf (42p, MIXED — 2 low-text pages, 116 imgs): NO embedded key inside PH2022.pdf! Check publicly accessible official IIT Kharagpur GATE 2022 PH final key PDF (NO login/CAPTCHA), else use Recent_PYQ&Solution\2022.pdf (44p selectable) + sympy verification and set keySource: "coaching-verified".
- Ensure MSQ answers are sorted unique integer arrays (e.g., [0, 2]), negMarks: 0. NAT answers are [min, max], negMarks: 0.
- Verify every numerical calculation with sympy/numpy. Prefer inline <svg> diagrams.
- Write full 5-part solution (intuition, derivation, sanityCheck, shortcut, wrongOptions) with balanced KaTeX.
- Privacy rule: NEVER touch Score Cards\ or GATE_*_Application\.

Verify before finishing with validate_gate.py on ph-2020.json..ph-2022.json. Report Q counts, MCQ/MSQ/NAT/MTA breakdown, key sources, and discrepancies.
```

---

### Prompt A5 — PYQ Ingestion: `2023–2026` (`ph-2023.json` … `ph-2026.json`)
```text
You are ingesting GATE Physics (PH) papers 2023–2026 into Matter That Thinks.

Read first:
- C:\Users\nashu\Desktop\Matter That Thinks\gate\GATE_SPEC.md
- C:\Users\nashu\Desktop\Matter That Thinks\gate\physics\data\taxonomy.json

STRICT OUTPUT SCOPE (parallel-safe):
- Write ONLY: gate\physics\data\papers\ph-2023.json through ph-2026.json
- Optional cropped assets ONLY in: gate\physics\data\assets\ph-<year>\
- Do NOT touch catalog.json, topic-index.json, openprep/, or run git commands.

AUDIT NOTES FOR 2023–2026 (ALL 4 OFFICIAL PDFs ARE SELECTABLE WITH OFFICIAL KEYS!):
- PH2023.pdf (50p, SELECTABLE, 85 imgs): Official key on p. 49–50 (**5 MTA hits!** Preserve isMTA: true, answer: "MTA", negMarks: 0). Cross-check Recent_PYQ&Solution\2023.pdf.
- PH2024.pdf (46p, SELECTABLE, 87 imgs): Official key on p. 45–46 (**2 MTA hits!**). Cross-check Recent_PYQ&Solution\2024.pdf.
- PH2025.pdf (41p, SELECTABLE, 105 imgs): Official key on p. 40–41 (0 MTA). GOTCHA: Naive Q.\d+ regex missed Q.19 — inspect Q.19's page visually! Cross-check Recent_PYQ&Solution\2025.pdf.
- PH2026.pdf (40p, SELECTABLE, 109 imgs) + PH2026_Keys.pdf (2p, SELECTABLE, IIT Guwahati official final key: 37 MCQ, 11 MSQ, 17 NAT, 0 MTA). Newly downloaded! Verify all 65 solutions carefully with sympy/numpy.
- Run extract_ph_pdf.py parse-key on each official key first, and verify parsed count == 65 for every year.
- Render any page with figures/matrices/special math glyphs to PNG to prevent text-extraction errors (subscripts, bars, daggers, ket arrows).
- Prefer crisp inline <svg> diagrams; crop complex figures to assets\ph-<year>\.
- Write full 5-part solution (intuition, derivation, sanityCheck, shortcut, wrongOptions) with balanced KaTeX.
- Privacy rule: NEVER touch Score Cards\ or GATE_*_Application\.

Verify before finishing with validate_gate.py on ph-2023.json..ph-2026.json. Report Q counts, exact MCQ/MSQ/NAT/MTA breakdown, sympy verification notes, and any coaching-vs-official disagreements.
```

---

## PART B — 9 Parallel Storytelling Concept-Module Sub-Prompts

Use this **shared template** for each subject (paste the subject row from the table right after it). All 9 write strictly disjoint `gate/physics/data/course/<slug>.js` files!

### Shared Course Authoring Prompt Template
```text
You are authoring a flagship, warm, intuition-first GATE Physics concept module for Matter That Thinks.

Read first:
- C:\Users\nashu\Desktop\Matter That Thinks\gate\GATE_SPEC.md (Section 7: Course Module Schema & voice rules)
- C:\Users\nashu\Desktop\Matter That Thinks\gate\physics\data\taxonomy.json

ASSIGNED SUBJECT:
- slug: <SLUG>
- title: <TITLE>
- syllabusSection: <SECTION>
- output file (ONLY file you write): C:\Users\nashu\Desktop\Matter That Thinks\gate\physics\data\course\<SLUG>.js
- local reference (READ-ONLY — NEVER copy verbatim!): <LOCAL_REFS>

QUALITY BAR (SEBI Grade A storytelling voice):
- Cover EVERY subtopic slug listed under <SLUG> in taxonomy.json as its own chapter object (exact matching `id`).
- Each chapter follows the 4-beat arc:
  1. `story`: Warm human intuition, everyday physical picture, and a memorable famous experiment / historical moment (why does this idea exist?).
  2. `coreDerivation`: Clean, self-contained KaTeX derivation ($...$ / $$...$$) without skipping the "magic step" students get stuck on.
  3. `formulaSheet`: High-yield cheat sheet entries `{ name, latex, note }` — verify EVERY constant, factor of 2, sign, and unit with Python/sympy!
  4. `trapsAndShortcuts`: Dimensional-analysis checks, limiting-case tricks ($x\to 0,\infty$, $\hbar\to 0$), sign pitfalls, and classic GATE exam traps.
- Include at least 1 crisp inline `<svg viewBox="0 0 W H" role="img" aria-label="...">` diagram per chapter (or where visual intuition genuinely helps!) using CSS variables (`var(--ink)`, `var(--accent)`, `var(--amber)`, `var(--line)`, `var(--subtle)`). Validate every SVG parses as well-formed XML.
- `pyqTopicLink`: ALWAYS link by canonical `<SLUG>/<subtopic>` slug — do NOT duplicate PYQ questions inside course JS!
- Verify JS syntax parses cleanly (e.g. via node --check or Python brace/string sanity check) and balanced KaTeX delimiters.
- Privacy rule: NEVER touch Score Cards\, GATE_*_Application\, openprep/, catalog.json, topic-index.json, or run git commands.
```

### Subject Matrix (Plug Into the Template Above)

| # | `<SLUG>` | `<TITLE>` | `<SECTION>` | `<LOCAL_REFS>` (under `C:\Users\nashu\Documents\02_Other_Exams\01_GATE\`) |
|---:|---|---|---|---|
| 1 | `mathematical-physics` | Mathematical Physics | Section 1 | `Topicwise_Fizics_2010-2017\1.Mathematical Physics_GATE 2010-2017.pdf` + matching files in `materials-Fiziks_BY_Fizics\`, `Material PW 1 Shot Revision\`, `Assignments_Quanta_Institute\` |
| 2 | `classical-mechanics` | Classical Mechanics | Section 2 | `Topicwise_Fizics_2010-2017\2.Classical Mechanics_GATE 2010-2017.pdf` + matching files in `materials-Fiziks_BY_Fizics\`, `Material PW 1 Shot Revision\`, `Assignments_Quanta_Institute\` |
| 3 | `electromagnetic-theory` | Electromagnetic Theory | Section 3 | `Topicwise_Fizics_2010-2017\3.Electromagnetic Theory_GATE 2010-2017.pdf` + matching files in `materials-Fiziks_BY_Fizics\`, `Material PW 1 Shot Revision\`, `Assignments_Quanta_Institute\` |
| 4 | `quantum-mechanics` | Quantum Mechanics | Section 4 | `Topicwise_Fizics_2010-2017\4.Quantum Mechanics_GATE 2010-2017.pdf` + matching files in `materials-Fiziks_BY_Fizics\`, `Material PW 1 Shot Revision\`, `Assignments_Quanta_Institute\` |
| 5 | `thermodynamics-stat-mech` | Thermodynamics & Statistical Physics | Section 5 | `Topicwise_Fizics_2010-2017\5.Thermodynamics and Statistical Physics_GATE 2010-2017.pdf` + matching files in `materials-Fiziks_BY_Fizics\`, `Material PW 1 Shot Revision\`, `Assignments_Quanta_Institute\` |
| 6 | `atomic-molecular-physics` | Atomic & Molecular Physics | Section 6 | `Topicwise_Fizics_2010-2017\6.Atomic and Molecular Physics_GATE 2010-2017.pdf` + matching files in `materials-Fiziks_BY_Fizics\`, `Material PW 1 Shot Revision\`, `Assignments_Quanta_Institute\` |
| 7 | `solid-state-physics` | Solid State Physics | Section 7 | `Topicwise_Fizics_2010-2017\7.Solid State Physics_GATE 2010-2017.pdf` + matching files in `materials-Fiziks_BY_Fizics\`, `Material PW 1 Shot Revision\`, `Assignments_Quanta_Institute\` |
| 8 | `electronics` | Electronics | Section 8 | `Topicwise_Fizics_2010-2017\8.Electronics_GATE 2010-2017.pdf` + matching files in `materials-Fiziks_BY_Fizics\`, `Material PW 1 Shot Revision\`, `Assignments_Quanta_Institute\` |
| 9 | `nuclear-particle-physics` | Nuclear & Particle Physics | Section 9 | `Topicwise_Fizics_2010-2017\9.Nuclear and Particle Physics_GATE 2010-2017.pdf` + matching files in `materials-Fiziks_BY_Fizics\`, `Material PW 1 Shot Revision\`, `Assignments_Quanta_Institute\` |

---

## PART C — 1 Final Gate Sync Prompt (Run After All Papers & Courses Land)

```text
You are executing the Final Gate Sync for /gate/physics/ inside C:\Users\nashu\Desktop\Matter That Thinks\gate\.

Read first:
- gate\GATE_SPEC.md
- gate\physics\data\taxonomy.json

Steps:
1. Run strict validation across all papers:
   C:\Users\nashu\miniconda3\python.exe gate\tools\validate_gate.py
   Fix any schema, ID, SVG, image, or math-delimiter errors before proceeding.
2. Run deterministic index rebuild:
   C:\Users\nashu\miniconda3\python.exe gate\tools\rebuild_gate_index.py
   Review any DUP-HINT lines printed — tag confirmed repeats via `duplicateOf` and re-run if changed.
3. Vendor KaTeX (offline-first, optional CDN fallback) into gate\physics\vendor\katex\ (`katex.min.css`, `katex.min.js`, `contrib/auto-render.min.js`, `fonts/`). No logins/CAPTCHAs.
4. Build the clean, warm editorial UI (matching OpenPrep's Fraunces + Inter palette, light/dark toggle, offline-first, mtt-sync.js-ready localStorage keys):
   - gate\index.html (landing hub: Physics live + future GATE DA slot)
   - gate\physics\css\gate.css
   - gate\physics\js\gate-math.js (vendor KaTeX -> CDN fallback -> graceful raw fallback)
   - gate\physics\js\gate-core.js (theme toggle, storage, progress)
   - gate\physics\js\gate-simulator.js (MCQ exact, MSQ all-or-nothing, NAT inclusive [min, max], MTA auto-full-credit, 180-min timer, palette, post-mock analysis)
   - gate\physics\index.html (9+1 subject cards pulling live counts from catalog.json, chapter reader for window.GATE_PH_COURSE, year-wise paper shelf, continue CTA)
   - gate\physics\mock.html (timed GATE PH CBT simulator supporting ?paper=gate-ph-2026)
   - gate\physics\topic-drill.html (cross-year drill supporting ?topic=<subject>/<subtopic>, duplicate skipping, type filter MCQ/MSQ/NAT, 5-part solution toggle)
   - gate\physics\print.html (clean watermark-free A4 PYQ / Answer Key / Full Solutions print view)
5. Smoke-test on a local HTTP server (zero console errors, verify KaTeX renders equations, MCQ/MSQ/NAT/MTA grading works, course modules deep-link accurately to topic-drill.html, dark mode + A4 print layout clean).
6. Report final corpus stats (papers, total/unique Qs, MCQ/MSQ/NAT/MTA, course chapters, asset count). Do NOT touch openprep/, mtt-sync.js, or run git commands.
```
