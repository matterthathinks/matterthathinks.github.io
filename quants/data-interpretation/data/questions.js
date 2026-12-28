// Data Interpretation — 12 compact concept-check MCQs (2 per lesson; NOT duplicated from Mock Portal PYQs)
window.DI_QUESTIONS = [
  // Lesson 1: Tables & Missing Tables
  {
    id: "di-l1-q1",
    topic: "Tables & Missing Tables",
    examTag: "Concept Check · 1",
    type: "mcq",
    prompt: "In a missing table row, Branch K has <strong>56%</strong> of staff in Operations and <strong>264</strong> staff in Support (the only other department). What is Branch K’s total staff?",
    options: ["520", "600", "580", "640"],
    answer: 1,
    explanation: "Complement% = 100% − 56% = 44%. Since 44% = 264 ⇒ 1% = 6 ⇒ Total = <strong>600</strong>.",
    hook: "Always use the complement% (100 − 56 = 44) immediately to turn a missing row into a 2-second division."
  },
  {
    id: "di-l1-q2",
    topic: "Tables & Missing Tables",
    examTag: "Concept Check · 2",
    type: "mcq",
    prompt: "A bank’s NPA ratio rises from <strong>4%</strong> in FY24 to <strong>5%</strong> in FY25. What is the <em>relative percentage increase</em> in the NPA ratio?",
    options: ["1%", "20%", "25%", "1.25%"],
    answer: 2,
    explanation: "It rises by <strong>1 percentage point</strong>, which relative to the old 4% base is (5 − 4) / 4 × 100 = <strong>25%</strong>.",
    hook: "Classic trap: percentage POINTS (+1 pp) ≠ relative PERCENT increase (+25%)."
  },
  // Lesson 2: Line Graphs & Growth Trends
  {
    id: "di-l2-q1",
    topic: "Line Graphs & Growth Trends",
    examTag: "Concept Check · 1",
    type: "mcq",
    prompt: "A firm’s sales move from <strong>60</strong> in 2021 to <strong>40</strong> in 2025. What is the percentage change over 2021–2025?",
    options: ["−20%", "−33.3%", "−50%", "−25%"],
    answer: 1,
    explanation: "(40 − 60) / 60 × 100 = −20/60 × 100 = <strong>−33.3%</strong>. (Divide by the <em>starting</em> value 60, never 40.)",
    hook: "Base year = ‘from’ year (2021)."
  },
  {
    id: "di-l2-q2",
    topic: "Line Graphs & Growth Trends",
    examTag: "Concept Check · 2",
    type: "mcq",
    prompt: "If a line graph tracks annual revenue across <strong>2020, 2021, 2022, 2023, 2024</strong>, how many compounding intervals (<em>n</em>) do you use for CAGR?",
    options: ["5", "4", "3", "6"],
    answer: 1,
    explanation: "Count the <strong>gaps</strong> between points: 2020→21, 21→22, 22→23, 23→24 ⇒ <strong>n = 4</strong> (last year − first year).",
    hook: "Fence-post rule: 5 data points = 4 growth intervals."
  },
  // Lesson 3: Bar Graphs & Combo Charts
  {
    id: "di-l3-q1",
    topic: "Bar Graphs & Combo (Bar + Line) Charts",
    examTag: "Concept Check · 1",
    type: "mcq",
    prompt: "Six-month sales total <strong>400</strong> units; June accounts for <strong>92</strong> units. Using benchmark decomposition, June’s share is:",
    options: ["21.5%", "22.0%", "23.0%", "24.5%"],
    answer: 2,
    explanation: "20% of 400 = 80; remainder = 12 = 3 × 4 (1% = 4) ⇒ 20% + 3% = <strong>23.0%</strong>.",
    hook: "Build 92 mentally from 10% = 40 and 1% = 4."
  },
  {
    id: "di-l3-q2",
    topic: "Bar Graphs & Combo (Bar + Line) Charts",
    examTag: "Concept Check · 2",
    type: "mcq",
    prompt: "In a combo chart: Branch peak = <strong>80</strong>, Branch trough = <strong>30</strong>, Online peak = <strong>65</strong>, Online trough = <strong>25</strong>. Difference between <em>highest Branch</em> and <em>lowest Online</em>?",
    options: ["50", "55", "40", "35"],
    answer: 1,
    explanation: "Max Branch (80) − Min Online (25) = <strong>55</strong>. (Don’t accidentally grab Branch’s trough 30!)",
    hook: "Tag each series label (‘B_max’, ‘O_min’) before subtracting."
  },
  // Lesson 4: Pie Charts
  {
    id: "di-l4-q1",
    topic: "Pie Charts (Degrees, % & Variables)",
    examTag: "Concept Check · 1",
    type: "mcq",
    prompt: "In a pie chart of Rs. 960 lakh expenses, Rent is <strong>10%</strong> and Utilities is <strong>25%</strong>. What is the ratio of Utilities to Rent?",
    options: ["2 : 5", "5 : 2", "3 : 1", "5 : 3"],
    answer: 1,
    explanation: "Skip Rs. 960 lakh entirely! 25% : 10% = <strong>5 : 2</strong>.",
    hook: "Inside one pie, any ratio of amounts = ratio of percentages or degrees."
  },
  {
    id: "di-l4-q2",
    topic: "Pie Charts (Degrees, % & Variables)",
    examTag: "Concept Check · 2",
    type: "mcq",
    prompt: "A pie chart splits 100% into <strong>(x+15)%</strong>, <strong>2x%</strong>, <strong>x%</strong>, <strong>(x+10)%</strong>, and a <strong>90°</strong> sector. What is <strong>x</strong>?",
    options: ["10", "12", "15", "8"],
    answer: 0,
    explanation: "90° = 25%. Sum = 100% ⇒ 5x + 25 + 25 = 100 ⇒ 5x = 50 ⇒ <strong>x = 10</strong>.",
    hook: "Convert 90° → 25% (or 72° → 20%) at line 1."
  },
  // Lesson 5: Caselets & Bulk-Bundle Pricing
  {
    id: "di-l5-q1",
    topic: "Caselets & Tiered Bulk-Bundle Pricing",
    examTag: "Concept Check · 1",
    type: "mcq",
    prompt: "Tickets cost Rs. <strong>200</strong> each. Discounts: <strong>10%</strong> for a pack of 12, <strong>20%</strong> for 24, <strong>25%</strong> for 36; extras at full price. Minimum total cost for <strong>30</strong> tickets?",
    options: ["Rs. 5,040", "Rs. 5,160", "Rs. 5,280", "Rs. 5,400"],
    answer: 0,
    explanation: "Compare splits:<br>• <strong>24 + 6×1</strong>: 24×160 + 6×200 = 3,840 + 1,200 = <strong>Rs. 5,040</strong> (avg Rs. 168)<br>• 2×12 + 6×1: 24×180 + 6×200 = 4,320 + 1,200 = Rs. 5,520.",
    hook: "Compute unit rates once: 1→200, 12→180, 24→160, 36→150."
  },
  {
    id: "di-l5-q2",
    topic: "Caselets & Tiered Bulk-Bundle Pricing",
    examTag: "Concept Check · 2",
    type: "mcq",
    prompt: "Using the same ticket tiers (MRP Rs. 200), what is the minimum cost to buy <strong>48</strong> tickets?",
    options: ["Rs. 7,680", "Rs. 7,560", "Rs. 7,800", "Rs. 7,200"],
    answer: 1,
    explanation: "Compare:<br>• <strong>36 + 12</strong>: 36×150 + 12×180 = 5,400 + 2,160 = <strong>Rs. 7,560</strong><br>• 2×24: 48×160 = Rs. 7,680. (36 + 12 beats 2×24 by Rs. 120!)",
    hook: "Always test both ‘largest pack + pack’ and ‘equal medium packs’!"
  },
  // Lesson 6: Radar & Scatter Charts
  {
    id: "di-l6-q1",
    topic: "Radar / Spider & Scatter Charts",
    examTag: "Concept Check · 1",
    type: "mcq",
    prompt: "A 5-spoke radar chart has rings spaced every <strong>20 units</strong> (0 at center). A data point sits halfway between the 2nd and 3rd rings. What is its value?",
    options: ["45", "50", "60", "30"],
    answer: 1,
    explanation: "Ring 2 = 40, Ring 3 = 60 ⇒ midpoint = <strong>50</strong>.",
    hook: "Label ring values along one axis in pencil before reading any vertex."
  },
  {
    id: "di-l6-q2",
    topic: "Radar / Spider & Scatter Charts",
    examTag: "Concept Check · 2",
    type: "mcq",
    prompt: "In a scatter plot of Profit (Y-axis) vs Cost (X-axis), points plotted strictly <strong>above the line y = x</strong> represent products with:",
    options: ["Loss (Profit &lt; Cost)", "Profit &gt; Cost", "Zero profit", "Equal profit and cost"],
    answer: 1,
    explanation: "Anywhere above y = x satisfies <strong>y &gt; x</strong>, meaning Profit exceeds Cost.",
    hook: "Draw or imagine the 45° diagonal y = x to classify all scatter dots in one glance."
  }
];
