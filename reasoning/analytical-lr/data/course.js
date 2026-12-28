// Guided sessions for Analytical LR & DS with live links into Mock Portal PYQ drills
window.SITE_COURSE = (function () {
  const byId = Object.fromEntries(window.SITE_RULES.map(r => [r.id, r]));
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
          `Ready for real exam sets? <a href="${drillLink}" style="color:var(--accent);font-weight:600;text-decoration:underline;">Open ${title} PYQ Drill →</a>`
        ],
        tip: "Zero duplication: full exam sets live in Mock Portal."
      },
      { kind: "cards", heading: "Core frameworks", items: r.formulas, tip: r.trick }
    ];
    qs.forEach((q, i) => steps.push({ kind: "quiz", qid: q.id, label: `${q.examTag} · ${i + 1} of ${qs.length}` }));
    return { id, title, summary, steps };
  }
  const defs = [[1, "Arrangements & Grouping", "Translate conditional team rules into crisp arrows: ‘If A then B’ = A → B (and its contrapositive ¬B → ¬A!).", "arrangements-grouping"], [2, "Routes, Networks & Clocks", "Check directed arrows carefully (one-way vs two-way).", "routes-networks"], [3, "Visual Reasoning & Cubes", "On a painted n × n × n cube, count sub-cubes by face count using 4 instant formulas—never count one by one.", "visual-reasoning"], [4, "Data Sufficiency (LR & QA)", "Never solve to the final number if you don’t have to—only check UNIQUENESS! Always test Statement I alone (forget II completely), then II alone (forget I completely), and combine only if both fail solo.", "lr-ds"]];
  return {
    intro: [{
      id: "start",
      title: "Start here",
      sections: [
        ["Structure beats brute force", "Most CAT/SNAP/Mains LR sets collapse the moment you pick the right table layout\u2014matrix grid for grouping, adjacency arrows for networks, and opposite-face pairs for cubes."],
        ["Active recall", "Tap <strong>Test recall (blur)</strong> inside any session or Rule sheet to test yourself cleanly."],
        ["Live PYQ pool", "Every topic links directly to real SBI Clerk, SNAP &amp; XAT questions in <strong>Mock Portal → Topic Drill</strong> (zero duplicated copies)."]
      ]
    }],
    chapters: [["LR Sets & Sufficiency", 1, 4]],
    sessions: defs.map(([id, title, sum, slug]) => makeSession(id, title, sum, id, slug))
  };
})();
