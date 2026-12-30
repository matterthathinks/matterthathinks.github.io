// Algebra — 8 topics, 55 formulas (pure offline semantic HTML + Unicode)
window.SITE_RULES = [
  {
    id: 1, slug: "linear-equations", title: "Linear Equations in Two Variables",
    trick: "Compare a/p, b/q, c/r before touching algebra — the ratio pattern tells you instantly whether it’s one line, no solution, or a unique solution, without solving anything.",
    formulas: [
      { label: "System: ax + by = c, px + qy = r", html: "ax + by = c&emsp;&emsp;px + qy = r" },
      { label: "Same line / infinite solutions", html: "<span class=\"frac\"><span>a</span><span>p</span></span> = <span class=\"frac\"><span>b</span><span>q</span></span> = <span class=\"frac\"><span>c</span><span>r</span></span>" },
      { label: "Parallel lines / no solution", html: "<span class=\"frac\"><span>a</span><span>p</span></span> = <span class=\"frac\"><span>b</span><span>q</span></span> ≠ <span class=\"frac\"><span>c</span><span>r</span></span>" },
      { label: "Intersecting lines / unique solution", html: "<span class=\"frac\"><span>a</span><span>p</span></span> ≠ <span class=\"frac\"><span>b</span><span>q</span></span>" }
    ]
  },
  {
    id: 2, slug: "binomial-theorem", title: "Binomial Theorem",
    trick: "The (r+1)th term formula is your entry point for every ‘find the coefficient of x<sup>k</sup>’ question — set the exponent of x equal to k and solve for r first, then plug back in.",
    formulas: [
      { label: "Binomial expansion", html: "(x + y)<sup>n</sup> = K<sub>0</sub>x<sup>n</sup> + K<sub>1</sub>x<sup>n−1</sup>y<sup>1</sup> + K<sub>2</sub>x<sup>n−2</sup>y<sup>2</sup> + … + K<sub>n</sub>x<sup>0</sup>y<sup>n</sup>" },
      { label: "Exponent sum in any term", html: "power of x + power of y = n" },
      { label: "General (r+1)th term", html: "T<sub>r+1</sub> = K<sub>r</sub>x<sup>n−r</sup>y<sup>r</sup>" },
      { label: "Binomial coefficient", html: "K<sub>r</sub> = <sup>n</sup>C<sub>r</sub> = <span class=\"frac\"><span>n!</span><span>r!(n − r)!</span></span>" }
    ]
  },
  {
    id: 3, slug: "quadratic-equations", title: "Quadratic Equations",
    trick: "Almost every CAT quadratic question wants sum/product of roots, not the roots themselves — use −b/a and c/a directly and skip the quadratic formula entirely. For max/min of ax<sup>2</sup> + bx + c, the vertex x = −b/2a is also the average of the two roots. If roots differ by k, square it: (α − β)<sup>2</sup> = (α + β)<sup>2</sup> − 4αβ = k<sup>2</sup>.",
    formulas: [
      { label: "General form", html: "ax<sup>2</sup> + bx + c = 0,&emsp;a ≠ 0" },
      { label: "Roots via quadratic formula", html: "α, β = <span class=\"frac\"><span>−b ± √(b<sup>2</sup> − 4ac)</span><span>2a</span></span>" },
      { label: "Sum of roots", html: "α + β = −<span class=\"frac\"><span>b</span><span>a</span></span>" },
      { label: "Product of roots", html: "αβ = <span class=\"frac\"><span>c</span><span>a</span></span>" },
      { label: "Min value when a &gt; 0", html: "y<sub>min</sub> = <span class=\"frac\"><span>4ac − b<sup>2</sup></span><span>4a</span></span>&emsp;at x = <span class=\"frac\"><span>−b</span><span>2a</span></span> = <span class=\"frac\"><span>α + β</span><span>2</span></span>" },
      { label: "Max value when a &lt; 0", html: "y<sub>max</sub> = <span class=\"frac\"><span>4ac − b<sup>2</sup></span><span>4a</span></span>&emsp;at x = <span class=\"frac\"><span>−b</span><span>2a</span></span> = <span class=\"frac\"><span>α + β</span><span>2</span></span>" },
      { label: "Reconstruct equation from roots", html: "x<sup>2</sup> − (α + β)x + αβ = 0" },
      { label: "Difference of roots", html: "|α − β| = <span class=\"frac\"><span>√(b<sup>2</sup> − 4ac)</span><span>|a|</span></span>" },
      { label: "Real & equal roots condition", html: "D = b<sup>2</sup> − 4ac = 0" }
    ]
  },
  {
    id: 4, slug: "cubic-higher-degree", title: "Cubic & Higher Degree Equations",
    trick: "The sign of each root-sum formula alternates: −, +, − for a cubic’s three symmetric sums. Remainder Theorem (plug in x = a) is almost always faster than long division for ‘is (x − a) a factor’ questions.",
    formulas: [
      { label: "Cubic equation", html: "ax<sup>3</sup> + bx<sup>2</sup> + cx + d = 0" },
      { label: "Sum of roots", html: "α + β + γ = −<span class=\"frac\"><span>b</span><span>a</span></span>" },
      { label: "Sum of products, two at a time", html: "αβ + βγ + γα = <span class=\"frac\"><span>c</span><span>a</span></span>" },
      { label: "Product of roots", html: "αβγ = −<span class=\"frac\"><span>d</span><span>a</span></span>" },
      { label: "n-degree — sum of roots", html: "Sum of roots = −<span class=\"frac\"><span>coeff. of x<sup>n−1</sup></span><span>coeff. of x<sup>n</sup></span></span>" },
      { label: "n-degree — sum taken two at a time", html: "<span class=\"frac\"><span>coeff. of x<sup>n−2</sup></span><span>coeff. of x<sup>n</sup></span></span>" },
      { label: "n-degree — sum taken three at a time", html: "−<span class=\"frac\"><span>coeff. of x<sup>n−3</sup></span><span>coeff. of x<sup>n</sup></span></span>" },
      { label: "n-degree — sum taken r at a time", html: "(−1)<sup>r</sup> <span class=\"frac\"><span>coeff. of x<sup>n−r</sup></span><span>coeff. of x<sup>n</sup></span></span>" },
      { label: "n-degree — product of all roots", html: "(−1)<sup>n</sup> <span class=\"frac\"><span>constant term</span><span>coeff. of x<sup>n</sup></span></span>" },
      { label: "Remainder Theorem", html: "f(x) ÷ (x − a) &nbsp;⇒&nbsp; remainder = f(a)" },
      { label: "Factor Theorem", html: "(x − a) is a factor of f(x) &nbsp;⇔&nbsp; f(a) = 0" }
    ]
  },
  {
    id: 5, slug: "progressions", title: "AP, GP & HP",
    trick: "If a question mixes three numbers in AP, GP and HP, remember (GM)<sup>2</sup> = AM × HM — it often replaces two equations with one. For GP sums, check r &lt; 1 vs r &gt; 1 before picking the formula, and the infinite-sum formula only applies for |r| &lt; 1.",
    formulas: [
      { label: "AP — nth term", html: "T<sub>n</sub> = a + (n − 1)d" },
      { label: "AP — sum of n terms", html: "S<sub>n</sub> = <span class=\"frac\"><span>n</span><span>2</span></span>[2a + (n − 1)d] = (<span class=\"frac\"><span>a + ℓ</span><span>2</span></span>)n" },
      { label: "AP — nth term from sums", html: "T<sub>n</sub> = S<sub>n</sub> − S<sub>n−1</sub>" },
      { label: "GP — nth term", html: "T<sub>n</sub> = ar<sup>n−1</sup>" },
      { label: "GP — sum of n terms, r &lt; 1", html: "S<sub>n</sub> = a · <span class=\"frac\"><span>1 − r<sup>n</sup></span><span>1 − r</span></span>" },
      { label: "GP — sum of n terms, r &gt; 1", html: "S<sub>n</sub> = a · <span class=\"frac\"><span>r<sup>n</sup> − 1</span><span>r − 1</span></span>" },
      { label: "GP — sum to infinity", html: "S<sub>∞</sub> = <span class=\"frac\"><span>a</span><span>1 − r</span></span>&emsp;(|r| &lt; 1)" },
      { label: "HP — nth term", html: "T<sub>n</sub> = <span class=\"frac\"><span>1</span><span>a + (n − 1)d</span></span>" },
      { label: "HM of two numbers", html: "HM = <span class=\"frac\"><span>2ab</span><span>a + b</span></span>" },
      { label: "AM–GM–HM relation", html: "AM ≥ GM ≥ HM,&emsp;(GM)<sup>2</sup> = AM · HM" }
    ]
  },
  {
    id: 6, slug: "logarithms", title: "Logarithms",
    trick: "Change of base is the escape hatch whenever a log question mixes different bases — route everything through a common base and the rest collapses. Base 10 is the default unless stated otherwise.",
    formulas: [
      { label: "Product rule", html: "log<sub>a</sub>(XY) = log<sub>a</sub>X + log<sub>a</sub>Y" },
      { label: "Quotient rule", html: "log<sub>a</sub>(<span class=\"frac\"><span>X</span><span>Y</span></span>) = log<sub>a</sub>X − log<sub>a</sub>Y" },
      { label: "Power rule", html: "log<sub>a</sub>(X<sup>k</sup>) = k log<sub>a</sub>X" },
      { label: "Root inside log base", html: "log<sub>a<sup>k</sup></sub>X = <span class=\"frac\"><span>1</span><span>k</span></span> log<sub>a</sub>X" },
      { label: "kth root of X", html: "log<sub>a</sub>(X<sup>1/k</sup>) = <span class=\"frac\"><span>1</span><span>k</span></span> log<sub>a</sub>X" },
      { label: "Fractional base", html: "log<sub>a<sup>1/k</sup></sub>X = k log<sub>a</sub>X" },
      { label: "log of 1", html: "log<sub>a</sub>1 = 0" },
      { label: "log of base itself", html: "log<sub>a</sub>a = 1" },
      { label: "Reciprocal base-argument swap", html: "log<sub>a</sub>X = <span class=\"frac\"><span>1</span><span>log<sub>X</sub>a</span></span>" },
      { label: "Change of base", html: "log<sub>a</sub>X = <span class=\"frac\"><span>log<sub>b</sub>X</span><span>log<sub>b</sub>a</span></span>" },
      { label: "Exponentiating a log", html: "a<sup>log<sub>a</sub>X</sup> = X" }
    ]
  },
  {
    id: 7, slug: "algebraic-manipulation", title: "Algebraic Manipulation — x + 1/x Family",
    trick: "Every power sum x<sup>n</sup> + 1/x<sup>n</sup> builds from the one below it — never expand from scratch. Get (x + 1/x), square/cube it to reach powers 2 and 3, then multiply pairs of known power-sums to reach higher ones.",
    formulas: [
      { label: "Square identity", html: "(x + <span class=\"frac\"><span>1</span><span>x</span></span>)<sup>2</sup> = x<sup>2</sup> + <span class=\"frac\"><span>1</span><span>x<sup>2</sup></span></span> + 2" },
      { label: "Cube identity", html: "x<sup>3</sup> + <span class=\"frac\"><span>1</span><span>x<sup>3</sup></span></span> = (x + <span class=\"frac\"><span>1</span><span>x</span></span>)<sup>3</sup> − 3(x + <span class=\"frac\"><span>1</span><span>x</span></span>)" },
      { label: "Fourth power from the square", html: "x<sup>4</sup> + <span class=\"frac\"><span>1</span><span>x<sup>4</sup></span></span> = (x<sup>2</sup> + <span class=\"frac\"><span>1</span><span>x<sup>2</sup></span></span>)<sup>2</sup> − 2" },
      { label: "Combining power-sums (to reach 7th)", html: "x<sup>7</sup> + <span class=\"frac\"><span>1</span><span>x<sup>7</sup></span></span> = (x<sup>3</sup> + <span class=\"frac\"><span>1</span><span>x<sup>3</sup></span></span>)(x<sup>4</sup> + <span class=\"frac\"><span>1</span><span>x<sup>4</sup></span></span>) − (x + <span class=\"frac\"><span>1</span><span>x</span></span>)" }
    ]
  },
  {
    id: 8, slug: "functions-inequalities", title: "Functions, Domain/Range & Inequalities",
    trick: "For range-of-a-rational-function questions, set y = f(x), cross-multiply into a quadratic in x, and demand discriminant ≥ 0 — this converts almost any range question into a simple quadratic inequality in y. For integer-count inequality questions, fix the smaller variable and count the window for the other one.",
    formulas: [
      { label: "Range of a rational function via discriminant", html: "y = f(x) &nbsp;⇒&nbsp; quadratic in x,&emsp;D ≥ 0" },
      { label: "AM–GM inequality (n terms)", html: "<span class=\"frac\"><span>a<sub>1</sub> + a<sub>2</sub> + … + a<sub>n</sub></span><span>n</span></span> ≥ (a<sub>1</sub>a<sub>2</sub>…a<sub>n</sub>)<sup>1/n</sup>" }
    ]
  },
  {
    id: 9, slug: "number-series-banking", title: "Missing & Wrong Number Series (Banking)",
    trick: "Always compute <strong>first differences (Δ<sub>1</sub>)</strong> first — 65% of SBI/IBPS series collapse by Δ<sub>2</sub>! If terms jump by &gt;3× near the end, switch immediately to multiplication (×n ± k). Watch for decimal ×0.5, ×1, ×1.5, ×2 patterns (sharp dip then steep rise!).",
    formulas: [
      { label: "Dip-then-rise fingerprint (e.g. 12, 6, 6, 9, 18…)", html: "Multiply by <strong>0.5, 1, 1.5, 2, 2.5</strong>" },
      { label: "Power-difference checklist", html: "n<sup>2</sup> ± 1,&emsp;n<sup>3</sup> ± n,&emsp;n<sup>2</sup> ± n,&emsp;prime squares (4, 9, 25, 49, 121)" },
      { label: "Wrong-number series rule", html: "A single wrong term breaks <strong>two consecutive differences</strong> — inspect the middle term between them!" },
      { label: "Alternating (double) series trigger", html: "Values bounce up &amp; down (e.g. 14, 28, 17, 25, 20) ⇒ split odd &amp; even positions." }
    ]
  },
  {
    id: 10, slug: "quadratic-comparison", title: "Quadratic Root Comparison Shortcut (Prelims)",
    trick: "Check the <strong>sign table BEFORE factoring</strong>! In banking Prelims, ~40% of ‘compare x and y’ questions finish in 3 seconds from signs alone — especially when both equations have negative constant terms (c &lt; 0 ⇒ always <strong>CND</strong>!).",
    formulas: [
      { label: "ax<sup>2</sup> + bx + c = 0 &nbsp;(+, +)", html: "Both roots <strong>negative (−, −)</strong>" },
      { label: "ax<sup>2</sup> − bx + c = 0 &nbsp;(−, +)", html: "Both roots <strong>positive (+, +)</strong> &nbsp;⇒&nbsp; beats (+, +) instantly!" },
      { label: "ax<sup>2</sup> ± bx − c = 0 &nbsp;(constant &lt; 0)", html: "One positive, one negative <strong>(+, −)</strong>; two such equations ⇒ <strong>ALWAYS x = y or CND!</strong>" },
      { label: "Factor-pair fast rule", html: "If a ≠ 1, multiply roots by the <em>other</em> equation’s leading coefficient instead of dividing into fractions!" }
    ]
  }
];
