// Arithmetic — 9 topics, 59 formulas (pure offline semantic HTML + Unicode)
window.SITE_RULES = [
  {
    id: 1, slug: "simplification", title: "Simplification — Core Identities",
    trick: "Spot (a+b)<sup>2</sup> − (a−b)<sup>2</sup> = 4ab instantly — examiners hide this to force long multiplication. Also memorise a<sup>3</sup> ± b<sup>3</sup> factorisations cold; they show up inside “simplify the fraction” questions constantly.",
    formulas: [
      { label: "Square of a sum", html: "(a + b)<sup>2</sup> = a<sup>2</sup> + b<sup>2</sup> + 2ab" },
      { label: "Square of a difference", html: "(a − b)<sup>2</sup> = a<sup>2</sup> + b<sup>2</sup> − 2ab" },
      { label: "Sum of squares from (a+b), (a−b)", html: "(a + b)<sup>2</sup> = (a − b)<sup>2</sup> + 4ab" },
      { label: "Difference of squares", html: "a<sup>2</sup> − b<sup>2</sup> = (a − b)(a + b)" },
      { label: "Sum of cubes", html: "a<sup>3</sup> + b<sup>3</sup> = (a + b)(a<sup>2</sup> − ab + b<sup>2</sup>)" },
      { label: "Difference of cubes", html: "a<sup>3</sup> − b<sup>3</sup> = (a − b)(a<sup>2</sup> + ab + b<sup>2</sup>)" },
      { label: "Sum of two squares (identity form)", html: "a<sup>2</sup> + b<sup>2</sup> = <span class=\"frac\"><span>1</span><span>2</span></span>[(a + b)<sup>2</sup> + (a − b)<sup>2</sup>]" },
      { label: "Sum of first n natural numbers", html: "1 + 2 + … + n = <span class=\"frac\"><span>n(n + 1)</span><span>2</span></span>" },
      { label: "Sum of first n odd numbers", html: "1 + 3 + … + (2n − 1) = n<sup>2</sup>" },
      { label: "Sum of first n even numbers", html: "2 + 4 + … + 2n = n(n + 1)" },
      { label: "Sum of squares of first n numbers", html: "1<sup>2</sup> + 2<sup>2</sup> + … + n<sup>2</sup> = <span class=\"frac\"><span>n(n + 1)(2n + 1)</span><span>6</span></span>" },
      { label: "Sum of cubes of first n numbers", html: "1<sup>3</sup> + 2<sup>3</sup> + … + n<sup>3</sup> = [<span class=\"frac\"><span>n(n + 1)</span><span>2</span></span>]<sup>2</sup>" }
    ]
  },
  {
    id: 2, slug: "percentages", title: "Percentages",
    trick: "Convert every percentage question into a fraction first (12.5% = 1/8, 16.67% = 1/6, 33.33% = 1/3, 37.5% = 3/8) — fraction arithmetic is faster than decimal arithmetic under time pressure.",
    formulas: [
      { label: "Effective % change (two successive changes)", html: "(a + b + <span class=\"frac\"><span>ab</span><span>100</span></span>)%" },
      { label: "‘A is r% more/less than B’ → B vs A", html: "B is <span class=\"frac\"><span>100r</span><span>100 ± r</span></span>% less/more than A" }
    ]
  },
  {
    id: 3, slug: "interest", title: "Simple & Compound Interest",
    trick: "For CI over 2–3 years, don’t expand the binomial — use the CI − SI shortcut formulas directly. For ‘amounts to X times in T years’ questions, decide SI vs CI first: SI scales linearly with time, CI does not.",
    formulas: [
      { label: "Simple Interest", html: "SI = <span class=\"frac\"><span>P × r × n</span><span>100</span></span>" },
      { label: "Amount at Compound Interest", html: "A = P(1 + <span class=\"frac\"><span>r</span><span>100</span></span>)<sup>n</sup>" },
      { label: "Amount — Principal relation", html: "A = P + I" },
      { label: "Population growth (same form as CI)", html: "P′ = P(1 + <span class=\"frac\"><span>r</span><span>100</span></span>)<sup>n</sup>" },
      { label: "CI − SI for 2 years", html: "(CI)<sub>2</sub> − (SI)<sub>2</sub> = Pa<sup>2</sup>,&emsp;a = <span class=\"frac\"><span>r</span><span>100</span></span>" },
      { label: "CI − SI for 3 years", html: "(CI)<sub>3</sub> − (SI)<sub>3</sub> = Pa<sup>2</sup>(a + 3)" },
      { label: "Time to become Y times at SI (X times in T yrs)", html: "Years = (<span class=\"frac\"><span>Y − 1</span><span>X − 1</span></span>) × T" },
      { label: "Time to become Y times at CI (X times in T yrs)", html: "Years = T × n,&emsp;where X<sup>n</sup> = Y" }
    ]
  },
  {
    id: 4, slug: "profit-loss", title: "Profit, Loss & Discount",
    trick: "‘Same SP, one at +X% one at −X%’ is always a net loss of X<sup>2</sup>/100 percent — never a wash. Keep CP as the base for profit% and MP as the base for discount% — mixing the two bases is the #1 error here.",
    formulas: [
      { label: "Profit percentage", html: "Profit% = <span class=\"frac\"><span>Profit</span><span>CP</span></span> × 100" },
      { label: "Selling price from profit%", html: "SP = CP(1 + <span class=\"frac\"><span>P</span><span>100</span></span>)" },
      { label: "Discount", html: "Discount = MP − SP" },
      { label: "Discount percentage", html: "Discount% = <span class=\"frac\"><span>Discount</span><span>MP</span></span> × 100" },
      { label: "Same SP, +X% and −X% → net loss", html: "Net loss = <span class=\"frac\"><span>X<sup>2</sup></span><span>100</span></span>%" },
      { label: "MP–CP–discount–profit master relation", html: "<span class=\"frac\"><span>MP</span><span>CP</span></span> = <span class=\"frac\"><span>100 + Profit%</span><span>100 − Discount%</span></span>" },
      { label: "Tiered bulk bundle — minimum avg. price", html: "Min Avg = <span class=\"frac\"><span>min(∑ bundle costs) + rem × MRP</span><span>N</span></span>&emsp;(compare all splits: e.g. 30 = 24+6 vs 2×12+6)" }
    ]
  },
  {
    id: 5, slug: "ratio-proportion", title: "Ratio & Proportion",
    trick: "Componendo–Dividendo saves a full page of algebra on ‘find x given a ratio equation’ questions — recognise the a/b = c/d pattern immediately and jump straight to (a+b)/(a−b) = (c+d)/(c−d).",
    formulas: [
      { label: "Basic proportion", html: "a : b :: c : d &nbsp;⇒&nbsp; ad = bc" },
      { label: "a &lt; b, adding a positive x", html: "<span class=\"frac\"><span>a</span><span>b</span></span> &lt; <span class=\"frac\"><span>a + x</span><span>b + x</span></span>&emsp;and&emsp;<span class=\"frac\"><span>a</span><span>b</span></span> &gt; <span class=\"frac\"><span>a − x</span><span>b − x</span></span>" },
      { label: "a &gt; b, adding a positive x", html: "<span class=\"frac\"><span>a</span><span>b</span></span> &gt; <span class=\"frac\"><span>a + x</span><span>b + x</span></span>&emsp;and&emsp;<span class=\"frac\"><span>a</span><span>b</span></span> &lt; <span class=\"frac\"><span>a − x</span><span>b − x</span></span>" },
      { label: "Componendo Law", html: "<span class=\"frac\"><span>a</span><span>b</span></span> = <span class=\"frac\"><span>c</span><span>d</span></span> &nbsp;⇒&nbsp; <span class=\"frac\"><span>a + b</span><span>b</span></span> = <span class=\"frac\"><span>c + d</span><span>d</span></span>" },
      { label: "Dividendo Law", html: "<span class=\"frac\"><span>a − b</span><span>b</span></span> = <span class=\"frac\"><span>c − d</span><span>d</span></span>" },
      { label: "Componendo & Dividendo", html: "<span class=\"frac\"><span>a + b</span><span>a − b</span></span> = <span class=\"frac\"><span>c + d</span><span>c − d</span></span>" },
      { label: "Equal ratios, general form", html: "<span class=\"frac\"><span>a ± c</span><span>b ± d</span></span> = <span class=\"frac\"><span>a</span><span>b</span></span>&emsp;(when <span class=\"frac\"><span>a</span><span>b</span></span> = <span class=\"frac\"><span>c</span><span>d</span></span>)" },
      { label: "Chain of equal ratios = K", html: "<span class=\"frac\"><span>a</span><span>b</span></span> = <span class=\"frac\"><span>c</span><span>d</span></span> = <span class=\"frac\"><span>e</span><span>f</span></span> = K &nbsp;⇒&nbsp; <span class=\"frac\"><span>a + c + e</span><span>b + d + f</span></span> = K" },
      { label: "Weighted chain of ratios", html: "<span class=\"frac\"><span>pa + qc + re</span><span>pb + qd + rf</span></span> = K&emsp;(p, q, r not all 0)" }
    ]
  },
  {
    id: 6, slug: "alligation", title: "Alligation, Mixtures & Means",
    trick: "Draw the alligation cross every time — it turns a two-line weighted average calculation into a single ratio read-off. Remember AM ≥ GM ≥ HM always, with equality only when all values are equal.",
    formulas: [
      { label: "Alligation rule", html: "<span class=\"frac\"><span>w<sub>1</sub></span><span>w<sub>2</sub></span></span> = <span class=\"frac\"><span>x<sub>2</sub> − x</span><span>x − x<sub>1</sub></span></span>" },
      { label: "Arithmetic Mean", html: "AM = <span class=\"frac\"><span>x<sub>1</sub> + x<sub>2</sub> + … + x<sub>n</sub></span><span>n</span></span>" },
      { label: "Geometric Mean", html: "GM = (x<sub>1</sub> x<sub>2</sub> … x<sub>n</sub>)<sup>1/n</sup>" },
      { label: "Harmonic Mean", html: "HM = <span class=\"frac\"><span>n</span><span>1/x<sub>1</sub> + 1/x<sub>2</sub> + … + 1/x<sub>n</sub></span></span>" },
      { label: "Repeated dilution / replacement", html: "K = K<sub>0</sub>(<span class=\"frac\"><span>V − x</span><span>V</span></span>)<sup>n</sup>" }
    ]
  },
  {
    id: 7, slug: "time-speed-distance", title: "Time, Speed & Distance",
    trick: "Constant distance → average speed is the Harmonic Mean of the two speeds; constant time → it’s the Arithmetic Mean. Mixing these up is the single most common TSD error. For boats: add for downstream, subtract for upstream. Two trains cross, then take T<sub>1</sub> and T<sub>2</sub> more hours to reach the far end — speed ratio is √(T<sub>2</sub>/T<sub>1</sub>) directly.",
    formulas: [
      { label: "Unit conversion", html: "1 km/hr = <span class=\"frac\"><span>5</span><span>18</span></span> m/s,&emsp;1 m/s = <span class=\"frac\"><span>18</span><span>5</span></span> km/hr" },
      { label: "Average speed (general)", html: "Avg. Speed = <span class=\"frac\"><span>Total Distance</span><span>Total Time</span></span>" },
      { label: "Average speed, constant distance (HM)", html: "S<sub>avg</sub> = <span class=\"frac\"><span>2S<sub>1</sub>S<sub>2</sub></span><span>S<sub>1</sub> + S<sub>2</sub></span></span>" },
      { label: "Average speed, constant time (AM)", html: "S<sub>avg</sub> = <span class=\"frac\"><span>S<sub>1</sub> + S<sub>2</sub></span><span>2</span></span>" },
      { label: "Boats & streams — downstream / upstream", html: "D = B + R,&emsp;U = B − R" },
      { label: "Boats & streams — solve for B and R", html: "B = <span class=\"frac\"><span>D + U</span><span>2</span></span>,&emsp;R = <span class=\"frac\"><span>D − U</span><span>2</span></span>" },
      { label: "Equal downstream/upstream distance — time ratio", html: "<span class=\"frac\"><span>Time downstream</span><span>Time upstream</span></span> = <span class=\"frac\"><span>Upstream speed</span><span>Downstream speed</span></span>" },
      { label: "Clock — angle between hour & minute hand", html: "θ = |30H − <span class=\"frac\"><span>11</span><span>2</span></span>M|" },
      { label: "Relative speed — opposite directions", html: "S<sub>rel</sub> = S<sub>1</sub> + S<sub>2</sub>" },
      { label: "Relative speed — same direction", html: "S<sub>rel</sub> = |S<sub>1</sub> − S<sub>2</sub>|" },
      { label: "Trains crossing each other", html: "Time = <span class=\"frac\"><span>Sum of lengths</span><span>Relative speed</span></span>" },
      { label: "Crossed-train speed ratio (post-meeting times)", html: "<span class=\"frac\"><span>S<sub>1</sub></span><span>S<sub>2</sub></span></span> = √(<span class=\"frac\"><span>T<sub>2</sub></span><span>T<sub>1</sub></span></span>)" }
    ]
  },
  {
    id: 8, slug: "time-work", title: "Time & Work (incl. Pipes & Cisterns)",
    trick: "Assign 1 unit/day to the least efficient worker and scale everyone else as a multiple of that — turns every ‘who’s twice as efficient’ question into clean integer arithmetic. For pipes, use the flow-rate ratio directly as LCM-style ‘units’ rather than converting to fractions of the tank.",
    formulas: [
      { label: "Work – efficiency – time relation", html: "Total Work = Efficiency × Time" },
      { label: "Combined efficiency of multiple workers", html: "Efficiency<sub>combined</sub> = ∑ Efficiency<sub>i</sub>" },
      { label: "Pipes filling together (rate form)", html: "Time together = <span class=\"frac\"><span>Tank capacity</span><span>sum of individual rates</span></span>" }
    ]
  },
  {
    id: 9, slug: "averages", title: "Averages",
    trick: "When only part of a group gets a change (a raise, a discount), the total change in sum equals (% overall shift) × (total count) — and that must come entirely from the affected subgroup. Solving for the subgroup’s total first is faster than re-deriving every individual average.",
    formulas: [
      { label: "Average", html: "Average = <span class=\"frac\"><span>Sum of values</span><span>Number of values</span></span>" },
      { label: "Change in total from a change in average", html: "Δ(Total) = Δ(Average) × n" }
    ]
  }
];
