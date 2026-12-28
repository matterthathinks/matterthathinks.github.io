// Guided Word Trainer-style sessions for Geometry & Mensuration (auto-built from SITE_RULES)
window.SITE_COURSE = (function () {
  const byId = Object.fromEntries(window.SITE_RULES.map(r => [r.id, r]));
  function makeSession(id, title, summary, introLines, ruleId) {
    const r = byId[ruleId];
    const qs = (window.GEOMETRY_QUESTIONS || []).filter(q => q.topic === r.title);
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
        ["Draw first, formula second", "A rough sketch immediately reveals right angles, symmetry, similar triangles, and common tangents before you write a single symbol."],
        ["Active recall", "Use <strong>Test recall (blur)</strong> on each formula card deck to lock in the 81 formulas cleanly."],
        ["Exam PYQs live", "CAT 2025 Geometry &amp; Mensuration questions are live inside these sessions — plus more in <strong>Mock Portal → Topic Drill</strong>."]
      ]
    }],
    chapters: [
      ["Plane Geometry", 1, 3],
      ["Mensuration (2D & 3D)", 4, 5],
      ["Trigonometry & Coordinates", 6, 7]
    ],
    sessions: [
      makeSession(1, "Triangles", "Areas, Apollonius, right & equilateral shortcuts.", ["Pick the area formula that matches the givens directly — base/height, Heron, side-angle-side, or r × s."], 1),
      makeSession(2, "Polygons", "Diagonals, interior and exterior angles.", ["Exterior angles always total 360° — work backward from there first."], 2),
      makeSession(3, "Circles", "Power of a point, cyclic quads, and common tangents.", ["PA × PB = PC × PD and PT<sup>2</sup> replace messy similar-triangle derivations."], 3),
      makeSession(4, "Mensuration — 2D Figures", "Quadrilaterals, sectors, segments, and paths.", ["Split irregular quads along a diagonal and treat sectors as angle fractions of a circle."], 4),
      makeSession(5, "Mensuration — Solids", "Prisms, cylinders, cones, pyramids, and spheres.", ["Linear scale k scales area by k<sup>2</sup> and volume by k<sup>3</sup>."], 5),
      makeSession(6, "Trigonometry", "Core ratios, ASTC quadrant signs, and identities.", ["Three Pythagorean identities cover almost every exam simplification."], 6),
      makeSession(7, "Coordinate Geometry", "Lines, distances, centroids, and tangent length.", ["Plug external points straight into the expanded circle equation for instant tangent lengths."], 7)
    ]
  };
})();
