// Guided sessions for Banking & Economy with deep-links to live Mock Portal GA PYQs
window.SITE_COURSE = (function () {
  const byId = Object.fromEntries(window.SITE_RULES.map(r => [r.id, r]));
  function makeSession(id, title, summary, ruleId, drillSlug, refCount) {
    const r = byId[ruleId];
    const qs = (window.BANKING_ECONOMY_QUESTIONS || []).filter(q => q.topic === r.title);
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
      { kind: "cards", heading: "Core frameworks &amp; tables", items: r.formulas, tip: r.trick }
    ];
    qs.forEach((q, i) => steps.push({ kind: "quiz", qid: q.id, label: `${q.examTag} · ${i + 1} of ${qs.length}` }));
    return { id, title, summary, steps };
  }
  const defs = [
    [1, "Banking & Finance", "Regulators, Basel III, NPAs, EBLR, ELSS & NPCI rails", "banking-finance", 159],
    [2, "Economy & RBI Policy", "MPC, Repo/SDF/CRR/SLR, deficits, CPI vs WPI & reports", "economy-rbi", 126]
  ];
  return {
    intro: [{
      id: "start",
      title: "Start here",
      sections: [
        ["How to study Banking Awareness", "Never memorize isolated facts. Group every institution by <strong>Act · HQ · Mandate</strong> and every payment rail by <strong>Settlement · Hours · Limit</strong>."],
        ["Active recall", "Tap <strong>Test recall (blur)</strong> inside any session or Concept Sheet to hide values and test yourself before flipping."],
        ["Live PYQ pool", "Both topics link directly into <strong>Mock Portal → Topic Drill</strong> (285 topic-tagged Banking/Economy refs, zero duplicated copies)."]
      ]
    }],
    chapters: [["Banking, Finance & RBI", 1, 2]],
    sessions: defs.map(([id, title, sum, slug, cnt]) => makeSession(id, title, sum, id, slug, cnt))
  };
})();
