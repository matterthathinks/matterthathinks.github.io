// Guided sessions for Critical Reasoning with live links into Mock Portal PYQ drills
window.SITE_COURSE = (function () {
  const byId = Object.fromEntries(window.SITE_RULES.map(r => [r.id, r]));
  function makeSession(id, title, summary, ruleId, drillSlug) {
    const r = byId[ruleId];
    const qs = (window.CRITICAL_REASONING_QUESTIONS || []).filter(q => q.topic === r.title);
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
  const defs = [[1, "Assumptions", "Use the <strong>Negation Test</strong>: negate the option! If the author’s conclusion collapses, it is a necessary assumption.", "assumption"], [2, "Inferences", "An inference MUST be true strictly from the given text—never a hopeful prediction or new recommendation.", "inference"], [3, "Strengthen & Weaken", "Attack or defend the <strong>LINK</strong> between premise and conclusion—usually by introducing or ruling out an <strong>alternate cause</strong>, reversed causality, or biased sample.", "strengthen-weaken"], [4, "Conclusions & Course of Action", "A good banking <strong>Course of Action</strong> must be practical, proportional, legally valid, and directly reduce the root problem—without creating a worse side-effect.", "conclusion"]];
  return {
    intro: [{
      id: "start",
      title: "Start here",
      sections: [
        ["Always separate Premise from Conclusion", "Most CR errors happen when students bring in outside knowledge or fall for extreme words (\u2018always\u2019, \u2018never\u2019, \u2018only\u2019). Stay glued to the exact scope of the argument."],
        ["Active recall", "Tap <strong>Test recall (blur)</strong> inside any session or Rule sheet to test yourself cleanly."],
        ["Live PYQ pool", "Every topic links directly to real SBI Clerk, SNAP &amp; XAT questions in <strong>Mock Portal → Topic Drill</strong> (zero duplicated copies)."]
      ]
    }],
    chapters: [["Argument & Logic Analysis", 1, 4]],
    sessions: defs.map(([id, title, sum, slug]) => makeSession(id, title, sum, id, slug))
  };
})();
