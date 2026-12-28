// Guided sessions for Puzzles & Seating with Worked Walkthroughs & live Mock Portal PYQ drills
window.SITE_COURSE = (function () {
  const byId = Object.fromEntries(window.SITE_RULES.map(r => [r.id, r]));

  const CIRCLE_SVG = `<div class="table-wrap"><svg viewBox="0 0 380 185" role="img" aria-label="Circular seating facing in vs out rule" style="width:100%;max-width:380px;height:auto;display:block;margin:auto;font-family:inherit;">
    <circle cx="98" cy="95" r="56" fill="none" stroke="currentColor" stroke-opacity="0.35" stroke-width="2"/>
    <circle cx="98" cy="39" r="5" fill="#0284c7"/><text x="98" y="25" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor">Seat (Facing IN)</text>
    <text x="98" y="92" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0284c7">CW = LEFT</text>
    <text x="98" y="108" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ea580c">ACW = RIGHT</text>
    <path d="M 60 56 A 56 56 0 0 0 56 112" fill="none" stroke="#ea580c" stroke-width="2.2"/>
    <path d="M 136 56 A 56 56 0 0 1 140 112" fill="none" stroke="#0284c7" stroke-width="2.2"/>

    <circle cx="282" cy="95" r="56" fill="none" stroke="currentColor" stroke-opacity="0.35" stroke-width="2" stroke-dasharray="5,3"/>
    <circle cx="282" cy="39" r="5" fill="#dc2626"/><text x="282" y="25" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor">Seat (Facing OUT)</text>
    <text x="282" y="92" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ea580c">CW = RIGHT</text>
    <text x="282" y="108" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0284c7">ACW = LEFT</text>
    <path d="M 244 56 A 56 56 0 0 0 240 112" fill="none" stroke="#0284c7" stroke-width="2.2"/>
    <path d="M 320 56 A 56 56 0 0 1 324 112" fill="none" stroke="#ea580c" stroke-width="2.2"/>
    <text x="190" y="176" text-anchor="middle" font-size="9.5" fill="currentColor" fill-opacity=".75">Flip CW/ACW immediately when a clue says ‘facing outside’</text>
  </svg></div>`;

  const WORKED = {
    1: `<div class="di-walk">
      <p><strong>Worked Anchor — Mixed-Facing Row (Mains Archetype):</strong></p>
      <p>Clue: <em>“S sits 3rd from an end and 4th to the left of the 35-year-old, who faces North.”</em></p>
      <p><strong>Step 1:</strong> Since 35yo faces <strong>North</strong>, left = lower seat index. So <code>pos(S) = pos(35yo) − 4</code>.</p>
      <p><strong>Step 2:</strong> In an 8-seat row (0..7), S can only be at <code>2</code> or <code>5</code>. If S = 5, 35yo = 9 (impossible!). Instantly lock <strong>S = seat 2</strong> and <strong>35yo = seat 6</strong> — zero branching needed!</p>
      <p><strong>Trap:</strong> Never confuse <em>“4th to the left”</em> (gap = 3) with <em>“4 persons between”</em> (offset = 5).</p>
    </div>`,
    2: CIRCLE_SVG + `<div class="di-walk">
      <p><strong>Worked Anchor — Facing-Outside Circle (DS Archetype):</strong></p>
      <p>7 seats (0..6) facing OUT: right = <code>−1 mod 7</code> (CW), left = <code>+1 mod 7</code> (ACW). Fix Q = 0 → “T 2nd right of Q” ⇒ T = 5. “V adj Q”: if V = 1, S (3rd right = 1−3) = 5 = T (clash!). So <strong>V = 6</strong> and <strong>S = 3</strong> immediately!</p>
    </div>`,
    3: `<div class="di-walk">
      <p><strong>Worked Anchor — Vacant-Floor Trap (13 Floors, 4 Vacant):</strong></p>
      <p>Always draw numbered slots <code>13 → 1</code> vertically and keep a separate <strong>Vacant</strong> marker:</p>
      <p><code>13:Vac · 12:F · 11:A · 10:D · 9:Vac · 8:H · 7:J · 6:G · 5:Vac · 4:E · 3:B · 2:C · 1:Vac</code></p>
      <p><strong>Key distinction:</strong> <em>“Floors gap between J(7) and B(3)”</em> = 3 physical floors (6, 5, 4), while <em>“<strong>Persons</strong> between J and B”</em> = <strong>2</strong> (G and E, skipping vacant floor 5!).</p>
    </div>`,
    4: `<div class="di-walk">
      <p><strong>Worked Anchor — Month-End Tagging &amp; Box Gaps:</strong></p>
      <p>Write day-counts right next to each month at <em>t = 0</em>: <code>Jan(31) · Feb(28) · Mar(31) · Apr(30) · May(31) · Jun(30)</code>. Clues like <em>“M visits in a 30-day month”</em> collapse immediately to <strong>Apr or Jun</strong> (only 2 cases instead of 6).</p>
    </div>`
  };

  function makeSession(id, title, summary, ruleId, drillSlug) {
    const r = byId[ruleId];
    const qs = (window.PUZZLES_SEATING_QUESTIONS || []).filter(q => q.topic === r.title);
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
    [1, "Linear Seating", "Facing North: Left ←, Right →. Lock ends and fixed offsets first.", "linear-seating"],
    [2, "Circular & Table Seating", "Facing Center: CW = LEFT; Facing Out: CW = RIGHT.", "circular-seating"],
    [3, "Floor & Flat Puzzles", "Number floors top-to-bottom and separate vacant floors from person counts.", "floor-flat"],
    [4, "Scheduling & Box Stacks", "Write month day-counts (30 vs 31) beside every month at t = 0.", "scheduling-box"]
  ];

  return {
    intro: [{
      id: "start",
      title: "Start here",
      sections: [
        ["Always anchor before branching", "Start with definite clues (exact seat, floor, ends, or fixed gap). Draw two clean parallel cases at most — if a clue kills a case, cross it out cleanly instead of erasing."],
        ["Worked walkthroughs inside every session", "Each topic opens with a real PET / Mains mini-walkthrough showing the exact anchor move and #1 trap before you jump into PYQs."],
        ["Live PYQ pool", "Every topic links directly to real SBI Clerk, SBI PO, SNAP &amp; XAT questions in <strong>Mock Portal → Topic Drill</strong> (zero duplicated copies)."]
      ]
    }],
    chapters: [["Seating & Grid Puzzles", 1, 4]],
    sessions: defs.map(([id, title, sum, slug]) => makeSession(id, title, sum, id, slug))
  };
})();
