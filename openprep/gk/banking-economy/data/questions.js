// Banking & Economy — 153 offline MCQs & PYQs
window.BANKING_ECONOMY_QUESTIONS = [
  {
    "id": "be-01",
    "topic": "Banking & Finance",
    "examTag": "Concept Check",
    "prompt": "Match the financial regulator with its headquarters city: which pairing is CORRECT?",
    "options": [
      "PFRDA — Mumbai",
      "IRDAI — Hyderabad",
      "SIDBI — New Delhi",
      "NABARD — Lucknow"
    ],
    "answer": 1,
    "explanation": "<strong>IRDAI</strong> is headquartered in <strong>Hyderabad</strong>. Correct mappings for the others: PFRDA → New Delhi, SIDBI → Lucknow, NABARD → Mumbai.",
    "hook": "Memory cluster: <strong>P</strong>FRDA/<strong>N</strong>HB = New Delhi · <strong>I</strong>RDAI = Hyderabad · <strong>S</strong>IDBI = Lucknow · almost everyone else = Mumbai.",
    "type": "mcq",
    "topics": [
      "banking-finance"
    ],
    "subtopic": "financial-markets"
  },
  {
    "id": "be-02",
    "topic": "Banking & Finance",
    "examTag": "Concept Check",
    "prompt": "In India's 11-character IFSC code and 9-digit MICR cheque code, which digit position is always fixed at zero (<code>0</code>) in IFSC, and what do the middle 3 digits of MICR indicate?",
    "options": [
      "4th character; City code",
      "5th character; Bank code",
      "5th character; Branch code",
      "6th character; Bank code"
    ],
    "answer": 1,
    "explanation": "IFSC = 4-char bank + reserved <strong>5th char (<code>0</code>)</strong> + 6-char branch. MICR = 3 City + <strong>3 Bank (middle)</strong> + 3 Branch.",
    "hook": "IFSC = <code>AAAA0BBBBBB</code> (zero sits at index 5) · MICR = <code>City–Bank–Branch</code> (3-3-3).",
    "type": "mcq",
    "topics": [
      "banking-finance"
    ],
    "subtopic": "upi-payments"
  },
  {
    "id": "be-03",
    "topic": "Economy & RBI Policy",
    "examTag": "Concept Check",
    "prompt": "When RBI wants to tighten system liquidity without changing the Repo Rate, which instrument requires banks to hold more cash directly with the RBI earning zero interest?",
    "options": [
      "SLR (Statutory Liquidity Ratio)",
      "MSF (Marginal Standing Facility)",
      "CRR (Cash Reserve Ratio)",
      "SDF (Standing Deposit Facility)"
    ],
    "answer": 2,
    "explanation": "<strong>CRR</strong> mandates keeping a percentage of NDTL as cash with RBI earning <strong>0% interest</strong>. SLR is held by banks themselves in liquid assets/G-Secs; SDF pays below Repo without collateral.",
    "hook": "<strong>C</strong>RR = <strong>C</strong>ash parked with RBI (0% interest). Higher CRR = less lendable cash.",
    "type": "mcq",
    "topics": [
      "economy-rbi"
    ],
    "subtopic": "monetary-policy"
  },
  {
    "id": "be-04",
    "topic": "Economy & RBI Policy",
    "examTag": "Concept Check",
    "prompt": "If a government's Fiscal Deficit is ₹18 lakh crore and its Interest Payments are ₹11 lakh crore, what is its Primary Deficit?",
    "options": [
      "₹7 lakh crore",
      "₹11 lakh crore",
      "₹18 lakh crore",
      "₹29 lakh crore"
    ],
    "answer": 0,
    "explanation": "<strong>Primary Deficit = Fiscal Deficit − Interest Payments</strong> = 18 − 11 = <strong>₹7 lakh crore</strong>. It isolates borrowing driven by current-year policy choices excluding past debt servicing.",
    "hook": "Primary = Fiscal minus past Interest (strip out yesterday's debt bill).",
    "type": "mcq",
    "topics": [
      "economy-rbi"
    ],
    "subtopic": "budget-survey"
  },
  {
    "id": "be-trap-02",
    "topic": "Banking & Finance",
    "examTag": "Future Trap",
    "prompt": "Where is the Institute for Development and Research in Banking Technology (IDRBT), established by RBI in 1996, located?",
    "options": [
      "Mumbai",
      "Bengaluru",
      "Chennai",
      "Hyderabad",
      "Pune"
    ],
    "answer": 3,
    "explanation": "IDRBT is located in Hyderabad, whereas ReBIT is in Mumbai and RBIH is in Bengaluru.",
    "hook": "Extracted from IBPS RRB Clerk Mains 2025 domain sweep.",
    "type": "mcq",
    "topics": [
      "banking-finance"
    ],
    "subtopic": "banking-terms"
  },
  {
    "id": "be-trap-03",
    "topic": "Banking & Finance",
    "examTag": "Future Trap",
    "prompt": "Which Public Sector Bank was amalgamated into Chennai-headquartered Indian Bank effective April 1, 2020?",
    "options": [
      "Syndicate Bank",
      "Allahabad Bank",
      "Corporation Bank",
      "Andhra Bank",
      "Oriental Bank of Commerce"
    ],
    "answer": 1,
    "explanation": "Kolkata-headquartered Allahabad Bank merged into Indian Bank on April 1, 2020.",
    "hook": "Extracted from IBPS RRB Clerk Mains 2025 domain sweep.",
    "type": "mcq",
    "topics": [
      "banking-finance"
    ],
    "subtopic": "banking-terms"
  },
  {
    "id": "be-trap-04",
    "topic": "Banking & Finance",
    "examTag": "Future Trap",
    "prompt": "Which committee recommended the establishment of NABARD in 1982?",
    "options": [
      "Narasimham Committee",
      "B. Sivaraman Committee (CRAFICARD)",
      "Nachiket Mor Committee",
      "Urjit Patel Committee",
      "Kelkar Committee"
    ],
    "answer": 1,
    "explanation": "NABARD was established on July 12, 1982 under the NABARD Act, 1981 on the recommendation of the B. Sivaraman Committee.",
    "hook": "Extracted from IBPS RRB Clerk Mains 2025 domain sweep.",
    "type": "mcq",
    "topics": [
      "banking-finance"
    ],
    "subtopic": "banking-terms"
  },
  {
    "id": "be-trap-05",
    "topic": "Banking & Finance",
    "examTag": "Future Trap",
    "prompt": "How many characters are present in an Indian Financial System Code (IFSC)?",
    "options": [
      "9",
      "10",
      "11",
      "12",
      "16"
    ],
    "answer": 2,
    "explanation": "IFSC has 11 alphanumeric characters (4 bank code + '0' + 6 branch code), whereas UAN and PRAN have 12 digits and MICR has 9 digits.",
    "hook": "Extracted from IBPS RRB Clerk Mains 2025 domain sweep.",
    "type": "mcq",
    "topics": [
      "banking-finance"
    ],
    "subtopic": "upi-payments"
  },
  {
    "id": "be-trap-15",
    "topic": "Banking & Finance",
    "examTag": "Future Trap",
    "prompt": "Which of the following Public Sector Banks is headquartered in Bengaluru?",
    "options": [
      "Indian Bank",
      "Union Bank of India",
      "Canara Bank",
      "Bank of Baroda",
      "UCO Bank"
    ],
    "answer": 2,
    "explanation": "Canara Bank is headquartered in Bengaluru; Bank of Baroda is in Vadodara; UCO Bank is in Kolkata.",
    "hook": "Extracted from IBPS RRB Clerk Mains 2025 domain sweep.",
    "type": "mcq",
    "topics": [
      "banking-finance"
    ],
    "subtopic": "banking-terms"
  },
  {
    "id": "be-sbi-001",
    "topic": "Banking & Finance",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "The headquarters of the Reserve Bank of India is located in:",
    "options": [
      "New Delhi",
      "Mumbai",
      "Kolkata",
      "Chennai",
      "Bengaluru"
    ],
    "answer": 1,
    "explanation": "Created following the Hilton Young Commission (1926), the RBI began operations as a private shareholders' bank on 1 April 1935 in Kolkata. In 1937, its central office shifted permanently to Mumbai to stay closer to India's deepening money, securities, and foreign exchange markets, before being nationalized on 1 January 1949.<br><br><strong>Option Breakdown:</strong><br>• New Delhi: Seat of the Union Government and Ministry of Finance, not RBI's central office.<br>• Mumbai: Correct — permanent central office since 1937.<br>• Kolkata: Original headquarters from 1935 to 1937; classic historical trap.<br>• Chennai: Major southern regional banking center, not central HQ.<br>• Bengaluru: Tech hub and home to RBIH, not RBI's central HQ.",
    "type": "mcq",
    "topics": [
      "banking-finance",
      "govt-schemes",
      "economy-rbi",
      "science-tech",
      "static-gk",
      "current-affairs-national"
    ],
    "hook": "When did RBI shift its central office from Kolkata to Mumbai? (1937) | Which commission recommended RBI's creation? (Hilton Young Commission)"
  },
  {
    "id": "be-sbi-002",
    "topic": "Banking & Finance",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "The headquarters of the State Bank of India is located in:",
    "options": [
      "New Delhi",
      "Kolkata",
      "Mumbai",
      "Chennai",
      "Hyderabad"
    ],
    "answer": 2,
    "explanation": "Tracing its lineage to the three Presidency Banks (Calcutta 1806, Bombay 1840, Madras 1843) amalgamated into the Imperial Bank of India in 1921, SBI was reconstituted under the SBI Act, 1955 on 1 July 1955 with its corporate center at State Bank Bhavan, Mumbai.<br><br><strong>Option Breakdown:</strong><br>• New Delhi: Major administrative/LHO presence, not corporate HQ.<br>• Kolkata: Birthplace of Bank of Calcutta (1806), frequent heritage trap.<br>• Mumbai: Correct — Corporate Center at Nariman Point, Mumbai.<br>• Chennai: Former Bank of Madras seat and LHO circle, not central HQ.<br>• Hyderabad: Former State Bank of Hyderabad seat (merged 2017), not SBI HQ.",
    "type": "mcq",
    "topics": [
      "banking-finance",
      "static-gk",
      "current-affairs-national"
    ],
    "hook": "In which year were the three Presidency Banks amalgamated into Imperial Bank of India? (1921)"
  },
  {
    "id": "be-sbi-003",
    "topic": "Banking & Finance",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "NABARD's headquarters is located in:",
    "options": [
      "New Delhi",
      "Mumbai",
      "Pune",
      "Hyderabad",
      "Chennai"
    ],
    "answer": 1,
    "explanation": "Acting on the B. Sivaraman Committee (CRAFICARD) recommendations, Parliament passed the NABARD Act, 1981, establishing NABARD on 12 July 1982 in Mumbai to unify rural, agricultural, and cottage industry credit.<br><br><strong>Option Breakdown:</strong><br>• New Delhi: Houses Agriculture & Finance Ministries, not NABARD HQ.<br>• Mumbai: Correct — apex rural development bank headquartered in Mumbai.<br>• Pune: Cooperative/agricultural banking training hub, not NABARD HQ.<br>• Hyderabad: Home to NIRDPR, not NABARD.<br>• Chennai: Major southern financial center, not NABARD HQ.",
    "type": "mcq",
    "topics": [
      "banking-finance",
      "science-tech",
      "static-gk",
      "current-affairs-national"
    ],
    "hook": "Which committee recommended the creation of NABARD? (B. Sivaraman Committee)"
  },
  {
    "id": "be-sbi-004",
    "topic": "Banking & Finance",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "The headquarters of SEBI (Securities and Exchange Board of India) is located in:",
    "options": [
      "New Delhi",
      "Mumbai",
      "Ahmedabad",
      "Kolkata",
      "Bengaluru"
    ],
    "answer": 1,
    "explanation": "Initially set up as a non-statutory body on 12 April 1988, SEBI gained statutory powers via the SEBI Act, 1992 to regulate capital markets and protect investors, anchored in Mumbai (BKC) alongside BSE and NSE.<br><br><strong>Option Breakdown:</strong><br>• New Delhi: Northern regional office only, not HQ.<br>• Mumbai: Correct — Bandra Kurla Complex, Mumbai.<br>• Ahmedabad: GIFT City IFSC is regulated by IFSCA, not SEBI HQ.<br>• Kolkata: Eastern regional office, not HQ.<br>• Bengaluru: Local office, not HQ.",
    "type": "mcq",
    "topics": [
      "banking-finance",
      "science-tech",
      "static-gk",
      "current-affairs-national"
    ],
    "hook": "In which year did SEBI receive statutory status? (1992, under SEBI Act 1992)"
  },
  {
    "id": "be-sbi-005",
    "topic": "Banking & Finance",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "The headquarters of IRDAI (Insurance Regulatory and Development Authority of India) is located in:",
    "options": [
      "Mumbai",
      "New Delhi",
      "Hyderabad",
      "Chennai",
      "Pune"
    ],
    "answer": 2,
    "explanation": "Following the R. N. Malhotra Committee (1993-94) recommendations on insurance sector reforms, IRDAI was constituted under the IRDA Act, 1999 (statutory in 2000) and headquartered in Hyderabad rather than Mumbai.<br><br><strong>Option Breakdown:</strong><br>• Mumbai: Top distractor — most regulators sit in Mumbai, making IRDAI a classic exception.<br>• New Delhi: Central government seat, not IRDAI HQ.<br>• Hyderabad: Correct — IRDAI headquarters is in Hyderabad.<br>• Chennai: Major southern commercial hub, often confused with Hyderabad.<br>• Pune: Home to National Insurance Academy, not IRDAI HQ.",
    "type": "mcq",
    "topics": [
      "banking-finance",
      "books-authors",
      "science-tech",
      "static-gk",
      "current-affairs-national"
    ],
    "hook": "Which committee recommended insurance sector reforms leading to IRDAI? (Malhotra Committee)"
  },
  {
    "id": "be-sbi-006",
    "topic": "Banking & Finance",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "The headquarters of NPCI (National Payments Corporation of India) is located in:",
    "options": [
      "New Delhi",
      "Mumbai",
      "Pune",
      "Bengaluru",
      "Hyderabad"
    ],
    "answer": 1,
    "explanation": "Incorporated in 2008 under the Payment and Settlement Systems Act, 2007 as an initiative of the RBI and Indian Banks' Association (IBA), NPCI operates India's retail payment rails (UPI, IMPS, RuPay, AePS, NACH, FASTag) from Mumbai.<br><br><strong>Option Breakdown:</strong><br>• New Delhi: Policy ministries, not NPCI HQ.<br>• Mumbai: Correct — NPCI is headquartered in Mumbai.<br>• Pune: IT/fintech hub, not NPCI HQ.<br>• Bengaluru: Fintech startup hub, tempting trap for payment tech.<br>• Hyderabad: Tech hub, not NPCI HQ.",
    "type": "mcq",
    "topics": [
      "banking-finance",
      "economy-rbi",
      "static-gk",
      "current-affairs-national"
    ],
    "hook": "Which two institutions promoted NPCI? (RBI and Indian Banks' Association)"
  },
  {
    "id": "be-sbi-007",
    "topic": "Banking & Finance",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "The headquarters of SIDBI (Small Industries Development Bank of India) is located in:",
    "options": [
      "Mumbai",
      "New Delhi",
      "Lucknow",
      "Kolkata",
      "Chennai"
    ],
    "answer": 2,
    "explanation": "Established on 2 April 1990 under the SIDBI Act, 1989 as the principal financial institution for MSME promotion, financing, and development, SIDBI stands out by being headquartered in Lucknow rather than Mumbai.<br><br><strong>Option Breakdown:</strong><br>• Mumbai: Classic trap for all-India financial institutions.<br>• New Delhi: MSME Ministry location, not SIDBI HQ.<br>• Lucknow: Correct — SIDBI's head office is in Lucknow, UP.<br>• Kolkata: Eastern hub, not SIDBI HQ.<br>• Chennai: Southern hub, not SIDBI HQ.",
    "type": "mcq",
    "topics": [
      "banking-finance",
      "static-gk",
      "current-affairs-national"
    ],
    "hook": "Contrast SIDBI HQ (Lucknow) with NHB HQ (New Delhi) and NABARD HQ (Mumbai)."
  },
  {
    "id": "be-sbi-008",
    "topic": "Banking & Finance",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "The Bank for International Settlements (BIS) is headquartered in:",
    "options": [
      "Geneva",
      "Basel",
      "Zurich",
      "Frankfurt",
      "Vienna"
    ],
    "answer": 1,
    "explanation": "Founded in 1930, BIS serves as the 'central bank of central banks' and hosts the Basel Committee on Banking Supervision (BCBS), which sets global Basel III capital adequacy norms from Basel, Switzerland.<br><br><strong>Option Breakdown:</strong><br>• Geneva: Most famous Swiss international city, top distractor.<br>• Basel: Correct — Basel, Switzerland.<br>• Zurich: Swiss financial hub, not BIS HQ.<br>• Frankfurt: HQ of the European Central Bank (ECB), not BIS.<br>• Vienna: HQ of OPEC and IAEA, not BIS.",
    "type": "mcq",
    "topics": [
      "banking-finance",
      "static-gk",
      "current-affairs-intl",
      "current-affairs-national"
    ],
    "hook": "Which city hosts both BIS and the Financial Stability Board (FSB)? (Basel)"
  },
  {
    "id": "be-sbi-009",
    "topic": "Economy & RBI Policy",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "Which organisation publishes the annual World 'Economic Outlook' report?",
    "options": [
      "World Bank",
      "International Monetary Fund",
      "WTO",
      "Asian Development Bank",
      "OECD"
    ],
    "answer": 1,
    "explanation": "The World Economic Outlook (WEO) is the IMF's flagship biannual surveillance publication (April & October) projecting global GDP growth, inflation, fiscal deficits, and external balances.<br><br><strong>Option Breakdown:</strong><br>• World Bank: Publishes Global Economic Prospects & World Development Report.<br>• International Monetary Fund: Correct — publishes World Economic Outlook & Global Financial Stability Report.<br>• WTO: Publishes World Trade Report.<br>• Asian Development Bank: Publishes Asian Development Outlook (ADO).<br>• OECD: Publishes OECD Economic Outlook.",
    "type": "mcq",
    "topics": [
      "economy-rbi",
      "static-gk",
      "current-affairs-intl"
    ],
    "hook": "Match report to publisher: World Economic Outlook (IMF) vs Global Economic Prospects (World Bank) vs Asian Development Outlook (ADB)."
  },
  {
    "id": "be-sbi-010",
    "topic": "Economy & RBI Policy",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "Which organisation publishes the 'Ease of Doing Business' related Doing Business report (historically)?",
    "options": [
      "World Bank",
      "IMF",
      "WTO",
      "United Nations",
      "ADB"
    ],
    "answer": 0,
    "explanation": "Published by the World Bank Group until its discontinuation in September 2021 due to data irregularities, the Doing Business index ranked business-regulation efficiency and was later succeeded by the B-READY framework.<br><br><strong>Option Breakdown:</strong><br>• World Bank: Correct — historical publisher of Doing Business.<br>• IMF: Focuses on macroeconomic/monetary stability, not Doing Business rankings.<br>• WTO: Focuses on multilateral trade rules.<br>• United Nations: UNDP publishes Human Development Report (HDI), not Doing Business.<br>• ADB: Regional Asian development lender.",
    "type": "mcq",
    "topics": [
      "economy-rbi",
      "static-gk",
      "current-affairs-intl"
    ],
    "hook": "Which new World Bank assessment framework succeeded the discontinued Doing Business report? (Business Ready / B-READY)"
  },
  {
    "id": "be-sbi-011",
    "topic": "Banking & Finance",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "The Financial Action Task Force (FATF), which combats money laundering, is headquartered in:",
    "options": [
      "Geneva",
      "Paris",
      "Brussels",
      "The Hague",
      "Vienna"
    ],
    "answer": 1,
    "explanation": "Founded in 1989 by the G7 (with India joining as a full member in 2010), FATF sets global AML/CFT standards and maintains the Grey List and Black List from its secretariat in Paris, France.<br><br><strong>Option Breakdown:</strong><br>• Geneva: WTO/WHO hub, not FATF.<br>• Paris: Correct — hosted at OECD headquarters in Paris.<br>• Brussels: EU & SWIFT HQ, not FATF.<br>• The Hague: International judicial hub (ICJ), not FATF.<br>• Vienna: UNODC & IAEA HQ, not FATF.",
    "type": "mcq",
    "topics": [
      "banking-finance",
      "static-gk",
      "current-affairs-intl",
      "current-affairs-national"
    ],
    "hook": "In which year did India become a full member of FATF? (2010)"
  },
  {
    "id": "be-sbi-012",
    "topic": "Banking & Finance",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "SWIFT, the messaging network used for international banking transactions, is headquartered in:",
    "options": [
      "Brussels",
      "Geneva",
      "Frankfurt",
      "London",
      "New York"
    ],
    "answer": 0,
    "explanation": "Founded in 1973 (live 1977) as a cooperative society of banks, SWIFT (Society for Worldwide Interbank Financial Telecommunication) powers secure cross-border financial messaging and BIC codes from near Brussels, Belgium.<br><br><strong>Option Breakdown:</strong><br>• Brussels: Correct — La Hulpe / Brussels, Belgium.<br>• Geneva: Swiss diplomatic hub, not SWIFT.<br>• Frankfurt: ECB HQ, not SWIFT.<br>• London: FX trading hub, not SWIFT.<br>• New York: CHIPS/Fedwire hub, not SWIFT.",
    "type": "mcq",
    "topics": [
      "banking-finance",
      "static-gk"
    ],
    "hook": "How many characters are in a standard SWIFT / BIC code? (8 or 11 characters)"
  },
  {
    "id": "be-sbi-013",
    "topic": "Banking & Finance",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "The headquarters of the National Housing Bank (NHB) is located in:",
    "options": [
      "Mumbai",
      "New Delhi",
      "Lucknow",
      "Pune",
      "Kolkata"
    ],
    "answer": 1,
    "explanation": "Established on 9 July 1988 under the NHB Act, 1987 as the apex housing finance institution (now 100% Government of India owned since 2019), NHB is headquartered in New Delhi.<br><br><strong>Option Breakdown:</strong><br>• Mumbai: Classic trap — most Indian apex banks sit in Mumbai, whereas NHB is in New Delhi.<br>• New Delhi: Correct — India Habitat Centre, New Delhi.<br>• Lucknow: HQ of SIDBI (Q7), not NHB.<br>• Pune: Banking training center, not NHB.<br>• Kolkata: Eastern hub, not NHB.",
    "type": "mcq",
    "topics": [
      "banking-finance",
      "economy-rbi",
      "static-gk",
      "current-affairs-national"
    ],
    "hook": "From which institution did the Government of India acquire 100% shareholding of NHB in 2019? (RBI)"
  },
  {
    "id": "be-sbi-014",
    "topic": "Banking & Finance",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "The headquarters of the Export-Import Bank of India (EXIM Bank) is located in:",
    "options": [
      "New Delhi",
      "Mumbai",
      "Chennai",
      "Kolkata",
      "Ahmedabad"
    ],
    "answer": 1,
    "explanation": "Created under the EXIM Bank of India Act, 1981 and operational since March 1982 to finance and promote India's cross-border trade and overseas lines of credit, EXIM Bank is headquartered in Mumbai.<br><br><strong>Option Breakdown:</strong><br>• New Delhi: Commerce Ministry location, not EXIM Bank HQ.<br>• Mumbai: Correct — Maker Chambers, Nariman Point, Mumbai.<br>• Chennai: Southern port hub, not EXIM Bank HQ.<br>• Kolkata: Eastern port hub, not EXIM Bank HQ.<br>• Ahmedabad: Commercial center, not EXIM Bank HQ.",
    "type": "mcq",
    "topics": [
      "banking-finance",
      "static-gk",
      "current-affairs-national"
    ],
    "hook": "Name the two major All-India Financial Institutions established in 1982. (EXIM Bank and NABARD)"
  },
  {
    "id": "be-sbi-015",
    "topic": "Banking & Finance",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "The headquarters of the Deposit Insurance and Credit Guarantee Corporation (DICGC) is located in:",
    "options": [
      "New Delhi",
      "Mumbai",
      "Pune",
      "Nagpur",
      "Chennai"
    ],
    "answer": 1,
    "explanation": "Formed on 15 July 1978 under the DICGC Act, 1961 as a wholly owned subsidiary of the RBI, DICGC insures bank deposits up to ₹5 lakh per depositor per bank from its headquarters in Mumbai.<br><br><strong>Option Breakdown:</strong><br>• New Delhi: Political capital, not DICGC HQ.<br>• Mumbai: Correct — wholly owned RBI subsidiary in Mumbai.<br>• Pune: Banking/cooperative hub, not DICGC HQ.<br>• Nagpur: RBI regional office, not DICGC HQ.<br>• Chennai: Southern banking hub, not DICGC HQ.",
    "type": "mcq",
    "topics": [
      "banking-finance",
      "economy-rbi",
      "static-gk",
      "current-affairs-intl",
      "current-affairs-national"
    ],
    "hook": "What is the maximum deposit insurance coverage provided by DICGC per depositor per bank? (₹5 lakh)"
  },
  {
    "id": "be-sbi-016",
    "topic": "Banking & Finance",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "The headquarters of the Pension Fund Regulatory and Development Authority (PFRDA) is located in:",
    "options": [
      "Mumbai",
      "New Delhi",
      "Hyderabad",
      "Bengaluru",
      "Chennai"
    ],
    "answer": 1,
    "explanation": "Set up in 2003 and given statutory status under the PFRDA Act, 2013 to regulate the National Pension System (NPS) and Atal Pension Yojana (APY), PFRDA is headquartered in New Delhi.<br><br><strong>Option Breakdown:</strong><br>• Mumbai: Trap — SEBI is in Mumbai, not PFRDA.<br>• New Delhi: Correct — PFRDA headquarters is in New Delhi.<br>• Hyderabad: Trap — IRDAI is in Hyderabad, not PFRDA.<br>• Bengaluru: Tech hub, not PFRDA.<br>• Chennai: Southern hub, not PFRDA.",
    "type": "mcq",
    "topics": [
      "banking-finance",
      "books-authors",
      "govt-schemes",
      "science-tech",
      "static-gk",
      "current-affairs-national"
    ],
    "hook": "Trio check: SEBI = Mumbai | IRDAI = Hyderabad | PFRDA = New Delhi."
  },
  {
    "id": "be-sbi-017",
    "topic": "Banking & Finance",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "The Institute for Development and Research in Banking Technology (IDRBT) is located in:",
    "options": [
      "Pune",
      "Hyderabad",
      "Mumbai",
      "Chennai",
      "Bengaluru"
    ],
    "answer": 1,
    "explanation": "Established by the RBI in 1996 to spearhead banking technology research, financial network infrastructure (INFINET/SFMS), and cybersecurity standards, IDRBT is located in Hyderabad.<br><br><strong>Option Breakdown:</strong><br>• Pune: Home to NIBM (Q39), not IDRBT.<br>• Hyderabad: Correct — Masab Tank, Hyderabad.<br>• Mumbai: RBI central office, not IDRBT.<br>• Chennai: Southern hub, not IDRBT.<br>• Bengaluru: IT capital trap, not IDRBT.",
    "type": "mcq",
    "topics": [
      "banking-finance",
      "economy-rbi"
    ],
    "hook": "Pair check: IDRBT (Banking Tech) = Hyderabad | NIBM (Bank Management) = Pune."
  },
  {
    "id": "be-sbi-018",
    "topic": "Economy & RBI Policy",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "The National Institute of Bank Management (NIBM) is located in:",
    "options": [
      "Mumbai",
      "Pune",
      "New Delhi",
      "Chandigarh",
      "Nagpur"
    ],
    "answer": 1,
    "explanation": "Founded in 1969 by the RBI in consultation with the Government of India as an apex institute for research, training, and consultancy in bank management, NIBM is located in Pune.<br><br><strong>Option Breakdown:</strong><br>• Mumbai: Default banking guess, not NIBM.<br>• Pune: Correct — Kondhwa, Pune.<br>• New Delhi: Political capital, not NIBM.<br>• Chandigarh: Northern hub, not NIBM.<br>• Nagpur: Central hub, not NIBM.",
    "type": "mcq",
    "topics": [
      "economy-rbi",
      "banking-finance",
      "static-gk",
      "current-affairs-national"
    ],
    "hook": "In which year was NIBM established? (1969, the same year as the first bank nationalization)"
  },
  {
    "id": "be-sbi-019",
    "topic": "Economy & RBI Policy",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "The Small Industries Development Bank of India (SIDBI) was established in which year?",
    "options": [
      "1988",
      "1990",
      "1995",
      "2000",
      "1985"
    ],
    "answer": 1,
    "explanation": "Created under the SIDBI Act, 1989 and commencing operations on 2 April 1990, SIDBI serves as the apex refinancing and developmental institution for India's MSME sector.<br><br><strong>Option Breakdown:</strong><br>• 1988: Establishment year of NHB (Q43), not SIDBI.<br>• 1990: Correct — 2 April 1990.<br>• 1995: WTO establishment year (Q13), not SIDBI.<br>• 2000: Turn-of-century distractor.<br>• 1985: Mid-1980s distractor.",
    "type": "mcq",
    "topics": [
      "economy-rbi",
      "banking-finance",
      "static-gk",
      "current-affairs-intl",
      "current-affairs-national"
    ],
    "hook": "Distinguish SIDBI Act year (1989) from SIDBI establishment year (1990)."
  },
  {
    "id": "be-sbi-020",
    "topic": "Economy & RBI Policy",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "EXIM Bank of India was established in which year?",
    "options": [
      "1982",
      "1969",
      "1990",
      "1975",
      "1995"
    ],
    "answer": 0,
    "explanation": "Enacted under the Export-Import Bank of India Act, 1981 and operational since March 1982, EXIM Bank finances and promotes India's international trade.<br><br><strong>Option Breakdown:</strong><br>• 1982: Correct — March 1982 (same year as NABARD).<br>• 1969: First bank nationalization (14 banks) & NIBM founding.<br>• 1990: SIDBI establishment year (Q40).<br>• 1975: RRB inception year (2 Oct 1975).<br>• 1995: WTO establishment year.",
    "type": "mcq",
    "topics": [
      "economy-rbi",
      "banking-finance",
      "static-gk",
      "current-affairs-intl",
      "current-affairs-national"
    ],
    "hook": "Which two apex financial institutions were both established in 1982? (EXIM Bank and NABARD)"
  },
  {
    "id": "be-sbi-021",
    "topic": "Economy & RBI Policy",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "NABARD was established in which year?",
    "options": [
      "1975",
      "1982",
      "1986",
      "1990",
      "1969"
    ],
    "answer": 1,
    "explanation": "Established on 12 July 1982 under the NABARD Act, 1981 following the B. Sivaraman Committee recommendations, NABARD unifies rural and agricultural development finance.<br><br><strong>Option Breakdown:</strong><br>• 1975: RRB inception year (2 Oct 1975) — classic rural-banking confusion trap.<br>• 1982: Correct — 12 July 1982.<br>• 1986: Mid-1980s distractor.<br>• 1990: SIDBI establishment year (Q40).<br>• 1969: First commercial bank nationalization.",
    "type": "mcq",
    "topics": [
      "economy-rbi",
      "banking-finance",
      "static-gk"
    ],
    "hook": "Did RRBs come before NABARD or after? (Before — RRBs started in 1975; NABARD in 1982)"
  },
  {
    "id": "be-sbi-022",
    "topic": "Economy & RBI Policy",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "The National Housing Bank (NHB) was established in which year?",
    "options": [
      "1982",
      "1988",
      "1990",
      "1995",
      "2000"
    ],
    "answer": 1,
    "explanation": "Set up on 9 July 1988 under the National Housing Bank Act, 1987, NHB regulates/refinances housing finance institutions and promotes affordable housing credit.<br><br><strong>Option Breakdown:</strong><br>• 1982: NABARD & EXIM Bank establishment year.<br>• 1988: Correct — 9 July 1988.<br>• 1990: SIDBI establishment year (Q40).<br>• 1995: Distractor.<br>• 2000: Distractor.",
    "type": "mcq",
    "topics": [
      "economy-rbi",
      "banking-finance",
      "static-gk"
    ],
    "hook": "Order of founding: NABARD & EXIM (1982) → NHB (1988) → SIDBI (1990)."
  },
  {
    "id": "be-sbi-023",
    "topic": "Economy & RBI Policy",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "The headquarters of the European Central Bank (ECB) is located in:",
    "options": [
      "Brussels",
      "Frankfurt",
      "Paris",
      "Strasbourg",
      "Berlin"
    ],
    "answer": 1,
    "explanation": "Established on 1 June 1998 to manage monetary policy and price stability for the Eurozone, the European Central Bank is headquartered in Frankfurt am Main, Germany.<br><br><strong>Option Breakdown:</strong><br>• Brussels: EU administrative center & SWIFT HQ — top distractor.<br>• Frankfurt: Correct — Frankfurt am Main, Germany.<br>• Paris: French capital, not ECB HQ.<br>• Strasbourg: Seat of European Parliament, not ECB HQ.<br>• Berlin: Capital of Germany, not ECB HQ.",
    "type": "mcq",
    "topics": [
      "economy-rbi",
      "banking-finance",
      "static-gk"
    ],
    "hook": "Do not pick Brussels (EU HQ) or Berlin (German capital) for the ECB — it sits in Frankfurt."
  },
  {
    "id": "be-sbi-024",
    "topic": "Banking & Finance",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "The Bank of England, the central bank of the United Kingdom, is headquartered in:",
    "options": [
      "Manchester",
      "London",
      "Edinburgh",
      "Birmingham",
      "Cardiff"
    ],
    "answer": 1,
    "explanation": "Founded in 1694 and nationalized in 1946, the Bank of England ('the Old Lady of Threadneedle Street') is the world's second-oldest central bank, headquartered in the City of London.<br><br><strong>Option Breakdown:</strong><br>• Manchester: Northern English city, not central bank HQ.<br>• London: Correct — Threadneedle Street, London.<br>• Edinburgh: Scottish capital & banking hub, not UK central bank HQ.<br>• Birmingham: English city, not central bank HQ.<br>• Cardiff: Welsh capital, not central bank HQ.",
    "type": "mcq",
    "topics": [
      "banking-finance",
      "static-gk"
    ],
    "hook": "Which central bank is the oldest in the world, predating the Bank of England (1694)? (Sveriges Riksbank of Sweden, 1668)"
  },
  {
    "id": "be-sbi-025",
    "topic": "Banking & Finance",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "The Regional Rural Banks (RRBs) in India are jointly sponsored by the Central Government, State Government and:",
    "options": [
      "A private bank",
      "A sponsor scheduled commercial bank",
      "NABARD alone",
      "SEBI",
      "A foreign bank"
    ],
    "answer": 1,
    "explanation": "Recommended by the M. Narasimham Working Group (1975) and governed by the RRB Act, 1976 (first RRBs started 2 October 1975), RRBs follow a tripartite equity ratio of 50% Central Govt : 15% State Govt : 35% Sponsor Scheduled Commercial Bank.<br><br><strong>Option Breakdown:</strong><br>• A private bank: Sponsorship is vested in a designated scheduled commercial bank (historically PSBs).<br>• A sponsor scheduled commercial bank: Correct — holds 35% equity.<br>• NABARD alone: Refinances and supervises RRBs (since 1982), but is not one of the three equity sponsors.<br>• SEBI: Capital markets regulator, no RRB role.<br>• A foreign bank: Not a statutory RRB sponsor.",
    "type": "mcq",
    "topics": [
      "banking-finance",
      "current-affairs-national"
    ],
    "hook": "What is the exact equity shareholding ratio of Central Govt, State Govt, and Sponsor Bank in an RRB? (50 : 15 : 35)"
  },
  {
    "id": "be-sbi-026",
    "topic": "Banking & Finance",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "The Narasimham Committee (1991) is associated with reforms in which sector?",
    "options": [
      "Insurance sector",
      "Banking sector",
      "Capital markets sector",
      "Taxation sector",
      "Agriculture sector"
    ],
    "answer": 1,
    "explanation": "Constituted in 1991 under former RBI Governor M. Narasimham against the backdrop of India's balance-of-payments crisis and high financial repression, the first Narasimham Committee laid the blueprint for liberalising Indian banking—recommending phasing out directed credit/administered interest rates, introducing capital adequacy norms, pruning SLR/CRR over time, and opening space for private and foreign competition.<br><br><strong>Option Breakdown:</strong><br>• Option 1 (Insurance sector): Associated with the Malhotra Committee (Q2), not Narasimham.<br>• Option 2 (Banking sector): Correct — M. Narasimham chaired the 1991 Committee on the Financial System.<br>• Option 3 (Capital markets sector): Covered by SEBI/capital market reform bodies rather than Narasimham's core banking remit.<br>• Option 4 (Taxation sector): Early 1990s tax reforms were led by the Raja Chelliah Committee.<br>• Option 5 (Agriculture sector): Rural credit architecture has separate panels, distinct from Narasimham's core mandate.",
    "type": "mcq",
    "topics": [
      "banking-finance",
      "economy-rbi",
      "science-tech",
      "current-affairs-national"
    ],
    "hook": "Links to Q4 (Narasimham-II, 1998) and Q17 (PSB consolidation). Trap: Confusing Narasimham-I (1991 liberalisation/SLR/CRR) with Narasimham-II (1998 NPA management)."
  },
  {
    "id": "be-sbi-027",
    "topic": "Economy & RBI Policy",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "The Malhotra Committee is associated with reforms in which sector?",
    "options": [
      "Banking sector",
      "Insurance sector",
      "Capital markets sector",
      "Taxation sector",
      "Pension sector"
    ],
    "answer": 1,
    "explanation": "Set up in 1993 under former RBI Governor R.N. Malhotra to examine the insurance industry's structure, efficiency, and regulation ahead of opening the sector to private players, its report paved the way for ending the public-sector monopoly and establishing an independent insurance regulator.<br><br><strong>Option Breakdown:</strong><br>• Option 1 (Banking sector): Narasimham Committee domain (Q1, Q4).<br>• Option 2 (Insurance sector): Correct — R.N. Malhotra chaired the 1993 Committee on Reforms in the Insurance Sector.<br>• Option 3 (Capital markets sector): Distinct from Malhotra's insurance remit.<br>• Option 4 (Taxation sector): Distractor testing 1990s reform committee recall.<br>• Option 5 (Pension sector): Pension regulation evolved separately under PFRDA / OASIS context.",
    "type": "mcq",
    "topics": [
      "economy-rbi",
      "banking-finance",
      "static-gk"
    ],
    "hook": "Connects to Q20, Q21, Q22, and Q50 (sectoral regulators vs unified regulator). Trap: Mixing up Malhotra (insurance) with Vaghul (money market) or Khan (NBFC convergence)."
  },
  {
    "id": "be-sbi-028",
    "topic": "Banking & Finance",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "The Nachiket Mor Committee's recommendations led to the establishment of which type of banks in India?",
    "options": [
      "Public Sector Banks",
      "Payments Banks",
      "Cooperative Banks",
      "Foreign Banks",
      "Development Banks"
    ],
    "answer": 1,
    "explanation": "The RBI constituted the Committee on Comprehensive Financial Services for Small Businesses and Low-Income Households under Nachiket Mor (2013–2014). It recommended differentiated bank licences—specifically Payments Banks—to expand payments and savings access to unbanked and underserved households without full-fledged lending risk.<br><br><strong>Option Breakdown:</strong><br>• Option 1 (Public Sector Banks): Originated via 1955 SBI creation and 1969/1980 nationalisations (Q33–Q36).<br>• Option 2 (Payments Banks): Correct — Nachiket Mor Committee recommended Payments Banks.<br>• Option 3 (Cooperative Banks): Co-operative credit institutions with distinct statutory roots.<br>• Option 4 (Foreign Banks): Licensed via branch/subsidiary norms, not Nachiket Mor.<br>• Option 5 (Development Banks): DFIs like NABARD, SIDBI, EXIM have separate statutory origins.",
    "type": "mcq",
    "topics": [
      "banking-finance",
      "economy-rbi",
      "current-affairs-national"
    ],
    "hook": "Pairs directly with Q15 (Small Finance Banks — Usha Thorat Committee). Trap: Swapping Nachiket Mor (Payments Banks) and Usha Thorat (SFBs)."
  },
  {
    "id": "be-sbi-029",
    "topic": "Banking & Finance",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "The Narasimham Committee-II (1998) primarily focused on:",
    "options": [
      "Banking sector reforms and NPA management",
      "Insurance sector reforms",
      "Tax reforms",
      "Capital market reforms",
      "Agricultural credit reforms"
    ],
    "answer": 0,
    "explanation": "Appointed in 1998 (Committee on Banking Sector Reforms), Narasimham-II built on the 1991 foundation by focusing on strengthening bank balance sheets, tackling Non-Performing Assets (NPAs), raising capital adequacy ratios, and consolidating stronger banks.<br><br><strong>Option Breakdown:</strong><br>• Option 1 (Banking sector reforms and NPA management): Correct — core mandate of the 1998 Narasimham-II panel.<br>• Option 2 (Insurance sector reforms): Malhotra Committee (Q2).<br>• Option 3 (Tax reforms): Kelkar / Chelliah domain, not Narasimham-II.<br>• Option 4 (Capital market reforms): Separate from banking NPA/capital focus.<br>• Option 5 (Agricultural credit reforms): Not the primary thrust of Narasimham-II.",
    "type": "mcq",
    "topics": [
      "banking-finance",
      "current-affairs-national"
    ],
    "hook": "Connects to Q1 (Narasimham-I), Q25 (pre-IBC NPA resolution), and Q29 (SARFAESI, 2002). Trap: Treating 1991 and 1998 Narasimham reports as identical."
  },
  {
    "id": "be-sbi-030",
    "topic": "Banking & Finance",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "The Rangarajan Committee is known for its recommendations on:",
    "options": [
      "Insurance sector reforms",
      "Financial inclusion and computerisation of banks",
      "Capital gains taxation",
      "Agricultural pricing",
      "Foreign trade policy"
    ],
    "answer": 1,
    "explanation": "C. Rangarajan chaired key banking committees—including early banking mechanisation/computerisation in the 1980s and the Committee on Financial Inclusion (2008)—emphasizing expanding bank outreach to excluded households, business correspondents, and technology-enabled delivery.<br><br><strong>Option Breakdown:</strong><br>• Option 1 (Insurance sector reforms): Malhotra Committee (Q2).<br>• Option 2 (Financial inclusion and computerisation of banks): Correct — matches Rangarajan's dual banking technology and financial inclusion work.<br>• Option 3 (Capital gains taxation): Tax policy distractor.<br>• Option 4 (Agricultural pricing): Agricultural price/MSP domain.<br>• Option 5 (Foreign trade policy): Commerce/trade domain.",
    "type": "mcq",
    "topics": [
      "banking-finance"
    ],
    "hook": "Connects to Q3 (Nachiket Mor) and Q15 (Small Finance Banks). Trap: Anchor Rangarajan in banking questions to financial inclusion and computerisation."
  },
  {
    "id": "be-sbi-031",
    "topic": "Banking & Finance",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "Which committee recommended the establishment of Regional Rural Banks (RRBs) in India?",
    "options": [
      "Narasimham Committee",
      "Narayan Nariman Committee",
      "Khan Committee",
      "Tandon Committee",
      "Chakravarty Committee"
    ],
    "answer": 1,
    "explanation": "Note on PDF key: This set marks Option 2 (Narayan Nariman Committee) as the correct answer. In standard banking history, RRBs were established via the 1975 Ordinance and RRB Act, 1976 following the M. Narasimham Working Group on Rural Banks (1975) (often contrasted in exam notes with the 1991/1998 Narasimham committees or the 1971 Nariman branch-licensing panel).<br><br><strong>Option Breakdown:</strong><br>• Option 1 (Narasimham Committee): Marked wrong in this PDF key, though standard RBI history cites the 1975 M. Narasimham Working Group for RRBs.<br>• Option 2 (Narayan Nariman Committee): Correct per this PDF's official answer key.<br>• Option 3 (Khan Committee): Banking and NBFC/DFI convergence (Q9).<br>• Option 4 (Tandon Committee): Bank working capital lending norms.<br>• Option 5 (Chakravarty Committee): Monetary policy framework (Q18).",
    "type": "mcq",
    "topics": [
      "banking-finance",
      "economy-rbi",
      "current-affairs-national"
    ],
    "hook": "Links directly to Q21 (RBI and NABARD regulation of RRBs). Trap: Watch out for key discrepancies across coaching sheets regarding the 1975 RRB working group vs Nariman."
  },
  {
    "id": "be-sbi-032",
    "topic": "Banking & Finance",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "The Damodaran Committee was constituted to review:",
    "options": [
      "Customer service in banks",
      "Insurance premium structures",
      "Mutual fund regulations",
      "Stock exchange functioning",
      "Tax slabs"
    ],
    "answer": 0,
    "explanation": "M. Damodaran (former SEBI Chairman) chaired the RBI committee on Customer Service in Banks (report submitted in 2011), examining branch service quality, grievance redressal, banking ombudsman mechanisms, and fair treatment of retail customers.<br><br><strong>Option Breakdown:</strong><br>• Option 1 (Customer service in banks): Correct — M. Damodaran Committee (2011).<br>• Option 2 (Insurance premium structures): Insurance pricing distractor.<br>• Option 3 (Mutual fund regulations): SEBI/AMFI domain.<br>• Option 4 (Stock exchange functioning): SEBI / MII domain.<br>• Option 5 (Tax slabs): Fiscal/tax policy distractor.",
    "type": "mcq",
    "topics": [
      "banking-finance",
      "economy-rbi",
      "static-gk"
    ],
    "hook": "Pairs with Q16 (P.J. Nayak Committee on bank board governance). Trap: Confusing Damodaran (customer service) with Verma (weak PSBs)."
  },
  {
    "id": "be-sbi-033",
    "topic": "Economy & RBI Policy",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "The Tarapore Committee is associated with which of the following?",
    "options": [
      "Capital Account Convertibility",
      "Insurance reforms",
      "Agricultural credit",
      "Priority sector lending",
      "Digital payments"
    ],
    "answer": 0,
    "explanation": "S.S. Tarapore (former RBI Deputy Governor) chaired committees on Capital Account Convertibility (CAC) in 1997 and 2006 (Fuller CAC), setting macroeconomic preconditions (fiscal deficit, inflation, banking health, forex reserves) for freer rupee convertibility on the capital account.<br><br><strong>Option Breakdown:</strong><br>• Option 1 (Capital Account Convertibility): Correct — S.S. Tarapore Committees (1997 & 2006).<br>• Option 2 (Insurance reforms): Malhotra Committee (Q2).<br>• Option 3 (Agricultural credit): Rural/farm credit panels.<br>• Option 4 (Priority sector lending): Covered under Q31 (Dr. K.S. Krishnaswamy Committee in this set).<br>• Option 5 (Digital payments): Nandan Nilekani committee domain.",
    "type": "mcq",
    "topics": [
      "economy-rbi",
      "banking-finance"
    ],
    "hook": "Connects to Q18 (Chakravarty) and Q19 (Vaghul). Trap: Current Account Convertibility (1994, full) vs Capital Account Convertibility (partial, Tarapore preconditions)."
  },
  {
    "id": "be-sbi-034",
    "topic": "Economy & RBI Policy",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "The Khan Committee's recommendations are related to:",
    "options": [
      "Convergence of banking and non-banking financial companies",
      "Insurance sector reforms",
      "Capital market reforms",
      "Tax reforms",
      "Pension reforms"
    ],
    "answer": 0,
    "explanation": "The R.H. Khan Working Group (late 1990s) examined harmonising regulatory and supervisory norms across commercial banks, Development Financial Institutions (DFIs), and Non-Banking Financial Companies (NBFCs) as financial markets integrated.<br><br><strong>Option Breakdown:</strong><br>• Option 1 (Convergence of banking and non-banking financial companies): Correct — R.H. Khan Working Group.<br>• Option 2 (Insurance sector reforms): Malhotra Committee (Q2).<br>• Option 3 (Capital market reforms): Incorrect.<br>• Option 4 (Tax reforms): Kelkar Committee (Q47).<br>• Option 5 (Pension reforms): Incorrect.",
    "type": "mcq",
    "topics": [
      "economy-rbi",
      "banking-finance"
    ],
    "hook": "Connects to Q24 (FSLRC) and Q50 (unified financial regulator). Trap: Distinguishing Khan Committee (bank–NBFC convergence) from Kelkar Committee (tax reforms)."
  },
  {
    "id": "be-sbi-035",
    "topic": "Banking & Finance",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "The Verma Committee was set up to examine:",
    "options": [
      "Restructuring of weak public sector banks",
      "Insurance sector reforms",
      "Capital market regulation",
      "Tax administration",
      "Agricultural marketing"
    ],
    "answer": 0,
    "explanation": "The Working Group for Restructuring Weak Public Sector Banks, chaired by M.S. Verma (1999), analysed underperforming PSBs using financial and operational parameters and proposed restructuring/revival pathways.<br><br><strong>Option Breakdown:</strong><br>• Option 1 (Restructuring of weak public sector banks): Correct — M.S. Verma Working Group (1999).<br>• Option 2 (Insurance sector reforms): Malhotra Committee (Q2).<br>• Option 3 (Capital market regulation): SEBI domain.<br>• Option 4 (Tax administration): Revenue/tax administration domain.<br>• Option 5 (Agricultural marketing): Agricultural marketing/APMC domain.",
    "type": "mcq",
    "topics": [
      "banking-finance"
    ],
    "hook": "Links directly to Q17 (PSB mergers), Q38–Q39 (PCA), and Q40 (PSB consolidation). Trap: Mixing up Verma (weak PSBs) with P.J. Nayak (bank board governance)."
  },
  {
    "id": "be-sbi-036",
    "topic": "Banking & Finance",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "The Basel Committee on Banking Supervision is headquartered at which institution's premises?",
    "options": [
      "World Bank",
      "Bank for International Settlements (BIS)",
      "International Monetary Fund",
      "World Trade Organization",
      "United Nations"
    ],
    "answer": 1,
    "explanation": "Established in 1974 by G10 central bank governors following international banking turbulence, the Basel Committee on Banking Supervision (BCBS) sets global prudential banking standards and operates out of the Bank for International Settlements (BIS) in Basel, Switzerland.<br><br><strong>Option Breakdown:</strong><br>• Option 1 (World Bank): HQ in Washington, D.C.; focuses on development finance.<br>• Option 2 (Bank for International Settlements (BIS)): Correct — BCBS Secretariat is hosted at BIS in Basel, Switzerland.<br>• Option 3 (International Monetary Fund): HQ in Washington, D.C.; focuses on BoP stability and macro surveillance.<br>• Option 4 (World Trade Organization): HQ in Geneva; governs international trade.<br>• Option 5 (United Nations): HQ in New York; global diplomatic body.",
    "type": "mcq",
    "topics": [
      "banking-finance",
      "economy-rbi",
      "static-gk",
      "current-affairs-intl"
    ],
    "hook": "Leads straight into Q12 (Basel III norms). Trap: Picking IMF or World Bank instead of BIS."
  },
  {
    "id": "be-sbi-037",
    "topic": "Banking & Finance",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "Basel III norms primarily deal with:",
    "options": [
      "Capital adequacy and risk management of banks",
      "Taxation policy for banks",
      "Foreign trade regulations",
      "Agricultural loan waivers",
      "Insurance premium calculations"
    ],
    "answer": 0,
    "explanation": "Introduced after the 2007–2008 global financial crisis, Basel III strengthened bank capital quality and quantity, added leverage ratio and liquidity buffers (LCR and NSFR), and tightened risk coverage so banks absorb shocks independently.<br><br><strong>Option Breakdown:</strong><br>• Option 1 (Capital adequacy and risk management of banks): Correct — core pillar of Basel III prudential norms.<br>• Option 2 (Taxation policy for banks): Domestic tax law, outside Basel.<br>• Option 3 (Foreign trade regulations): Trade/customs domain.<br>• Option 4 (Agricultural loan waivers): Fiscal relief measures, not Basel.<br>• Option 5 (Insurance premium calculations): Actuarial/insurance domain.",
    "type": "mcq",
    "topics": [
      "banking-finance",
      "economy-rbi",
      "current-affairs-intl"
    ],
    "hook": "Connects to Q11 (BIS/BCBS) and Q39 (PCA capital adequacy triggers). Trap: Basel norms are international standards enforced domestically by national regulators like RBI."
  },
  {
    "id": "be-sbi-038",
    "topic": "Banking & Finance",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "Which committee recommended the introduction of Base Rate system for bank lending (later replaced by MCLR)?",
    "options": [
      "Deepak Mohanty Committee",
      "Damodaran Committee",
      "Deepak Parekh Committee",
      "Rangarajan Committee",
      "Narasimham Committee"
    ],
    "answer": 0,
    "explanation": "To make bank loan pricing transparent and improve monetary transmission compared to the older Benchmark Prime Lending Rate (BPLR) system, the Deepak Mohanty Working Group (2009) recommended the Base Rate system (effective July 2010), later succeeded by MCLR (April 2016) and EBLR.<br><br><strong>Option Breakdown:</strong><br>• Option 1 (Deepak Mohanty Committee): Correct — 2009 Working Group on Benchmark Prime Lending Rate.<br>• Option 2 (Damodaran Committee): Customer service in banks (Q7).<br>• Option 3 (Deepak Parekh Committee): Infrastructure/housing finance panels, not the Base Rate working group.<br>• Option 4 (Rangarajan Committee): Financial inclusion / computerisation (Q5).<br>• Option 5 (Narasimham Committee): 1991/1998 banking reforms (Q1, Q4).",
    "type": "mcq",
    "topics": [
      "banking-finance",
      "govt-schemes",
      "economy-rbi",
      "static-gk"
    ],
    "hook": "Connects to Q14 (Urjit Patel) and Q23 (MPC). Trap: Sequence of loan pricing regimes: BPLR → Base Rate (2010) → MCLR (2016) → EBLR."
  },
  {
    "id": "be-sbi-039",
    "topic": "Banking & Finance",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "The Urjit Patel Committee is associated with which of the following?",
    "options": [
      "Monetary Policy Framework",
      "Insurance regulation",
      "Capital market reforms",
      "Foreign exchange management",
      "Agricultural credit"
    ],
    "answer": 0,
    "explanation": "Constituted in 2013 (report January 2014) under Urjit R. Patel, the Expert Committee to Revise and Strengthen the Monetary Policy Framework recommended flexible inflation targeting anchored on CPI and establishing a Monetary Policy Committee (MPC).<br><br><strong>Option Breakdown:</strong><br>• Option 1 (Monetary Policy Framework): Correct — recommended CPI inflation targeting and the MPC.<br>• Option 2 (Insurance regulation): IRDAI domain (Q2).<br>• Option 3 (Capital market reforms): SEBI / market structure domain.<br>• Option 4 (Foreign exchange management): FEMA, 1999 domain (Q8).<br>• Option 5 (Agricultural credit): NABARD/PSL domain.",
    "type": "mcq",
    "topics": [
      "banking-finance",
      "economy-rbi",
      "science-tech",
      "static-gk"
    ],
    "hook": "Connects directly to Q18 (Chakravarty) and Q23 (MPC via RBI Act amendment, 2016). Trap: Linking Urjit Patel only to his governorship rather than his 2014 MPC blueprint."
  },
  {
    "id": "be-sbi-040",
    "topic": "Economy & RBI Policy",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "Which committee's recommendations led to setting up of Small Finance Banks in India?",
    "options": [
      "Nachiket Mor Committee",
      "Usha Thorat Committee",
      "Damodaran Committee",
      "Khan Committee",
      "Tarapore Committee"
    ],
    "answer": 1,
    "explanation": "To expand credit access for small business units, micro and small enterprises, and unorganised sector entities, the Usha Thorat committee/working group framework (alongside RBI's 2014 differentiated-bank guidelines) shaped the creation of Small Finance Banks (SFBs).<br><br><strong>Option Breakdown:</strong><br>• Option 1 (Nachiket Mor Committee): Led to Payments Banks (Q3).<br>• Option 2 (Usha Thorat Committee): Correct — associated with Small Finance Banks.<br>• Option 3 (Damodaran Committee): Customer service in banks (Q7).<br>• Option 4 (Khan Committee): Banking and NBFC convergence (Q9).<br>• Option 5 (Tarapore Committee): Capital Account Convertibility (Q8).",
    "type": "mcq",
    "topics": [
      "economy-rbi",
      "banking-finance",
      "static-gk",
      "current-affairs-national"
    ],
    "hook": "Pairs with Q3 (Nachiket Mor → Payments Banks). Trap: Swapping Usha Thorat (Small Finance Banks) and Nachiket Mor (Payments Banks)."
  },
  {
    "id": "be-sbi-041",
    "topic": "Banking & Finance",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "The P.J. Nayak Committee examined issues related to:",
    "options": [
      "Governance of Bank Boards in India",
      "Insurance sector governance",
      "Stock exchange governance",
      "Cooperative bank structures",
      "Tax administration"
    ],
    "answer": 0,
    "explanation": "Constituted in 2014 under former Axis Bank CEO P.J. Nayak, the committee reviewed governance of bank boards—especially PSBs—focusing on board autonomy, professional appointments, accountability, and distance between government ownership and bank management.<br><br><strong>Option Breakdown:</strong><br>• Option 1 (Governance of Bank Boards in India): Correct — 2014 P.J. Nayak Committee.<br>• Option 2 (Insurance sector governance): Separate insurance domain.<br>• Option 3 (Stock exchange governance): SEBI / MII governance domain.<br>• Option 4 (Cooperative bank structures): Co-operative banking domain (Q20).<br>• Option 5 (Tax administration): Unrelated to bank boards.",
    "type": "mcq",
    "topics": [
      "banking-finance",
      "static-gk",
      "current-affairs-national"
    ],
    "hook": "Connects to Q7 (Damodaran) and Q10 (Verma). Trap: Confusing P.J. Nayak (bank board governance) with Deepak Parekh or K.V. Kamath."
  },
  {
    "id": "be-sbi-042",
    "topic": "Economy & RBI Policy",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "Which committee recommended the merger and consolidation of public sector banks in India?",
    "options": [
      "Narasimham Committee",
      "P.J. Nayak Committee",
      "Rangarajan Committee",
      "Khan Committee",
      "Chakravarty Committee"
    ],
    "answer": 0,
    "explanation": "Both Narasimham Committee-I (1991) and Narasimham Committee-II (1998) recommended consolidating Indian banks into fewer, larger, stronger institutions capable of global competitiveness while restructuring weaker entities.<br><br><strong>Option Breakdown:</strong><br>• Option 1 (Narasimham Committee): Correct — proposed multi-tier consolidation of Indian banks.<br>• Option 2 (P.J. Nayak Committee): Governance of bank boards (Q16).<br>• Option 3 (Rangarajan Committee): Financial inclusion & computerisation (Q5).<br>• Option 4 (Khan Committee): Banking–NBFC convergence (Q9).<br>• Option 5 (Chakravarty Committee): Monetary policy framework (Q18).",
    "type": "mcq",
    "topics": [
      "economy-rbi",
      "banking-finance",
      "current-affairs-intl",
      "current-affairs-national"
    ],
    "hook": "Connects to Q1, Q4, Q10 (Verma), and Q40 (Ministry of Finance PSB consolidation). Trap: Foundational consolidation policy traces back to Narasimham."
  },
  {
    "id": "be-sbi-043",
    "topic": "Economy & RBI Policy",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "The Chakravarty Committee's recommendations are primarily related to:",
    "options": [
      "Monetary policy framework in India",
      "Insurance sector reforms",
      "Agricultural credit policy",
      "Foreign trade policy",
      "Tax reforms"
    ],
    "answer": 0,
    "explanation": "Chaired by economist Sukhamoy Chakravarty (report 1985), the Committee to Review the Working of the Monetary System addressed fiscal deficit monetisation via ad-hoc Treasury bills and introduced monetary targeting with feedback and price stability.<br><br><strong>Option Breakdown:</strong><br>• Option 1 (Monetary policy framework in India): Correct — 1985 Sukhamoy Chakravarty Committee.<br>• Option 2 (Insurance sector reforms): Malhotra Committee (Q2).<br>• Option 3 (Agricultural credit policy): Incorrect.<br>• Option 4 (Foreign trade policy): Incorrect.<br>• Option 5 (Tax reforms): Kelkar Committee (Q47).",
    "type": "mcq",
    "topics": [
      "economy-rbi",
      "banking-finance",
      "static-gk",
      "current-affairs-national"
    ],
    "hook": "Connects to Q14 (Urjit Patel) and Q23 (MPC), showing the evolution from monetary targeting (1985) to inflation targeting (2014/2016)."
  },
  {
    "id": "be-sbi-044",
    "topic": "Economy & RBI Policy",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "The Vaghul Committee's recommendations led to the development of which sector?",
    "options": [
      "Money market in India",
      "Insurance sector",
      "Agricultural sector",
      "Capital gains taxation",
      "Foreign exchange reserves"
    ],
    "answer": 0,
    "explanation": "The N. Vaghul Working Group (1987) examined India's short-term money market, recommending flexible call/notice money rates and new short-term instruments like Commercial Paper (CP) and Certificates of Deposit (CD) to deepen liquidity management.<br><br><strong>Option Breakdown:</strong><br>• Option 1 (Money market in India): Correct — N. Vaghul Working Group (1987).<br>• Option 2 (Insurance sector): Malhotra Committee (Q2).<br>• Option 3 (Agricultural sector): Incorrect.<br>• Option 4 (Capital gains taxation): Tax policy distractor.<br>• Option 5 (Foreign exchange reserves): External reserves domain, not domestic money market.",
    "type": "mcq",
    "topics": [
      "economy-rbi",
      "current-affairs-national"
    ],
    "hook": "Connects to Q8 (Tarapore) and Q43 (SLR). Trap: Money market (short-term <=1 year) vs capital market (long-term equity/debt)."
  },
  {
    "id": "be-sbi-045",
    "topic": "Economy & RBI Policy",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "Which body regulates and supervises Urban Cooperative Banks (UCBs) in India?",
    "options": [
      "SEBI",
      "Reserve Bank of India",
      "IRDAI",
      "NABARD",
      "PFRDA"
    ],
    "answer": 1,
    "explanation": "Urban Cooperative Banks (UCBs) operate in urban and semi-urban centres. Banking regulation and supervision of UCBs rest with the Reserve Bank of India (strengthened by amendments to the Banking Regulation Act).<br><br><strong>Option Breakdown:</strong><br>• Option 1 (SEBI): Securities market regulator.<br>• Option 2 (Reserve Bank of India): Correct — RBI regulates and supervises UCBs.<br>• Option 3 (IRDAI): Insurance sector regulator.<br>• Option 4 (NABARD): Supervises rural cooperative banks and RRBs (Q21), not UCBs.<br>• Option 5 (PFRDA): Pension sector regulator.",
    "type": "mcq",
    "topics": [
      "economy-rbi",
      "banking-finance",
      "static-gk",
      "current-affairs-national"
    ],
    "hook": "Pairs directly with Q21 (RRBs — RBI + NABARD). Trap: Thinking NABARD regulates all cooperative banks—UCBs are supervised by RBI."
  },
  {
    "id": "be-sbi-046",
    "topic": "Economy & RBI Policy",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "Which organisation is the apex body for regulation of Regional Rural Banks along with RBI?",
    "options": [
      "SEBI",
      "NABARD",
      "IRDAI",
      "SIDBI",
      "PFRDA"
    ],
    "answer": 1,
    "explanation": "NABARD (National Bank for Agriculture and Rural Development) was established in 1982 (CRAFICARD / B. Sivaraman committee) as the apex development financial institution for agriculture and rural development, supervising RRBs and rural co-operative banks alongside RBI.<br><br><strong>Option Breakdown:</strong><br>• Option 1 (SEBI): Capital markets regulator.<br>• Option 2 (NABARD): Correct — supervises RRBs alongside RBI.<br>• Option 3 (IRDAI): Insurance regulator.<br>• Option 4 (SIDBI): Apex institution for MSMEs, not RRBs.<br>• Option 5 (PFRDA): Pension regulator.",
    "type": "mcq",
    "topics": [
      "economy-rbi",
      "banking-finance",
      "static-gk"
    ],
    "hook": "Connects to Q6 (RRBs), Q20 (UCBs), and Q22 (EXIM Bank). Trap: Confusing SIDBI (MSMEs) with NABARD (agriculture/rural/RRBs)."
  },
  {
    "id": "be-sbi-047",
    "topic": "Banking & Finance",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "Which of the following is India's apex institution for foreign trade finance?",
    "options": [
      "NABARD",
      "SIDBI",
      "EXIM Bank",
      "NHB",
      "IDBI"
    ],
    "answer": 2,
    "explanation": "Export-Import Bank of India (EXIM Bank) was established under the EXIM Bank Act, 1981 (operations began 1982) to finance, facilitate, and promote India's cross-border trade through lines of credit, buyer's credit, and export finance.<br><br><strong>Option Breakdown:</strong><br>• Option 1 (NABARD): Apex body for agriculture & rural development (Q21).<br>• Option 2 (SIDBI): Apex institution for MSME financing & development.<br>• Option 3 (EXIM Bank): Correct — apex institution for foreign trade finance.<br>• Option 4 (NHB): National Housing Bank — apex housing finance institution.<br>• Option 5 (IDBI): Industrial Development Bank of India — converted into a commercial bank.",
    "type": "mcq",
    "topics": [
      "banking-finance",
      "static-gk",
      "current-affairs-national"
    ],
    "hook": "Groups with Q21 (NABARD). Trap: Keep DFI mandates distinct: EXIM (foreign trade), NABARD (rural/agri), SIDBI (MSMEs), NHB (housing)."
  },
  {
    "id": "be-sbi-048",
    "topic": "Banking & Finance",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "The Monetary Policy Committee (MPC) framework in India was formally established through which amendment?",
    "options": [
      "Banking Regulation Act amendment",
      "RBI Act amendment, 2016",
      "SEBI Act amendment",
      "Companies Act amendment",
      "Insurance Act amendment"
    ],
    "answer": 1,
    "explanation": "Following the Urjit Patel Committee report (Q14), the Reserve Bank of India Act, 1934 was amended via the Finance Act, 2016 to establish a six-member Monetary Policy Committee (3 RBI + 3 Central Government members) to set the policy repo rate for inflation targeting.<br><br><strong>Option Breakdown:</strong><br>• Option 1 (Banking Regulation Act amendment): Governs bank licensing and supervision, not MPC.<br>• Option 2 (RBI Act amendment, 2016): Correct — amended the RBI Act, 1934 in 2016.<br>• Option 3 (SEBI Act amendment): Governs securities markets.<br>• Option 4 (Companies Act amendment): Governs corporate law.<br>• Option 5 (Insurance Act amendment): Governs insurance business.",
    "type": "mcq",
    "topics": [
      "banking-finance",
      "economy-rbi",
      "static-gk",
      "current-affairs-national"
    ],
    "hook": "Direct statutory link from Q14 (Urjit Patel) and Q18 (Chakravarty). Trap: MPC sits under the RBI Act, 1934—not the Banking Regulation Act, 1949."
  },
  {
    "id": "be-sbi-049",
    "topic": "Banking & Finance",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "Which committee recommended the Financial Sector Legislative Reforms?",
    "options": [
      "Financial Sector Legislative Reforms Commission (FSLRC)",
      "Narasimham Committee",
      "Malhotra Committee",
      "Khan Committee",
      "Rangarajan Committee"
    ],
    "answer": 0,
    "explanation": "Set up by the Ministry of Finance in 2011 under former Supreme Court judge Justice B.N. Srikrishna, the Financial Sector Legislative Reforms Commission (FSLRC) reviewed and proposed modernising and consolidating India's financial sector laws into a unified code.<br><br><strong>Option Breakdown:</strong><br>• Option 1 (Financial Sector Legislative Reforms Commission (FSLRC)): Correct — chaired by Justice B.N. Srikrishna (2011–2013).<br>• Option 2 (Narasimham Committee): Banking sector reforms (Q1, Q4).<br>• Option 3 (Malhotra Committee): Insurance sector reforms (Q2).<br>• Option 4 (Khan Committee): Banking–NBFC convergence (Q9).<br>• Option 5 (Rangarajan Committee): Financial inclusion & computerisation (Q5).",
    "type": "mcq",
    "topics": [
      "banking-finance",
      "govt-schemes",
      "economy-rbi",
      "current-affairs-national"
    ],
    "hook": "Connects directly to Q50 (unified financial regulator proposal under FSLRC) and Q9 (Khan Committee)."
  },
  {
    "id": "be-sbi-050",
    "topic": "Banking & Finance",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "Which committee examined and recommended reforms for the Non-Performing Assets (NPA) resolution framework prior to the Insolvency and Bankruptcy Code?",
    "options": [
      "Narasimham Committee-II",
      "Malhotra Committee",
      "Rangarajan Committee",
      "Vaghul Committee",
      "Khan Committee"
    ],
    "answer": 0,
    "explanation": "Prior to IBC (2016), Narasimham Committee-II (1998) examined NPA buildup and resolution mechanisms in Indian banks—highlighting asset classification, provisioning, legal recovery bottlenecks, and Asset Reconstruction Companies (ARCs).<br><br><strong>Option Breakdown:</strong><br>• Option 1 (Narasimham Committee-II): Correct — 1998 report addressed NPA resolution and ARCs.<br>• Option 2 (Malhotra Committee): Insurance reforms (Q2).<br>• Option 3 (Rangarajan Committee): Financial inclusion & computerisation (Q5).<br>• Option 4 (Vaghul Committee): Money market development (Q19).<br>• Option 5 (Khan Committee): Banking–NBFC convergence (Q9).",
    "type": "mcq",
    "topics": [
      "banking-finance",
      "static-gk",
      "current-affairs-national"
    ],
    "hook": "Bridges Q4 (Narasimham-II), Q26 (IBC 2016), Q28 (DRTs), and Q29 (SARFAESI 2002)."
  },
  {
    "id": "be-sbi-051",
    "topic": "Banking & Finance",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "The Insolvency and Bankruptcy Code (IBC) in India was enacted in which year?",
    "options": [
      "2014",
      "2016",
      "2018",
      "2019",
      "2020"
    ],
    "answer": 1,
    "explanation": "Enacted in 2016 to consolidate and streamline insolvency and bankruptcy laws for corporates, partnerships, and individuals, IBC shifted India's credit regime from debtor-in-possession to creditor-in-control with time-bound resolution.<br><br><strong>Option Breakdown:</strong><br>• Option 1 (2014): Pre-enactment period.<br>• Option 2 (2016): Correct — Insolvency and Bankruptcy Code, 2016.<br>• Option 3 (2018): Year of later IBC amendments, not enactment.<br>• Option 4 (2019): Post-enactment amendment year.<br>• Option 5 (2020): Year of COVID-19 IBC suspension/amendments.",
    "type": "mcq",
    "topics": [
      "banking-finance",
      "static-gk",
      "current-affairs-national"
    ],
    "hook": "Leads into Q27 (NCLT) and connects to Q25 (pre-IBC NPA reforms). Trap: Confusing 2016 (IBC) with 2002 (SARFAESI)."
  },
  {
    "id": "be-sbi-052",
    "topic": "Banking & Finance",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "Under the IBC framework, cases are primarily adjudicated by which tribunal for corporate insolvency?",
    "options": [
      "National Company Law Tribunal (NCLT)",
      "Supreme Court",
      "Debt Recovery Tribunal",
      "Consumer Disputes Redressal Commission",
      "High Court"
    ],
    "answer": 0,
    "explanation": "Under IBC, 2016, corporate insolvency resolution and liquidation proceedings for corporate debtors are adjudicated by the National Company Law Tribunal (NCLT) (with appeals to NCLAT), whereas individual/partnership insolvency falls under DRTs.<br><br><strong>Option Breakdown:</strong><br>• Option 1 (National Company Law Tribunal (NCLT)): Correct — Adjudicating Authority for corporate insolvency under IBC.<br>• Option 2 (Supreme Court): Final appellate court on questions of law from NCLAT, not primary adjudicating tribunal.<br>• Option 3 (Debt Recovery Tribunal): Handles debt recovery under 1993 Act and individual/partnership insolvency under IBC.<br>• Option 4 (Consumer Disputes Redressal Commission): Handles consumer disputes.<br>• Option 5 (High Court): Not the primary IBC corporate insolvency tribunal.",
    "type": "mcq",
    "topics": [
      "banking-finance",
      "books-authors",
      "govt-schemes",
      "current-affairs-national"
    ],
    "hook": "Follows Q26 (IBC 2016) and contrasts with Q28 (DRTs). Trap: NCLT (corporate insolvency) vs DRT (bank debt recovery / individual insolvency)."
  },
  {
    "id": "be-sbi-053",
    "topic": "Banking & Finance",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "Which committee's report led to the establishment of Debt Recovery Tribunals (DRTs) in India?",
    "options": [
      "Narasimham Committee",
      "Tiwari Committee",
      "Rangarajan Committee",
      "Khan Committee",
      "Damodaran Committee"
    ],
    "answer": 1,
    "explanation": "Because civil court recovery suits took years, the Tiwari Committee recommended specialised tribunals for faster recovery of dues owed to banks and financial institutions, leading to the RDDBFI Act, 1993 and Debt Recovery Tribunals (DRTs).<br><br><strong>Option Breakdown:</strong><br>• Option 1 (Narasimham Committee): 1991/1998 banking reforms (Q1, Q4).<br>• Option 2 (Tiwari Committee): Correct — recommended setting up Debt Recovery Tribunals.<br>• Option 3 (Rangarajan Committee): Financial inclusion & computerisation (Q5).<br>• Option 4 (Khan Committee): Banking–NBFC convergence (Q9).<br>• Option 5 (Damodaran Committee): Customer service in banks (Q7).",
    "type": "mcq",
    "topics": [
      "banking-finance",
      "static-gk",
      "current-affairs-national"
    ],
    "hook": "Connects to Q27 (NCLT/DRT), Q29 (SARFAESI 2002), and Q37 (Lok Adalats). Trap: DRTs require tribunal adjudication (1993), whereas SARFAESI (2002) allows enforcement without court intervention."
  },
  {
    "id": "be-sbi-054",
    "topic": "Banking & Finance",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "The SARFAESI Act, which allows banks to recover NPAs without court intervention, was enacted in which year?",
    "options": [
      "1998",
      "2002",
      "2008",
      "2013",
      "1993"
    ],
    "answer": 1,
    "explanation": "Enacted in 2002, SARFAESI empowers secured lenders to take possession of and sell secured assets upon borrower default/NPA classification (after statutory notice) without civil court decrees, and provides the legal framework for ARCs.<br><br><strong>Option Breakdown:</strong><br>• Option 1 (1998): Year of Narasimham Committee-II (Q4).<br>• Option 2 (2002): Correct — SARFAESI Act, 2002.<br>• Option 3 (2008): Global financial crisis year.<br>• Option 4 (2013): Companies Act, 2013 year.<br>• Option 5 (1993): Year of RDDBFI Act / DRTs (Q28).",
    "type": "mcq",
    "topics": [
      "banking-finance",
      "current-affairs-intl"
    ],
    "hook": "Completes the NPA recovery trio with Q25 (Narasimham-II, 1998) and Q26 (IBC, 2016). Trap: 1993 (DRT Act) vs 2002 (SARFAESI Act)."
  },
  {
    "id": "be-sbi-055",
    "topic": "Banking & Finance",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "Which of the following best describes the primary role of the Deposit Insurance and Credit Guarantee Corporation (DICGC)?",
    "options": [
      "Regulating stock markets",
      "Providing insurance cover to bank depositors",
      "Issuing currency notes",
      "Regulating insurance companies",
      "Managing pension funds"
    ],
    "answer": 1,
    "explanation": "DICGC (a wholly owned RBI subsidiary) insures bank deposits held by depositors in insured commercial and eligible co-operative banks so retail savers are protected if an insured bank fails or is liquidated.<br><br><strong>Option Breakdown:</strong><br>• Option 1 (Regulating stock markets): Role of SEBI.<br>• Option 2 (Providing insurance cover to bank depositors): Correct — primary role of DICGC.<br>• Option 3 (Issuing currency notes): Role of RBI.<br>• Option 4 (Regulating insurance companies): Role of IRDAI.<br>• Option 5 (Managing pension funds): Role of PFRDA / pension funds.",
    "type": "mcq",
    "topics": [
      "banking-finance",
      "economy-rbi",
      "static-gk",
      "current-affairs-intl"
    ],
    "hook": "Connects to Q20 (UCBs) and Q38–Q39 (PCA). Trap: Cover applies per depositor per bank in the same right and capacity."
  },
  {
    "id": "be-sbi-056",
    "topic": "Banking & Finance",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "Which committee is associated with recommending priority sector lending targets for banks in India?",
    "options": [
      "Narasimham Committee",
      "Dr. K.S. Krishnaswamy Committee",
      "Rangarajan Committee",
      "Vaghul Committee",
      "Tarapore Committee"
    ],
    "answer": 1,
    "explanation": "Priority Sector Lending (PSL) directs a specified share of bank credit to agriculture, MSMEs, export credit, education, housing, social infrastructure, and weaker sections. In this PDF's answer key, Dr. K.S. Krishnaswamy Committee is marked as the correct answer.<br><br><strong>Option Breakdown:</strong><br>• Option 1 (Narasimham Committee): Recommended phasing down/rationalising directed credit over time.<br>• Option 2 (Dr. K.S. Krishnaswamy Committee): Correct per this PDF's official answer key.<br>• Option 3 (Rangarajan Committee): Financial inclusion & computerisation (Q5).<br>• Option 4 (Vaghul Committee): Money market development (Q19).<br>• Option 5 (Tarapore Committee): Capital Account Convertibility (Q8).",
    "type": "mcq",
    "topics": [
      "banking-finance",
      "static-gk",
      "current-affairs-national"
    ],
    "hook": "Links to Q15 (Small Finance Banks, which have higher PSL targets) and Q21 (NABARD / RIDF)."
  },
  {
    "id": "be-sbi-057",
    "topic": "Economy & RBI Policy",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "The Reserve Bank of India was nationalised in which year?",
    "options": [
      "1935",
      "1949",
      "1955",
      "1969",
      "1991"
    ],
    "answer": 1,
    "explanation": "Established on April 1, 1935 as a private shareholders' bank under the RBI Act, 1934 (Hilton Young Commission), the Reserve Bank of India was nationalised effective January 1, 1949 under the RBI (Transfer to Public Ownership) Act, 1948.<br><br><strong>Option Breakdown:</strong><br>• Option 1 (1935): Year RBI was established, not nationalised.<br>• Option 2 (1949): Correct — RBI nationalised effective January 1, 1949.<br>• Option 3 (1955): Imperial Bank of India nationalised to form SBI (Q33).<br>• Option 4 (1969): First phase of commercial bank nationalisation (Q34–Q35).<br>• Option 5 (1991): Liberalisation / Narasimham-I year (Q1).",
    "type": "mcq",
    "topics": [
      "economy-rbi",
      "govt-schemes",
      "banking-finance",
      "current-affairs-national"
    ],
    "hook": "Starts the timeline chain: 1935 (RBI setup) → 1949 (RBI nationalised) → 1955 (SBI) → 1969 (14 banks) → 1980 (6 banks)."
  },
  {
    "id": "be-sbi-058",
    "topic": "Economy & RBI Policy",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "The State Bank of India was formed through the nationalisation of which bank in 1955?",
    "options": [
      "Imperial Bank of India",
      "Bank of Bengal",
      "Bank of Bombay",
      "Bank of Madras",
      "Central Bank of India"
    ],
    "answer": 0,
    "explanation": "Three Presidency Banks—Bank of Bengal (1806), Bank of Bombay (1840), and Bank of Madras (1843)—merged in 1921 to form the Imperial Bank of India. Following the All-India Rural Credit Survey Committee, it was nationalised under the SBI Act, 1955 to form State Bank of India on July 1, 1955.<br><br><strong>Option Breakdown:</strong><br>• Option 1 (Imperial Bank of India): Correct — nationalised in 1955 to create SBI.<br>• Option 2 (Bank of Bengal): Merged into Imperial Bank of India earlier in 1921.<br>• Option 3 (Bank of Bombay): Merged into Imperial Bank of India earlier in 1921.<br>• Option 4 (Bank of Madras): Merged into Imperial Bank of India earlier in 1921.<br>• Option 5 (Central Bank of India): Separate bank nationalised in 1969.",
    "type": "mcq",
    "topics": [
      "economy-rbi",
      "banking-finance",
      "current-affairs-national"
    ],
    "hook": "Links to Q32 (RBI 1949) and Q34–Q36 (1969/1980 nationalisations). Trap: Picking an individual Presidency Bank instead of Imperial Bank of India."
  },
  {
    "id": "be-sbi-059",
    "topic": "Economy & RBI Policy",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "The second phase of bank nationalisation in India took place in which year?",
    "options": [
      "1969",
      "1975",
      "1980",
      "1991",
      "1985"
    ],
    "answer": 2,
    "explanation": "After the first wave of nationalisation in July 1969 (14 banks), the Government of India carried out a second round in April 1980, nationalising 6 additional private commercial banks.<br><br><strong>Option Breakdown:</strong><br>• Option 1 (1969): First phase of commercial bank nationalisation (14 banks).<br>• Option 2 (1975): Year RRBs were launched, not the second bank nationalisation.<br>• Option 3 (1980): Correct — second phase of bank nationalisation (6 banks).<br>• Option 4 (1991): Economic/banking liberalisation year.<br>• Option 5 (1985): Chakravarty Committee report year.",
    "type": "mcq",
    "topics": [
      "economy-rbi",
      "banking-finance",
      "static-gk",
      "current-affairs-national"
    ],
    "hook": "Pairs directly with Q35 (14 banks in 1969) and Q36 (6 banks in 1980). Trap: Reversing 1969 and 1980."
  },
  {
    "id": "be-sbi-060",
    "topic": "Economy & RBI Policy",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "How many banks were nationalised in India in 1969?",
    "options": [
      "6",
      "14",
      "20",
      "10",
      "8"
    ],
    "answer": 1,
    "explanation": "On July 19, 1969, 14 major commercial banks in India (each with deposits of ₹50 crore or more) were nationalised to channel bank credit toward agriculture, small industry, and broader national development.<br><br><strong>Option Breakdown:</strong><br>• Option 1 (6): Count for the second phase in 1980 (Q36).<br>• Option 2 (14): Correct — 14 banks nationalised in 1969.<br>• Option 3 (20): Combined total of 1969 (14) + 1980 (6).<br>• Option 4 (10): Distractor number.<br>• Option 5 (8): Distractor number.",
    "type": "mcq",
    "topics": [
      "economy-rbi",
      "banking-finance",
      "current-affairs-national"
    ],
    "hook": "Paired with Q34 and Q36. Trap: Picking 20 (the sum of both phases) instead of 14."
  },
  {
    "id": "be-sbi-061",
    "topic": "Economy & RBI Policy",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "How many banks were nationalised in the second phase of nationalisation in 1980?",
    "options": [
      "14",
      "6",
      "8",
      "10",
      "2"
    ],
    "answer": 1,
    "explanation": "In April 1980, 6 private commercial banks were nationalised under the Banking Companies (Acquisition and Transfer of Undertakings) Act, 1980, bringing total nationalised banks across 1969 and 1980 to 20.<br><br><strong>Option Breakdown:</strong><br>• Option 1 (14): Count for the first phase in 1969 (Q35).<br>• Option 2 (6): Correct — 6 banks nationalised in 1980.<br>• Option 3 (8): Distractor number.<br>• Option 4 (10): Distractor number.<br>• Option 5 (2): Distractor number.",
    "type": "mcq",
    "topics": [
      "economy-rbi",
      "banking-finance"
    ],
    "hook": "Locks in the pair: 1969 → 14 banks; 1980 → 6 banks. Trap: Swapping 14 and 6."
  },
  {
    "id": "be-sbi-062",
    "topic": "Banking & Finance",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "Which committee recommended setting up the Lok Adalats system used, among other purposes, for settling bank loan disputes?",
    "options": [
      "Law Commission of India",
      "Narasimham Committee",
      "Rangarajan Committee",
      "Khan Committee",
      "Tarapore Committee"
    ],
    "answer": 0,
    "explanation": "Lok Adalats ('People's Courts') grew out of recommendations of the Law Commission of India and legal-aid reforms, receiving statutory status under the Legal Services Authorities Act, 1987. Banks use Lok Adalats for amicable compromise settlement of eligible loan disputes.<br><br><strong>Option Breakdown:</strong><br>• Option 1 (Law Commission of India): Correct — recommended the Lok Adalat ADR mechanism.<br>• Option 2 (Narasimham Committee): Banking sector reforms (Q1, Q4).<br>• Option 3 (Rangarajan Committee): Financial inclusion & computerisation (Q5).<br>• Option 4 (Khan Committee): Banking–NBFC convergence (Q9).<br>• Option 5 (Tarapore Committee): Capital Account Convertibility (Q8).",
    "type": "mcq",
    "topics": [
      "banking-finance",
      "books-authors",
      "govt-schemes",
      "current-affairs-national"
    ],
    "hook": "Connects to Q28 (DRTs) and Q29 (SARFAESI) in India's multi-track recovery/settlement toolkit."
  },
  {
    "id": "be-sbi-063",
    "topic": "Banking & Finance",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "The 'Prompt Corrective Action' (PCA) framework of the RBI is primarily aimed at:",
    "options": [
      "Regulating insurance companies",
      "Monitoring and restricting weak banks based on financial parameters",
      "Fixing interest rates on savings accounts",
      "Managing foreign exchange reserves",
      "Regulating mutual funds"
    ],
    "answer": 1,
    "explanation": "Prompt Corrective Action (PCA) is an early-intervention supervisory framework under which RBI tracks key financial health metrics of banks and imposes graded restrictions (such as on dividend distribution, branch expansion, or risky lending) to restore financial health early.<br><br><strong>Option Breakdown:</strong><br>• Option 1 (Regulating insurance companies): IRDAI's domain.<br>• Option 2 (Monitoring and restricting weak banks based on financial parameters): Correct — purpose of RBI's PCA framework.<br>• Option 3 (Fixing interest rates on savings accounts): Savings rates are largely deregulated.<br>• Option 4 (Managing foreign exchange reserves): RBI reserve management / FEMA domain.<br>• Option 5 (Regulating mutual funds): SEBI's domain.",
    "type": "mcq",
    "topics": [
      "banking-finance",
      "economy-rbi"
    ],
    "hook": "Pairs directly with Q39 (PCA triggers) and links back to Q10 (Verma Committee on weak PSBs)."
  },
  {
    "id": "be-sbi-064",
    "topic": "Banking & Finance",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "Which of the following triggers Prompt Corrective Action (PCA) for a bank by the RBI?",
    "options": [
      "High profitability",
      "Breach of specified thresholds like capital adequacy, asset quality and profitability",
      "High customer satisfaction",
      "High market capitalisation",
      "Strong credit rating"
    ],
    "answer": 1,
    "explanation": "A bank is placed under PCA when prudential ratios cross RBI-prescribed risk thresholds—classically centered on capital adequacy, asset quality (NPAs), and profitability (RoA)—triggering calibrated supervisory restrictions.<br><br><strong>Option Breakdown:</strong><br>• Option 1 (High profitability): Indicator of financial strength, not a breach.<br>• Option 2 (Breach of specified thresholds like capital adequacy, asset quality and profitability): Correct — triggers PCA.<br>• Option 3 (High customer satisfaction): Service metric, not a PCA trigger.<br>• Option 4 (High market capitalisation): Market valuation metric, not a PCA trigger.<br>• Option 5 (Strong credit rating): Indicates low credit risk, opposite to PCA stress.",
    "type": "mcq",
    "topics": [
      "banking-finance",
      "economy-rbi"
    ],
    "hook": "Direct continuation of Q38 (PCA purpose) and connects to Q12 (Basel III capital/risk norms)."
  },
  {
    "id": "be-sbi-065",
    "topic": "Banking & Finance",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "Which apex body is responsible for the resolution of stressed public sector bank mergers in recent years, based on government-approved consolidation?",
    "options": [
      "Ministry of Finance",
      "SEBI",
      "IRDAI",
      "NABARD",
      "PFRDA"
    ],
    "answer": 0,
    "explanation": "As majority shareholder of Public Sector Banks (PSBs), the Government of India steers PSB consolidation and capital/merger schemes through the Ministry of Finance (Department of Financial Services) in consultation with the RBI.<br><br><strong>Option Breakdown:</strong><br>• Option 1 (Ministry of Finance): Correct — drives government-approved PSB consolidation.<br>• Option 2 (SEBI): Capital markets regulator.<br>• Option 3 (IRDAI): Insurance regulator.<br>• Option 4 (NABARD): Rural/agricultural credit apex body.<br>• Option 5 (PFRDA): Pension regulator.",
    "type": "mcq",
    "topics": [
      "banking-finance",
      "govt-schemes",
      "economy-rbi",
      "current-affairs-national"
    ],
    "hook": "Connects to Q17 (Narasimham bank consolidation) and Q10 (Verma weak PSBs). Trap: Picking SEBI/NABARD instead of Ministry of Finance."
  },
  {
    "id": "be-sbi-066",
    "topic": "Banking & Finance",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "The Credit Information Companies (Regulation) Act, which governs credit bureaus like CIBIL, was enacted in which year?",
    "options": [
      "2000",
      "2005",
      "2010",
      "1999",
      "1995"
    ],
    "answer": 1,
    "explanation": "Credit bureaus aggregate borrower credit and repayment records to generate credit reports and scores. The Credit Information Companies (Regulation) Act (CICRA) was enacted in 2005 to regulate credit information companies and credit data sharing.<br><br><strong>Option Breakdown:</strong><br>• Option 1 (2000): Year CIBIL was incorporated, not when CICRA was enacted.<br>• Option 2 (2005): Correct — Credit Information Companies (Regulation) Act, 2005.<br>• Option 3 (2010): Post-enactment year.<br>• Option 4 (1999): Year of FEMA, 1999.<br>• Option 5 (1995): Distractor year.",
    "type": "mcq",
    "topics": [
      "banking-finance",
      "current-affairs-national"
    ],
    "hook": "Pairs directly with Q42 (CIBIL as India's oldest CIC). Trap: Confusing 2000 (CIBIL incorporation) with 2005 (CICRA enactment)."
  },
  {
    "id": "be-sbi-067",
    "topic": "Banking & Finance",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "Which of the following is the oldest credit information company in India?",
    "options": [
      "Experian",
      "Equifax",
      "CIBIL (TransUnion CIBIL)",
      "CRIF High Mark",
      "D&B"
    ],
    "answer": 2,
    "explanation": "Credit Information Bureau (India) Limited (CIBIL)—now TransUnion CIBIL—was incorporated in 2000 as India's first credit information company, pioneering consumer and commercial credit scoring across Indian lenders.<br><br><strong>Option Breakdown:</strong><br>• Option 1 (Experian): Credit bureau in India, established later than CIBIL.<br>• Option 2 (Equifax): Credit bureau in India, established later than CIBIL.<br>• Option 3 (CIBIL (TransUnion CIBIL)): Correct — oldest credit information company in India (founded 2000).<br>• Option 4 (CRIF High Mark): Credit bureau active in retail/MFI reporting, later than CIBIL.<br>• Option 5 (D&B): Dun & Bradstreet — business data/analytics provider, not India's oldest CIC.",
    "type": "mcq",
    "topics": [
      "banking-finance",
      "current-affairs-national"
    ],
    "hook": "Direct companion to Q41 (CICRA, 2005). Trap: Selecting Experian, Equifax, or CRIF High Mark instead of CIBIL."
  },
  {
    "id": "be-sbi-068",
    "topic": "Economy & RBI Policy",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "The 'Statutory Liquidity Ratio' framework in India is governed under which Act?",
    "options": [
      "Banking Regulation Act, 1949",
      "RBI Act, 1934",
      "SEBI Act, 1992",
      "Companies Act, 2013",
      "SARFAESI Act, 2002"
    ],
    "answer": 0,
    "explanation": "Statutory Liquidity Ratio (SLR) requires banks to hold a prescribed percentage of their NDTL in liquid assets (cash, gold, or approved unencumbered government securities). SLR is governed under Section 24 of the Banking Regulation Act, 1949 (whereas CRR is under Section 42 of the RBI Act, 1934).<br><br><strong>Option Breakdown:</strong><br>• Option 1 (Banking Regulation Act, 1949): Correct — Section 24 governs SLR.<br>• Option 2 (RBI Act, 1934): Governs CRR (Section 42), currency issue, and central banking—not SLR.<br>• Option 3 (SEBI Act, 1992): Governs securities markets.<br>• Option 4 (Companies Act, 2013): Governs corporate law.<br>• Option 5 (SARFAESI Act, 2002): Governs secured NPA recovery and ARCs (Q29).",
    "type": "mcq",
    "topics": [
      "economy-rbi",
      "banking-finance",
      "static-gk",
      "current-affairs-national"
    ],
    "hook": "Connects to Q44 (BR Act, 1949) and Q1 (Narasimham-I SLR/CRR reforms). Trap: SLR → Banking Regulation Act, 1949 vs CRR → RBI Act, 1934."
  },
  {
    "id": "be-sbi-069",
    "topic": "Economy & RBI Policy",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "Which Act empowers the RBI to regulate and supervise banks in India?",
    "options": [
      "Banking Regulation Act, 1949",
      "Companies Act, 2013",
      "SEBI Act, 1992",
      "Insurance Act, 1938",
      "Negotiable Instruments Act, 1881"
    ],
    "answer": 0,
    "explanation": "While the RBI Act, 1934 established the Reserve Bank of India and defines its central banking and monetary functions, the Banking Regulation Act, 1949 empowers the RBI to license, regulate, inspect, and supervise commercial and co-operative banks.<br><br><strong>Option Breakdown:</strong><br>• Option 1 (Banking Regulation Act, 1949): Correct — primary statute for bank regulation and supervision.<br>• Option 2 (Companies Act, 2013): General corporate legislation.<br>• Option 3 (SEBI Act, 1992): Capital market legislation.<br>• Option 4 (Insurance Act, 1938): Insurance sector legislation.<br>• Option 5 (Negotiable Instruments Act, 1881): Governs cheques, promissory notes, and bills of exchange (Q45–Q46).",
    "type": "mcq",
    "topics": [
      "economy-rbi",
      "banking-finance",
      "static-gk",
      "current-affairs-national"
    ],
    "hook": "Links directly to Q43 (SLR under BR Act, 1949) and Q20 (UCB supervision). Trap: RBI Act, 1934 (central bank constitution/CRR) vs BR Act, 1949 (bank supervision/SLR)."
  },
  {
    "id": "be-sbi-070",
    "topic": "Banking & Finance",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "The Negotiable Instruments Act, which governs cheques, promissory notes and bills of exchange in India, was enacted in which year?",
    "options": [
      "1872",
      "1881",
      "1934",
      "1949",
      "1956"
    ],
    "answer": 1,
    "explanation": "Enacted in 1881, the Negotiable Instruments Act, 1881 codifies rules governing three negotiable instruments in India: promissory notes, bills of exchange, and cheques—covering endorsement, crossing, presentment, and dishonour.<br><br><strong>Option Breakdown:</strong><br>• Option 1 (1872): Year of Indian Contract Act, 1872 and Indian Evidence Act, 1872.<br>• Option 2 (1881): Correct — Negotiable Instruments Act, 1881.<br>• Option 3 (1934): Year of RBI Act, 1934.<br>• Option 4 (1949): Year of Banking Regulation Act, 1949.<br>• Option 5 (1956): Year of the earlier Companies Act, 1956.",
    "type": "mcq",
    "topics": [
      "banking-finance",
      "economy-rbi",
      "current-affairs-national"
    ],
    "hook": "Flows directly into Q46 (Section 138 cheque dishonour). Trap: Confusing 1881 (NI Act) with 1872 (Contract Act)."
  },
  {
    "id": "be-sbi-071",
    "topic": "Banking & Finance",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "Bouncing of a cheque due to insufficient funds is a punishable offence under which section of the Negotiable Instruments Act?",
    "options": [
      "Section 138",
      "Section 420",
      "Section 302",
      "Section 34",
      "Section 120B"
    ],
    "answer": 0,
    "explanation": "To preserve trust in cheques as payment instruments, Section 138 of the Negotiable Instruments Act, 1881 makes dishonour of a cheque for insufficiency of funds (or exceeding arranged limits) a punishable offence subject to statutory notice timelines.<br><br><strong>Option Breakdown:</strong><br>• Option 1 (Section 138): Correct — Section 138 of the Negotiable Instruments Act, 1881.<br>• Option 2 (Section 420): IPC cheating provision (now under BNS framework), not NI Act.<br>• Option 3 (Section 302): IPC murder provision, not cheque bounce.<br>• Option 4 (Section 34): IPC common intention provision, not NI Act.<br>• Option 5 (Section 120B): IPC criminal conspiracy provision, not NI Act.",
    "type": "mcq",
    "topics": [
      "banking-finance"
    ],
    "hook": "Direct follow-on to Q45 (NI Act, 1881). Trap: Picking Section 420 instead of Section 138 when the question specifies the NI Act."
  },
  {
    "id": "be-sbi-072",
    "topic": "Banking & Finance",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "The 'Kelkar Committee' is associated with reforms in which area?",
    "options": [
      "Tax reforms",
      "Insurance reforms",
      "Banking mergers",
      "Capital market regulation",
      "Agricultural credit"
    ],
    "answer": 0,
    "explanation": "Vijay L. Kelkar chaired major task forces on direct and indirect tax reforms (early 2000s), recommending tax-base expansion, rate/exemption rationalisation, and simplified compliance (he also chaired panels on PPP infrastructure models).<br><br><strong>Option Breakdown:</strong><br>• Option 1 (Tax reforms): Correct — Vijay L. Kelkar Task Forces on Direct & Indirect Taxes.<br>• Option 2 (Insurance reforms): Malhotra Committee (Q2).<br>• Option 3 (Banking mergers): Narasimham Committee / Ministry of Finance (Q17, Q40).<br>• Option 4 (Capital market regulation): SEBI domain.<br>• Option 5 (Agricultural credit): Rural/farm credit committees.",
    "type": "mcq",
    "topics": [
      "banking-finance",
      "current-affairs-national"
    ],
    "hook": "Connects to Q48 (Raghuram Rajan CFSR) and Q49 (Bimal Jalan ECF)."
  },
  {
    "id": "be-sbi-073",
    "topic": "Banking & Finance",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "The Raghuram Rajan Committee (2009) on Financial Sector Reforms is also known by which name?",
    "options": [
      "Committee on Financial Sector Reforms (CFSR)",
      "Malhotra Committee",
      "Narasimham Committee",
      "Khan Committee",
      "Verma Committee"
    ],
    "answer": 0,
    "explanation": "Chaired by economist Raghuram G. Rajan, the Committee on Financial Sector Reforms (CFSR) (report 'A Hundred Small Steps') outlined reforms for financial inclusion, corporate/government bond markets, and regulatory modernisation.<br><br><strong>Option Breakdown:</strong><br>• Option 1 (Committee on Financial Sector Reforms (CFSR)): Correct — formal title of the Raghuram Rajan panel.<br>• Option 2 (Malhotra Committee): Insurance sector reforms (Q2).<br>• Option 3 (Narasimham Committee): Banking sector reforms (Q1, Q4).<br>• Option 4 (Khan Committee): Banking–NBFC convergence (Q9).<br>• Option 5 (Verma Committee): Weak PSBs restructuring (Q10).",
    "type": "mcq",
    "topics": [
      "banking-finance",
      "economy-rbi",
      "static-gk"
    ],
    "hook": "Connects to Q1 (Narasimham-I), Q24 (FSLRC), and Q49 (Bimal Jalan)."
  },
  {
    "id": "be-sbi-074",
    "topic": "Economy & RBI Policy",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "The Bimal Jalan Committee was constituted to review:",
    "options": [
      "Economic capital framework of the RBI",
      "Insurance sector premium structures",
      "Stock exchange listing norms",
      "Agricultural subsidy structures",
      "Foreign trade tariffs"
    ],
    "answer": 0,
    "explanation": "Constituted in late 2018 (report August 2019) under former RBI Governor Bimal Jalan, the Expert Committee to Review the Extant Economic Capital Framework (ECF) of the RBI determined appropriate risk buffers for the central bank and rules for transferring surplus reserves to the Government of India.<br><br><strong>Option Breakdown:</strong><br>• Option 1 (Economic capital framework of the RBI): Correct — Bimal Jalan Committee (2018–2019).<br>• Option 2 (Insurance sector premium structures): Insurance pricing distractor.<br>• Option 3 (Stock exchange listing norms): Capital market listing distractor.<br>• Option 4 (Agricultural subsidy structures): Fiscal subsidy distractor.<br>• Option 5 (Foreign trade tariffs): Trade/customs distractor.",
    "type": "mcq",
    "topics": [
      "economy-rbi",
      "banking-finance",
      "static-gk",
      "current-affairs-national"
    ],
    "hook": "Connects to Q14 (Urjit Patel) and Q23 (MPC). Trap: ECF governs RBI's own reserves/surplus transfer, not commercial banks' Basel CRAR."
  },
  {
    "id": "be-sbi-075",
    "topic": "Banking & Finance",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "Which committee recommended setting up a unified financial regulator merging multiple sectoral regulators, though not fully implemented?",
    "options": [
      "Financial Sector Legislative Reforms Commission (FSLRC)",
      "Narasimham Committee",
      "Malhotra Committee",
      "Rangarajan Committee",
      "Chakravarty Committee"
    ],
    "answer": 0,
    "explanation": "In its comprehensive overhaul of Indian financial laws (Q24), the Financial Sector Legislative Reforms Commission (FSLRC) proposed merging multiple sectoral regulators into a single Unified Financial Agency (with RBI retaining monetary policy and banking/payment oversight)—a proposal not fully implemented.<br><br><strong>Option Breakdown:</strong><br>• Option 1 (Financial Sector Legislative Reforms Commission (FSLRC)): Correct — proposed a unified financial regulator.<br>• Option 2 (Narasimham Committee): Banking sector reforms (Q1, Q4).<br>• Option 3 (Malhotra Committee): Insurance sector reforms (Q2).<br>• Option 4 (Rangarajan Committee): Financial inclusion & computerisation (Q5).<br>• Option 5 (Chakravarty Committee): Monetary policy framework (Q18).",
    "type": "mcq",
    "topics": [
      "banking-finance",
      "govt-schemes",
      "economy-rbi",
      "current-affairs-national"
    ],
    "hook": "Closes the loop with Q24 (FSLRC) and Q9 (Khan Committee)."
  },
  {
    "id": "be-sbi-076",
    "topic": "Economy & RBI Policy",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "The Reserve Bank of India was established in which year?",
    "options": [
      "1935",
      "1947",
      "1949",
      "1955",
      "1969"
    ],
    "answer": 0,
    "explanation": "Following the Hilton Young Commission (1926) and Central Banking Enquiry Committee (1931), RBI was established under the RBI Act, 1934 and commenced operations on 1 April 1935.<br><br><strong>Option Breakdown:</strong><br>• 1947: Year of independence; RBI began in 1935.<br>• 1949: Year RBI was nationalised (effective 1 Jan 1949), not established.<br>• 1955: Year SBI was formed from Imperial Bank of India.<br>• 1969: Year of the first commercial bank nationalisation (14 banks).<br><br><strong>Topic:</strong> RBI Establishment & Nationalisation",
    "type": "mcq",
    "topics": [
      "economy-rbi",
      "govt-schemes",
      "banking-finance",
      "science-tech",
      "static-gk",
      "current-affairs-national"
    ],
    "hook": "RBI Act, 1934 | Started 1 Apr 1935 | Nationalised 1 Jan 1949 | HQ: Mumbai | Governor: Sanjay Malhotra (verify live updates)."
  },
  {
    "id": "be-sbi-077",
    "topic": "Economy & RBI Policy",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "Bank nationalisation in India first took place in which year?",
    "options": [
      "1955",
      "1969",
      "1980",
      "1991",
      "1949"
    ],
    "answer": 1,
    "explanation": "14 major commercial banks (deposits >= ₹50 crore) were nationalised in July 1969 to direct credit toward agriculture, small business, and inclusion; a second wave nationalised 6 banks in 1980.<br><br><strong>Option Breakdown:</strong><br>• 1955: SBI act / conversion year.<br>• 1980: Second bank nationalisation wave (6 banks).<br>• 1991: Economic liberalization and Narasimham Committee I banking reforms.<br>• 1949: RBI nationalisation and Banking Regulation Act, 1949.<br><br><strong>Topic:</strong> Bank Nationalisation (1969)",
    "type": "mcq",
    "topics": [
      "economy-rbi",
      "banking-finance",
      "current-affairs-national"
    ],
    "hook": "First wave: 19 July 1969 (14 banks) | Second wave: 15 April 1980 (6 banks) | Banking Regulation Act, 1949."
  },
  {
    "id": "be-sbi-078",
    "topic": "Economy & RBI Policy",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "The term 'CRR' in banking stands for:",
    "options": [
      "Credit Reserve Ratio",
      "Cash Reserve Ratio",
      "Capital Reserve Ratio",
      "Currency Reserve Ratio",
      "Central Reserve Ratio"
    ],
    "answer": 1,
    "explanation": "Scheduled banks maintain a prescribed share of Net Demand and Time Liabilities (NDTL) as cash with the RBI; higher CRR tightens bank liquidity and earns no interest for banks.<br><br><strong>Option Breakdown:</strong><br>• Credit Reserve Ratio: Swaps 'Cash' for 'Credit'.<br>• Capital Reserve Ratio: Confuses reserve ratio with bank capital/CRAR buffers.<br>• Currency Reserve Ratio: Non-existent statutory ratio.<br>• Central Reserve Ratio: Distractor playing on 'Central'.<br><br><strong>Topic:</strong> Cash Reserve Ratio (CRR)",
    "type": "mcq",
    "topics": [
      "economy-rbi",
      "banking-finance",
      "science-tech",
      "static-gk"
    ],
    "hook": "Sec. 42, RBI Act, 1934 (scheduled banks) | HQ: Mumbai (verify current CRR rate)."
  },
  {
    "id": "be-sbi-079",
    "topic": "Economy & RBI Policy",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "Which rate is the rate at which RBI lends short-term funds to commercial banks?",
    "options": [
      "Repo Rate",
      "Reverse Repo Rate",
      "Bank Rate",
      "SLR",
      "CRR"
    ],
    "answer": 0,
    "explanation": "Under Liquidity Adjustment Facility (LAF), banks borrow short-term funds from RBI by selling eligible government securities under a repurchase agreement at the Repo Rate.<br><br><strong>Option Breakdown:</strong><br>• Reverse Repo Rate: Rate at which RBI absorbs/borrows funds from banks.<br>• Bank Rate: Standard rate / rediscounting & non-repo standing reference.<br>• SLR: Percentage of NDTL held in liquid assets, not a policy lending rate.<br>• CRR: Percentage of NDTL held as cash with RBI, not a lending rate.<br><br><strong>Topic:</strong> Repo Rate",
    "type": "mcq",
    "topics": [
      "economy-rbi",
      "science-tech"
    ],
    "hook": "RBI Act, 1934 (LAF / MPC framework) | HQ: Mumbai (verify latest MPC repo rate)."
  },
  {
    "id": "be-sbi-080",
    "topic": "Economy & RBI Policy",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "The 'Reverse Repo Rate' refers to the rate at which:",
    "options": [
      "RBI borrows funds from commercial banks",
      "RBI lends funds to commercial banks",
      "Banks lend to each other",
      "Banks lend to customers",
      "Government borrows from RBI"
    ],
    "answer": 0,
    "explanation": "When banks have surplus funds, they park liquidity with RBI against eligible government securities and earn the Reverse Repo Rate.<br><br><strong>Option Breakdown:</strong><br>• RBI lends funds to commercial banks: Defines Repo Rate (Q5).<br>• Banks lend to each other: Refers to interbank call/money market rates.<br>• Banks lend to customers: Refers to customer loan pricing (MCLR/EBLR).<br>• Government borrows from RBI: Relates to G-Secs / WMA / debt management.<br><br><strong>Topic:</strong> Reverse Repo Rate",
    "type": "mcq",
    "topics": [
      "economy-rbi",
      "banking-finance"
    ],
    "hook": "LAF framework under RBI Act, 1934 | HQ: Mumbai."
  },
  {
    "id": "be-sbi-081",
    "topic": "Economy & RBI Policy",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "SLR stands for:",
    "options": [
      "Statutory Liquidity Ratio",
      "Standard Lending Rate",
      "Secured Loan Ratio",
      "Liquidity Reserve",
      "Statutory Lending Rate"
    ],
    "answer": 0,
    "explanation": "Banks must maintain a specified percentage of NDTL in cash, gold, or unencumbered approved government securities before lending out remaining funds.<br><br><strong>Option Breakdown:</strong><br>• Standard Lending Rate: Fictional rate label.<br>• Secured Loan Ratio: Misreads 'L' as 'Loan'.<br>• Liquidity Reserve: Omits 'Statutory' and 'Ratio'.<br>• Statutory Lending Rate: Turns a reserve ratio into a lending rate.<br><br><strong>Topic:</strong> Statutory Liquidity Ratio (SLR)",
    "type": "mcq",
    "topics": [
      "economy-rbi",
      "banking-finance",
      "science-tech"
    ],
    "hook": "Sec. 24, Banking Regulation Act, 1949 | Administered by RBI, Mumbai (verify current SLR)."
  },
  {
    "id": "be-sbi-082",
    "topic": "Economy & RBI Policy",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "Which of the following banks acts as a 'banker's bank' in India?",
    "options": [
      "State Bank of India",
      "Reserve Bank of India",
      "Punjab National Bank",
      "NABARD",
      "IDBI Bank"
    ],
    "answer": 1,
    "explanation": "RBI holds banks' statutory reserves, runs interbank clearing/settlement, and provides liquidity support/lender-of-last-resort backstops.<br><br><strong>Option Breakdown:</strong><br>• State Bank of India: Commercial bank, not banker's bank.<br>• Punjab National Bank: Public sector commercial bank.<br>• NABARD: Apex rural/agricultural refinancing body for cooperative banks/RRBs.<br>• IDBI Bank: Commercial bank.<br><br><strong>Topic:</strong> Banker's Bank",
    "type": "mcq",
    "topics": [
      "economy-rbi",
      "banking-finance",
      "science-tech",
      "current-affairs-national"
    ],
    "hook": "RBI Act, 1934 | HQ: Mumbai | Governor: Sanjay Malhotra."
  },
  {
    "id": "be-sbi-083",
    "topic": "Banking & Finance",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "NEFT stands for:",
    "options": [
      "National Electronic Funds Transfer",
      "Enhanced Funds Transaction",
      "National Exchange Funds Transfer",
      "National Economic Funds Transfer",
      "National Electronic Fiscal Transfer"
    ],
    "answer": 0,
    "explanation": "Electronic funds transfer system operating 24x7x365 in half-hourly settlement batches across enabled bank branches.<br><br><strong>Option Breakdown:</strong><br>• Enhanced Funds Transaction: Alters 'National' and 'Transfer'.<br>• National Exchange Funds Transfer: Swaps 'Electronic' for 'Exchange'.<br>• National Economic Funds Transfer: Swaps 'Electronic' for 'Economic'.<br>• National Electronic Fiscal Transfer: Swaps 'Funds' for 'Fiscal'.<br><br><strong>Topic:</strong> NEFT Expansion",
    "type": "mcq",
    "topics": [
      "banking-finance",
      "economy-rbi"
    ],
    "hook": "Payment and Settlement Systems Act, 2007 | Overseen by RBI, Mumbai."
  },
  {
    "id": "be-sbi-084",
    "topic": "Banking & Finance",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "RTGS is used for which type of transactions?",
    "options": [
      "Small value transactions",
      "high value transactions",
      "Cheque clearing only",
      "remittances only",
      "Currency exchange"
    ],
    "answer": 1,
    "explanation": "Real-Time Gross Settlement processes and settles high-value instructions continuously in real time on an individual (gross) basis, reducing settlement risk.<br><br><strong>Option Breakdown:</strong><br>• Small value transactions: Typically handled via UPI, IMPS, or NEFT.<br>• Cheque clearing only: Handled via Cheque Truncation System (CTS).<br>• remittances only: Too narrow; covers broad high-value transfers.<br>• Currency exchange: FX conversion is distinct from domestic RTGS transfer.<br><br><strong>Topic:</strong> RTGS Usage",
    "type": "mcq",
    "topics": [
      "banking-finance",
      "static-gk"
    ],
    "hook": "Payment and Settlement Systems Act, 2007 | 24x7x365; customer min ₹2 lakh (verify latest circulars)."
  },
  {
    "id": "be-sbi-085",
    "topic": "Banking & Finance",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "NABARD primarily provides credit and support for which sector?",
    "options": [
      "Industrial sector",
      "Agriculture and rural development",
      "IT sector",
      "Export sector",
      "Urban housing"
    ],
    "answer": 1,
    "explanation": "Established on 12 July 1982 on B. Sivaraman Committee recommendations to refinance and support farm, rural non-farm, cooperative, and RRB credit.<br><br><strong>Option Breakdown:</strong><br>• Industrial sector: Commercial banks and SIDBI (for MSMEs) lead here.<br>• IT sector: Standard commercial/corporate lending.<br>• Export sector: Specialized domain of EXIM Bank.<br>• Urban housing: Domain of National Housing Bank (NHB).<br><br><strong>Topic:</strong> NABARD Mandate",
    "type": "mcq",
    "topics": [
      "banking-finance",
      "science-tech",
      "static-gk"
    ],
    "hook": "NABARD Act, 1981 | Est. 12 July 1982 | HQ: Mumbai (verify current Chairman)."
  },
  {
    "id": "be-sbi-086",
    "topic": "Banking & Finance",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "Which committee recommended the establishment of Regional Rural Banks (RRBs)?",
    "options": [
      "Narasimham Committee",
      "Nariman Committee",
      "Khusro Committee",
      "Rangarajan Committee",
      "Tandon Committee"
    ],
    "answer": 1,
    "explanation": "RRBs were set up in 1975 (RRB Act, 1976) blending rural familiarity of cooperatives with commercial bank strength; note Narasimham Working Group (1975) is also widely cited in standard GK alongside this set's key.<br><br><strong>Option Breakdown:</strong><br>• Narasimham Committee: Chaired 1975 Working Group on Rural Banks & 1991/1998 banking reforms (key here marks Option 2).<br>• Khusro Committee: Agricultural Credit Review Committee.<br>• Rangarajan Committee: Financial inclusion and fiscal/economic panels.<br>• Tandon Committee: Bank credit / working capital norms.<br><br><strong>Topic:</strong> Regional Rural Banks (RRBs) Committee",
    "type": "mcq",
    "topics": [
      "banking-finance",
      "economy-rbi"
    ],
    "hook": "RRB Act, 1976 (1975 ordinance) | Ownership: 50% Centre, 15% State, 35% Sponsor Bank."
  },
  {
    "id": "be-sbi-087",
    "topic": "Banking & Finance",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "The full form of KYC in banking is:",
    "options": [
      "Know Your Customer",
      "Keep Your Cash",
      "Know Your Credit",
      "Keep Your Card",
      "Know Your Currency"
    ],
    "answer": 0,
    "explanation": "Mandatory customer identification, due diligence, and periodic risk-based updation to combat money laundering, terror financing, and fraud.<br><br><strong>Option Breakdown:</strong><br>• Keep Your Cash: Casual non-regulatory phrase.<br>• Know Your Credit: Relates to credit scores/CIBIL (Q40–Q41).<br>• Keep Your Card: Distractor on 'C'.<br>• Know Your Currency: Relates to banknote security/counterfeits.<br><br><strong>Topic:</strong> KYC Expansion",
    "type": "mcq",
    "topics": [
      "banking-finance",
      "economy-rbi",
      "static-gk"
    ],
    "hook": "PMLA, 2002 & RBI KYC Master Direction | Regulator: RBI, Mumbai."
  },
  {
    "id": "be-sbi-088",
    "topic": "Banking & Finance",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "Which of the following is India's first payments bank?",
    "options": [
      "Airtel Payments Bank",
      "Paytm Payments Bank",
      "India Post Payments Bank",
      "Fino Payments Bank",
      "Jio Payments Bank"
    ],
    "answer": 0,
    "explanation": "Payments banks offer small deposits and payments/remittances for financial inclusion, but cannot lend or issue credit cards.<br><br><strong>Option Breakdown:</strong><br>• Paytm Payments Bank: Launched after Airtel Payments Bank.<br>• India Post Payments Bank: Government-backed postal-network payments bank.<br>• Fino Payments Bank: Agent/merchant-led payments bank.<br>• Jio Payments Bank: Payments bank venture with SBI/RIL.<br><br><strong>Topic:</strong> First Payments Bank",
    "type": "mcq",
    "topics": [
      "banking-finance",
      "economy-rbi",
      "science-tech",
      "current-affairs-national"
    ],
    "hook": "Banking Regulation Act, 1949 & RBI Payments Bank guidelines | HQ: Mumbai (verify current cap/status)."
  },
  {
    "id": "be-sbi-089",
    "topic": "Banking & Finance",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "The Basel norms are related to which sector?",
    "options": [
      "Insurance",
      "Banking",
      "Stock Market",
      "Taxation",
      "Agriculture"
    ],
    "answer": 1,
    "explanation": "BCBS (at BIS, Basel) sets international capital adequacy, risk-weighting, leverage, and liquidity rules so banks withstand shocks.<br><br><strong>Option Breakdown:</strong><br>• Insurance: Regulated by IRDAI in India.<br>• Stock Market: Regulated by SEBI.<br>• Taxation: Fiscal/revenue laws.<br>• Agriculture: Rural/farm credit (NABARD).<br><br><strong>Topic:</strong> Basel Norms Sector",
    "type": "mcq",
    "topics": [
      "banking-finance",
      "economy-rbi",
      "science-tech",
      "current-affairs-national"
    ],
    "hook": "BCBS est. 1974 at BIS, Basel | Implemented in India by RBI, Mumbai."
  },
  {
    "id": "be-sbi-090",
    "topic": "Banking & Finance",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "Which of the following is a scheduled commercial bank category in India?",
    "options": [
      "Public Sector Banks",
      "Private Sector Banks",
      "Foreign Banks",
      "Regional Rural Banks",
      "All of the above"
    ],
    "answer": 4,
    "explanation": "Scheduled banks appear in the Second Schedule to the RBI Act, 1934; SCBs include PSBs, private banks, foreign banks, and RRBs.<br><br><strong>Option Breakdown:</strong><br>• Public Sector Banks: Majority govt-owned banks.<br>• Private Sector Banks: Majority privately owned banks.<br>• Foreign Banks: Banks incorporated outside India.<br>• Regional Rural Banks: Rural SCBs established under RRB Act, 1976.<br><br><strong>Topic:</strong> Scheduled Commercial Banks",
    "type": "mcq",
    "topics": [
      "banking-finance",
      "economy-rbi",
      "current-affairs-national"
    ],
    "hook": "Sec. 42(6) & Second Schedule, RBI Act, 1934 | Regulator: RBI, Mumbai."
  },
  {
    "id": "be-sbi-091",
    "topic": "Banking & Finance",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "The term 'NPA' in banking refers to:",
    "options": [
      "Net Profit Amount",
      "Non-Performing Asset",
      "National Payment Authority",
      "Net Payable Account",
      "Non-Payable Amount"
    ],
    "answer": 1,
    "explanation": "Loans are assets for banks; when interest or principal stays overdue (generally 90 days for standard loans), it becomes an NPA.<br><br><strong>Option Breakdown:</strong><br>• Net Profit Amount: Earnings metric, not bad loans.<br>• National Payment Authority: Non-existent body.<br>• Net Payable Account: Accounting payable item.<br>• Non-Payable Amount: Distractor on 'Non-' and 'Amount'.<br><br><strong>Topic:</strong> Non-Performing Asset (NPA)",
    "type": "mcq",
    "topics": [
      "banking-finance",
      "books-authors",
      "economy-rbi",
      "current-affairs-national"
    ],
    "hook": "RBI IRACP norms under Banking Regulation Act, 1949 | HQ: Mumbai."
  },
  {
    "id": "be-sbi-092",
    "topic": "Banking & Finance",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "Which bank is regarded as the largest public sector bank in India by assets?",
    "options": [
      "Punjab National Bank",
      "Bank of Baroda",
      "State Bank of India",
      "Canara Bank",
      "Union Bank of India"
    ],
    "answer": 2,
    "explanation": "Formed under the SBI Act, 1955 (from Imperial Bank), SBI has the largest PSB asset base, branch network, and deposit reach.<br><br><strong>Option Breakdown:</strong><br>• Punjab National Bank: Major PSB (merged with OBC & United Bank in 2020).<br>• Bank of Baroda: Major PSB (merged with Vijaya & Dena Bank in 2019).<br>• Canara Bank: Major PSB (merged with Syndicate Bank in 2020).<br>• Union Bank of India: Major PSB (merged with Andhra & Corporation Bank in 2020).<br><br><strong>Topic:</strong> Largest Public Sector Bank",
    "type": "mcq",
    "topics": [
      "banking-finance",
      "science-tech",
      "current-affairs-national"
    ],
    "hook": "SBI Act, 1955 | Effective 1 July 1955 | HQ: Mumbai (verify current Chairman)."
  },
  {
    "id": "be-sbi-093",
    "topic": "Banking & Finance",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "The RBI's Monetary Policy Committee (MPC) has how many members?",
    "options": [
      "Four",
      "Five",
      "Six",
      "Seven",
      "Eight"
    ],
    "answer": 2,
    "explanation": "MPC has 6 members: 3 from RBI (Governor as ex-officio Chair) and 3 appointed by Central Government; majority vote decides policy rates.<br><br><strong>Option Breakdown:</strong><br>• Four: Understates by 2.<br>• Five: Understates by 1.<br>• Seven: Overstates by 1.<br>• Eight: Overstates by 2.<br><br><strong>Topic:</strong> Monetary Policy Committee (MPC) Size",
    "type": "mcq",
    "topics": [
      "banking-finance",
      "economy-rbi",
      "current-affairs-national"
    ],
    "hook": "Sec. 45ZB, RBI Act, 1934 (via Finance Act, 2016) | Chair: RBI Governor, Mumbai."
  },
  {
    "id": "be-sbi-094",
    "topic": "Economy & RBI Policy",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "The Marginal Standing Facility (MSF) allows banks to borrow overnight funds against:",
    "options": [
      "Gold",
      "Fixed Deposits",
      "Government securities",
      "Shares",
      "Foreign currency"
    ],
    "answer": 2,
    "explanation": "MSF lets scheduled banks borrow overnight liquidity from RBI against eligible government securities during tight liquidity.<br><br><strong>Option Breakdown:</strong><br>• Gold: Part of SLR/gold loans, not MSF collateral.<br>• Fixed Deposits: Deposits are liabilities, not sovereign securities pledged to RBI.<br>• Shares: Equities are not eligible MSF collateral.<br>• Foreign currency: FX swaps/operations are separate from MSF.<br><br><strong>Topic:</strong> Marginal Standing Facility (MSF)",
    "type": "mcq",
    "topics": [
      "economy-rbi",
      "banking-finance",
      "science-tech",
      "static-gk"
    ],
    "hook": "Sec. 17, RBI Act, 1934 (LAF) | HQ: Mumbai (verify current MSF rate)."
  },
  {
    "id": "be-sbi-095",
    "topic": "Economy & RBI Policy",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "Which is India's first fully digital bank concept promoted by the RBI?",
    "options": [
      "Neo Bank",
      "Payments Bank",
      "Small Finance Bank",
      "Digital Banking Unit",
      "Virtual Bank"
    ],
    "answer": 3,
    "explanation": "RBI issued guidelines for Digital Banking Units (DBUs) to deliver paperless, self-service, and assisted digital banking services.<br><br><strong>Option Breakdown:</strong><br>• Neo Bank: Informal app-first label, not a standalone RBI-licensed bank category.<br>• Payments Bank: Deposit & payment bank without lending (Q14).<br>• Small Finance Bank: Small-business & inclusion lender/deposit bank (Q27).<br>• Virtual Bank: Generic term, not RBI's DBU designation.<br><br><strong>Topic:</strong> Digital Banking Unit (DBU)",
    "type": "mcq",
    "topics": [
      "economy-rbi",
      "banking-finance",
      "current-affairs-national"
    ],
    "hook": "RBI DBU Guidelines under Banking Regulation Act, 1949 | HQ: Mumbai."
  },
  {
    "id": "be-sbi-096",
    "topic": "Banking & Finance",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "IFSC code in banking stands for:",
    "options": [
      "Indian Financial System Code",
      "Indian Foreign Settlement Code",
      "International Financial Settlement Code",
      "Indian Fund Security Code",
      "Indian Financial Security Code"
    ],
    "answer": 0,
    "explanation": "11-character code (4 bank letters + '0' + 6 branch characters) identifying bank branches in NEFT, RTGS, and IMPS.<br><br><strong>Option Breakdown:</strong><br>• Indian Foreign Settlement Code: Alters 'Financial' and 'System'.<br>• International Financial Settlement Code: Confuses IFSC with international SWIFT/BIC.<br>• Indian Fund Security Code: Alters 'Financial System'.<br>• Indian Financial Security Code: Swaps 'System' for 'Security'.<br><br><strong>Topic:</strong> IFSC Code Expansion",
    "type": "mcq",
    "topics": [
      "banking-finance",
      "economy-rbi",
      "science-tech",
      "current-affairs-national"
    ],
    "hook": "Electronic payment workflows under RBI, Mumbai | 11-char format (AAAA0BBBBBB)."
  },
  {
    "id": "be-sbi-097",
    "topic": "Economy & RBI Policy",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "Which committee's recommendations led to banking sector reforms in India in 1991?",
    "options": [
      "Narasimham Committee",
      "Chakravarty Committee",
      "Tarapore Committee",
      "Rangarajan Committee",
      "Verma Committee"
    ],
    "answer": 0,
    "explanation": "M. Narasimham chaired the 1991 Committee on the Financial System (and 1998 panel), guiding reserve/capital/competition reforms.<br><br><strong>Option Breakdown:</strong><br>• Chakravarty Committee: Reviewed monetary system working (1980s).<br>• Tarapore Committee: Capital Account Convertibility (1997, 2006).<br>• Rangarajan Committee: Financial inclusion and fiscal/economic panels.<br>• Verma Committee: Restructuring weak PSBs (1999).<br><br><strong>Topic:</strong> 1991 Banking Reforms Committee",
    "type": "mcq",
    "topics": [
      "economy-rbi",
      "banking-finance",
      "current-affairs-national"
    ],
    "hook": "Narasimham Committee I (1991) & II (1998) | RBI & Ministry of Finance."
  },
  {
    "id": "be-sbi-098",
    "topic": "Economy & RBI Policy",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "Small Finance Banks in India primarily focus on serving:",
    "options": [
      "Large corporates",
      "Small businesses and unbanked sections",
      "Foreign investors",
      "Government departments",
      "Stock market investors"
    ],
    "answer": 1,
    "explanation": "SFBs expand savings and credit access to small businesses, micro/small enterprises, farmers, and unbanked/unorganized borrowers.<br><br><strong>Option Breakdown:</strong><br>• Large corporates: Served mainly by universal banks/capital markets.<br>• Foreign investors: Not SFBs' core inclusion focus.<br>• Government departments: Treasury/agency banking is outside SFB core mandate.<br>• Stock market investors: Capital-market brokerage/custody is distinct.<br><br><strong>Topic:</strong> Small Finance Banks Focus",
    "type": "mcq",
    "topics": [
      "economy-rbi",
      "banking-finance",
      "current-affairs-national"
    ],
    "hook": "Sec. 22, Banking Regulation Act, 1949 & RBI SFB Guidelines | HQ: Mumbai."
  },
  {
    "id": "be-sbi-099",
    "topic": "Banking & Finance",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "The term 'Base Rate' in banking refers to:",
    "options": [
      "Minimum interest rate below which banks cannot lend",
      "Maximum deposit rate",
      "Rate for foreign exchange",
      "Rate for government securities",
      "Interest rate on savings accounts"
    ],
    "answer": 0,
    "explanation": "Introduced in 2010 as a minimum lending floor (later succeeded in transmission evolution by MCLR and EBLR).<br><br><strong>Option Breakdown:</strong><br>• Maximum deposit rate: Not a deposit cap.<br>• Rate for foreign exchange: FX conversion/forward rate.<br>• Rate for government securities: Sovereign bond auction/secondary yield.<br>• Interest rate on savings accounts: Paid to depositors, not a loan floor.<br><br><strong>Topic:</strong> Base Rate Concept",
    "type": "mcq",
    "topics": [
      "banking-finance",
      "govt-schemes",
      "economy-rbi"
    ],
    "hook": "RBI Interest Rate on Advances norms under BR Act, 1949 | HQ: Mumbai."
  },
  {
    "id": "be-sbi-100",
    "topic": "Banking & Finance",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "MCLR stands for:",
    "options": [
      "Marginal Cost of Funds based Lending Rate",
      "Minimum Credit Lending Rate",
      "Monetary Cost Lending Rate",
      "Maximum Credit Loan Rate",
      "Market Credit Lending Rate"
    ],
    "answer": 0,
    "explanation": "Introduced in April 2016 to link floating loan pricing more transparently to banks' marginal cost of funds.<br><br><strong>Option Breakdown:</strong><br>• Minimum Credit Lending Rate: Replaces 'Marginal Cost of Funds based'.<br>• Monetary Cost Lending Rate: Replaces 'Marginal Cost of Funds based'.<br>• Maximum Credit Loan Rate: Alters 'Marginal' and 'Funds'.<br>• Market Credit Lending Rate: Replaces 'Marginal Cost of Funds based'.<br><br><strong>Topic:</strong> MCLR Expansion",
    "type": "mcq",
    "topics": [
      "banking-finance",
      "economy-rbi"
    ],
    "hook": "RBI Master Direction — Interest Rate on Advances (effective 1 Apr 2016) | HQ: Mumbai."
  },
  {
    "id": "be-sbi-101",
    "topic": "Banking & Finance",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "Which of the following provides deposit insurance to bank depositors in India?",
    "options": [
      "SEBI",
      "IRDAI",
      "DICGC",
      "NABARD",
      "PFRDA"
    ],
    "answer": 2,
    "explanation": "DICGC insures eligible deposits across commercial and eligible cooperative banks to protect small depositors and systemic confidence.<br><br><strong>Option Breakdown:</strong><br>• SEBI: Securities market regulator.<br>• IRDAI: Insurance sector regulator.<br>• NABARD: Rural/agricultural refinancing institution.<br>• PFRDA: Pension fund / NPS regulator.<br><br><strong>Topic:</strong> Deposit Insurance Provider",
    "type": "mcq",
    "topics": [
      "banking-finance",
      "economy-rbi",
      "current-affairs-intl",
      "current-affairs-national"
    ],
    "hook": "DICGC Act, 1961 | Wholly owned subsidiary of RBI | HQ: Mumbai."
  },
  {
    "id": "be-sbi-102",
    "topic": "Banking & Finance",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "As per DICGC rules, deposits in a bank are insured up to what amount per depositor?",
    "options": [
      "Rs. 1 lakh",
      "Rs. 2 lakh",
      "Rs. 5 lakh",
      "Rs. 10 lakh",
      "Rs. 15 lakh"
    ],
    "answer": 2,
    "explanation": "Covers principal and interest up to ₹5 lakh per depositor per bank (in the same right and capacity), raised from ₹1 lakh in Feb 2020.<br><br><strong>Option Breakdown:</strong><br>• Rs. 1 lakh: Pre-Feb 2020 limit.<br>• Rs. 2 lakh: Distractor figure.<br>• Rs. 10 lakh: Overstates limit.<br>• Rs. 15 lakh: Overstates limit.<br><br><strong>Topic:</strong> DICGC Coverage Limit",
    "type": "mcq",
    "topics": [
      "banking-finance",
      "current-affairs-national"
    ],
    "hook": "DICGC Act, 1961 | ₹5 lakh per depositor per bank (verify any newer statutory change)."
  },
  {
    "id": "be-sbi-103",
    "topic": "Economy & RBI Policy",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "Which of the following is an example of a private sector bank in India?",
    "options": [
      "State Bank of India",
      "HDFC Bank",
      "Bank of India",
      "Canara Bank",
      "Punjab National Bank"
    ],
    "answer": 1,
    "explanation": "HDFC Bank is a major private sector bank operating under the Banking Regulation Act, 1949 and RBI supervision.<br><br><strong>Option Breakdown:</strong><br>• State Bank of India: Largest public sector bank.<br>• Bank of India: Public sector bank (nationalised 1969).<br>• Canara Bank: Public sector bank (nationalised 1969).<br>• Punjab National Bank: Public sector bank (nationalised 1969).<br><br><strong>Topic:</strong> Private Sector Bank Example",
    "type": "mcq",
    "topics": [
      "economy-rbi",
      "banking-finance",
      "current-affairs-national"
    ],
    "hook": "Banking Regulation Act, 1949 | Regulator: RBI, Mumbai."
  },
  {
    "id": "be-sbi-104",
    "topic": "Banking & Finance",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "UPI (Unified Payments Interface) was launched by which organisation?",
    "options": [
      "RBI",
      "NPCI",
      "SEBI",
      "IRDAI",
      "Finance Ministry"
    ],
    "answer": 1,
    "explanation": "NPCI developed and launched UPI (piloted 2016) enabling instant 24x7 interbank payments via VPAs, QR codes, and mobile apps.<br><br><strong>Option Breakdown:</strong><br>• RBI: Payment-system regulator/supervisor; UPI is operated by NPCI.<br>• SEBI: Securities regulator.<br>• IRDAI: Insurance regulator.<br>• Finance Ministry: Policy/fiscal oversight.<br><br><strong>Topic:</strong> UPI Launcher",
    "type": "mcq",
    "topics": [
      "banking-finance",
      "economy-rbi",
      "current-affairs-national"
    ],
    "hook": "NPCI (est. 2008, HQ: Mumbai) | Payment and Settlement Systems Act, 2007."
  },
  {
    "id": "be-sbi-105",
    "topic": "Banking & Finance",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "The term 'Bank Rate' refers to:",
    "options": [
      "Rate at which RBI lends to banks without collateral",
      "Rate charged on savings accounts",
      "Rate on fixed deposits",
      "Interbank lending rate",
      "Exchange rate"
    ],
    "answer": 0,
    "explanation": "In this exam definition, contrasted with collateralized repo/MSF borrowing as lending without collateral/repo pledge mechanics.<br><br><strong>Option Breakdown:</strong><br>• Rate charged on savings accounts: Deposit interest paid to customers.<br>• Rate on fixed deposits: Term deposit rate.<br>• Interbank lending rate: Money market rate between banks.<br>• Exchange rate: Currency price ratio.<br><br><strong>Topic:</strong> Bank Rate Meaning",
    "type": "mcq",
    "topics": [
      "banking-finance",
      "economy-rbi",
      "science-tech",
      "static-gk"
    ],
    "hook": "Sec. 49, RBI Act, 1934 | RBI, Mumbai (verify current Bank Rate)."
  },
  {
    "id": "be-sbi-106",
    "topic": "Economy & RBI Policy",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "Which regulatory body governs Non-Banking Financial Companies (NBFCs) in India?",
    "options": [
      "SEBI",
      "RBI",
      "IRDAI",
      "PFRDA",
      "MCA"
    ],
    "answer": 1,
    "explanation": "NBFCs are registered/regulated under the RBI Act, 1934; unlike banks, they cannot accept demand deposits or issue cheques drawn on themselves.<br><br><strong>Option Breakdown:</strong><br>• SEBI: Securities market regulator.<br>• IRDAI: Insurance regulator.<br>• PFRDA: Pension regulator.<br>• MCA: Administers Companies Act incorporation, not NBFC financial regulation.<br><br><strong>Topic:</strong> NBFC Regulator",
    "type": "mcq",
    "topics": [
      "economy-rbi",
      "banking-finance",
      "current-affairs-national"
    ],
    "hook": "Chapter IIIB, RBI Act, 1934 | Regulator: RBI, Mumbai."
  },
  {
    "id": "be-sbi-107",
    "topic": "Economy & RBI Policy",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "The full form of ATM is:",
    "options": [
      "Automated Teller Machine",
      "Automatic Transaction Machine",
      "Automated Transfer Machine",
      "Automated Teller Money",
      "Auto Transaction Mode"
    ],
    "answer": 0,
    "explanation": "Self-service electronic terminal for cash withdrawals/deposits, balance checks, mini statements, and PIN management.<br><br><strong>Option Breakdown:</strong><br>• Automatic Transaction Machine: Alters 'Automated Teller'.<br>• Automated Transfer Machine: Replaces 'Teller' with 'Transfer'.<br>• Automated Teller Money: Replaces 'Machine' with 'Money'.<br>• Auto Transaction Mode: Alters all three words.<br><br><strong>Topic:</strong> ATM Expansion",
    "type": "mcq",
    "topics": [
      "economy-rbi",
      "banking-finance"
    ],
    "hook": "Payment and Settlement Systems Act, 2007 & BR Act, 1949 | RBI, Mumbai."
  },
  {
    "id": "be-sbi-108",
    "topic": "Economy & RBI Policy",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "Which Indian bank was the first to introduce internet banking?",
    "options": [
      "ICICI Bank",
      "HDFC Bank",
      "State Bank of India",
      "Axis Bank",
      "Bank of Baroda"
    ],
    "answer": 0,
    "explanation": "ICICI Bank pioneered internet banking in India in the late 1990s during early private-sector digital banking adoption.<br><br><strong>Option Breakdown:</strong><br>• HDFC Bank: Major private bank; after ICICI Bank's initial launch here.<br>• State Bank of India: Largest PSB; not first in this timeline.<br>• Axis Bank: Private bank (UTI Bank originally in 1993).<br>• Bank of Baroda: Public sector bank.<br><br><strong>Topic:</strong> First Internet Banking Bank in India",
    "type": "mcq",
    "topics": [
      "economy-rbi",
      "banking-finance",
      "current-affairs-national"
    ],
    "hook": "RBI & IT Act framework | ICICI Bank HQ: Mumbai."
  },
  {
    "id": "be-sbi-109",
    "topic": "Banking & Finance",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "The 'Priority Sector Lending' norms require banks to lend to which sectors?",
    "options": [
      "Only large industries",
      "Agriculture, MSME, education, housing, etc.",
      "Only export businesses",
      "Only government projects",
      "Only urban infrastructure"
    ],
    "answer": 1,
    "explanation": "PSL directs bank credit toward agriculture, MSMEs, export credit, education, housing, social infrastructure, and renewable energy.<br><br><strong>Option Breakdown:</strong><br>• Only large industries: Excluded from PSL inclusion focus.<br>• Only export businesses: Export credit is only one part of PSL.<br>• Only government projects: Not the sole PSL category.<br>• Only urban infrastructure: Too narrow.<br><br><strong>Topic:</strong> Priority Sector Lending (PSL)",
    "type": "mcq",
    "topics": [
      "banking-finance",
      "economy-rbi",
      "science-tech",
      "static-gk"
    ],
    "hook": "RBI Master Direction — Priority Sector Lending | RBI, Mumbai (verify current targets)."
  },
  {
    "id": "be-sbi-110",
    "topic": "Economy & RBI Policy",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "CIBIL score is used to assess:",
    "options": [
      "Bank's profitability",
      "An individual's creditworthiness",
      "Stock market performance",
      "Company's tax liability",
      "Currency exchange rates"
    ],
    "answer": 1,
    "explanation": "Credit bureaus compile past loan/card repayment records so lenders can judge borrower creditworthiness and default risk.<br><br><strong>Option Breakdown:</strong><br>• Bank's profitability: Measured via NIM, RoA, NPAs, financial statements.<br>• Stock market performance: Equity indices/valuations.<br>• Company's tax liability: Tax laws and accounting.<br>• Currency exchange rates: FX markets and macro fundamentals.<br><br><strong>Topic:</strong> CIBIL Score Purpose",
    "type": "mcq",
    "topics": [
      "economy-rbi",
      "banking-finance",
      "static-gk"
    ],
    "hook": "Credit Information Companies (Regulation) Act, 2005 (CICRA) | RBI, Mumbai."
  },
  {
    "id": "be-sbi-111",
    "topic": "Economy & RBI Policy",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "A CIBIL score typically ranges between:",
    "options": [
      "100-500",
      "300-900",
      "0-100",
      "1-1000",
      "500-1500"
    ],
    "answer": 1,
    "explanation": "Standard credit bureau score range for individuals with credit history is 300 to 900 (higher indicates stronger repayment track record).<br><br><strong>Option Breakdown:</strong><br>• 100-500: Fabricated range.<br>• 0-100: Percentage-style distractor.<br>• 1-1000: Four-digit distractor.<br>• 500-1500: Overstated distractor.<br><br><strong>Topic:</strong> CIBIL Score Range",
    "type": "mcq",
    "topics": [
      "economy-rbi",
      "banking-finance"
    ],
    "hook": "CICRA, 2005 | Overseen by RBI, Mumbai."
  },
  {
    "id": "be-sbi-112",
    "topic": "Economy & RBI Policy",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "Which is the regulatory body for micro, small and medium enterprise financing support in India?",
    "options": [
      "NABARD",
      "SIDBI",
      "EXIM Bank",
      "NHB",
      "IDBI"
    ],
    "answer": 1,
    "explanation": "SIDBI is the principal financial institution for financing, promoting, and developing MSMEs (while GoI MSME Ministry handles policy and RBI regulates banks/NBFCs).<br><br><strong>Option Breakdown:</strong><br>• NABARD: Agriculture and rural development.<br>• EXIM Bank: Foreign trade / export-import finance.<br>• NHB: Housing finance institution.<br>• IDBI: Commercial bank.<br><br><strong>Topic:</strong> MSME Financing Apex Body",
    "type": "mcq",
    "topics": [
      "economy-rbi",
      "banking-finance",
      "static-gk",
      "current-affairs-national"
    ],
    "hook": "SIDBI Act, 1989 | Est. 2 Apr 1990 | HQ: Lucknow (verify current CMD)."
  },
  {
    "id": "be-sbi-113",
    "topic": "Economy & RBI Policy",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "Which of the following best defines 'Demand Deposit'?",
    "options": [
      "Deposit that can be withdrawn on demand without notice",
      "Fixed term deposit",
      "Recurring deposit",
      "Deposit locked for 5 years",
      "Deposit that earns no interest"
    ],
    "answer": 0,
    "explanation": "Withdrawable on demand (e.g., current account; savings accounts have demand withdrawal features under operational rules), forming part of NDTL.<br><br><strong>Option Breakdown:</strong><br>• Fixed term deposit: Time deposit with fixed maturity.<br>• Recurring deposit: Periodic installment time deposit.<br>• Deposit locked for 5 years: Fixed-tenure/lock-in deposit.<br>• Deposit that earns no interest: Feature of current accounts, not the full definition.<br><br><strong>Topic:</strong> Demand Deposit Definition",
    "type": "mcq",
    "topics": [
      "economy-rbi",
      "banking-finance"
    ],
    "hook": "Sec. 42, RBI Act, 1934 & BR Act, 1949 (NDTL) | RBI, Mumbai."
  },
  {
    "id": "be-sbi-114",
    "topic": "Economy & RBI Policy",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "The National Payments Corporation of India (NPCI) was set up under the guidance of:",
    "options": [
      "Ministry of Finance",
      "Reserve Bank of India",
      "SEBI",
      "Ministry of IT",
      "NITI Aayog"
    ],
    "answer": 1,
    "explanation": "Set up under RBI (and IBA) guidance under the Payment and Settlement Systems Act, 2007 to run retail payment rails (UPI, RuPay, IMPS, AePS).<br><br><strong>Option Breakdown:</strong><br>• Ministry of Finance: Broad fiscal/policy ministry, not retail payment rail operator.<br>• SEBI: Securities regulator.<br>• Ministry of IT: IT/electronics policy ministry.<br>• NITI Aayog: Policy think tank established in 2015.<br><br><strong>Topic:</strong> NPCI Setup Guidance",
    "type": "mcq",
    "topics": [
      "economy-rbi",
      "banking-finance",
      "static-gk",
      "current-affairs-national"
    ],
    "hook": "Incorporated 2008 | Payment and Settlement Systems Act, 2007 | HQ: Mumbai."
  },
  {
    "id": "be-sbi-115",
    "topic": "Banking & Finance",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "Which of the following is a core banking solution feature?",
    "options": [
      "Enables customers to operate accounts from any branch",
      "Restricts transactions to home branch only",
      "Provides only loan services",
      "Applies only to foreign banks",
      "Used only for corporate accounts"
    ],
    "answer": 0,
    "explanation": "CBS centralizes account records on a networked core system so customers are not restricted to a single physical home branch.<br><br><strong>Option Breakdown:</strong><br>• Restricts transactions to home branch only: Pre-CBS branch-bound limitation.<br>• Provides only loan services: CBS covers deposits, loans, clearing, remittances.<br>• Applies only to foreign banks: Used across PSBs, private banks, and others.<br>• Used only for corporate accounts: Serves retail and corporate customers.<br><br><strong>Topic:</strong> Core Banking Solution (CBS)",
    "type": "mcq",
    "topics": [
      "banking-finance",
      "economy-rbi"
    ],
    "hook": "RBI IT/banking supervision under BR Act, 1949 | RBI, Mumbai."
  },
  {
    "id": "be-sbi-116",
    "topic": "Economy & RBI Policy",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "Which term describes a loan given against the security of gold ornaments?",
    "options": [
      "Personal Loan",
      "Gold Loan",
      "Education Loan",
      "Home Loan",
      "Vehicle Loan"
    ],
    "answer": 1,
    "explanation": "Secured credit backed by pledged gold jewellery/ornaments, subject to RBI Loan-to-Value (LTV) and prudential norms.<br><br><strong>Option Breakdown:</strong><br>• Personal Loan: Generally unsecured retail credit.<br>• Education Loan: Funds higher/vocational education.<br>• Home Loan: Secured loan for residential property.<br>• Vehicle Loan: Secured loan for vehicles.<br><br><strong>Topic:</strong> Gold Loan",
    "type": "mcq",
    "topics": [
      "economy-rbi",
      "banking-finance"
    ],
    "hook": "RBI prudential & LTV guidelines under BR Act, 1949 | RBI, Mumbai."
  },
  {
    "id": "be-sbi-117",
    "topic": "Economy & RBI Policy",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "Which of these committees recommended setting up the Payments Banks in India?",
    "options": [
      "Nachiket Mor Committee",
      "Raghuram Rajan Committee",
      "Damodaran Committee",
      "Rangarajan Committee",
      "Malegam Committee"
    ],
    "answer": 0,
    "explanation": "Nachiket Mor Committee (2013–14) recommended Payments Banks for small businesses and low-income households; RBI issued licensing rules in Nov 2014.<br><br><strong>Option Breakdown:</strong><br>• Raghuram Rajan Committee: Financial sector reforms (2008).<br>• Damodaran Committee: Customer service in banks (2011) & governance.<br>• Rangarajan Committee: Financial inclusion (2008) & other panels.<br>• Malegam Committee: Microfinance (MFI) regulation (2010–11).<br><br><strong>Topic:</strong> Payments Banks Committee",
    "type": "mcq",
    "topics": [
      "economy-rbi",
      "banking-finance",
      "static-gk",
      "current-affairs-national"
    ],
    "hook": "Nachiket Mor Committee report (Jan 2014) | RBI licensing guidelines (Nov 2014)."
  },
  {
    "id": "be-sbi-118",
    "topic": "Banking & Finance",
    "examTag": "SBI Clerk Mains 2025",
    "prompt": "Which of the following denotes a 'Cheque Bounce'?",
    "options": [
      "Cheque cleared successfully",
      "Cheque dishonoured due to insufficient funds or errors",
      "Cheque cancelled by drawer",
      "Cheque deposited twice",
      "Cheque converted to demand draft"
    ],
    "answer": 1,
    "explanation": "Dishonour of a presented cheque due to insufficient balance or technical/clerical discrepancies; Sec. 138 of NI Act, 1881 addresses dishonour for insufficient funds.<br><br><strong>Option Breakdown:</strong><br>• Cheque cleared successfully: Opposite of bounce.<br>• Cheque cancelled by drawer: Distinct from bank dishonour of a presented cheque.<br>• Cheque deposited twice: Duplicate presentation error.<br>• Cheque converted to demand draft: Not how clearing works.<br><br><strong>Topic:</strong> Cheque Bounce",
    "type": "mcq",
    "topics": [
      "banking-finance",
      "economy-rbi"
    ],
    "hook": "Negotiable Instruments Act, 1881 (Sec. 138) & RBI CTS norms | RBI, Mumbai."
  },
  {
    "id": "be-rrb-001",
    "topic": "Banking & Finance",
    "examTag": "IBPS RRB Clerk Mains 2025",
    "prompt": "How many digits are there in the Universal Account Number (UAN) issued by the Employees' Provident Fund Organisation (EPFO)?",
    "options": [
      "10",
      "11",
      "12",
      "14",
      "16"
    ],
    "answer": 2,
    "explanation": "<strong>Story &amp; Origin:</strong> UAN is a permanent 12-digit unique number issued by EPFO to every covered employee so multiple Member IDs across job changes stay linked under one portable account.<br><br><strong>Option Autopsy:</strong><br>• (a) 10: Matches 10-character alphanumeric PAN or mobile numbers, not UAN.<br>• (b) 11: Matches 11-character alphanumeric IFSC length, not UAN.<br>• (d) 14: Distractor length.<br>• (e) 16: Matches 16-digit debit/credit card numbers, not UAN.<br><br><strong>Domain Sweep:</strong> ['EPFO UAN: 12 digits (Ministry of Labour & Employment).', 'NPS PRAN (Permanent Retirement Account Number): 12 digits (regulated by PFRDA).', \"IFSC: 11 alphanumeric characters (4 bank + '0' + 6 branch).\", 'MICR Code: 9 digits (3 city + 3 bank + 3 branch); MMID: 7 digits (IMPS).']<br><br><strong>Static Anchors:</strong> Governing Statute: Employees' Provident Funds and Miscellaneous Provisions Act, 1952; Issuing body: EPFO (HQ: New Delhi).",
    "type": "mcq",
    "topics": [
      "banking-finance"
    ],
    "hook": "Both EPFO UAN and NPS PRAN have 12 digits, whereas IFSC has 11 characters and MICR has 9 digits.",
    "subtopic": "banking-terms"
  },
  {
    "id": "be-rrb-002",
    "topic": "Banking & Finance",
    "examTag": "IBPS RRB Clerk Mains 2025",
    "prompt": "Which organisation established by the Reserve Bank of India is responsible for providing cybersecurity and IT services?",
    "options": [
      "IDRBT",
      "NPCI",
      "ReBIT",
      "IBBI",
      "NABARD Consultancy"
    ],
    "answer": 2,
    "explanation": "<strong>Story &amp; Origin:</strong> ReBIT (Reserve Bank Information Technology Pvt. Ltd.) is a wholly owned subsidiary of the RBI established to deliver IT and cybersecurity solutions for the RBI and enhance cyber resilience across regulated banking entities.<br><br><strong>Option Autopsy:</strong><br>• (a) IDRBT: Institute for Development and Research in Banking Technology (est. 1996, Hyderabad), focused on banking tech R&D and INFINET/SFMS.<br>• (b) NPCI: Retail payments umbrella (UPI, RuPay, IMPS, AePS, FASTag) under PSS Act, 2007.<br>• (d) IBBI: Insolvency and Bankruptcy Board of India (est. under IBC, 2016; HQ: New Delhi).<br>• (e) NABARD Consultancy (NABCONS): Wholly owned consultancy subsidiary of NABARD.<br><br><strong>Domain Sweep:</strong> ['RBI Wholly Owned Subsidiaries & Hubs: DICGC (deposit insurance up to Rs 5 lakh per depositor per bank), BRBNMPL (note printing presses at Mysuru & Salboni), ReBIT (IT & cybersecurity, Mumbai), Reserve Bank Innovation Hub / RBIH (fintech innovation, Bengaluru).']<br><br><strong>Static Anchors:</strong> Parent: RBI (established April 1, 1935 under RBI Act, 1934; nationalized Jan 1, 1949; HQ: Mumbai).",
    "type": "mcq",
    "topics": [
      "banking-finance"
    ],
    "hook": "Do not confuse ReBIT (IT & cybersecurity subsidiary, Mumbai) with IDRBT (Hyderabad research institute) or RBIH (Bengaluru innovation hub).",
    "subtopic": "banking-terms"
  },
  {
    "id": "be-rrb-003",
    "topic": "Banking & Finance",
    "examTag": "IBPS RRB Clerk Mains 2025",
    "prompt": "The headquarters of Indian Bank is located at which place?",
    "options": [
      "Mumbai",
      "New Delhi",
      "Kolkata",
      "Chennai",
      "Bengaluru"
    ],
    "answer": 3,
    "explanation": "<strong>Story &amp; Origin:</strong> Indian Bank (founded 1907, nationalized 1969; merged with Allahabad Bank effective April 1, 2020) is headquartered in Chennai, Tamil Nadu.<br><br><strong>Option Autopsy:</strong><br>• (a) Mumbai: HQ of SBI, Bank of India, Central Bank of India, Union Bank of India, Bank of Maharashtra.<br>• (b) New Delhi: HQ of Punjab National Bank and Punjab & Sind Bank.<br>• (c) Kolkata: HQ of UCO Bank (and former HQ of Allahabad Bank before merger into Indian Bank).<br>• (e) Bengaluru: HQ of Canara Bank.<br><br><strong>Domain Sweep:</strong> ['All 12 Public Sector Banks & HQs: Mumbai (SBI, BoI, Central Bank of India, Union Bank of India, Bank of Maharashtra), Chennai (Indian Bank, Indian Overseas Bank), New Delhi (PNB, Punjab & Sind Bank), Bengaluru (Canara Bank), Kolkata (UCO Bank), Vadodara (Bank of Baroda).']<br><br><strong>Static Anchors:</strong> Founded: 1907; Nationalized: July 19, 1969; Amalgamated bank: Allahabad Bank (April 1, 2020); HQ: Chennai.",
    "type": "mcq",
    "topics": [
      "banking-finance"
    ],
    "hook": "Allahabad Bank was headquartered in Kolkata, but after its 2020 merger into Indian Bank, the combined HQ is Chennai.",
    "subtopic": "banking-terms"
  },
  {
    "id": "be-rrb-004",
    "topic": "Banking & Finance",
    "examTag": "IBPS RRB Clerk Mains 2025",
    "prompt": "Who is the current Chairman of NABARD? <em style='font-size:0.82em;color:var(--muted);'>[Pattern Only — Verify Current Figures]</em>",
    "options": [
      "Shaktikanta Das",
      "Rajesh Verma",
      "Urjit Patel",
      "Shaji K. V.",
      "C. Rangarajan"
    ],
    "answer": 3,
    "explanation": "<strong>Story &amp; Origin:</strong> NABARD (National Bank for Agriculture and Rural Development) is India's apex rural and agricultural development bank refinancing RRBs and cooperative banks; Shaji K. V. took charge as Chairman in December 2022.<br><br><strong>Option Autopsy:</strong><br>• (a) Shaktikanta Das: Former RBI Governor (25th Governor), not NABARD Chairman.<br>• (b) Rajesh Verma: Distractor name.<br>• (c) Urjit Patel: Former RBI Governor (24th Governor), not NABARD Chairman.<br>• (e) C. Rangarajan: Former RBI Governor (19th Governor), not NABARD Chairman.<br><br><strong>Domain Sweep:</strong> ['NABARD & AIFIs: NABARD (est. July 12, 1982 under NABARD Act, 1981 on B. Sivaraman Committee / CRAFICARD recommendation; HQ: Mumbai; administers RIDF & SHG-Bank Linkage), SIDBI (1990, HQ: Lucknow), EXIM Bank (1982, HQ: Mumbai), NHB (1988, HQ: New Delhi), NaBFID (2021, HQ: Mumbai).']<br><br><strong>Static Anchors:</strong> Act: NABARD Act, 1981; Established: July 12, 1982; Committee: B. Sivaraman Committee; HQ: Mumbai.",
    "type": "mcq",
    "topics": [
      "banking-finance"
    ],
    "hook": "Three distractors here (Shaktikanta Das, Urjit Patel, C. Rangarajan) are former RBI Governors—do not confuse RBI Governors with the Chairman of NABARD.",
    "subtopic": "banking-terms"
  },
  {
    "id": "be-rrb-005",
    "topic": "Banking & Finance",
    "examTag": "IBPS RRB PO Mains 2025",
    "prompt": "Under the Payment and Settlement Systems (PSS) Act, 2007, which authority is primarily responsible for the regulation, supervision, and oversight of payment systems in India?",
    "options": [
      "Ministry of Finance",
      "Securities and Exchange Board of India (SEBI)",
      "Reserve Bank of India",
      "National Payments Corporation of India (NPCI)",
      "None of the above"
    ],
    "answer": 2,
    "explanation": "The <strong>Reserve Bank of India (RBI)</strong> is the statutory regulator/supervisor of payment systems under the PSS Act, 2007 (NPCI is the umbrella operator authorised by RBI).",
    "type": "mcq",
    "topics": [
      "banking-finance"
    ],
    "hook": "PSS Act 2007 → RBI regulates, NPCI operates.",
    "subtopic": "banking-terms"
  },
  {
    "id": "be-rrb-006",
    "topic": "Banking & Finance",
    "examTag": "IBPS RRB PO Mains 2025",
    "prompt": "Which of the following coins are currently in circulation in India?<br>(i) 50 paise &emsp; (ii) ₹1 &emsp; (iii) ₹2 &emsp; (iv) ₹5 &emsp; (v) ₹10 &emsp; (vi) ₹20",
    "options": [
      "Only (i) and (ii)",
      "Only (i), (ii) and (iv)",
      "Only (ii) and (iii)",
      "Only (i) and (iv)",
      "All of the above"
    ],
    "answer": 4,
    "explanation": "All six denominations — <strong>50 paise, ₹1, ₹2, ₹5, ₹10, and ₹20</strong> — remain legal tender and in circulation under the Coinage Act, 2011 (coins below 50p were withdrawn in 2011).",
    "type": "mcq",
    "topics": [
      "banking-finance"
    ],
    "hook": "50p is still legal tender (max ₹10 per transaction).",
    "subtopic": "banking-terms"
  },
  {
    "id": "be-rrb-007",
    "topic": "Banking & Finance",
    "examTag": "IBPS RRB PO Mains 2025",
    "prompt": "With reference to the international expansion of India’s Unified Payments Interface (UPI), which of the following countries is NOT among those where UPI services were operational as of late 2025?",
    "options": [
      "Bhutan",
      "Singapore",
      "France",
      "Nepal",
      "Japan"
    ],
    "answer": 4,
    "explanation": "UPI international acceptance/links were live across Bhutan, Nepal, Singapore, France, UAE, Sri Lanka, Mauritius, etc. — <strong>Japan</strong> was not operational as of late 2025. <em>[Pattern Only — Verify Current Countries]</em>",
    "type": "mcq",
    "topics": [
      "banking-finance"
    ],
    "hook": "NPCI International expands UPI corridor-by-corridor.",
    "subtopic": "banking-terms"
  },
  {
    "id": "be-rrb-008",
    "topic": "Banking & Finance",
    "examTag": "IBPS RRB PO Mains 2025",
    "prompt": "The Central Bank of India, established in 1911, has its Head Office (HO) located in which city?",
    "options": [
      "New Delhi",
      "Mumbai",
      "Kolkata",
      "Chennai",
      "Ahmedabad"
    ],
    "answer": 1,
    "explanation": "<strong>Central Bank of India</strong> (est. 1911, first Indian commercial bank wholly owned/managed by Indians) is headquartered in <strong>Mumbai</strong>.",
    "type": "mcq",
    "topics": [
      "banking-finance"
    ],
    "hook": "Mumbai PSB HQs: SBI, Bank of India, Central Bank of India, Union Bank of India.",
    "subtopic": "banking-terms"
  },
  {
    "id": "be-rrb-009",
    "topic": "Economy & RBI Policy",
    "examTag": "IBPS RRB PO Mains 2025",
    "prompt": "The Chief Economic Advisor (CEA) of India is appointed by which authority?",
    "options": [
      "President of India",
      "Parliament of India",
      "Ministry of Finance",
      "Appointments Committee of the Cabinet (ACC)",
      "None of the above"
    ],
    "answer": 3,
    "explanation": "The <strong>Appointments Committee of the Cabinet (ACC)</strong> approves the appointment of India’s Chief Economic Advisor (rank of Secretary to GoI, Dept. of Economic Affairs).",
    "type": "mcq",
    "topics": [
      "economy-rbi"
    ],
    "hook": "CEA serves in Dept. of Economic Affairs & leads Economic Survey.",
    "subtopic": "monetary-policy"
  },
  {
    "id": "be-ibps24-01",
    "topic": "Banking & Finance",
    "examTag": "IBPS Clerk Mains 2024",
    "prompt": "The Reserve Bank of India (RBI) approved Tata Capital Limited’s (TCL) conversion from an NBFC-Core Investment Company (CIC) to which category?",
    "options": [
      "NBFC-microfinance company (MFC)",
      "NBFC-asset finance company (AFC)",
      "NBFC-investment credit company (ICC)",
      "NBFC-leasing finance company (LFC)",
      "NBFC-factoring company (FC)"
    ],
    "answer": 2,
    "explanation": "Following merger of Tata Cleantech Capital and Tata Capital Financial Services with TCL, converting from CIC to ICC shifts focus from group holding to active lending and investing ahead of a potential listing. <strong>Sweep:</strong> NBFC categories: ICC, MFI, IDF, IFC, CIC, Factor; RBI Scale-Based Regulation tiers: Base, Middle, Upper, Top. [Pattern Only — Verify Current Figures]",
    "hook": "RBI Act, 1934 (Chapter III-B); RBI HQ: Mumbai; NBFC-ICC unified Feb 2019.",
    "type": "mcq",
    "topics": [
      "banking-finance"
    ],
    "subtopic": "financial-markets"
  },
  {
    "id": "be-ibps24-02",
    "topic": "Banking & Finance",
    "examTag": "IBPS Clerk Mains 2024",
    "prompt": "Which public sector insurance companies continue to be identified as Domestic Systemically Important Insurers (D-SIIs) by IRDAI?<br>1. LIC &emsp; 2. GIC Re &emsp; 3. United India Insurance &emsp; 4. New India Assurance",
    "options": [
      "1, 2, and 3 only",
      "2, 3, and 4 only",
      "1, 2, and 4 only",
      "1 and 2 only",
      "1, 3, and 4 only"
    ],
    "answer": 2,
    "explanation": "LIC (life), GIC Re (sole Indian reinsurer), and New India Assurance (largest general insurer) are deemed too big/important to fail and face heightened governance &amp; risk supervision. <strong>Sweep:</strong> 4 PSU general insurers: New India Assurance (Mumbai), National Insurance (Kolkata), Oriental Insurance (New Delhi), United India Insurance (Chennai). [Pattern Only — Verify Current Figures]",
    "hook": "IRDAI HQ: Hyderabad; Insurance Act, 1938 &amp; IRDA Act, 1999.",
    "type": "mcq",
    "topics": [
      "banking-finance"
    ],
    "subtopic": "financial-markets"
  },
  {
    "id": "be-ibps24-03",
    "topic": "Banking & Finance",
    "examTag": "IBPS Clerk Mains 2024",
    "prompt": "NPCI incorporated NBSL as its wholly owned subsidiary. What does ‘B’ stand for in NBSL?",
    "options": [
      "Bharat",
      "Banking",
      "Business",
      "Blockchain",
      "BHIM"
    ],
    "answer": 4,
    "explanation": "NBSL = <strong>NPCI BHIM Services Ltd.</strong>, incorporated to scale the BHIM app and accelerate retail digital payment innovation. <strong>Sweep:</strong> NPCI subsidiaries: NBSL, NIPL; core systems: UPI, RuPay, IMPS, AePS, NACH, NETC.",
    "hook": "NPCI est. 2008, HQ: Mumbai; Payment and Settlement Systems Act, 2007.",
    "type": "mcq",
    "topics": [
      "banking-finance"
    ],
    "subtopic": "upi-payments"
  },
  {
    "id": "be-ibps24-05",
    "topic": "Economy & RBI Policy",
    "examTag": "IBPS Clerk Mains 2024",
    "prompt": "RBI increased the bulk fixed deposit threshold for SCBs (excl. RRBs) and SFBs to ₹3 crore. What was the previous threshold?",
    "options": [
      "₹1 crore",
      "₹1.5 crore",
      "₹2 crore",
      "₹2.25 crore",
      "₹2.5 crore"
    ],
    "answer": 2,
    "explanation": "Bulk single-rupee term deposits were revised from ₹2 crore to ₹3 crore to streamline liquidity management. <strong>Sweep:</strong> Bulk deposit limit for RRBs &amp; Local Area Banks: ₹1 crore; DICGC cover: ₹5 lakh per depositor per bank. [Pattern Only — Verify Current Figures]",
    "hook": "Banking Regulation Act, 1949; RBI HQ: Mumbai.",
    "type": "mcq",
    "topics": [
      "economy-rbi"
    ],
    "subtopic": "monetary-policy"
  },
  {
    "id": "be-ibps24-09",
    "topic": "Banking & Finance",
    "examTag": "IBPS Clerk Mains 2024",
    "prompt": "As per RBI’s October 2024 update, what is the revised per-transaction limit for UPI Lite?",
    "options": [
      "₹500",
      "₹1,000",
      "₹2,000",
      "₹5,000",
      "₹10,000"
    ],
    "answer": 1,
    "explanation": "Raised from ₹500 to ₹1,000 per transaction (and wallet cap from ₹2,000 to ₹5,000) to speed up small-ticket offline-friendly payments. <strong>Sweep:</strong> UPI Lite: ₹1,000/txn, ₹5,000 wallet; UPI 123Pay: ₹10,000/txn; Standard P2P UPI: ₹1 lakh/txn. [Pattern Only — Verify Current Figures]",
    "hook": "NPCI &amp; RBI under Payment and Settlement Systems Act, 2007.",
    "type": "mcq",
    "topics": [
      "banking-finance"
    ],
    "subtopic": "upi-payments"
  },
  {
    "id": "be-ibps24-11",
    "topic": "Banking & Finance",
    "examTag": "IBPS Clerk Mains 2024",
    "prompt": "Tata Power Solar Systems Ltd (TPSSL) partnered with which bank for solar unit financing to residential and corporate customers?",
    "options": [
      "HDFC Bank",
      "Axis Bank",
      "ICICI Bank",
      "State Bank of India",
      "Kotak Mahindra Bank"
    ],
    "answer": 2,
    "explanation": "Enables loans up to ₹90 lakh (collateral-free up to 5 years; collateralized tenures up to 20 years). <strong>Sweep:</strong> Paired with PM Surya Ghar: Muft Bijli Yojana &amp; National Green Hydrogen Mission. [Pattern Only — Verify Current Figures]",
    "hook": "ICICI Bank HQ: Mumbai; Banking Regulation Act, 1949.",
    "type": "mcq",
    "topics": [
      "banking-finance"
    ],
    "subtopic": "banking-terms"
  },
  {
    "id": "be-ibps24-20",
    "topic": "Economy & RBI Policy",
    "examTag": "IBPS Clerk Mains 2024",
    "prompt": "Under which Act does the Reserve Bank of India (RBI) derive its authority to regulate India’s financial market?",
    "options": [
      "Reserve Bank of India Act, 1934",
      "Banking Regulation Act, 1949",
      "Payment and Settlement Systems Act, 2007",
      "Securities Contract (Regulation) Act, 1956",
      "Companies Act, 2013"
    ],
    "answer": 0,
    "explanation": "RBI Act, 1934 establishes RBI (est. April 1, 1935) and empowers financial-market/monetary/FX regulation. <strong>Sweep:</strong> BR Act 1949 = bank licensing/supervision · PSS Act 2007 = payment systems · FEMA 1999 = forex.",
    "hook": "RBI Act, 1934; RBI HQ: Mumbai.",
    "type": "mcq",
    "topics": [
      "economy-rbi"
    ],
    "subtopic": "monetary-policy"
  },
  {
    "id": "be-ibps24-23",
    "topic": "Banking & Finance",
    "examTag": "IBPS Clerk Mains 2024",
    "prompt": "Under revised RBI norms, deposit-taking HFCs must maintain what % of public deposits as liquid assets by January 1, 2025?",
    "options": [
      "10%",
      "12%",
      "13%",
      "14%",
      "15%"
    ],
    "answer": 3,
    "explanation": "Stepped up from 13% → <strong>14%</strong> (Jan 1, 2025) → 15% (July 2025). Deposit ceiling cut from 3× to 1.5× NOF; tenure capped at 12–60 months. <strong>Sweep:</strong> HFC supervision shifted from NHB to RBI in 2019; aligned toward NBFC regulations. [Pattern Only — Verify Current Figures]",
    "hook": "RBI &amp; NHB Act, 1987 framework; RBI HQ: Mumbai.",
    "type": "mcq",
    "topics": [
      "banking-finance"
    ],
    "subtopic": "npa-basel"
  },
  {
    "id": "be-ibps24-26",
    "topic": "Banking & Finance",
    "examTag": "IBPS Clerk Mains 2024",
    "prompt": "What is the enhanced upper per-transaction UPI limit for tax payments (effective Sept 16, 2024)?",
    "options": [
      "₹1 lakh",
      "₹2 lakh",
      "₹3 lakh",
      "₹4 lakh",
      "₹5 lakh"
    ],
    "answer": 4,
    "explanation": "Raised to ₹5 lakh/txn for tax payments, verified hospitals, educational institutions, and select capital-market investments. <strong>Sweep:</strong> Standard P2P UPI: ₹1 lakh · High-value categories: ₹5 lakh · UPI 123Pay: ₹10,000 · UPI Lite: ₹1,000. [Pattern Only — Verify Current Figures]",
    "hook": "NPCI &amp; RBI under PSS Act, 2007.",
    "type": "mcq",
    "topics": [
      "banking-finance"
    ],
    "subtopic": "upi-payments"
  },
  {
    "id": "be-ibps24-28",
    "topic": "Economy & RBI Policy",
    "examTag": "IBPS Clerk Mains 2024",
    "prompt": "In an August 2024 RBI study, total private sector investment was projected to rise by what percentage in FY25 vs FY24?",
    "options": [
      "34%",
      "45%",
      "54%",
      "65%",
      "70%"
    ],
    "answer": 2,
    "explanation": "Projected rise from ₹1.59 trillion (FY24) to ₹2.45 trillion (FY25) across bank/FI loans, ECBs, and rights issues; infrastructure held ~60% share. <strong>Sweep:</strong> Infrastructure capex led by power, roads/bridges, ports, and airports. [Pattern Only — Verify Current Figures]",
    "hook": "Reserve Bank of India (RBI), HQ: Mumbai.",
    "type": "mcq",
    "topics": [
      "economy-rbi"
    ],
    "subtopic": "inflation-gdp"
  },
  {
    "id": "be-ibps24-29",
    "topic": "Banking & Finance",
    "examTag": "IBPS Clerk Mains 2024",
    "prompt": "How many core promoter banks initially formed the consortium establishing NPCI?",
    "options": [
      "8",
      "10",
      "12",
      "15",
      "20"
    ],
    "answer": 1,
    "explanation": "10 initial promoters: SBI, PNB, Canara Bank, BoB, Union Bank, BoI, ICICI, HDFC, Citibank, and HSBC. <strong>Sweep:</strong> Expanded to 56 banks in 2016 and later to SFBs, payments banks, and PSOs.",
    "hook": "NPCI incorporated 2008, HQ: Mumbai; PSS Act, 2007.",
    "type": "mcq",
    "topics": [
      "banking-finance"
    ],
    "subtopic": "upi-payments"
  },
  {
    "id": "be-ibps24-31",
    "topic": "Banking & Finance",
    "examTag": "IBPS Clerk Mains 2024",
    "prompt": "NSFE (2020–2025) was prepared by NCFE in consultation with which financial regulators?",
    "options": [
      "Reserve Bank of India (RBI)",
      "Securities and Exchange Board of India (SEBI)",
      "Insurance Regulatory and Development Authority of India (IRDAI)",
      "Pension Fund Regulatory and Development Authority (PFRDA)",
      "All of the above"
    ],
    "answer": 4,
    "explanation": "Follows the ‘5 C’ strategy (Content, Capacity, Community, Communication, Collaboration) promoted jointly by all four regulators. <strong>Sweep:</strong> HQs: RBI/SEBI = Mumbai · IRDAI = Hyderabad · PFRDA = New Delhi. NCFE is a Section 8 company.",
    "hook": "NCFE &amp; TGFIFL (chaired by RBI Deputy Governor).",
    "type": "mcq",
    "topics": [
      "banking-finance"
    ],
    "subtopic": "financial-markets"
  },
  {
    "id": "be-ibps24-37",
    "topic": "Economy & RBI Policy",
    "examTag": "IBPS Clerk Mains 2024",
    "prompt": "Revised private-sector employer NPS contribution deduction limit (% of basic salary) under the New Tax Regime?",
    "options": [
      "8%",
      "10%",
      "12%",
      "14%",
      "15%"
    ],
    "answer": 3,
    "explanation": "Raised from 10% to <strong>14%</strong> under Section 80CCD(2) under the New Tax Regime (Old Regime remains 10%). <strong>Sweep:</strong> Sec 80CCD(1) employee, 80CCD(1B) extra ₹50k, 80CCD(2) employer contribution. [Pattern Only — Verify Current Figures]",
    "hook": "PFRDA Act, 2013 &amp; Income-tax Act, 1961.",
    "type": "mcq",
    "topics": [
      "economy-rbi"
    ],
    "subtopic": "budget-survey"
  },
  {
    "id": "be-ibps24-43",
    "topic": "Banking & Finance",
    "examTag": "IBPS Clerk Mains 2024",
    "prompt": "At what annual interest rate did SEBI direct BSE to pay on unpaid, delayed, or short-paid differential regulatory fees?",
    "options": [
      "10% per annum",
      "12% per annum",
      "15% per annum",
      "18% per annum",
      "20% per annum"
    ],
    "answer": 2,
    "explanation": "Triggered by calculating options regulatory turnover fees on <em>notional value</em> rather than premium turnover alone. <strong>Sweep:</strong> BSE (est. 1875) &amp; NSE; SEBI regulates capital markets and exchanges. [Pattern Only — Verify Current Figures]",
    "hook": "SEBI Act, 1992; SEBI HQ: Mumbai.",
    "type": "mcq",
    "topics": [
      "banking-finance"
    ],
    "subtopic": "financial-markets"
  },
  {
    "id": "be-ibps24-44",
    "topic": "Banking & Finance",
    "examTag": "IBPS Clerk Mains 2024",
    "prompt": "How many foreign banks operating under the wholly owned subsidiary (WOS) model have been appointed as RBI agency banks (as of 2023)?",
    "options": [
      "None",
      "One",
      "Two",
      "Three",
      "Five"
    ],
    "answer": 1,
    "explanation": "<strong>DBS Bank India Limited</strong> is the sole foreign bank under the WOS model listed as an RBI agency bank to handle government business. <strong>Sweep:</strong> Agency banks include scheduled PSBs, eligible private banks, and WOS foreign bank DBS Bank India. [Pattern Only — Verify Current Figures]",
    "hook": "Section 45, RBI Act, 1934; RBI HQ: Mumbai.",
    "type": "mcq",
    "topics": [
      "banking-finance"
    ],
    "subtopic": "banking-terms"
  },
  {
    "id": "be-ibps24-45",
    "topic": "Banking & Finance",
    "examTag": "IBPS Clerk Mains 2024",
    "prompt": "Which of the following is NOT a term related to mutual funds?",
    "options": [
      "Net Asset Value (NAV)",
      "Systematic Investment Plan (SIP)",
      "Expense Ratio",
      "Moratorium Period",
      "Asset Under Management (AUM)"
    ],
    "answer": 3,
    "explanation": "<strong>Moratorium Period</strong> refers to a loan repayment holiday, whereas NAV, SIP, Expense Ratio, and AUM are core mutual fund terms. <strong>Sweep:</strong> Mutual funds regulated under SEBI (MF) Regulations, 1996; industry body: AMFI.",
    "hook": "SEBI HQ: Mumbai.",
    "type": "mcq",
    "topics": [
      "banking-finance"
    ],
    "subtopic": "financial-markets"
  },
  {
    "id": "be-ibps24-46",
    "topic": "Government Schemes",
    "examTag": "IBPS Clerk Mains 2024",
    "prompt": "Under the Differential Rate of Interest (DRI) Scheme, banks provide credit up to ______ at 4% p.a. to eligible weaker sections.",
    "options": [
      "₹10,000",
      "₹12,000",
      "₹15,000",
      "₹18,000",
      "₹20,000"
    ],
    "answer": 2,
    "explanation": "Concessional 4% p.a. lending up to ₹15,000 for productive/self-employment activities, with ≥40% earmarked for SC/ST borrowers. <strong>Sweep:</strong> Financial inclusion / priority-sector social-equity lending norm.",
    "hook": "RBI DRI Guidelines; RBI HQ: Mumbai.",
    "type": "mcq",
    "topics": [
      "govt-schemes"
    ],
    "subtopic": "central-schemes"
  }
];
