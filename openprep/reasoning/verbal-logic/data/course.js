// Guided sessions for Verbal & Banking Logic with Worked Walkthroughs & live Mock Portal PYQ drills
window.SITE_COURSE = (function () {
  const byId = Object.fromEntries(window.SITE_RULES.map(r => [r.id, r]));

  const VENN_SVG = `<div class="table-wrap"><svg viewBox="0 0 380 155" role="img" aria-label="Only a few A are B Venn diagram" style="width:100%;max-width:380px;height:auto;display:block;margin:auto;font-family:inherit;">
    <circle cx="150" cy="78" r="52" fill="#0284c7" fill-opacity="0.16" stroke="#0284c7" stroke-width="2"/>
    <circle cx="222" cy="78" r="52" fill="#ea580c" fill-opacity="0.16" stroke="#ea580c" stroke-width="2"/>
    <text x="122" y="75" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">×</text>
    <text x="122" y="91" text-anchor="middle" font-size="9.5" fill="currentColor">NOT B</text>
    <text x="186" y="82" text-anchor="middle" font-size="10.5" font-weight="700" fill="currentColor">SOME</text>
    <text x="250" y="82" text-anchor="middle" font-size="11" font-weight="700" fill="#ea580c">B</text>
    <text x="112" y="24" text-anchor="middle" font-size="11" font-weight="700" fill="#0284c7">A</text>
    <text x="190" y="146" text-anchor="middle" font-size="9.5" fill="currentColor" fill-opacity=".8">“Only a few A are B” = Some A are B (+) AND Some A are NOT B (×)</text>
  </svg></div>`;

  const WORKED = {
    1: VENN_SVG + `<div class="di-walk">
      <p><strong>Trap Test:</strong> If <em>“Only a few A are B”</em>:</p>
      <p>• <em>All A being B is a possibility?</em> <strong>FALSE</strong> (the × part of A can never enter B!).</p>
      <p>• <em>All B being A is a possibility?</em> <strong>TRUE</strong> (the restriction is only ONE-way, from A → B!).</p>
    </div>`,
    2: `<div class="di-walk">
      <p><strong>Worked Open-Gate Walkthrough:</strong> Chain <code>J &gt; M ≥ R &lt; S</code></p>
      <p>• Check <strong>J &gt; R</strong>: gates are <code>&gt;</code> then <code>≥</code> (same direction; strict wins) ⇒ <strong>TRUE</strong>.</p>
      <p>• Check <strong>M vs S</strong>: gates are <code>≥</code> then <code>&lt;</code> (opposite signs = blocked!) ⇒ <strong>NO definite relation</strong>.</p>
    </div>`,
    3: `<div class="di-walk">
      <p><strong>Worked Coded Chain:</strong> <code>@</code>=sister, <code>%</code>=son, <code>#</code>=father, <code>$</code>=mother</p>
      <p>Read <code>T @ Q % D $ P # W</code> <strong>left-to-right in one pass</strong>: T(−) is sister of Q(+) → Q is son of D(−) → D is mother of P(+) → P is father of W. So <strong>D is Grandmother of W</strong> — zero redraw needed.</p>
    </div>`,
    4: `<div class="di-walk">
      <p><strong>Worked Coordinate Net-Shift:</strong> Never draw messy zig-zags! Start at <code>(0, 0)</code>:</p>
      <p>15 N → <code>(0,15)</code> · 7 E → <code>(7,15)</code> · 10 S → <code>(7,5)</code> · 5 E → <code>(12,5)</code> · 22 N → <code>(12,27)</code>.</p>
      <p>Distance from <code>Q(7,15)</code> to <code>R(12,27)</code>: Δx = 5, Δy = 12 ⇒ <strong>5–12–13 triplet → 13 m</strong>!</p>
    </div>`,
    5: `<div class="di-walk">
      <p><strong>Worked Pattern 1 — Fixed-Middle Half-Reversal (PET Archetype):</strong></p>
      <p><code>GERMINATION</code> (11 letters) → keep middle <code>N</code> fixed; reorder each 5-letter half as <strong>5–4–1–3–2</strong>:<br>
      Left <code>GERMI</code> → <code>IMGRE</code> · Middle <code>N</code> · Right <code>ATION</code> → <code>NOAIT</code> ⇒ <code>IMGRENNOAIT</code>.</p>
      <p><strong>Worked Pattern 2 — Conditional Symbol-Table Coding:</strong></p>
      <p>In <code>FUZRTA</code>, check ALL conditions BEFORE writing a single digit: (i) 1st consonant &amp; last vowel fire (F, A → <code>@</code>); (iv) 2nd vowel &amp; 2nd-last consonant fire (U, T → <code>6</code>). Two conditions fired, so skip the “only-one-condition shift” rule! Result: <strong><code>@65$6@</code></strong>.</p>
    </div>`,
    6: `<div class="di-walk">
      <p><strong>Worked Letter-Pair Formula:</strong> In any word, two letters at indices <em>i, j</em> form an English-alphabet pair iff <strong>|pos(j) − pos(i)| = |j − i|</strong>. Always scan <strong>both forward and backward</strong> unless the prompt specifies “only in forward direction”!</p>
    </div>`,
    7: `<div class="di-walk">
      <p><strong>Worked Machine Input–Output — Middle-Out Pair Sorting (Mains Archetype):</strong></p>
      <p>Input: <code>Ten Only Car Must Land Yen Away Next End Ink</code></p>
      <p>Rule spotted in 5s: Every step picks the <strong>smallest-alpha 3-letter word</strong> + <strong>smallest-alpha 4-letter word</strong>, sorts letters <em>inside each word</em>, and drops both in the <strong>exact middle</strong>:</p>
      <p>Step I: <code>Ten Only Must Land <strong>acr aawy</strong> Yen Next End Ink</code></p>
      <p>Step II: <code>Ten Only Must <strong>acr den adln aawy</strong> Yen Next Ink</code></p>
    </div>`
  };

  function makeSession(id, title, summary, ruleId, drillSlug) {
    const r = byId[ruleId];
    const qs = (window.VERBAL_LOGIC_QUESTIONS || []).filter(q => q.topic === r.title);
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
    [1, "Syllogism", "Only a few A are B = dual Venn lock (Some + Some not).", "syllogism"],
    [2, "Inequalities (Direct & Coded)", "Open-gate rule: strict (&gt;/&lt;) beats weak (≥/≤) beats =.", "inequalities-coded"],
    [3, "Blood Relations", "Fixed notation [+] [−] = | — and left-to-right coded decoding.", "blood-relations"],
    [4, "Direction Sense", "Track net Δx/Δy coordinates and spot 3–4–5 / 5–12–13 triplets.", "direction-sense"],
    [5, "Coding–Decoding", "EJOTY, Fixed-Middle Half-Reversal & Conditional Symbol Tables.", "coding-decoding"],
    [6, "Alphanumeric Series", "Left+Right ADD, Same-end SUBTRACT, and letter-pair gap check.", "alpha-numeric-series"],
    [7, "Order, Ranking & Input–Output", "Total = L + R − 1 and Middle-Out pair sorting machines.", "order-ranking"]
  ];

  return {
    intro: [{
      id: "start",
      title: "Start here",
      sections: [
        ["High-speed marks — zero guesswork", "Verbal &amp; Banking reasoning questions are pure mechanical accuracy. Lock your standard notation (family tree symbols, coordinate pairs, condition checklist) so every set finishes in under 30 seconds/Q."],
        ["Worked walkthroughs added", "Every session now includes a real PET / Mains worked walkthrough right before the rules &amp; quiz — covering Fixed-Middle Half-Reversal, Conditional Symbol Tables, Only-a-Few Venns, and Middle-Out Input–Output."],
        ["Live PYQ pool", "Every topic links directly to real SBI Clerk, SBI PO, SNAP &amp; XAT questions in <strong>Mock Portal → Topic Drill</strong> (zero duplicated copies)."]
      ]
    }],
    chapters: [["Core Banking Reasoning", 1, 7]],
    sessions: defs.map(([id, title, sum, slug]) => makeSession(id, title, sum, id, slug))
  };
})();
