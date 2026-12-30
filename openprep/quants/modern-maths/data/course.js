// Guided Word Trainer-style sessions for Modern Maths (auto-built from SITE_RULES)
window.SITE_COURSE = (function () {
  const byId = Object.fromEntries(window.SITE_RULES.map(r => [r.id, r]));
  function makeSession(id, title, summary, introLines, ruleId) {
    const r = byId[ruleId];
    const qs = (window.MODERN_MATHS_QUESTIONS || []).filter(q => q.topic === r.title);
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
        ["Count carefully, not blindly", "Modern Maths rewards calm casework over formula-hunting. Always decide whether order matters and check for identical items."],
        ["Active recall", "Tap <strong>Test recall (blur)</strong> inside any session or Formula Sheet to test yourself cleanly."],
        ["Exam PYQs live", "CAT 2025 P&amp;C, Probability &amp; Set Theory questions are live here — plus more in <strong>Mock Portal → Topic Drill</strong>."]
      ]
    }],
    chapters: [["Counting, Chance & Sets", 1, 3]],
    sessions: [
      makeSession(1, "Permutations & Combinations", "Arrangements, selections, stars-and-bars, and grid paths.", ["First question every time: does order matter? That splits P from C instantly."], 1),
      makeSession(2, "Probability", "Addition law, independence, odds, and binomial trials.", ["Use 1 − P(none) for almost every ‘at least one’ probability question."], 2),
      makeSession(3, "Set Theory & Venn Diagrams", "Inclusion–exclusion and overlap bounds.", ["Push overlaps toward their minimum or maximum allowed boundary when optimising."], 3)
    ]
  };
})();
