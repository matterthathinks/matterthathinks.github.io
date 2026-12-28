// Guided sessions for Decision Making with live links into Mock Portal PYQ drills
window.SITE_COURSE = (function () {
  const byId = Object.fromEntries(window.SITE_RULES.map(r => [r.id, r]));
  function makeSession(id, title, summary, ruleId, drillSlug) {
    const r = byId[ruleId];
    const qs = (window.DECISION_MAKING_QUESTIONS || []).filter(q => q.topic === r.title);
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
  const defs = [[1, "Ethics & Stakeholders", "Never choose cover-ups, bribes, scapegoating, or selective rule-bending.", "ethics-stakeholders"], [2, "Business Strategy", "Eliminate knee-jerk price wars and abandoning core customers.", "business-strategy"], [3, "HR & Team Conflicts", "Separate the person from the process.", "hr-conflicts"], [4, "Quantitative DM", "When a DM case includes probabilities, costs, or weights, calculate Expected Value (EV) FIRST—never guess by gut! Then overlay qualitative constraints (ethics/risk tolerance).", "quantitative-dm"]];
  return {
    intro: [{
      id: "start",
      title: "Start here",
      sections: [
        ["Balance Ethics, Sustainability & Stakeholders", "In XAT & SNAP Decision Making, extreme punishments, emotional reactions, and short-term cover-ups almost always lose. Score every option on: fairness, long-term viability, legality, and stakeholder trust."],
        ["Active recall", "Tap <strong>Test recall (blur)</strong> inside any session or Rule sheet to test yourself cleanly."],
        ["Live PYQ pool", "Every topic links directly to real SBI Clerk, SNAP &amp; XAT questions in <strong>Mock Portal → Topic Drill</strong> (zero duplicated copies)."]
      ]
    }],
    chapters: [["Ethical & Managerial Judgment", 1, 4]],
    sessions: defs.map(([id, title, sum, slug]) => makeSession(id, title, sum, id, slug))
  };
})();
