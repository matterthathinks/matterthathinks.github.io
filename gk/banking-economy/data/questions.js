// Banking & Economy — 4 original concept-check drills (zero duplication with mock-tests PYQs)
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
    "topics": ["banking-finance"],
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
    "topics": ["banking-finance"],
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
    "topics": ["economy-rbi"],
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
    "topics": ["economy-rbi"],
    "subtopic": "budget-survey"
  }
];
