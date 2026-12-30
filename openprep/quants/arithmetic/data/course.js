// Guided Word Trainer-style sessions for Arithmetic (auto-built from SITE_RULES)
window.SITE_COURSE = (function () {
  const byId = Object.fromEntries(window.SITE_RULES.map(r => [r.id, r]));
  function makeSession(id, title, summary, introLines, ruleId) {
    const r = byId[ruleId];
    const qs = (window.ARITHMETIC_QUESTIONS || []).filter(q => q.topic === r.title);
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
        ["Why short sessions", "Arithmetic makes up the largest chunk of both CAT QA and banking quant. Learning one tight formula group with its mental shortcut beats scanning a wall of text."],
        ["Active recall built in", "Inside any formula card step (or the Formulas tab), tap <strong>Test recall (blur)</strong> to hide every expression and test yourself before revealing."],
        ["Exam PYQs live", "CAT 2025 Slots 1–3 Arithmetic MCQs and TITA questions are live inside these sessions — and hundreds more SBI, IBPS RRB &amp; XAT PYQs sit in <strong>Mock Portal → Topic Drill</strong>."]
      ]
    }],
    chapters: [
      ["Core Arithmetic & Money", 1, 4],
      ["Ratios, Mixtures & Averages", 5, 6],
      ["Motion & Work", 7, 9]
    ],
    sessions: [
      makeSession(1, "Simplification — Core Identities", "Squares, cubes, and natural-number sums.", ["Examiners love hiding algebraic identities inside arithmetic calculations. Spot the identity first before multiplying."], 1),
      makeSession(2, "Percentages", "Successive changes and reverse percentage flips.", ["Turn percentages into clean base fractions (1/8, 1/6, 1/3, 3/8) before computing."], 2),
      makeSession(3, "Simple & Compound Interest", "SI vs CI differences and doubling rules.", ["SI grows linearly; CI compounds exponentially. Always check which one the problem describes before choosing a shortcut."], 3),
      makeSession(4, "Profit, Loss & Discount", "CP, MP, SP relationships and equal-SP losses.", ["Never mix profit% (base CP) with discount% (base MP). The MP/CP master ratio bridges both cleanly."], 4),
      makeSession(5, "Ratio & Proportion", "Componendo–Dividendo and equal-ratio chains.", ["Ratio equations collapse fast when you add/subtract numerators and denominators instead of cross-multiplying blindly."], 5),
      makeSession(6, "Alligation, Mixtures & Means", "Weighted mixes, AM/GM/HM, and dilution.", ["Alligation turns every weighted average into a quick visual cross."], 6),
      makeSession(7, "Time, Speed & Distance", "Relative speed, boats, clocks, and crossed trains.", ["Match the formula to what stays constant: distance (HM) vs time (AM)."], 7),
      makeSession(8, "Time & Work (incl. Pipes & Cisterns)", "Unit-rate efficiency and tank-filling ratios.", ["Scale everything to integer units/day or LCM tank capacity to skip messy fractions."], 8),
      makeSession(9, "Averages", "Sum shifts and subgroup adjustments.", ["Focus on how much the total changes — Δ(Total) = Δ(Average) × n."], 9)
    ]
  };
})();
