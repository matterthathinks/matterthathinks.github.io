// Number System — 3 topics, 21 formulas (pure offline semantic HTML + Unicode)
window.SITE_RULES = [
  {
    id: 1, slug: "number-system-basics", title: "Factors, LCM–HCF & Divisibility",
    trick: "1 is not prime — examiners plant this constantly in ‘how many prime factors’ questions. For ‘least number leaving remainder r with x, y, z’, always compute LCM(x, y, z) first and add r — never r first.",
    formulas: [
      { label: "1 is not a prime number", html: "1 ∉ {primes}" },
      { label: "LCM × HCF relation (two numbers)", html: "L × H = a × b" },
      { label: "LCM of fractions", html: "<span class=\"frac\"><span>LCM of numerators</span><span>HCF of denominators</span></span>" },
      { label: "HCF of fractions", html: "<span class=\"frac\"><span>HCF of numerators</span><span>LCM of denominators</span></span>" },
      { label: "Least number leaving remainder r with x, y, z", html: "LCM(x, y, z) + r" },
      { label: "General series of such numbers", html: "LCM(x, y, z) × n + r" }
    ]
  },
  {
    id: 2, slug: "factors-of-composite-numbers", title: "Factors of a Composite Number",
    trick: "Write N = a<sup>m</sup> × b<sup>n</sup> × c<sup>p</sup> … first, always — every formula on this page is a one-line plug-in once you have the prime factorisation, so that’s the only genuinely hard step.",
    formulas: [
      { label: "Composite number — prime factorised form", html: "N = a<sup>p</sup> × b<sup>q</sup> × c<sup>r</sup> × …" },
      { label: "Number of factors", html: "(p + 1)(q + 1)(r + 1) …" },
      { label: "Ways as product of 2 factors (not a perfect square)", html: "<span class=\"frac\"><span>1</span><span>2</span></span>[(p + 1)(q + 1)(r + 1) …]" },
      { label: "Ways as product of 2 distinct factors (perfect square)", html: "<span class=\"frac\"><span>1</span><span>2</span></span>[(p + 1)(q + 1)(r + 1) … − 1]" },
      { label: "Ways as product of 2 factors (perfect square)", html: "<span class=\"frac\"><span>1</span><span>2</span></span>[(p + 1)(q + 1)(r + 1) … + 1]" },
      { label: "Sum of all factors", html: "(<span class=\"frac\"><span>a<sup>p+1</sup> − 1</span><span>a − 1</span></span>)(<span class=\"frac\"><span>b<sup>q+1</sup> − 1</span><span>b − 1</span></span>)(<span class=\"frac\"><span>c<sup>r+1</sup> − 1</span><span>c − 1</span></span>) …" },
      { label: "Euler’s totient function", html: "φ(N) = N(1 − <span class=\"frac\"><span>1</span><span>a</span></span>)(1 − <span class=\"frac\"><span>1</span><span>b</span></span>)(1 − <span class=\"frac\"><span>1</span><span>c</span></span>) …" },
      { label: "Euler’s theorem (remainder)", html: "P<sup>φ(N)</sup> mod N = 1&emsp;(gcd(P, N) = 1)" },
      { label: "Sum of numbers &lt; N and co-prime to N", html: "φ(N) × <span class=\"frac\"><span>N</span><span>2</span></span>" },
      { label: "Ways as product of 2 co-prime numbers", html: "2<sup>n−1</sup>&emsp;(n = distinct prime factors)" },
      { label: "Product of all factors of N", html: "N<sup>(no. of factors)/2</sup>" }
    ]
  },
  {
    id: 3, slug: "digits-and-remainders", title: "Digit Sums & Remainder Theorems",
    trick: "For ‘sum of digits of a huge power expression’, rewrite everything as a power of 10 times a small leftover factor — powers of 10 only append zeros. For ‘remainder when a<sup>p</sup> is divided by prime p’, check Fermat’s Little Theorem first: if gcd(a, p) = 1, a<sup>p−1</sup> mod p is always 1.",
    formulas: [
      { label: "Fermat’s Little Theorem", html: "a<sup>p−1</sup> ≡ 1 (mod p)&emsp;(p prime, gcd(a, p) = 1)" },
      { label: "Euler’s Theorem (general modulus)", html: "a<sup>φ(N)</sup> ≡ 1 (mod N)&emsp;(gcd(a, N) = 1)" },
      { label: "Divisibility by 3 or 9", html: "sum of digits divisible by 3 or 9" },
      { label: "Divisibility by 11", html: "(sum at odd places) − (sum at even places) ≡ 0 (mod 11)" }
    ]
  }
];
