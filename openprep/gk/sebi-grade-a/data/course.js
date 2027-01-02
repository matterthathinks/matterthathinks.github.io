// Combiner — merges all 6 modular SEBI Grade A Paper 2 course files into window.SITE_COURSE
window.SITE_COURSE = (function () {
  const M = window.SEBI_MODULES || {};
  const ordered = [
    M.commerce,
    M.management,
    M.finance,
    M.costing,
    M.companiesAct,
    M.economics
  ].filter(Boolean);

  const sessions = [];
  const chapters = [];

  // Orientation session (keeps session IDs stable at id: 1 while modules load progressively)
  const orientation = {
    id: 1,
    title: "Over Chai: How Paper 2 Fits Together",
    summary: "Phase-I & II exam pattern · the 6-module story map · cross-links to Ch. 01 Banking & Economy",
    steps: [
      {
        kind: "story",
        heading: "Before We Open a Single Formula Book",
        text: [
          "Pause for a second and imagine you just bought a tiny neighbourhood chai stall that grows into a listed company like Tata or Infosys. <strong>SEBI Grade A Paper 2 (General Stream)</strong> isn’t six random college subjects — it’s literally the six hats you wear as that business grows up.",
          "First you keep honest notebooks (<strong>Commerce &amp; Accountancy</strong>). Next you learn to lead real humans instead of doing everything yourself (<strong>Management</strong>). Then you raise capital, manage risk, and read taxes and inflation (<strong>Finance</strong>). Inside the kitchen, you track what one actual cup costs so you don’t go broke selling fast (<strong>Costing</strong>). When outside investors hand you their savings, Parliament steps in with legal guardrails (<strong>Companies Act, 2013</strong>). And zooming all the way out, you read the weather around your stall — demand, prices, interest rates, and global trade (<strong>Economics</strong>).",
          "That’s how we’re going to study every single session here: <strong>story first, formula second, exam trap third</strong>. No stiff coaching bullet walls, no blind cramming."
        ],
        tip: "Phase-I Paper 2 gives you <strong>100 MCQs in 40 minutes</strong> (24 seconds per question — qualifying, 40% cutoff). Phase-II Paper 2 gives you <strong>100 MCQs in 90 minutes</strong> (carries <strong>2/3 weightage</strong> in Phase-II merit!)."
      },
      {
        kind: "cards",
        heading: "Paper 2 Exam Pattern & Cross-Links",
        items: [
          {
            label: "Official Paper 2 Pattern (General Stream)",
            wide: true,
            html: "<div class=\"gk-table-wrap\"><table class=\"gk-tbl\"><thead><tr><th>Stage</th><th>Qs / Marks</th><th>Time</th><th>Neg.</th><th>Role</th></tr></thead><tbody><tr><td style=\"white-space:nowrap;\"><strong>Phase-I P2</strong></td><td>100 / 100</td><td>40 min</td><td>−0.25</td><td>Qualifying (40% sectional; 40% overall incl. P1)</td></tr><tr><td style=\"white-space:nowrap;\"><strong>Phase-II P2</strong></td><td>100 / 100</td><td>90 min</td><td>−0.25</td><td><strong>2/3 weightage</strong> (English Descriptive = 1/3)</td></tr></tbody></table></div>"
          },
          {
            label: "Smart Cross-Links (Zero Duplication)",
            html: "Already read <a href=\"../banking-economy/\" style=\"color:var(--accent);font-weight:600;text-decoration:underline;\">Chapter 01 — Banking &amp; Economy →</a>? You already have a head start on RBI, SEBI, IRDAI, PFRDA, inflation indices, fiscal deficit, and GST!<br><em>Local PYQ reference:</em> Phase-I/II 2022 &amp; 2024 General Stream PDFs live in <code>SEBI Grade A\\Mocks\\</code> for pattern calibration."
          }
        ],
        tip: "Verify latest notification cutoffs and dynamic macro rates before exam day."
      }
    ]
  };

  sessions.push(orientation);
  chapters.push(["Start Here — Course Roadmap", 1, 1]);

  let nextId = 2;
  ordered.forEach(mod => {
    const list = Array.isArray(mod.sessions) ? mod.sessions : [];
    if (!list.length) return;
    const startId = nextId;
    list.forEach(s => {
      sessions.push({ ...s, id: nextId++ });
    });
    chapters.push([mod.title, startId, nextId - 1]);
  });

  return {
    intro: [
      {
        id: "start",
        title: "Start here",
        sections: [
          ["Story-first learning", "Every session opens with an everyday business analogy before revealing formal terms, Accounting Standards, formulas, or Companies Act sections."],
          ["Active recall", "Tap <strong>Test recall (blur)</strong> inside any Concept Card step to hide cheat tables and quiz yourself like flashcards."],
          ["Verified &amp; offline", "All math uses clean semantic HTML + Unicode (zero broken LaTeX) and inline SVGs that adapt to Light and Dark mode. Amendment-sensitive legal thresholds and live macro rates are always flagged."]
        ]
      }
    ],
    chapters,
    sessions
  };
})();
