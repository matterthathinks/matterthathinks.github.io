// Guided sessions for Analytical LR & DS with Worked Walkthroughs & live Mock Portal PYQ drills
window.SITE_COURSE = (function () {
  const byId = Object.fromEntries(window.SITE_RULES.map(r => [r.id, r]));

  const WORKED = {
    1: `<div class="di-walk">
      <p><strong>Worked Walkthrough A — 4×4 Card/Suit Elimination Grid (PET Archetype):</strong></p>
      <p>4 players (A–D) hold 1 Ace, King, Queen, Jack AND 1 of each suit (♠ ♥ ♦ ♣). Put <strong>ranks as columns</strong> and fill given clues first:</p>
      <div class="table-wrap"><table class="di-tbl"><thead><tr><th>Player</th><th>Ace</th><th>King</th><th>Queen</th><th>Jack</th></tr></thead><tbody>
        <tr><td><strong>A</strong></td><td>♠ (given)</td><td>?</td><td>♦ (given)</td><td>?</td></tr>
        <tr><td><strong>B</strong></td><td>♣ (given)</td><td>♦ (given)</td><td>?</td><td>?</td></tr>
        <tr><td><strong>C</strong></td><td>?</td><td>♠ (given)</td><td>♣ (given)</td><td>?</td></tr>
        <tr><td><strong>D</strong></td><td>?</td><td>?</td><td>?</td><td>♣ (given)</td></tr>
      </tbody></table></div>
      <p><strong>Row/Column Sudoku elimination:</strong> Missing Aces = {♥, ♦}; since A has Q♦ and B has K♦, place <strong>A♥ / A♦</strong> across C and D by checking each player’s remaining unused suits — finish column-by-column in 20 seconds!</p>
      <p style="margin-top:8px;"><strong>Worked Walkthrough B — Eligibility Decision-Tree Matrix (PET Archetype):</strong></p>
      <div class="table-wrap"><table class="di-tbl"><thead><tr><th>Failed Criterion</th><th>Exception Check</th><th>Outcome</th></tr></thead><tbody>
        <tr><td>(i) Grad &lt; 60%</td><td>Grad ≥ 50% AND PG ≥ 60%</td><td><strong>Refer to GM Advances</strong></td></tr>
        <tr><td>(ii) Exp &lt; 10 yrs Advances</td><td>≥ 7 yrs exp incl. ≥ 3 yrs Mgr Credit</td><td><strong>Refer to Executive Director</strong></td></tr>
        <tr><td>Any other fail / missing data</td><td>—</td><td><strong>Not selected / Data inadequate</strong></td></tr>
      </tbody></table></div>
    </div>`,
    2: `<div class="di-walk">
      <p><strong>Worked Walkthrough — Shortest-Path &amp; Day-Shift Modulo:</strong></p>
      <p>For calendar jumps over multi-year spans (e.g., 17 Mar 2025 → 1 Dec 2028): add <strong>365 ≡ 1 (mod 7)</strong> per normal year and <strong>366 ≡ 2 (mod 7)</strong> if crossing <strong>29 Feb</strong> of a leap year (2028!). Never count 1,355 days manually.</p>
    </div>`,
    3: `<div class="di-walk">
      <p><strong>Worked Walkthrough — Painted n×n×n Cube (Instant 4-Formula Split):</strong></p>
      <p>For a <code>4×4×4</code> cube (64 sub-cubes): <strong>3 faces</strong> = 8 (corners) · <strong>2 faces</strong> = 12(4−2) = 24 (edges) · <strong>1 face</strong> = 6(4−2)<sup>2</sup> = 24 (faces) · <strong>0 faces</strong> = (4−2)<sup>3</sup> = 8 (inner core). Check: <code>8 + 24 + 24 + 8 = 64</code> ✓!</p>
    </div>`,
    4: `<div class="di-walk">
      <p><strong>Worked Walkthrough — 3-Check Solo-vs-Combine Protocol (Mains 7-Floor DS):</strong></p>
      <p>Question: <em>“Who lives 3 floors below P?”</em></p>
      <p>• <strong>Check I alone:</strong> Locks <code>P = 5</code>, so floor 2 is <code>R or S</code> → <strong>NOT unique</strong> (fails solo).</p>
      <p>• <strong>Check II alone:</strong> Never mentions <code>P</code> → <strong>NOT unique</strong> (fails solo).</p>
      <p>• <strong>Combine I + II:</strong> Uniquely forces <code>7:T · 6:R · 5:P · 4:U · 3:V · 2:S · 1:Q</code> ⇒ <strong>S</strong> is 3 floors below P → <strong>Both together required!</strong></p>
    </div>`
  };

  function makeSession(id, title, summary, ruleId, drillSlug) {
    const r = byId[ruleId];
    const qs = (window.ANALYTICAL_LR_QUESTIONS || []).filter(q => q.topic === r.title);
    const drillLink = `../../mock-tests/topic-drill.html?pillar=reasoning&topic=${drillSlug}`;
    const steps = [
      {
        kind: "story",
        heading: title,
        text: [
          r.trick,
          WORKED[ruleId] || "",
          `Ready for real exam sets? <a href="${drillLink}" style="color:var(--accent);font-weight:600;text-decoration:underline;">Open ${title} PYQ Drill →</a>`
        ],
        tip: "Zero duplication: full exam sets live in Mock Portal."
      },
      { kind: "cards", heading: "Core frameworks", items: r.formulas, tip: r.trick }
    ];
    qs.forEach((q, i) => steps.push({ kind: "quiz", qid: q.id, label: `${q.examTag} · ${i + 1} of ${qs.length}` }));
    return { id, title, summary, steps };
  }

  const defs = [
    [1, "Arrangements & Grouping", "4×4 Sudoku card grids, team rules (A → B), and Eligibility Decision Trees.", "arrangements-grouping"],
    [2, "Routes, Networks & Clocks", "Directed arrows and mod-7 calendar leap shortcuts.", "routes-networks"],
    [3, "Visual Reasoning & Cubes", "4 instant formulas for painted n×n×n cubes — sum always equals n³.", "visual-reasoning"],
    [4, "Data Sufficiency (LR & QA)", "Only check UNIQUENESS: test I solo, II solo, then combine.", "lr-ds"]
  ];

  return {
    intro: [{
      id: "start",
      title: "Start here",
      sections: [
        ["Structure beats brute force", "Most CAT/SNAP/Mains LR sets collapse the moment you pick the right layout — 4×4 matrix grid for grouping, exception table for eligibility, and mod-7 remainders for calendar jumps."],
        ["Worked walkthroughs added", "Every session opens with a PET / Mains blueprint so you see the exact table or flowchart before solving."],
        ["Live PYQ pool", "Every topic links directly to real SBI Clerk, SBI PO, SNAP &amp; XAT questions in <strong>Mock Portal → Topic Drill</strong> (zero duplicated copies)."]
      ]
    }],
    chapters: [["LR Sets & Sufficiency", 1, 4]],
    sessions: defs.map(([id, title, sum, slug]) => makeSession(id, title, sum, id, slug))
  };
})();
