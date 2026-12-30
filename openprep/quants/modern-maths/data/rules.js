// Modern Maths — 3 topics, 22 formulas (pure offline semantic HTML + Unicode)
window.SITE_RULES = [
  {
    id: 1, slug: "permutations-combinations", title: "Permutations & Combinations",
    trick: "Ask ‘does order matter?’ before picking P or C — arrangements/rankings/passwords = P, selections/groups/committees = C. For circular arrangements, it’s (n − 1)!. Grid-path counting is just arranging m R’s and n U’s — use Pascal running sums when intersections are blocked.",
    formulas: [
      { label: "Permutations of n taken r at a time", html: "<sup>n</sup>P<sub>r</sub> = <span class=\"frac\"><span>n!</span><span>(n − r)!</span></span>" },
      { label: "Combinations of n taken r at a time", html: "<sup>n</sup>C<sub>r</sub> = <span class=\"frac\"><span>n!</span><span>(n − r)! · r!</span></span>" },
      { label: "Relation between P and C", html: "<sup>n</sup>C<sub>r</sub> = <span class=\"frac\"><span><sup>n</sup>P<sub>r</sub></span><span>r!</span></span>" },
      { label: "Complementary combinations", html: "<sup>n</sup>C<sub>r</sub> = <sup>n</sup>C<sub>n−r</sub>" },
      { label: "Sum of all combinations", html: "<sup>n</sup>C<sub>0</sub> + <sup>n</sup>C<sub>1</sub> + … + <sup>n</sup>C<sub>n</sub> = 2<sup>n</sup>" },
      { label: "n identical items among r persons (any count)", html: "<sup>n+r−1</sup>C<sub>r−1</sub>" },
      { label: "Permutations with repeated items", html: "<span class=\"frac\"><span>n!</span><span>p! · q! · r!</span></span>" },
      { label: "Selections from grouped items (at least one)", html: "[(p + 1)(q + 1)(r + 1) …] − 1" },
      { label: "Circular arrangements of n distinct things", html: "(n − 1)!" },
      { label: "Dividing (m+n) things into groups of m and n", html: "<span class=\"frac\"><span>(m + n)!</span><span>m! · n!</span></span>" },
      { label: "Dividing 2m things into two equal groups of m", html: "<span class=\"frac\"><span>(2m)!</span><span>2! · (m!)<sup>2</sup></span></span>" },
      { label: "Grid paths (Right/Up only) (0,0) → (m,n)", html: "<sup>m+n</sup>C<sub>m</sub> = <span class=\"frac\"><span>(m + n)!</span><span>m! · n!</span></span>" },
      { label: "Linear block + gap / complement (SNAP archetype)", html: "Internal block ways × (1 + k)!&emsp;(k = remaining free items)" },
      { label: "Circular dual constraint: [PQ] together, [RS] apart", html: "(n − 2)! · 2! − (n − 3)! · 2! · 2!" }
    ]
  },
  {
    id: 2, slug: "probability", title: "Probability",
    trick: "Mutually exclusive vs independent are different conditions — don’t apply P(E) + P(F) when you actually need P(E) × P(F). The complement rule (1 − P(E)) is usually faster for ‘at least one’ questions. For Bayes’ Theorem, multiply Prior numerator × Favourable ways for each box.",
    formulas: [
      { label: "Probability of an event", html: "P(E) = <span class=\"frac\"><span>favourable outcomes</span><span>total outcomes</span></span>" },
      { label: "Complement rule", html: "P(not E) = 1 − P(E)" },
      { label: "Odds in favour", html: "<span class=\"frac\"><span>favourable cases</span><span>unfavourable cases</span></span>" },
      { label: "Odds against", html: "<span class=\"frac\"><span>unfavourable cases</span><span>favourable cases</span></span>" },
      { label: "General addition law", html: "P(A or B) = P(A) + P(B) − P(A ∩ B)" },
      { label: "Mutually exclusive events", html: "P(A ∩ B) = 0 &nbsp;⇒&nbsp; P(A or B) = P(A) + P(B)" },
      { label: "Independent events — intersection", html: "P(A ∩ B) = P(A) · P(B)" },
      { label: "Multiplication law (independent)", html: "P(E and F) = P(E) × P(F)" },
      { label: "Binomial probability (k successes in n trials)", html: "P(X = k) = <sup>n</sup>C<sub>k</sub> p<sup>k</sup> (1 − p)<sup>n−k</sup>" },
      { label: "Conditional probability", html: "P(E | F) = <span class=\"frac\"><span>P(E ∩ F)</span><span>P(F)</span></span> = <span class=\"frac\"><span>n(E ∩ F)</span><span>n(F)</span></span>" },
      { label: "Bayes’ Theorem (box/branch weight)", html: "P(B<sub>i</sub> | E) = <span class=\"frac\"><span>P(B<sub>i</sub>) · P(E | B<sub>i</sub>)</span><span>∑ P(B<sub>j</sub>) · P(E | B<sub>j</sub>)</span></span>" }
    ]
  },
  {
    id: 3, slug: "set-theory", title: "Set Theory & Venn Diagrams",
    trick: "When a question asks for a maximum or minimum count under overlap constraints, draw the 3-circle Venn and push values to the boundary allowed by the constraints — CAT set questions are almost always optimisation problems in disguise.",
    formulas: [
      { label: "Three-set union (inclusion–exclusion)", html: "|A ∪ B ∪ C| = |A| + |B| + |C| − |A ∩ B| − |B ∩ C| − |C ∩ A| + |A ∩ B ∩ C|" }
    ]
  }
];
