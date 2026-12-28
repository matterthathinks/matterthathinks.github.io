// Guided Word Trainer-style sessions for Algebra (auto-built from SITE_RULES)
window.SITE_COURSE = (function () {
  const byId = Object.fromEntries(window.SITE_RULES.map(r => [r.id, r]));
  function makeSession(id, title, summary, introLines, ruleId) {
    const r = byId[ruleId];
    const qs = (window.ALGEBRA_QUESTIONS || []).filter(q => q.topic === r.title);
    const steps = [
      { kind: "story", heading: title, text: introLines, tip: r.trick },
      { kind: "cards", heading: "Core formulas", items: r.formulas, tip: r.trick }
    ];
    qs.forEach((q, i) => steps.push({ kind: "quiz", qid: q.id, label: `${q.examTag} · ${i + 1} of ${qs.length}` }));
    return { id, title, summary, steps };
  }
  return {
    intro: [{
      id: "start",
      title: "Start here",
      sections: [
        ["Patterns over brute force", "Algebra questions almost always collapse once you spot the structure: Vieta’s root sums, change-of-base logs, or the discriminant condition for range."],
        ["Active recall", "Tap <strong>Test recall (blur)</strong> on any formula deck to test yourself before peeking."],
        ["Exam PYQs live", "CAT 2025 Slots 1–3 Algebra MCQs and TITA questions are live here — plus more bank &amp; MBA PYQs in <strong>Mock Portal → Topic Drill</strong>."]
      ]
    }],
    chapters: [
      ["Equations & Polynomials", 1, 4],
      ["Progressions & Logs", 5, 6],
      ["Manipulation & Functions", 7, 8]
    ],
    sessions: [
      makeSession(1, "Linear Equations in Two Variables", "Unique, parallel, and coincident line ratios.", ["Check coefficient ratios before solving — most questions ask only for the nature of solutions."], 1),
      makeSession(2, "Binomial Theorem", "General term and binomial coefficients.", ["Jump straight to T<sub>r+1</sub> to isolate any specific power of x."], 2),
      makeSession(3, "Quadratic Equations", "Roots, Vieta’s relations, vertex min/max.", ["Use α + β = −b/a and αβ = c/a directly before ever reaching for the quadratic formula."], 3),
      makeSession(4, "Cubic & Higher Degree Equations", "Symmetric sums and Remainder/Factor theorems.", ["Watch the alternating signs (−, +, −) and plug x = a for remainders."], 4),
      makeSession(5, "AP, GP & HP", "Terms, sums, infinite GP, and AM–GM–HM.", ["Remember (GM)<sup>2</sup> = AM · HM whenever a problem links all three means."], 5),
      makeSession(6, "Logarithms", "Base laws, change of base, and reciprocal swaps.", ["Route mixed bases through one common base using log<sub>a</sub>X = log<sub>b</sub>X / log<sub>b</sub>a."], 6),
      makeSession(7, "x + 1/x Family", "Climbing powers cleanly from x + 1/x.", ["Never expand binomials to degree 7 — build upward from squares, cubes, and fourth powers."], 7),
      makeSession(8, "Functions, Domain/Range & Inequalities", "Discriminant range trick and AM–GM.", ["Set y = f(x) and force D ≥ 0 for instant rational-function ranges."], 8)
    ]
  };
})();
