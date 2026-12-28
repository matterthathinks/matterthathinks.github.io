// Guided Word Trainer-style sessions for Number System (auto-built from SITE_RULES)
window.SITE_COURSE = (function () {
  const byId = Object.fromEntries(window.SITE_RULES.map(r => [r.id, r]));
  function makeSession(id, title, summary, introLines, ruleId) {
    const r = byId[ruleId];
    const qs = (window.NUMBER_SYSTEM_QUESTIONS || []).filter(q => q.topic === r.title);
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
        ["Prime factorise first", "Almost every Number System problem unlocks the instant you write N as prime powers."],
        ["Active recall", "Tap <strong>Test recall (blur)</strong> to drill all 21 factor, totient, and remainder formulas."],
        ["Exam PYQs live", "CAT 2025 Number System questions are live inside these sessions — plus more in <strong>Mock Portal → Topic Drill</strong>."]
      ]
    }],
    chapters: [["Core Number Theory", 1, 3]],
    sessions: [
      makeSession(1, "Factors, LCM–HCF & Divisibility", "L × H = a × b, fraction LCM/HCF, and remainder series.", ["Compute the LCM first, then add the remainder — never reverse the order."], 1),
      makeSession(2, "Factors of a Composite Number", "Count, sum, product, co-prime pairs, and Euler’s totient.", ["Once you have N = a<sup>p</sup> · b<sup>q</sup> · c<sup>r</sup>, every formula here is a one-line plug-in."], 2),
      makeSession(3, "Digit Sums & Remainder Theorems", "Fermat, Euler, and 3/9/11 divisibility checks.", ["Strip out powers of 10 before summing digits, and reach for Fermat before long modular powers."], 3)
    ]
  };
})();
