// Data Interpretation — 6 worked training modules (pure offline HTML + Unicode + inline SVG)
// Built from banking PET & Mains archetypes without duplicating full Mock Portal PYQs.
window.SITE_RULES = [
  {
    id: 1,
    slug: "tables",
    title: "Tables & Missing Tables",
    drillSlug: "tables",
    drillCount: 148,
    trick: "Never fill the whole missing table before reading all 5 questions! Solve only the anchor row with BOTH a % and an absolute count (e.g., 56% = 504 ⇒ Total = 900). To compare two fractions a/b vs c/d without dividing, cross-multiply: ad vs bc.",
    formulas: [
      { label: "Percentage change (base = OLD value)", html: "% Change = <span class=\"frac\"><span>New − Old</span><span>Old</span></span> × 100" },
      { label: "Percentage points vs % change", html: "20% → 25% is <strong>+5 pct points</strong>, NOT +5% (it is <strong>+25%</strong> relative!)" },
      { label: "Missing-table anchor rule", html: "Complement % = 100% − Given % &nbsp;⇒&nbsp; Total = <span class=\"frac\"><span>Absolute Count</span><span>Complement %</span></span> × 100" },
      { label: "Fast fraction comparison (no division)", html: "Compare <span class=\"frac\"><span>a</span><span>b</span></span> vs <span class=\"frac\"><span>c</span><span>d</span></span> by checking <strong>a × d</strong> vs <strong>c × b</strong>" }
    ]
  },
  {
    id: 2,
    slug: "line-graphs",
    title: "Line Graphs & Growth Trends",
    drillSlug: "bar-line-pie",
    drillCount: 196,
    trick: "For multi-year totals, pair numbers to hit round hundreds first (45 + 55 = 100, 30 + 30 + 30 = 90). Check the Y-axis origin — truncated axes (starting at 25 instead of 0) visually exaggerate drops and rises!",
    formulas: [
      { label: "Quick ratio reduction", html: "Find common factor 5 or 10 first: 185 : 220 = <strong>37 : 44</strong>" },
      { label: "Multi-year average shortcut (assumed mean)", html: "Avg = A<sub>0</sub> + <span class=\"frac\"><span>∑(x<sub>i</sub> − A<sub>0</sub>)</span><span>n</span></span>" },
      { label: "CAGR / steady annual growth check", html: "Final = Initial × (1 + <span class=\"frac\"><span>r</span><span>100</span></span>)<sup>n</sup>&emsp;(n = number of gaps, NOT points!)" }
    ]
  },
  {
    id: 3,
    slug: "bar-combo",
    title: "Bar Graphs & Combo (Bar + Line) Charts",
    drillSlug: "bar-line-pie",
    drillCount: 196,
    trick: "Use benchmark percentages instead of long division: split numerator into 10%, 25%, 50%, 1% of the denominator. For overlapping Bar + Line charts, always double-check which legend symbol belongs to the bar vs the line before pulling a value.",
    formulas: [
      { label: "Benchmark % decomposition", html: "e.g., <span class=\"frac\"><span>90</span><span>325</span></span> → 25% = 81.25; remainder 8.75 ≈ 2.7% → <strong>27.7%</strong>" },
      { label: "Combined two-series total", html: "Sum(Bar) + Sum(Line) = ∑(Bar<sub>i</sub> + Line<sub>i</sub>)&emsp;(pick whichever adds cleaner!)" },
      { label: "Max−Min spread across different series", html: "Read <strong>Series A peak</strong> vs <strong>Series B trough</strong> separately — don’t take both from one series" }
    ]
  },
  {
    id: 4,
    slug: "pie-charts",
    title: "Pie Charts (Degrees, % & Variables)",
    drillSlug: "bar-line-pie",
    drillCount: 196,
    trick: "If a question asks for a RATIO or PERCENTAGE from a single pie chart, ignore the total Rs./count completely! Only multiply by the total when the answer asks for an absolute rupee or unit value.",
    formulas: [
      { label: "Degree ↔ Percentage master conversion", html: "1% = <strong>3.6°</strong> &emsp;|&emsp; 10% = 36° &emsp;|&emsp; 20% = 72° &emsp;|&emsp; 25% = 90° &emsp;|&emsp; 33⅓% = 120°" },
      { label: "Variable pie equation", html: "∑(sector expressions) = <strong>100%</strong>&emsp;(or <strong>360°</strong> for degree pies)" },
      { label: "Excluding one sector (remaining share)", html: "Remaining = (100% − Excluded%) × Total&emsp;(faster than Total − Excluded!)" }
    ]
  },
  {
    id: 5,
    slug: "caselet-pricing",
    title: "Caselets & Tiered Bulk-Bundle Pricing",
    drillSlug: "caselet-di",
    drillCount: 41,
    trick: "In bulk-discount caselets, never blindly grab the largest bundle without checking unit cost per ticket and remainder penalty! Pre-compute the effective price per ticket for every tier once (t = 0), then test candidate splits in seconds.",
    formulas: [
      { label: "Effective bundle rate per unit", html: "Unit Rate = MRP × (1 − <span class=\"frac\"><span>Discount%</span><span>100</span></span>)" },
      { label: "Minimum total cost for N units", html: "Min Cost = min[∑(bundle costs) + remainder × MRP]" },
      { label: "Minimum average price per unit", html: "Min Avg = <span class=\"frac\"><span>Min Cost</span><span>N</span></span>&emsp;(compare all valid bundle combinations!)" }
    ]
  },
  {
    id: 6,
    slug: "radar-scatter",
    title: "Radar / Spider & Scatter Charts",
    drillSlug: "charts-scatter",
    drillCount: 11,
    trick: "On spider/radar charts, count grid rings OUTWARD from the origin (origin = 0, first ring = step 1) and verify axis scaling — two spokes rarely share different scales, so spot the polygon corners by colour/marker shape first.",
    formulas: [
      { label: "Polygon area / quick total across k spokes", html: "Total = ∑ spoke values&emsp;|&emsp;Avg = <span class=\"frac\"><span>Total</span><span>k</span></span>" },
      { label: "Scatter plot correlation check", html: "Above line <strong>y = x</strong> ⇒ Y &gt; X &emsp;|&emsp;Below line <strong>y = x</strong> ⇒ Y &lt; X" }
    ]
  }
];
