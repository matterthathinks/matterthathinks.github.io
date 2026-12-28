// Guided worked lessons for Data Interpretation (inline theme-aware SVG + tables + Mock Portal deep-links)
window.SITE_COURSE = (function () {
  const byId = Object.fromEntries(window.SITE_RULES.map(r => [r.id, r]));

  // Compact offline theme-aware SVG demos for Worked Walkthrough steps
  const LINE_SVG = `<div class="table-wrap"><svg viewBox="0 0 460 205" role="img" aria-label="Sample dual-line chart" style="width:100%;max-width:460px;height:auto;display:block;margin:auto;font-family:inherit;">
    <text x="230" y="16" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">Worked Example: Company A vs B Sales (2019–2023)</text>
    <line x1="42" y1="36" x2="438" y2="36" stroke="currentColor" stroke-opacity="0.14" stroke-dasharray="3,3"/><text x="34" y="40" text-anchor="end" font-size="10" fill="currentColor" fill-opacity=".7">55</text>
    <line x1="42" y1="68" x2="438" y2="68" stroke="currentColor" stroke-opacity="0.14" stroke-dasharray="3,3"/><text x="34" y="72" text-anchor="end" font-size="10" fill="currentColor" fill-opacity=".7">45</text>
    <line x1="42" y1="100" x2="438" y2="100" stroke="currentColor" stroke-opacity="0.14" stroke-dasharray="3,3"/><text x="34" y="104" text-anchor="end" font-size="10" fill="currentColor" fill-opacity=".7">35</text>
    <line x1="42" y1="132" x2="438" y2="132" stroke="currentColor" stroke-opacity="0.14" stroke-dasharray="3,3"/><text x="34" y="136" text-anchor="end" font-size="10" fill="currentColor" fill-opacity=".7">25</text>
    <line x1="42" y1="148" x2="438" y2="148" stroke="currentColor" stroke-opacity="0.4"/>
    <polyline fill="none" stroke="#0284c7" stroke-width="2.2" points="65,68 148,52 231,116 314,116 397,116"/>
    <polyline fill="none" stroke="#ea580c" stroke-width="2.2" points="65,68 148,84 231,100 314,68 397,36"/>
    <circle cx="65" cy="68" r="3.8" fill="#0284c7"/><text x="65" y="59" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0284c7">45</text>
    <circle cx="148" cy="52" r="3.8" fill="#0284c7"/><text x="148" y="43" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0284c7">50</text>
    <circle cx="231" cy="116" r="3.8" fill="#0284c7"/><text x="231" y="130" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0284c7">30</text>
    <circle cx="314" cy="116" r="3.8" fill="#0284c7"/><text x="314" y="130" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0284c7">30</text>
    <circle cx="397" cy="116" r="3.8" fill="#0284c7"/><text x="397" y="130" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0284c7">30</text>
    <circle cx="65" cy="68" r="3.8" fill="#ea580c"/><text x="65" y="82" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ea580c">45</text>
    <circle cx="148" cy="84" r="3.8" fill="#ea580c"/><text x="148" y="98" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ea580c">40</text>
    <circle cx="231" cy="100" r="3.8" fill="#ea580c"/><text x="231" y="91" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ea580c">35</text>
    <circle cx="314" cy="68" r="3.8" fill="#ea580c"/><text x="314" y="59" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ea580c">45</text>
    <circle cx="397" cy="36" r="3.8" fill="#ea580c"/><text x="397" y="29" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ea580c">55</text>
    <text x="65" y="164" text-anchor="middle" font-size="10" fill="currentColor">2019</text><text x="148" y="164" text-anchor="middle" font-size="10" fill="currentColor">2020</text><text x="231" y="164" text-anchor="middle" font-size="10" fill="currentColor">2021</text><text x="314" y="164" text-anchor="middle" font-size="10" fill="currentColor">2022</text><text x="397" y="164" text-anchor="middle" font-size="10" fill="currentColor">2023</text>
    <line x1="150" y1="186" x2="168" y2="186" stroke="#0284c7" stroke-width="2.4"/><text x="173" y="189" font-size="10" fill="currentColor">Company A</text>
    <line x1="250" y1="186" x2="268" y2="186" stroke="#ea580c" stroke-width="2.4"/><text x="273" y="189" font-size="10" fill="currentColor">Company B</text>
  </svg></div>`;

  const COMBO_SVG = `<div class="table-wrap"><svg viewBox="0 0 460 205" role="img" aria-label="Sample combo bar and line chart" style="width:100%;max-width:460px;height:auto;display:block;margin:auto;font-family:inherit;">
    <text x="230" y="16" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">Worked Example: Branch (Bar) vs Online (Line)</text>
    <line x1="42" y1="36" x2="438" y2="36" stroke="currentColor" stroke-opacity="0.14"/><text x="34" y="40" text-anchor="end" font-size="10" fill="currentColor" fill-opacity=".7">80</text>
    <line x1="42" y1="92" x2="438" y2="92" stroke="currentColor" stroke-opacity="0.14"/><text x="34" y="96" text-anchor="end" font-size="10" fill="currentColor" fill-opacity=".7">40</text>
    <line x1="42" y1="148" x2="438" y2="148" stroke="currentColor" stroke-opacity="0.4"/><text x="34" y="152" text-anchor="end" font-size="10" fill="currentColor" fill-opacity=".7">0</text>
    <rect x="60" y="71" width="38" height="77" rx="3" fill="#0284c7" fill-opacity=".78"/><text x="79" y="65" text-anchor="middle" font-size="9" font-weight="700" fill="#0284c7">B:55</text>
    <rect x="140" y="92" width="38" height="56" rx="3" fill="#0284c7" fill-opacity=".78"/><text x="159" y="87" text-anchor="middle" font-size="9" font-weight="700" fill="currentColor">40</text>
    <rect x="220" y="78" width="38" height="70" rx="3" fill="#0284c7" fill-opacity=".78"/><text x="239" y="93" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">50</text>
    <rect x="300" y="106" width="38" height="42" rx="3" fill="#0284c7" fill-opacity=".78"/><text x="319" y="101" text-anchor="middle" font-size="9" font-weight="700" fill="currentColor">30</text>
    <rect x="380" y="43" width="38" height="105" rx="3" fill="#0284c7" fill-opacity=".78"/><text x="399" y="37" text-anchor="middle" font-size="9" font-weight="700" fill="currentColor">75</text>
    <polyline fill="none" stroke="#dc2626" stroke-width="2.2" points="79,71 159,71 239,71 319,113 399,120"/>
    <circle cx="79" cy="71" r="3.6" fill="#dc2626"/><text x="79" y="85" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">O:55</text>
    <circle cx="159" cy="71" r="3.6" fill="#dc2626"/><text x="159" y="63" text-anchor="middle" font-size="9" font-weight="700" fill="#dc2626">55</text>
    <circle cx="239" cy="71" r="3.6" fill="#dc2626"/><text x="239" y="63" text-anchor="middle" font-size="9" font-weight="700" fill="#dc2626">55</text>
    <circle cx="319" cy="113" r="3.6" fill="#dc2626"/><text x="319" y="127" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">25</text>
    <circle cx="399" cy="120" r="3.6" fill="#dc2626"/><text x="399" y="135" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">20</text>
    <text x="79" y="164" text-anchor="middle" font-size="10" fill="currentColor">2019</text><text x="159" y="164" text-anchor="middle" font-size="10" fill="currentColor">2020</text><text x="239" y="164" text-anchor="middle" font-size="10" fill="currentColor">2021</text><text x="319" y="164" text-anchor="middle" font-size="10" fill="currentColor">2022</text><text x="399" y="164" text-anchor="middle" font-size="10" fill="currentColor">2023</text>
    <rect x="150" y="180" width="12" height="9" rx="2" fill="#0284c7" fill-opacity=".78"/><text x="167" y="188" font-size="10" fill="currentColor">Branches</text>
    <line x1="238" y1="184" x2="256" y2="184" stroke="#dc2626" stroke-width="2.2"/><text x="261" y="188" font-size="10" fill="currentColor">Online</text>
  </svg></div>`;

  const PIE_SVG = `<div class="table-wrap"><svg viewBox="0 0 420 190" role="img" aria-label="Variable pie chart example" style="width:100%;max-width:420px;height:auto;display:block;margin:auto;font-family:inherit;">
    <text x="210" y="16" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">Worked Example: Variable Pie (Total = 1,000)</text>
    <path d="M 110 104 L 110 34 A 70 70 0 0 1 176.57 125.63 Z" fill="#0284c7" stroke="var(--card,#fff)" stroke-width="1.5"/>
    <path d="M 110 104 L 176.57 125.63 A 70 70 0 0 1 110 174 Z" fill="#ea580c" stroke="var(--card,#fff)" stroke-width="1.5"/>
    <path d="M 110 104 L 110 174 A 70 70 0 0 1 68.86 160.63 Z" fill="#64748b" stroke="var(--card,#fff)" stroke-width="1.5"/>
    <path d="M 110 104 L 68.86 160.63 A 70 70 0 0 1 40 104 Z" fill="#f59e0b" stroke="var(--card,#fff)" stroke-width="1.5"/>
    <path d="M 110 104 L 40 104 A 70 70 0 0 1 110 34 Z" fill="#16a34a" stroke="var(--card,#fff)" stroke-width="1.5"/>
    <text x="148" y="88" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fff">x+20%</text>
    <text x="137" y="142" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fff">2x%</text>
    <text x="92" y="148" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fff">x%</text>
    <text x="68" y="128" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">x+5%</text>
    <text x="76" y="74" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fff">90°</text>
    <rect x="218" y="54" width="11" height="11" rx="2" fill="#0284c7"/><text x="234" y="64" font-size="11" fill="currentColor">Mon: (x+20)% = <strong>300</strong></text>
    <rect x="218" y="78" width="11" height="11" rx="2" fill="#ea580c"/><text x="234" y="88" font-size="11" fill="currentColor">Tue: 2x% = <strong>200</strong></text>
    <rect x="218" y="102" width="11" height="11" rx="2" fill="#64748b"/><text x="234" y="112" font-size="11" fill="currentColor">Wed: x% = <strong>100</strong></text>
    <rect x="218" y="126" width="11" height="11" rx="2" fill="#f59e0b"/><text x="234" y="136" font-size="11" fill="currentColor">Thu: (x+5)% = <strong>150</strong></text>
    <rect x="218" y="150" width="11" height="11" rx="2" fill="#16a34a"/><text x="234" y="160" font-size="11" fill="currentColor">Fri: 90° = 25% = <strong>250</strong></text>
  </svg></div>`;

  const RADAR_SVG = `<div class="table-wrap"><svg viewBox="0 0 360 190" role="img" aria-label="Sample 5-spoke radar chart" style="width:100%;max-width:360px;height:auto;display:block;margin:auto;font-family:inherit;">
    <polygon points="180,32 239,75 216,144 144,144 121,75" fill="none" stroke="currentColor" stroke-opacity="0.18"/>
    <polygon points="180,52 219,81 204,127 156,127 141,81" fill="none" stroke="currentColor" stroke-opacity="0.18"/>
    <polygon points="180,72 200,87 192,110 168,110 160,87" fill="none" stroke="currentColor" stroke-opacity="0.18"/>
    <line x1="180" y1="92" x2="180" y2="32" stroke="currentColor" stroke-opacity="0.25"/>
    <line x1="180" y1="92" x2="239" y2="75" stroke="currentColor" stroke-opacity="0.25"/>
    <line x1="180" y1="92" x2="216" y2="144" stroke="currentColor" stroke-opacity="0.25"/>
    <line x1="180" y1="92" x2="144" y2="144" stroke="currentColor" stroke-opacity="0.25"/>
    <line x1="180" y1="92" x2="121" y2="75" stroke="currentColor" stroke-opacity="0.25"/>
    <polygon points="180,32 229,76 204,127 156,127 141,81" fill="#0284c7" fill-opacity="0.22" stroke="#0284c7" stroke-width="2"/>
    <circle cx="180" cy="32" r="3.5" fill="#0284c7"/><circle cx="229" cy="76" r="3.5" fill="#0284c7"/><circle cx="204" cy="127" r="3.5" fill="#0284c7"/><circle cx="156" cy="127" r="3.5" fill="#0284c7"/><circle cx="141" cy="81" r="3.5" fill="#0284c7"/>
    <text x="180" y="23" text-anchor="middle" font-size="10" font-weight="600" fill="currentColor">A (60)</text>
    <text x="247" y="77" font-size="10" font-weight="600" fill="currentColor">B (50)</text>
    <text x="220" y="158" text-anchor="middle" font-size="10" font-weight="600" fill="currentColor">C (40)</text>
    <text x="140" y="158" text-anchor="middle" font-size="10" font-weight="600" fill="currentColor">D (40)</text>
    <text x="113" y="77" text-anchor="end" font-size="10" font-weight="600" fill="currentColor">E (40)</text>
    <text x="180" y="180" text-anchor="middle" font-size="10" fill="currentColor" fill-opacity=".75">Rings: 20, 40, 60 (inner → outer) · Origin = 0</text>
  </svg></div>`;

  const WORKED = {
    1: [
      "<strong>Worked Walkthrough — Missing College Table (Mains Archetype):</strong>",
      `<div class="table-wrap"><table class="di-tbl"><thead><tr><th>College</th><th>Total</th><th>% in X</th><th>Count in Y</th></tr></thead><tbody>
        <tr><td><strong>P</strong></td><td>968</td><td>50%</td><td>?</td></tr>
        <tr><td><strong>R</strong></td><td><strong>?</strong></td><td><strong>44%</strong></td><td><strong>504</strong></td></tr>
        <tr><td><strong>S</strong></td><td>900</td><td>8 &lt; X &lt; 30</td><td>?</td></tr>
      </tbody></table></div>`,
      `<div class="di-walk">
        <p><strong>Step 1 (Spot the anchor row):</strong> Only Row <strong>R</strong> has both a percentage (44%) and an absolute count (504).</p>
        <p><strong>Step 2 (Use complement%):</strong> Stream Y = 100% − 44% = <strong>56%</strong>. So 56% = 504 ⇒ 1% = 9 ⇒ Total R = <strong>900</strong>, X<sub>R</sub> = 44 × 9 = <strong>396</strong>.</p>
        <p><strong>Step 3 (Filter trap in S):</strong> “Odd-position multiple of 8 between 8 and 30” → 8 (1st), 16 (2nd), <strong>24</strong> (3rd) ⇒ Y<sub>S</sub> = 76% of 900 = <strong>684</strong>.</p>
      </div>`
    ],
    2: [
      "<strong>Worked Walkthrough — Dual-Line Trend (PET Archetype):</strong>",
      LINE_SVG,
      `<div class="di-walk">
        <p><strong>Step 1 (Pair-add totals):</strong> A = (45 + 55?) No — A = 45 + 50 + 30 + 30 + 30 = <strong>185</strong>; B = (45 + 55) + (40 + 35 + 45) = <strong>220</strong>.</p>
        <p><strong>Step 2 (Ratio without stress):</strong> 185 : 220 → divide by 5 → <strong>37 : 44</strong>.</p>
        <p><strong>Step 3 (% change trap):</strong> A from 2019 (45) to 2023 (30) = (30 − 45) / 45 = −1/3 = <strong>−33.3%</strong> (always divide by 2019!). Notice the truncated Y-axis makes the drop look sharper than 33%.</p>
      </div>`
    ],
    3: [
      "<strong>Worked Walkthrough — Combo Bar + Line (PET Archetype):</strong>",
      COMBO_SVG,
      `<div class="di-walk">
        <p><strong>Step 1 (Tag peaks &amp; troughs separately):</strong> Branch peak = <strong>75</strong> (2023); Online trough = <strong>20</strong> (2023) ⇒ spread = <strong>55</strong>.</p>
        <p><strong>Step 2 (Total Online):</strong> 55 × 3 + 25 + 20 = 165 + 45 = <strong>210</strong>.</p>
        <p><strong>Step 3 (Benchmark %):</strong> 2023 Branch as % of Total Online = 75 / 210 → 33.3% = 70; remainder 5 ≈ 2.4% ⇒ <strong>35.7%</strong>.</p>
      </div>`
    ],
    4: [
      "<strong>Worked Walkthrough — Variable Degree + % Pie (Mains Archetype):</strong>",
      PIE_SVG,
      `<div class="di-walk">
        <p><strong>Step 1 (Convert angle first):</strong> Fri = 90° = 90/360 = <strong>25%</strong>.</p>
        <p><strong>Step 2 (Solve x in 1 line):</strong> (x + 20) + 2x + x + (x + 5) + 25 = 100 ⇒ 5x = 50 ⇒ <strong>x = 10</strong>.</p>
        <p><strong>Step 3 (Scale once):</strong> With Total = 1,000, every <strong>1% = 10 people</strong> — write Mon 300, Tue 200, Wed 100, Thu 150, Fri 250 instantly on your scratch pad.</p>
      </div>`
    ],
    5: [
      "<strong>Worked Walkthrough — Multiplex Bulk Discount Caselet (PET Archetype):</strong>",
      `<div class="table-wrap"><table class="di-tbl"><thead><tr><th>Bundle Size</th><th>Discount</th><th>Unit Rate (MRP Rs. 250)</th><th>Bundle Cost</th></tr></thead><tbody>
        <tr><td>1 (extra)</td><td>0%</td><td><strong>Rs. 250</strong></td><td>Rs. 250</td></tr>
        <tr><td>12 tickets</td><td>10%</td><td><strong>Rs. 225</strong></td><td>Rs. 2,700</td></tr>
        <tr><td>24 tickets</td><td>20%</td><td><strong>Rs. 200</strong></td><td>Rs. 4,800</td></tr>
        <tr><td>36 tickets</td><td>25%</td><td><strong>Rs. 187.5</strong></td><td>Rs. 6,750</td></tr>
      </tbody></table></div>`,
      `<div class="di-walk">
        <p><strong>For 30 tickets:</strong> Split 24 + 6×1 = 4,800 + 1,500 = <strong>Rs. 6,300</strong> ⇒ avg = <strong>Rs. 210.0</strong> (beats 2×12 + 6×1 = Rs. 6,900).</p>
        <p><strong>For 44 tickets:</strong> Split 36 + 8×1 = 6,750 + 2,000 = <strong>Rs. 8,750</strong> ⇒ avg = <strong>Rs. 198.9</strong> (beats 24 + 12 + 8×1 = Rs. 9,500).</p>
        <p><strong>Trap to remember:</strong> On <em>48</em> tickets with Rs. 200 MRP, <strong>36 + 12 beats 2×24</strong> — always test the top 2 candidate splits!</p>
      </div>`
    ],
    6: [
      "<strong>Worked Walkthrough — Reading a 5-Spoke Radar Chart:</strong>",
      RADAR_SVG,
      `<div class="di-walk">
        <p><strong>Step 1 (Check ring step):</strong> Center = 0, Ring 1 = 20, Ring 2 = 40, Ring 3 = 60.</p>
        <p><strong>Step 2 (Read spokes clockwise):</strong> A = 60, B = 50, C = 40, D = 40, E = 40.</p>
        <p><strong>Step 3 (Fast average):</strong> Sum = 230 ⇒ Avg = 230 ÷ 5 = <strong>46</strong>.</p>
      </div>`
    ]
  };

  function makeSession(id, title, summary, ruleId) {
    const r = byId[ruleId];
    const qs = (window.DI_QUESTIONS || []).filter(q => q.topic === r.title);
    const drillLink = `../../mock-tests/topic-drill.html?pillar=quants&topic=${r.drillSlug}`;
    const steps = [
      {
        kind: "story",
        heading: title,
        text: [
          ...WORKED[ruleId],
          `<a href="${drillLink}" style="color:var(--accent);font-weight:600;text-decoration:underline;">Practice ${r.drillCount} real ${r.title.split(" ")[0]} PYQs in Mock Portal →</a>`
        ],
        tip: r.trick
      },
      { kind: "cards", heading: "Shortcuts & rules", items: r.formulas, tip: r.trick }
    ];
    qs.forEach((q, i) => steps.push({ kind: "quiz", qid: q.id, label: `${q.examTag} · ${i + 1} of ${qs.length}` }));
    return { id, title, summary, steps };
  }

  return {
    intro: [{
      id: "start",
      title: "Start here",
      sections: [
        ["Why worked DI lessons", "Every lesson uses one crisp offline SVG chart or table pulled from real SBI PO PET and SBI Clerk Mains archetypes — teaching <em>what to look at first</em>, not just giving answers."],
        ["Zero duplication", "All <strong>396 unique DI PYQs</strong> stay once inside the Mock Portal. Each lesson links straight to its filtered Topic Drill."],
        ["Active recall", "Tap <strong>Test recall (blur)</strong> inside Shortcuts &amp; Rules to hide every formula before revealing."]
      ]
    }],
    chapters: [
      ["Tables & Charts", 1, 4],
      ["Caselets & Visual Plots", 5, 6]
    ],
    sessions: [
      makeSession(1, "Tables & Missing Tables", "Anchor-row method, complement%, and cross-multiply ratio checks.", 1),
      makeSession(2, "Line Graphs & Growth Trends", "Pair-add totals, base-year traps, and truncated-axis awareness.", 2),
      makeSession(3, "Bar Graphs & Combo Charts", "Benchmark % decomposition and anti-overlap series reading.", 3),
      makeSession(4, "Pie Charts (Degrees & Variables)", "1% = 3.6°, variable 100%-sum equations, and ratio shortcuts.", 4),
      makeSession(5, "Caselets & Bulk-Bundle Pricing", "Unit-rate precomputation and testing competing discount splits.", 5),
      makeSession(6, "Radar & Scatter Charts", "Ring-step counting and y = x diagonal classification.", 6)
    ]
  };
})();
