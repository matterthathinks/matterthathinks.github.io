// Critical Reasoning — 4 original concept-check drills (real exam PYQs linked in Mock Portal)
window.CRITICAL_REASONING_QUESTIONS = [
  {
    "id": "cr-01",
    "topic": "Assumptions",
    "examTag": "Concept Check",
    "prompt": "Argument: “Metro ridership fell 10% after fares rose. Therefore, cutting fares back will restore ridership.” Which is a necessary assumption?",
    "options": [
      "Metro trains are cleaner than buses",
      "Other factors affecting ridership haven’t permanently shifted away",
      "Fare revenue always rises when fares fall",
      "City population is declining"
    ],
    "answer": 1,
    "explanation": "Negate B: if people permanently shifted away (e.g., remote work), cutting fares will NOT restore ridership — argument breaks! Hence <strong>B is necessary</strong>.",
    "hook": "Watch for ‘reversing X reverses Y’ assumptions: other factors must stay stable.",
    "type": "mcq",
    "topics": [
      "assumption"
    ],
    "subtopic": "assumption"
  },
  {
    "id": "cr-02",
    "topic": "Inferences",
    "examTag": "Concept Check",
    "prompt": "Fact: “Every branch that adopted instant KYC cut onboarding time below 10 minutes. Branch K still takes 25 minutes.” What must be true?",
    "options": [
      "Branch K has fewer staff",
      "Branch K has not adopted instant KYC",
      "Customers dislike Branch K",
      "Instant KYC costs more"
    ],
    "answer": 1,
    "explanation": "Contrapositive of ‘instant KYC → &lt;10 min’: taking 25 min guarantees <strong>Branch K has not adopted instant KYC</strong>.",
    "hook": "Must-be-true inferences love clean contrapositives.",
    "type": "mcq",
    "topics": [
      "inference"
    ],
    "subtopic": "inference"
  },
  {
    "id": "cr-03",
    "topic": "Strengthen & Weaken",
    "examTag": "Concept Check",
    "prompt": "Claim: “Sales jumped 25% right after adding a blue checkout button, so blue buttons boost conversions.” Which weakens this claim most?",
    "options": [
      "Competitors use green buttons",
      "A 30% festive discount started on the exact same day",
      "Some users browse in dark mode",
      "Blue is a popular brand color"
    ],
    "answer": 1,
    "explanation": "<strong>B introduces a powerful alternate cause</strong> (a 30% discount launched simultaneously), breaking the causal link to button color.",
    "hook": "Simultaneous event = classic alternate-cause weakener.",
    "type": "mcq",
    "topics": [
      "strengthen-weaken"
    ],
    "subtopic": "strengthen-weaken"
  },
  {
    "id": "cr-04",
    "topic": "Conclusions & Course of Action",
    "examTag": "Concept Check",
    "prompt": "Problem: Fake UPI links are causing rising phishing losses among senior citizens. Which is the BEST course of action?",
    "options": [
      "Shut down UPI permanently",
      "Ban smartphones for seniors",
      "Run targeted awareness drives + add extra confirmation prompts on high-risk transfers",
      "Ignore it until losses double"
    ],
    "answer": 2,
    "explanation": "A and B are extreme/disproportionate; D fails to address the issue. <strong>C directly targets the root risk proportionally</strong>.",
    "hook": "Balanced + targeted + practical always beats extreme bans.",
    "type": "mcq",
    "topics": [
      "conclusion"
    ],
    "subtopic": "conclusion"
  }
];
