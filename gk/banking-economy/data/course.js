// Story-driven guided sessions for Banking & Economy (7 connected narrative units + live PYQ deep-links)
window.SITE_COURSE = (function () {
  const byId = Object.fromEntries(window.SITE_RULES.map(r => [r.id, r]));
  const allQs = window.BANKING_ECONOMY_QUESTIONS || [];
  const bfQs = allQs.filter(q => q.topic === "Banking & Finance");
  const ecoQs = allQs.filter(q => q.topic === "Economy & RBI Policy");
  const drillBF = "../../mock-tests/topic-drill.html?pillar=ga&topic=banking-finance";
  const drillEco = "../../mock-tests/topic-drill.html?pillar=ga&topic=economy-rbi";

  const sessions = [
    {
      id: 1,
      title: "The Story of the RBI",
      summary: "1926 Hilton Young → 1935 Kolkata → 1937 Mumbai → C.D. Deshmukh → MPC → today",
      steps: [
        {
          kind: "story",
          heading: "How India Got Its Central Bank (1926–Today)",
          text: [
            "<strong>Act I — Why it was born (1926–1935):</strong> After World War I, India’s currency and banking were split awkwardly between the British government (printing notes) and the Imperial Bank (handling banking). In <strong>1926</strong>, the <strong>Hilton Young Commission</strong> (Royal Commission on Indian Currency &amp; Finance) — influenced by Dr. B.R. Ambedkar’s classic thesis <em>The Problem of the Rupee</em> — recommended creating one unified central bank. Parliament passed the <strong>RBI Act, 1934</strong>, and the Reserve Bank of India opened its doors on <strong>1 April 1935</strong> in <strong>Kolkata</strong> with a tiny paid-up capital of ₹5 crore (originally privately owned!).",
            "<strong>Act II — Moving to Mumbai &amp; Early Governors:</strong> Two years later, in <strong>1937</strong>, RBI permanently shifted its headquarters to <strong>Mumbai</strong>. Its first Governor was an Australian banker, <strong>Sir Osborne Smith</strong> (1935–37), who famously never signed a single currency note! The first <em>Indian</em> Governor was <strong>Sir C.D. Deshmukh</strong> (1943–49), who later became India’s Finance Minister.",
            "<strong>Act III — Nationalisation &amp; Modern Evolution:</strong> On <strong>1 January 1949</strong>, the government nationalised the RBI. Through the 1960s–80s it incubated India’s financial architecture (UTI, IDBI, NABARD, NHB). After the 1991 BOP crisis it shifted toward market-linked rates, and in <strong>2016</strong> (Urjit Patel Committee) Parliament amended the RBI Act (<strong>Section 45ZB</strong>) to create the 6-member <strong>Monetary Policy Committee (MPC)</strong>.",
            "<strong>Today’s anchor:</strong> Governor <strong>Sanjay Malhotra</strong> (26th Governor — <em>[as of Dec 2026; verify incumbent before exam]</em>). Ready to drill real RBI PYQs? <a href=\"" + drillEco + "\" style=\"color:var(--accent);font-weight:600;text-decoration:underline;\">Open Economy &amp; RBI PYQ Drill →</a>"
          ],
          tip: "Chain to lock in 5 seconds: <strong>1926 Hilton Young → 1934 Act → 1935 Kolkata (Osborne Smith) → 1937 Mumbai → 1943 C.D. Deshmukh → 1949 Nationalised → 2016 MPC</strong>."
        },
        {
          kind: "cards",
          heading: "RBI Connection Board (Subsidiaries, Presses & Milestones)",
          items: [
            { label: "RBI Timeline (Single Chain)", html: "1926 Hilton Young → 1934 RBI Act → 1 Apr 1935 est. (Kolkata, ₹5 Cr) → 1937 HQ Mumbai → 1 Jan 1949 Nationalised → 2016 MPC (Sec. 45ZB)" },
            { label: "Key Governors You Must Know", html: "<strong>1st:</strong> Sir Osborne Smith (1935–37, never signed a note) · <strong>1st Indian:</strong> C.D. Deshmukh (1943–49) · <strong>15th (later PM):</strong> Manmohan Singh (1982–85) · <strong>Recent:</strong> Shaktikanta Das (25th) → <strong>Sanjay Malhotra</strong> (26th, <em>verify live</em>)" },
            { label: "4 Currency Note Printing Presses", html: "<strong>Govt (SPMCIL):</strong> Nashik (MH) &amp; Dewas (MP) · <strong>RBI (BRBNMPL):</strong> Mysuru (KA) &amp; Salboni (WB).<br><em>Coins (4 Mints):</em> Mumbai, Kolkata, Hyderabad, Noida." },
            { label: "5 Wholly-Owned RBI Subsidiaries", html: "<strong>DICGC</strong> (Mumbai, ₹5L deposit insurance) · <strong>BRBNMPL</strong> (Bengaluru, notes) · <strong>ReBIT</strong> (Mumbai, cyber/IT) · <strong>IFTAS</strong> (Mumbai, fin-tech cloud) · <strong>RBIH</strong> (Bengaluru, innovation hub)." },
            { label: "Who Owns ₹1 Note &amp; Coins?", html: "<strong>₹1 note &amp; all coins</strong> are issued by the <strong>Ministry of Finance</strong> (signed by the <em>Finance Secretary</em>). Every note ₹2 and above is issued by <strong>RBI</strong> (signed by the <em>RBI Governor</em>)." }
          ],
          tip: "Never mix up <strong>SPMCIL</strong> (Govt: Nashik/Dewas) vs <strong>BRBNMPL</strong> (RBI: Mysuru/Salboni) — and remember the ₹1 note signature!"
        },
      ]
    },
    {
      id: 2,
      title: "The Story of SBI & Nationalised Banks",
      summary: "1806 Presidency Banks → Imperial Bank (1921) → SBI (1955) → 1969/80 → 2017–20 mergers",
      steps: [
        {
          kind: "story",
          heading: "From Three Colonial Banks to India’s Largest Lender",
          text: [
            "<strong>Act I — The Presidency Trio (1806–1921):</strong> SBI is older than the RBI by 129 years! It began with three British Presidency Banks: <strong>Bank of Calcutta (1806, renamed Bank of Bengal in 1809)</strong>, <strong>Bank of Bombay (1840)</strong>, and <strong>Bank of Madras (1843)</strong>. In <strong>1921</strong>, all three merged to form the <strong>Imperial Bank of India</strong> — acting as quasi-central bank until RBI arrived in 1935.",
            "<strong>Act II — Birth of SBI (1955):</strong> Following the <strong>All-India Rural Credit Survey Committee (A.D. Gorwala, 1954)</strong>, Parliament passed the <strong>SBI Act, 1955</strong>. On <strong>1 July 1955</strong>, the Imperial Bank became the <strong>State Bank of India (HQ: Mumbai)</strong>. In 1959, eight princely-state banks became its Associate Banks (later narrowed to 5: Bikaner &amp; Jaipur, Hyderabad, Mysore, Patiala, Travancore). On <strong>1 April 2017</strong>, all 5 Associates plus <strong>Bharatiya Mahila Bank</strong> merged into SBI, catapulting it into the global Top 50 banks!",
            "<strong>Act III — Nationalisation &amp; Consolidation:</strong> On <strong>19 July 1969</strong> (Indira Gandhi era), <strong>14 major private banks</strong> (deposits ≥ ₹50 cr) were nationalised; on <strong>15 April 1980</strong>, <strong>6 more</strong> (deposits ≥ ₹200 cr) followed. (Remember New Bank of India merged into PNB in 1993.) Then in <strong>2019–2020</strong>, India executed mega PSB mergers — shrinking 27 PSBs down to <strong>12 Public Sector Banks</strong> (1 SBI + 11 nationalised) to build stronger balance sheets!",
            "<strong>Bonus link:</strong> Alongside commercial banks came <strong>Regional Rural Banks (RRBs, 2 Oct 1975 — Prathama Bank, first RRB)</strong> under the <strong>Narasimham Working Group</strong>, with the classic ownership split: <strong>50% Central Govt · 15% State Govt · 35% Sponsor Bank</strong>."
          ],
          tip: "Date chain: <strong>1806/40/43 → 1921 Imperial → 1955 SBI (Gorwala) → 1969 (14, ₹50Cr) → 1975 RRBs → 1980 (6, ₹200Cr) → 2017 SBI Mega-Merger → 2020 12 PSBs</strong>."
        },
        {
          kind: "cards",
          heading: "SBI, Nationalisation & PSB Merger Map",
          items: [
            { label: "SBI Lineage", html: "Bank of Bengal (1806/09) + Bombay (1840) + Madras (1843) → <strong>Imperial Bank (1921)</strong> → <strong>SBI (1 Jul 1955)</strong> · 2017: merged 5 Associates + BMB." },
            { label: "Oldest Surviving Indian-Origin Bank", html: "<strong>Allahabad Bank (1865)</strong> (now merged into Indian Bank) · 1st purely Indian-managed bank: <strong>Oudh Commercial Bank (1881)</strong> · 1st Swadeshi bank still standing: <strong>PNB (1894, Lala Lajpat Rai)</strong>." },
            { label: "Bank Nationalisation Waves", html: "<strong>19 Jul 1969:</strong> 14 banks (deposits ≥ ₹50 cr) &emsp;·&emsp; <strong>15 Apr 1980:</strong> 6 banks (deposits ≥ ₹200 cr)." },
            { label: "2019–20 Mega Mergers (Now 12 PSBs)", html: "<strong>BoB</strong> ← Dena + Vijaya · <strong>PNB</strong> ← OBC + United · <strong>Canara</strong> ← Syndicate · <strong>Union</strong> ← Andhra + Corp · <strong>Indian</strong> ← Allahabad." },
            { label: "RRB &amp; D-SIB Anchors", html: "<strong>RRBs (1975):</strong> 50% Centre : 15% State : 35% Sponsor · <strong>D-SIBs (Too Big To Fail in India):</strong> <strong>SBI, HDFC Bank, ICICI Bank</strong>." }
          ],
          tip: "Trick question alert: <em>India’s 1st bank mutual fund?</em> <strong>SBI Mutual Fund (1987)</strong>! <em>First private bank to rebrand from UTI Bank?</em> <strong>Axis Bank</strong>!"
        },
        ...["be-trap-03", "be-trap-15"].map(id => allQs.find(q => q.id === id)).filter(Boolean).map((q, i, arr) => ({ kind: "quiz", qid: q.id, label: `${q.examTag} · ${i + 1} of ${arr.length}` }))
      ]
    },
    {
      id: 3,
      title: "The Story of SEBI & Capital Markets",
      summary: "1988 birth → 1992 Harshad Mehta scam → statutory teeth → DEMAT, MFs, CRAs & T+1",
      steps: [
        {
          kind: "story",
          heading: "How a Paper-Share Scam Created India’s Market Cop",
          text: [
            "<strong>Act I — Before SEBI (1947–1991):</strong> For 40 years after Independence, equity issuance was micromanaged by a Finance Ministry desk called the <strong>Controller of Capital Issues (CCI, 1947)</strong>. In <strong>1988</strong>, the government created <strong>SEBI</strong> — but purely as a <em>non-statutory</em> watchdog with no power to fine or raid anyone. Nobody took it seriously.",
            "<strong>Act II — The 1992 Turning Point:</strong> That changed overnight after the <strong>Harshad Mehta scam</strong> (exploiting fake Bank Receipts in the G-Sec / money market to pump stock prices). Parliament rushed through the <strong>SEBI Act, 1992</strong> (effective 30 Jan 1992 / Act passed Apr 1992), giving SEBI full statutory teeth: register brokers, punish insider trading, protect retail investors, and regulate mutual funds. It also abolished CCI!",
            "<strong>Act III — Building Modern Market Pipes:</strong> To kill forged paper share certificates, India created the <strong>National Stock Exchange (NSE, 1992 — electronic screen trading; note: NSE listed on BSE in 2026!)</strong>, followed by India’s two depositories — <strong>NSDL (1996, Mumbai)</strong> and <strong>CDSL (1999, Mumbai)</strong> — and rating agencies starting with <strong>CRISIL (1987)</strong>, ICRA, and CARE.",
            "<strong>Mutual Funds thread:</strong> First came <strong>UTI (1963 Act)</strong> — regulated by <strong>RBI till 1978</strong>, then IDBI — then <strong>SBI Mutual Fund (1987)</strong> opened the door to banks, and private MFs arrived in 1993 under SEBI. Today India operates on <strong>T+1</strong> (with optional <strong>T+0</strong> instant settlement), chaired by <strong>Tuhin Kanta Pandey</strong> <em>[as of Dec 2026 — verify before exam]</em>."
          ],
          tip: "Remember the <strong>1992 chain</strong>: Harshad Mehta Scam → <strong>SEBI Act 1992</strong> (HQ Mumbai) + <strong>NSE 1992</strong> → <strong>NSDL 1996</strong> (paperless DEMAT) → <strong>CDSL 1999</strong>."
        },
        {
          kind: "cards",
          heading: "Capital Market Institutions & Instruments",
          items: [
            { label: "SEBI Identity Card", html: "Est. <strong>1988</strong> (non-statutory) → Statutory via <strong>SEBI Act, 1992</strong> · HQ: <strong>Mumbai</strong> · Chair: Tuhin Kanta Pandey <em>(verify live)</em> · Regulates: Exchanges, MFs, FPIs, AIFs, CRAs, REITs/InvITs." },
            { label: "Exchanges &amp; Depositories", html: "<strong>BSE (1875):</strong> Asia’s oldest (Sensex = 30 stocks) · <strong>NSE (1992):</strong> Nifty = 50 stocks · <strong>NSDL (1996) &amp; CDSL (1999):</strong> hold shares in DEMAT form." },
            { label: "Mutual Fund &amp; CRA Firsts", html: "<strong>1st MF:</strong> UTI (1963 Act; RBI → IDBI → SEBI) · <strong>1st Bank MF:</strong> SBI MF (1987) · <strong>1st Indian CRA:</strong> CRISIL (1987) · <strong>ELSS:</strong> 3-yr lock-in, min 80% equity." },
            { label: "Money Market vs Capital Market", html: "<strong>Money Market (&lt; 1 yr, RBI):</strong> T-Bills (91/182/364d), Commercial Paper, CDs, Call Money (<strong>MIBOR/MIBID</strong>).<br><strong>Capital Market (≥ 1 yr, SEBI):</strong> Equities, Corporate Bonds, Debentures, Mutual Funds." },
            { label: "Key Market Terms", html: "<strong>IPO / FPO / ASBA</strong> (funds stay blocked in bank till allotment) · <strong>T+1 / T+0</strong> settlement · <strong>Green Bond</strong> (Yes Bank = 1st Indian bank, 2015) · <strong>Rhino Bond</strong> (World Bank, 2022, Black Rhino)." }
          ],
          tip: "Quick split: tenure <strong>&lt; 1 year = Money Market (RBI)</strong> · tenure <strong>≥ 1 year = Capital Market (SEBI)</strong>."
        }
      ]
    },
    {
      id: 4,
      title: "The Specialist Family (NABARD, SIDBI, IRDAI & More)",
      summary: "Why each regulator spun out — plus the HQ City Trap Buster (Mumbai vs Delhi vs Hyd vs Lko)",
      steps: [
        {
          kind: "story",
          heading: "How RBI Spun Off Its Children to Specialize",
          text: [
            "By the late 1970s, the RBI was trying to run monetary policy, farm loans, housing, exports, AND small factories all under one roof. So India built a dedicated <strong>All-India Financial Institution (AIFI)</strong> and regulator for each sector — each anchored to a famous committee and a distinct HQ city:",
            "<strong>Rural &amp; Farms:</strong> The <strong>B. Shivaraman Committee (1979)</strong> carved RBI’s agricultural credit departments into <strong>NABARD (12 July 1982, Mumbai)</strong>. Same year came <strong>EXIM Bank (1982, Mumbai)</strong> for foreign trade!",
            "<strong>Homes &amp; Small Business:</strong> Next came <strong>NHB (1988, New Delhi)</strong> for housing finance and <strong>SIDBI (2 April 1990, Lucknow)</strong> carved out of IDBI for MSMEs. Three decades later, <strong>NaBFID (2021, Mumbai)</strong> was added for long-term infrastructure financing.",
            "<strong>Insurance &amp; Pensions:</strong> Following the <strong>R.N. Malhotra Committee (1993)</strong> opening insurance to private players, <strong>IRDAI (1999, Hyderabad)</strong> was created. And after NPS replaced the Old Pension Scheme (2004), <strong>PFRDA (Act 2013, New Delhi)</strong> became the statutory pension regulator."
          ],
          tip: "City Trap Buster: <strong>Mumbai</strong> (RBI, SEBI, NABARD, EXIM, NaBFID, NPCI, DICGC, ReBIT) · <strong>New Delhi</strong> (PFRDA, NHB) · <strong>Hyderabad</strong> (IRDAI, IDRBT) · <strong>Lucknow</strong> (SIDBI) · <strong>Bengaluru</strong> (RBIH)."
        },
        {
          kind: "cards",
          heading: "Regulators & Tech Bodies Matrix",
          items: byId[1].formulas.filter(f => ["Financial Sector Regulators Matrix", "Banking Technology Bodies (City Trap Buster!)"].includes(f.label)),
          tip: "Don’t confuse <strong>IDRBT</strong> (Hyderabad) vs <strong>ReBIT</strong> (Mumbai) vs <strong>RBIH</strong> (Bengaluru) — favourite Mains city-swap trap!"
        },
        ...["be-01", "be-trap-02", "be-trap-04"].map(id => allQs.find(q => q.id === id)).filter(Boolean).map((q, i, arr) => ({ kind: "quiz", qid: q.id, label: `${q.examTag} · ${i + 1} of ${arr.length}` }))
      ]
    },
    {
      id: 5,
      title: "How Money Moves & Gets Priced",
      summary: "Cheques → NEFT/RTGS/IMPS/UPI · BPLR → EBLR · Basel III, NPAs & Statutory Limits",
      steps: [
        {
          kind: "story",
          heading: "From Magnetic-Ink Cheques to Instant UPI",
          text: [
            "Every payment rail tells an evolution story: paper cheques got machine-readable via <strong>MICR (9 digits: 3 City + 3 Bank + 3 Branch)</strong>; electronic branches got <strong>IFSC (11 chars: 4 Bank + 0 + 6 Branch)</strong>; global wires used <strong>SWIFT (8 or 11 chars)</strong>. Then came <strong>NEFT</strong> (half-hourly batches, 24×7, no min/max) and <strong>RTGS</strong> (real-time gross, 24×7, <strong>min ₹2 lakh</strong>). Finally, under the <strong>PSS Act, 2007</strong>, banks created <strong>NPCI (2008, Mumbai)</strong> — giving us <strong>IMPS</strong> (up to ₹5L) and <strong>UPI</strong> (plus offline <strong>UPI Lite</strong> &amp; feature-phone <strong>UPI 123PAY</strong>)!",
            "Meanwhile, bank lending rates kept evolving to make RBI rate cuts reach borrowers faster: <strong>BPLR (2003) → Base Rate (2010) → MCLR (2016) → EBLR (1 Oct 2019)</strong>, which resets floating retail/MSE loans at least <strong>once every 3 months</strong>. Ready for real Banking &amp; Finance PYQs? <a href=\"" + drillBF + "\" style=\"color:var(--accent);font-weight:600;text-decoration:underline;\">Open Banking &amp; Finance Drill →</a>"
          ],
          tip: "90-day NPA rule + 9% CRAR (+ 2.5% CCB = 11.5% Basel III India) + EBLR quarterly reset."
        },
        {
          kind: "cards",
          heading: "Payment Rails, Loan Pricing & Statutory Limits",
          items: byId[1].formulas.filter(f => !["Financial Sector Regulators Matrix", "Banking Technology Bodies (City Trap Buster!)"].includes(f.label)),
          tip: byId[1].trick
        },
        ...["be-02", "be-trap-05"].map(id => allQs.find(q => q.id === id)).filter(Boolean).map((q, i, arr) => ({ kind: "quiz", qid: q.id, label: `${q.examTag} · ${i + 1} of ${arr.length}` }))
      ]
    },
    {
      id: 6,
      title: "Monetary Policy, Inflation & 2026 Macro",
      summary: "CPI vs WPI · SDF/Repo/MSF corridor · CRR/SLR · Fiscal Deficit · 2026 base years & 9 core industries",
      steps: [
        {
          kind: "story",
          heading: "How the RBI Steers Prices & Growth",
          text: [
            "For decades India tracked wholesale prices (<strong>WPI</strong> — goods only, compiled by DPIIT). That broke down because consumers actually buy <em>services</em> (rent, education, healthcare). So in 2014 the <strong>Urjit Patel Committee</strong> recommended shifting to <strong>headline CPI (Combined)</strong> (compiled by NSO/MoSPI), anchoring inflation at <strong>4% ± 2% (2%–6%)</strong> — renewed through <strong>March 2031</strong>!",
            "Think of the policy corridor like a hallway: <strong>SDF</strong> (collateral-free floor) &lt; <strong>Repo Rate</strong> (benchmark, against G-Sec) &lt; <strong>MSF / Bank Rate</strong> (ceiling). When prices heat up, RBI raises Repo/CRR/SLR to pull cash out; when growth slows, it cuts to inject liquidity.",
            "<strong>2026 Macro Updates to watch</strong> <em>[as of Dec 2026 — verify latest figures before exam day]</em>: Repo rate at <strong>6.00%</strong> (Dec 2026), new <strong>CPI base year: 2024</strong>, new <strong>GDP base year: 2022–23</strong>, fiscal deficit target <strong>4.3% of GDP (FY26–27)</strong>, <strong>9 Core Industries</strong> (<em>iron ore</em> added July 2026 — old books still say 8!), and simplified <strong>GST slabs (5% &amp; 18%, plus 40% luxury/sin — 12% &amp; 28% dropped Sep 2025)</strong>."
          ],
          tip: "Double-check base years &amp; Core Industries: <strong>GDP base 2022–23 · CPI base 2024 · 9 Core Industries (added Iron Ore!)</strong>."
        },
        {
          kind: "cards",
          heading: "MPC, Liquidity Ladder, Deficits & Macro Updates",
          items: [
            ...byId[2].formulas.slice(0, 4),
            {
              label: "2025–26 Indian Macro &amp; Tax Updates [Verify Live]",
              wide: true,
              html: "<div class=\"gk-table-wrap\"><table class=\"gk-tbl\"><thead><tr><th>Indicator / Reform</th><th>2026 Value / Change</th><th>Old-Book Trap</th></tr></thead><tbody><tr><td><strong>RBI Repo Rate</strong></td><td>6.00% (Dec 2026)</td><td>Verify latest MPC before exam</td></tr><tr><td><strong>CPI / GDP Base Years</strong></td><td>CPI: <strong>2024</strong> · GDP: <strong>2022–23</strong></td><td>Old notes still cite 2012 / 2011–12</td></tr><tr><td><strong>Core Industries</strong></td><td><strong>9</strong> (added <strong>Iron Ore</strong>, Jul 2026)</td><td>Older books say 8</td></tr><tr><td><strong>GST Slabs (post-Sep 2025)</strong></td><td>Main <strong>5% &amp; 18%</strong> · 40% luxury/sin</td><td>12% &amp; 28% slabs dropped</td></tr><tr><td><strong>Income-tax Act, 2025</strong></td><td>Replaced 1961 Act (w.e.f. 1 Apr 2026)</td><td>Still check new slab thresholds</td></tr><tr><td><strong>India Economy Rank (IMF 2026)</strong></td><td><strong>6th</strong> (projected to pass Japan in 2027)</td><td>Old notes say 4th/5th</td></tr></tbody></table></div>"
            }
          ],
          tip: byId[2].trick
        },
        ...["be-03", "be-04"].map(id => allQs.find(q => q.id === id)).filter(Boolean).map((q, i, arr) => ({ kind: "quiz", qid: q.id, label: `${q.examTag} · ${i + 1} of ${arr.length}` }))
      ]
    },
    {
      id: 7,
      title: "Committees, Reports & Business Slang (XAT + Banking)",
      summary: "All key committees · Global reports · Unicorn/Grey market/Shrinkflation · Old→New names & owners",
      steps: [
        {
          kind: "story",
          heading: "Connecting Committees, Brands & Start-up Vocabulary",
          text: [
            "Both Banking Mains and XAT love <strong>structural business literacy</strong>: knowing <em>which committee</em> built each institution (Hilton Young → RBI, Gorwala → SBI, Shivaraman → NABARD, Nachiket Mor → Payments &amp; Small Finance Banks, Urjit Patel → MPC, P.J. Nayak → FSIB), <em>which body</em> publishes each global report, and decoding everyday <strong>business slang</strong> (like XAT asking <em>grey market</em>, <em>shrinkflation</em>, <em>cockroach</em>, <em>showrooming</em>, <em>dogfooding</em>, and <em>hundi</em>!).",
            "Also watch the <strong>Old Name → New Name</strong> and <strong>Who Owns What</strong> families — they appear in XAT almost every year (Google→Alphabet, Facebook→Meta, UTI Bank→Axis Bank, Zomato Ltd→Eternal, Adani Wilmar→AWL Agri Business, Tata Global Beverages→Tata Consumer Products)."
          ],
          tip: "Grey market = <strong>genuine</strong> goods, unauthorised channel (NOT fake/counterfeit, NOT illegal black market!)."
        },
        {
          kind: "cards",
          heading: "Committees, Global Reports & XAT Business Pack",
          items: [
            ...byId[2].formulas.slice(4),
            {
              label: "Business &amp; Start-up Slang (XAT Repeat Family)",
              wide: true,
              html: "<div class=\"gk-table-wrap\"><table class=\"gk-tbl\"><thead><tr><th>Term</th><th>Plain Meaning</th><th>Trap Contrast</th></tr></thead><tbody><tr><td><strong>Unicorn / Cockroach</strong></td><td>$1B+ private start-up / lean survivor</td><td>Cockroach prioritizes survival over burn</td></tr><tr><td><strong>Grey Market</strong></td><td>Genuine goods, unauthorised channel</td><td>NOT fake (counterfeit) or black market</td></tr><tr><td><strong>Shrinkflation / Skimpflation</strong></td><td>Smaller pack / lower quality, same price</td><td>Size vs quality drop</td></tr><tr><td><strong>Dogfooding / Showrooming</strong></td><td>Staff using own product / browse store, buy online</td><td>Internal use vs retail leakage</td></tr><tr><td><strong>Poison Pill / White Knight</strong></td><td>Anti-takeover defence / friendly rescuer buyer</td><td>Hostile M&amp;A pair</td></tr><tr><td><strong>Hundi / Bootstrapping</strong></td><td>Traditional written payment order / self-funded growth</td><td>Classic XAT finance terms</td></tr><tr><td><strong>SaaSpocalypse / Tokenmaxxing</strong></td><td>2026 software-stock AI dip / max AI token push</td><td>2026 tech-business buzzwords</td></tr></tbody></table></div>"
            },
            {
              label: "Old → New Company Names &amp; Brand Owners",
              wide: true,
              html: "<div class=\"gk-table-wrap\"><table class=\"gk-tbl\"><thead><tr><th>Old → New Name</th><th>Brand → Parent Owner</th></tr></thead><tbody><tr><td>BackRub → <strong>Google → Alphabet</strong></td><td>Jaguar Land Rover, Tetley, Air India, BigBasket → <strong>Tata</strong></td></tr><tr><td>Facebook → <strong>Meta</strong> · Twitter → <strong>X</strong></td><td>Royal Enfield → <strong>Eicher Motors</strong> · Campa → <strong>Reliance</strong></td></tr><tr><td>Zomato Ltd → <strong>Eternal</strong> · UTI Bank → <strong>Axis Bank</strong></td><td>Thums Up → <strong>Coca-Cola</strong> · Horlicks (IN) → <strong>HUL</strong></td></tr><tr><td>Andersen Consulting → <strong>Accenture</strong></td><td>Dettol → <strong>Reckitt</strong> · Maggi → <strong>Nestlé</strong> · Flipkart → <strong>Walmart</strong></td></tr><tr><td>Tata Global Bev. → <strong>Tata Consumer</strong></td><td>LinkedIn, GitHub → <strong>Microsoft</strong> · MGM → <strong>Amazon</strong></td></tr><tr><td>Philip Morris → <strong>Altria</strong> · Blue Ribbon → <strong>Nike</strong></td><td>Volvo Cars → <strong>Geely</strong> · Saffola → <strong>Marico</strong> · Aashirvaad → <strong>ITC</strong></td></tr></tbody></table></div>"
            }
          ],
          tip: "Airlines &amp; countries quick check: KLM (Netherlands), Lufthansa (Germany), Qantas (Australia), Garuda (Indonesia), Aeroflot (Russia), El Al (Israel), LOT (Poland), TAP (Portugal), Iberia (Spain), Druk Air (Bhutan)."
        },
      ]
    }
  ];

  return {
    intro: [{
      id: "start",
      title: "Start here",
      sections: [
        ["Story-first learning", "Instead of dry bullet lists, each unit reads like a connected narrative — showing <strong>why</strong> the RBI, SBI, SEBI, NABARD, and UPI were created in sequence, and how committees link to the institutions they spawned."],
        ["Active recall", "Tap <strong>Test recall (blur)</strong> inside any Concept Card step to hide answers and quiz yourself like flashcards."],
        ["Live PYQ pool", "Every topic links directly into <strong>Mock Portal → Topic Drill</strong> (zero duplicated full PYQs). Mutable rates &amp; officeholders are flagged <em>[verify live]</em>."]
      ]
    }],
    chapters: [
      ["Institutions & Origin Stories", 1, 4],
      ["Payments, Policy & Business", 5, 7]
    ],
    sessions
  };
})();
