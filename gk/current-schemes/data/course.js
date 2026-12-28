// Guided sessions for Current Affairs & Schemes with deep-links to live Mock Portal GA PYQs
window.SITE_COURSE = (function () {
  const byId = Object.fromEntries(window.SITE_RULES.map(r => [r.id, r]));
  function makeSession(id, title, summary, ruleId, drillSlug, refCount) {
    const r = byId[ruleId];
    const qs = (window.CURRENT_SCHEMES_QUESTIONS || []).filter(q => q.topic === r.title);
    const drillLink = `../../mock-tests/topic-drill.html?pillar=ga&topic=${drillSlug}`;
    const steps = [
      {
        kind: "story",
        heading: title,
        text: [
          r.trick,
          `Ready for real SBI Clerk &amp; XAT questions? <a href="${drillLink}" style="color:var(--accent);font-weight:600;text-decoration:underline;">Open ${title} PYQ Drill (${refCount} refs) →</a>`
        ],
        tip: "Zero duplication: full PYQs stay in Mock Portal → Topic Drill."
      },
      { kind: "cards", heading: "Concept anchors &amp; checklists", items: r.formulas, tip: r.trick }
    ];
    qs.forEach((q, i) => steps.push({ kind: "quiz", qid: q.id, label: `${q.examTag} · ${i + 1} of ${qs.length}` }));
    return { id, title, summary, steps };
  }
  const defs = [
    [1, "Current Affairs — National", "Defence orgs, NeVA/PAI acronyms, surveys & ministries", "current-affairs-national", 237],
    [2, "Current Affairs — International", "Global HQ map, Fair Trade vs FTA & summit checklist", "current-affairs-intl", 71],
    [3, "Government Schemes", "PM-* differentiators, small savings & financial inclusion", "govt-schemes", 62],
    [4, "Science & Technology", "Indian supercomputers, ISRO launchers & frontier tech", "science-tech", 49]
  ];
  return {
    intro: [{
      id: "start",
      title: "Start here",
      sections: [
        ["Why concept sheets beat raw news dumps", "Current affairs questions repeat the same <em>structural frames</em>: Acronym expansion, Nodal Ministry, Scheme differentiator, and Multilateral HQ."],
        ["How to keep it fresh", "Use this chapter for durable anchors, then jump straight into <strong>Mock Portal → Topic Drill</strong> (419 topic-tagged refs across SBI Clerk, IBPS RRB, RBI Grade A &amp; XAT)."]
      ]
    }],
    chapters: [["National, Global, Schemes & Tech", 1, 4]],
    sessions: defs.map(([id, title, sum, slug, cnt]) => makeSession(id, title, sum, id, slug, cnt))
  };
})();
