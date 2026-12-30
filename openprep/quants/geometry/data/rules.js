// Geometry & Mensuration — 7 topics, 81 formulas (pure offline semantic HTML + Unicode)
window.SITE_RULES = [
  {
    id: 1, slug: "triangles", title: "Triangles",
    trick: "Apollonius’ Theorem is the fastest route to a median length. For a right triangle, skip Heron’s formula entirely: r = (a + b − c)/2 and R = c/2. For an equilateral triangle’s inscribed/circumscribed circles, R = 2r always, so area ratio is always 4:1.",
    formulas: [
      { label: "Area — base & height", html: "Area = <span class=\"frac\"><span>1</span><span>2</span></span> b h" },
      { label: "Area — Heron’s formula", html: "Area = √[s(s − a)(s − b)(s − c)],&emsp;s = <span class=\"frac\"><span>a + b + c</span><span>2</span></span>" },
      { label: "Area — two sides & included angle", html: "Area = <span class=\"frac\"><span>1</span><span>2</span></span> ab sin θ" },
      { label: "Area — inradius & semi-perimeter", html: "Area = r × s" },
      { label: "Cosine rule", html: "cos θ = <span class=\"frac\"><span>a<sup>2</sup> + b<sup>2</sup> − c<sup>2</sup></span><span>2ab</span></span>&emsp;⇔&emsp;c<sup>2</sup> = a<sup>2</sup> + b<sup>2</sup> − 2ab cos θ" },
      { label: "Area — circumradius form", html: "Area = <span class=\"frac\"><span>abc</span><span>4R</span></span>" },
      { label: "Angle bisector theorem", html: "<span class=\"frac\"><span>BD</span><span>DC</span></span> = <span class=\"frac\"><span>AB</span><span>AC</span></span>" },
      { label: "Apollonius’ theorem (median)", html: "b<sup>2</sup> + c<sup>2</sup> = 2m<sup>2</sup> + <span class=\"frac\"><span>1</span><span>2</span></span>a<sup>2</sup>" },
      { label: "Apollonius — isosceles special case", html: "m<sup>2</sup> = b<sup>2</sup> − <span class=\"frac\"><span>a<sup>2</sup></span><span>4</span></span>" },
      { label: "Acute triangle relation", html: "AC<sup>2</sup> = AB<sup>2</sup> + BC<sup>2</sup> − 2 × BC × BD" },
      { label: "Obtuse triangle relation", html: "AC<sup>2</sup> = AB<sup>2</sup> + BC<sup>2</sup> + 2 × BC × BD" },
      { label: "Right angle at A, AD ⊥ BC — altitude", html: "AD<sup>2</sup> = BD × DC" },
      { label: "Right angle at A — leg AB", html: "AB<sup>2</sup> = BD × BC" },
      { label: "Right angle at A — leg AC", html: "AC<sup>2</sup> = CD × BC" },
      { label: "Inradius from area", html: "r = <span class=\"frac\"><span>Area</span><span>s</span></span>" },
      { label: "Circumradius from area", html: "R = <span class=\"frac\"><span>abc</span><span>4 × Area</span></span>" },
      { label: "Right triangle — inradius shortcut", html: "r = <span class=\"frac\"><span>a + b − c</span><span>2</span></span>" },
      { label: "Right triangle — circumradius shortcut", html: "R = <span class=\"frac\"><span>c</span><span>2</span></span>" },
      { label: "Equilateral triangle — circumradius", html: "R<sub>outer</sub> = <span class=\"frac\"><span>s</span><span>√3</span></span>" },
      { label: "Equilateral triangle — inradius", html: "r<sub>inner</sub> = <span class=\"frac\"><span>s</span><span>2√3</span></span>" },
      { label: "Equilateral triangle — centroid 2:1 split", html: "R<sub>outer</sub> = 2 r<sub>inner</sub>" }
    ]
  },
  {
    id: 2, slug: "polygons", title: "Polygons",
    trick: "Exterior angles of any convex polygon always sum to 360° regardless of the number of sides — use that before the interior-angle formula; it’s one less step.",
    formulas: [
      { label: "Number of diagonals", html: "<span class=\"frac\"><span>n(n − 3)</span><span>2</span></span>" },
      { label: "Exterior angle (regular polygon)", html: "<span class=\"frac\"><span>360°</span><span>n</span></span>" },
      { label: "Interior angle (regular polygon)", html: "180° − <span class=\"frac\"><span>360°</span><span>n</span></span>" },
      { label: "Sum of exterior angles", html: "360°" },
      { label: "Sum of interior angles", html: "(n − 2) × 180°" }
    ]
  },
  {
    id: 3, slug: "circles", title: "Circles",
    trick: "Power-of-a-point (PA × PB = PC × PD, or PT<sup>2</sup> for a tangent) solves almost every ‘two chords/tangent meet outside a circle’ question in one line. Common tangents: apart → 4, externally touching → 3, intersecting → 2, internally touching → 1, nested → 0.",
    formulas: [
      { label: "Intersecting chords / secants", html: "PA × PB = PC × PD" },
      { label: "Tangent–secant relation", html: "PA × PB = PT<sup>2</sup>" },
      { label: "Central vs inscribed angle", html: "∠AOB = 2 × ∠AXB" },
      { label: "Cyclic quadrilateral exterior angle", html: "∠BCE = ∠DAB" },
      { label: "Direct common tangent length", html: "√[d<sup>2</sup> − (r<sub>1</sub> − r<sub>2</sub>)<sup>2</sup>]" },
      { label: "Transverse common tangent length", html: "√[d<sup>2</sup> − (r<sub>1</sub> + r<sub>2</sub>)<sup>2</sup>]" },
      { label: "Alternate segment theorem", html: "∠(tangent, chord) = ∠(inscribed angle, alternate segment)" },
      { label: "Ptolemy’s theorem (cyclic quad)", html: "AB × CD + BC × DA = AC × BD" }
    ]
  },
  {
    id: 4, slug: "mensuration-2d", title: "Mensuration — 2D Figures",
    trick: "For a trapezium/quadrilateral with a diagonal + two altitudes given, split into two triangles rather than hunting for a single formula — the table formula is just that split pre-done.",
    formulas: [
      { label: "Rectangle", html: "P = 2(a + b),&emsp;A = ab" },
      { label: "Square", html: "P = 4a,&emsp;A = a<sup>2</sup>" },
      { label: "Equilateral triangle — altitude", html: "h = <span class=\"frac\"><span>√3</span><span>2</span></span> a" },
      { label: "Equilateral triangle — area", html: "A = <span class=\"frac\"><span>√3</span><span>4</span></span> a<sup>2</sup>" },
      { label: "Isosceles right triangle", html: "hyp = a√2,&emsp;A = <span class=\"frac\"><span>1</span><span>2</span></span> a<sup>2</sup>" },
      { label: "Parallelogram", html: "P = 2(a + b),&emsp;A = ah" },
      { label: "Rhombus", html: "P = 4a,&emsp;A = <span class=\"frac\"><span>1</span><span>2</span></span> d<sub>1</sub>d<sub>2</sub>" },
      { label: "Quadrilateral (via one diagonal)", html: "A = <span class=\"frac\"><span>1</span><span>2</span></span>(AC)(h<sub>1</sub> + h<sub>2</sub>)" },
      { label: "Trapezium", html: "A = <span class=\"frac\"><span>1</span><span>2</span></span> h(a + b)" },
      { label: "Circle", html: "C = 2πr,&emsp;A = πr<sup>2</sup>" },
      { label: "Semicircle", html: "P = πr + 2r,&emsp;A = <span class=\"frac\"><span>1</span><span>2</span></span> πr<sup>2</sup>" },
      { label: "Ring (annulus)", html: "P = 2π(R + r),&emsp;A = π(R<sup>2</sup> − r<sup>2</sup>)" },
      { label: "Sector of a circle", html: "ℓ = <span class=\"frac\"><span>θ</span><span>360°</span></span> × 2πr,&emsp;A = <span class=\"frac\"><span>θ</span><span>360°</span></span> × πr<sup>2</sup>" },
      { label: "Segment of a circle", html: "A = r<sup>2</sup>(<span class=\"frac\"><span>πθ</span><span>360°</span></span> − <span class=\"frac\"><span>sin θ</span><span>2</span></span>)" },
      { label: "Path across middle of rectangle", html: "A = w(ℓ + b − w)" },
      { label: "Path outside a rectangle", html: "P = 2[ℓ + b + 4w],&emsp;A = 2w(ℓ + b + 2w)" },
      { label: "Path inside a rectangle", html: "P = 2[ℓ + b − 4w],&emsp;A = 2w(ℓ + b − 2w)" }
    ]
  },
  {
    id: 5, slug: "mensuration-solids", title: "Mensuration — Solids",
    trick: "Volume scales with the cube of linear size, surface area with the square — if a solid is scaled by k, volume × k<sup>3</sup> and surface area × k<sup>2</sup>. Saves recomputing from scratch on ‘melted and recast’ questions.",
    formulas: [
      { label: "Cuboid", html: "TSA = 2(ℓb + bh + ℓh),&emsp;V = ℓbh" },
      { label: "Cube", html: "TSA = 6a<sup>2</sup>,&emsp;V = a<sup>3</sup>" },
      { label: "Right prism", html: "LSA = (perimeter of base) × h,&emsp;V = (area of base) × h" },
      { label: "Right circular cylinder", html: "LSA = 2πrh,&emsp;TSA = 2πr(r + h),&emsp;V = πr<sup>2</sup>h" },
      { label: "Right pyramid", html: "LSA = <span class=\"frac\"><span>1</span><span>2</span></span>(base perimeter)(slant ht),&emsp;V = <span class=\"frac\"><span>1</span><span>3</span></span>(base area) × h" },
      { label: "Right circular cone", html: "LSA = πrℓ,&emsp;TSA = πr(ℓ + r),&emsp;V = <span class=\"frac\"><span>1</span><span>3</span></span>πr<sup>2</sup>h,&emsp;ℓ = √(r<sup>2</sup> + h<sup>2</sup>)" },
      { label: "Sphere", html: "TSA = 4πr<sup>2</sup>,&emsp;V = <span class=\"frac\"><span>4</span><span>3</span></span>πr<sup>3</sup>" },
      { label: "Hemisphere", html: "LSA = 2πr<sup>2</sup>,&emsp;TSA = 3πr<sup>2</sup>,&emsp;V = <span class=\"frac\"><span>2</span><span>3</span></span>πr<sup>3</sup>" },
      { label: "Spherical shell", html: "TSA = 4π(R<sup>2</sup> + r<sup>2</sup>),&emsp;V = <span class=\"frac\"><span>4</span><span>3</span></span>π(R<sup>3</sup> − r<sup>3</sup>)" }
    ]
  },
  {
    id: 6, slug: "trigonometry", title: "Trigonometry",
    trick: "“All Silver Tea Cups” (ASTC): going anticlockwise from Quadrant I, that’s the order All / Sin / Tan / Cos are positive. Know sin, cos, tan at 0°, 30°, 45°, 60°, 90° cold.",
    formulas: [
      { label: "Basic ratios", html: "sin θ = <span class=\"frac\"><span>P</span><span>H</span></span>,&emsp;cos θ = <span class=\"frac\"><span>B</span><span>H</span></span>,&emsp;tan θ = <span class=\"frac\"><span>P</span><span>B</span></span>" },
      { label: "Reciprocal ratios", html: "cot θ = <span class=\"frac\"><span>1</span><span>tan θ</span></span>,&emsp;sec θ = <span class=\"frac\"><span>1</span><span>cos θ</span></span>,&emsp;csc θ = <span class=\"frac\"><span>1</span><span>sin θ</span></span>" },
      { label: "tan in terms of sin, cos", html: "tan θ = <span class=\"frac\"><span>sin θ</span><span>cos θ</span></span>" },
      { label: "Pythagorean identity", html: "sin<sup>2</sup>θ + cos<sup>2</sup>θ = 1" },
      { label: "Pythagorean identity — tan/sec", html: "1 + tan<sup>2</sup>θ = sec<sup>2</sup>θ" },
      { label: "Pythagorean identity — cot/cosec", html: "1 + cot<sup>2</sup>θ = csc<sup>2</sup>θ" },
      { label: "Angle unit conversion", html: "π radians = 180°" }
    ]
  },
  {
    id: 7, slug: "coordinate-geometry", title: "Coordinate Geometry",
    trick: "The shoelace area formula works even for irregular triangles. For perpendicular distance from the origin, use |c| / √(a<sup>2</sup> + b<sup>2</sup>). For tangent length from (x<sub>1</sub>, y<sub>1</sub>) to x<sup>2</sup> + y<sup>2</sup> + 2gx + 2fy + c = 0, just plug the point straight in and take the square root.",
    formulas: [
      { label: "Distance between two points", html: "d = √[(x<sub>2</sub> − x<sub>1</sub>)<sup>2</sup> + (y<sub>2</sub> − y<sub>1</sub>)<sup>2</sup>]" },
      { label: "Area of a triangle (vertices)", html: "A = <span class=\"frac\"><span>1</span><span>2</span></span>|x<sub>1</sub>(y<sub>2</sub> − y<sub>3</sub>) + x<sub>2</sub>(y<sub>3</sub> − y<sub>1</sub>) + x<sub>3</sub>(y<sub>1</sub> − y<sub>2</sub>)|" },
      { label: "Section formula (internal / external)", html: "(<span class=\"frac\"><span>mx<sub>2</sub> ± nx<sub>1</sub></span><span>m ± n</span></span>,&nbsp;<span class=\"frac\"><span>my<sub>2</sub> ± ny<sub>1</sub></span><span>m ± n</span></span>)" },
      { label: "Midpoint", html: "(<span class=\"frac\"><span>x<sub>1</sub> + x<sub>2</sub></span><span>2</span></span>,&nbsp;<span class=\"frac\"><span>y<sub>1</sub> + y<sub>2</sub></span><span>2</span></span>)" },
      { label: "Centroid of a triangle", html: "(<span class=\"frac\"><span>x<sub>1</sub> + x<sub>2</sub> + x<sub>3</sub></span><span>3</span></span>,&nbsp;<span class=\"frac\"><span>y<sub>1</sub> + y<sub>2</sub> + y<sub>3</sub></span><span>3</span></span>)" },
      { label: "Slope between two points", html: "m = <span class=\"frac\"><span>y<sub>2</sub> − y<sub>1</sub></span><span>x<sub>2</sub> − x<sub>1</sub></span></span>" },
      { label: "Parallel / perpendicular lines", html: "Parallel: m<sub>1</sub> = m<sub>2</sub>&emsp;&emsp;Perpendicular: m<sub>1</sub>m<sub>2</sub> = −1" },
      { label: "Slope-intercept form", html: "y = mx + c" },
      { label: "Point-slope form", html: "y − y<sub>1</sub> = m(x − x<sub>1</sub>)" },
      { label: "Two-point form", html: "y − y<sub>1</sub> = <span class=\"frac\"><span>y<sub>2</sub> − y<sub>1</sub></span><span>x<sub>2</sub> − x<sub>1</sub></span></span>(x − x<sub>1</sub>)" },
      { label: "Perpendicular distance (point to line)", html: "p = <span class=\"frac\"><span>|ax<sub>1</sub> + by<sub>1</sub> + c|</span><span>√(a<sup>2</sup> + b<sup>2</sup>)</span></span>" },
      { label: "Perpendicular distance from origin", html: "<span class=\"frac\"><span>|c|</span><span>√(a<sup>2</sup> + b<sup>2</sup>)</span></span>" },
      { label: "Distance between parallel lines", html: "<span class=\"frac\"><span>|c<sub>2</sub> − c<sub>1</sub>|</span><span>√(a<sup>2</sup> + b<sup>2</sup>)</span></span>" },
      { label: "Tangent length from external point to circle", html: "L = √(x<sub>1</sub><sup>2</sup> + y<sub>1</sub><sup>2</sup> + 2gx<sub>1</sub> + 2fy<sub>1</sub> + c)" }
    ]
  }
];
