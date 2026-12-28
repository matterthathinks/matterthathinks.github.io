// Guided sessions for Verbal & Banking Logic with live links into Mock Portal PYQ drills
window.SITE_COURSE = (function () {
  const byId = Object.fromEntries(window.SITE_RULES.map(r => [r.id, r]));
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
          `Ready for real exam sets? <a href="${drillLink}" style="color:var(--accent);font-weight:600;text-decoration:underline;">Open ${title} PYQ Drill →</a>`
        ],
        tip: "Zero duplication: full exam sets live in Mock Portal."
      },
      { kind: "cards", heading: "Core frameworks", items: r.formulas, tip: r.trick }
    ];
    qs.forEach((q, i) => steps.push({ kind: "quiz", qid: q.id, label: `${q.examTag} · ${i + 1} of ${qs.length}` }));
    return { id, title, summary, steps };
  }
  const defs = [[1, "Syllogism", "Draw the MINIMUM-overlap Venn diagram for definite conclusions.", "syllogism"], [2, "Inequalities (Direct & Coded)", "Open-gate rule: you can walk from A to B only if every gate along the chain points the same way.", "inequalities-coded"], [3, "Blood Relations", "Use fixed notation: <strong>[+]</strong> Male, <strong>[−]</strong> Female, <strong>=</strong> Married couple, <strong>|</strong> Parent-child, <strong>—</strong> Siblings.", "blood-relations"], [4, "Direction Sense", "Track net North–South (Δy) and East–West (Δx) instead of drawing messy zig-zags.", "direction-sense"], [5, "Coding–Decoding", "Memorise EJOTY (5, 10, 15, 20, 25) and opposite-letter pairs (Sum = 27: A↔Z, B↔Y, C↔X, D↔W, E↔V, F↔U, G↔T, H↔S, I↔R, J↔Q, K↔P, L↔O, M↔N).", "coding-decoding"], [6, "Alphanumeric Series", "Direction combo formula: <strong>Different ends (Left + Right) → ADD</strong>; <strong>Same end (Left − Left or Right − Right) → SUBTRACT</strong>.", "alpha-numeric-series"], [7, "Order, Ranking & Input–Output", "Don’t overthink ranking: <strong>Total = Left + Right − 1</strong>.", "order-ranking"]];
  return {
    intro: [{
      id: "start",
      title: "Start here",
      sections: [
        ["High-speed marks \u2014 zero guesswork", "Verbal & Banking reasoning questions are pure mechanical accuracy. Lock your standard notation (family tree symbols, compass grid, number-line arrows) so every question finishes in under 30 seconds."],
        ["Active recall", "Tap <strong>Test recall (blur)</strong> inside any session or Rule sheet to test yourself cleanly."],
        ["Live PYQ pool", "Every topic links directly to real SBI Clerk, SNAP &amp; XAT questions in <strong>Mock Portal → Topic Drill</strong> (zero duplicated copies)."]
      ]
    }],
    chapters: [["Core Banking Reasoning", 1, 7]],
    sessions: defs.map(([id, title, sum, slug]) => makeSession(id, title, sum, id, slug))
  };
})();
