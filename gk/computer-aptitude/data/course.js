// Guided sessions for Computer Aptitude (6 canonical taxonomy topics, 40 offline MCQs)
window.SITE_COURSE = (function () {
  const byId = Object.fromEntries(window.SITE_RULES.map(r => [r.id, r]));
  function makeSession(id, title, summary, ruleId) {
    const r = byId[ruleId];
    const qs = (window.COMPUTER_APTITUDE_QUESTIONS || []).filter(q => q.topic === r.title);
    const steps = [
      {
        kind: "story",
        heading: title,
        text: [
          r.trick,
          `This session includes <strong>${qs.length} offline exam-grade MCQ${qs.length === 1 ? "" : "s"}</strong> sourced directly from the Banking Computer Mastery cheat sheet. Full standalone Computer PYQ papers land in the Mock Portal in a later batch.`
        ],
        tip: "RRB Clerk/PO & RBI Assistant test all 6 topics directly; IBPS/SBI Mains focus heavily on Session 6 (Binary, Logic Gates & Flowcharts)."
      },
      { kind: "cards", heading: "Cheat sheet &amp; tables", items: r.formulas, tip: r.trick }
    ];
    qs.forEach((q, i) => steps.push({ kind: "quiz", qid: q.id, label: `${q.examTag} · ${i + 1} of ${qs.length}` }));
    return { id, title, summary, steps };
  }
  const defs = [
    [1, "Hardware, Memory & OS", "Generations, CPU registers, SRAM/DRAM/ROM, units, printers, OS & extensions"],
    [2, "Networking & Internet", "OSI 7 layers, devices, IPv4/IPv6/MAC, topologies & IEEE 802.x"],
    [3, "DBMS & SQL", "Degree/cardinality, PK/FK/Candidate keys, ACID & SQL categories"],
    [4, "MS Office & Shortcuts", "Word/Excel/PPT limits, cell refs, errors & master shortcuts"],
    [5, "Cyber Security & Protocols", "Malware, ports (20–443), CBS/NPCI/MICR & A–Z abbreviations"],
    [6, "Binary, Logic Gates & Flowcharts", "Base conversions, 2's complement, ASCII, logic gates & flowchart shapes"]
  ];
  return {
    intro: [{
      id: "start",
      title: "Start here",
      sections: [
        ["Execution priority by exam", "<strong>IBPS/SBI Clerk &amp; PO Mains:</strong> focus 70% of your effort on <em>Session 6 (Binary/Logic/Flowcharts)</em> plus quick scans of Sessions 4 &amp; 5.<br><strong>RRB Clerk/PO &amp; RBI Assistant Mains:</strong> master all 6 sessions — 40 standalone theory Qs decide your rank."],
        ["Active recall", "Tap <strong>Test recall (blur)</strong> inside any session or Concept Sheet to hide cheat-sheet tables and test yourself before revealing."],
        ["40 built-in practice Qs", "Every question from the Banking Computer Mastery cheat sheet is organized directly into its matching canonical topic (<code>hardware-os</code>, <code>networking-internet</code>, <code>dbms-sql</code>, <code>ms-office-shortcuts</code>, <code>cyber-security-protocols</code>, <code>binary-logic</code>)."]
      ]
    }],
    chapters: [
      ["Core Theory: Hardware, Networks & DBMS", 1, 3],
      ["Office, Security & Computer Aptitude", 4, 6]
    ],
    sessions: defs.map(([id, title, sum]) => makeSession(id, title, sum, id))
  };
})();
