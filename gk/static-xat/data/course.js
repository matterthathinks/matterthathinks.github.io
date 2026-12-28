// Guided sessions for Static GK & XAT with deep-links to live Mock Portal GA PYQs
window.SITE_COURSE = (function () {
  const byId = Object.fromEntries(window.SITE_RULES.map(r => [r.id, r]));
  function makeSession(id, title, summary, ruleId, drillSlug, refCount) {
    const r = byId[ruleId];
    const qs = (window.STATIC_XAT_QUESTIONS || []).filter(q => q.topic === r.title);
    const drillLink = `../../mock-tests/topic-drill.html?pillar=ga&topic=${drillSlug}`;
    const steps = [
      {
        kind: "story",
        heading: title,
        text: [
          r.trick,
          `Ready for real XAT &amp; SBI Clerk questions? <a href="${drillLink}" style="color:var(--accent);font-weight:600;text-decoration:underline;">Open ${title} PYQ Drill (${refCount} refs) →</a>`
        ],
        tip: "Remember: XAT Part-2 GK has no negative marking — never leave a question blank!"
      },
      { kind: "cards", heading: "Static anchors &amp; hooks", items: r.formulas, tip: r.trick }
    ];
    qs.forEach((q, i) => steps.push({ kind: "quiz", qid: q.id, label: `${q.examTag} · ${i + 1} of ${qs.length}` }));
    return { id, title, summary, steps };
  }
  const defs = [
    [1, "Static GK", "Polity articles, schedules, rivers, history & classical dances", "static-gk", 140],
    [2, "Awards & Sports", "Civilian/global prizes, Grand Slams & sports terminology", "awards-sports", 24],
    [3, "Books & Authors", "Economics/policy classics, Indian staples & match elimination", "books-authors", 19]
  ];
  return {
    intro: [{
      id: "start",
      title: "Start here",
      sections: [
        ["XAT GK strategy", "XAT GK lives in Part 2 (not counted in the main percentile cutoff, critical for XLRI PI/calls) and carries <strong>zero negative marking</strong> — attempt all 20 questions."],
        ["Live PYQ pool", "Every topic connects straight into <strong>Mock Portal → Topic Drill</strong> (183 topic-tagged Static/Awards/Books refs across XAT &amp; SBI Clerk)."]
      ]
    }],
    chapters: [["Polity, Culture, Awards & Books", 1, 3]],
    sessions: defs.map(([id, title, sum, slug, cnt]) => makeSession(id, title, sum, id, slug, cnt))
  };
})();
