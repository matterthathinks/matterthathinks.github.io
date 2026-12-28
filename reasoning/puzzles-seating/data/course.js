// Guided sessions for Puzzles & Seating with live links into Mock Portal PYQ drills
window.SITE_COURSE = (function () {
  const byId = Object.fromEntries(window.SITE_RULES.map(r => [r.id, r]));
  function makeSession(id, title, summary, ruleId, drillSlug) {
    const r = byId[ruleId];
    const qs = (window.PUZZLES_SEATING_QUESTIONS || []).filter(q => q.topic === r.title);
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
  const defs = [[1, "Linear Seating", "Facing North: Left ←, Right →.", "linear-seating"], [2, "Circular & Table Seating", "Facing Center: clockwise = LEFT, anticlockwise = RIGHT.", "circular-seating"], [3, "Floor & Flat Puzzles", "Always number floors top-to-bottom (top floor first, Ground = 1) so your eyes match real vertical clues like ‘above’ and ‘below’.", "floor-flat"], [4, "Scheduling & Box Stacks", "Write month day-counts (30 vs 31) right beside the month name at t = 0.", "scheduling-box"]];
  return {
    intro: [{
      id: "start",
      title: "Start here",
      sections: [
        ["Always anchor before branching", "Start with definite clues (exact seat, floor, ends, or fixed gap). Draw two clean parallel cases at most\u2014if a clue eliminates a case early, cross it cleanly instead of erasing."],
        ["Active recall", "Tap <strong>Test recall (blur)</strong> inside any session or Rule sheet to test yourself cleanly."],
        ["Live PYQ pool", "Every topic links directly to real SBI Clerk, SNAP &amp; XAT questions in <strong>Mock Portal → Topic Drill</strong> (zero duplicated copies)."]
      ]
    }],
    chapters: [["Seating & Grid Puzzles", 1, 4]],
    sessions: defs.map(([id, title, sum, slug]) => makeSession(id, title, sum, id, slug))
  };
})();
