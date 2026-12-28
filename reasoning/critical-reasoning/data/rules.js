// Critical Reasoning — 4 topics (pure offline HTML + Unicode)
window.SITE_RULES = [
  {
    "id": 1,
    "slug": "assumption",
    "title": "Assumptions",
    "trick": "Use the <strong>Negation Test</strong>: negate the option! If the author’s conclusion collapses, it is a necessary assumption. If the argument still stands, reject it.",
    "formulas": [
      {
        "label": "Core definition",
        "html": "Premise + <strong>Unstated Assumption</strong> → Conclusion"
      },
      {
        "label": "Negation Test",
        "html": "Negate option → conclusion breaks ⇒ <strong>TRUE assumption</strong>"
      },
      {
        "label": "Extreme-word red flag",
        "html": "Avoid ‘only’, ‘all’, ‘guaranteed’, ‘never’ unless the passage explicitly demands it."
      }
    ]
  },
  {
    "id": 2,
    "slug": "inference",
    "title": "Inferences",
    "trick": "An inference MUST be true strictly from the given text—never a hopeful prediction or new recommendation. Safe, moderate words (‘may’, ‘some’, ‘at least’) beat absolute claims.",
    "formulas": [
      {
        "label": "Inference vs Assumption",
        "html": "Assumption = hidden prerequisite · Inference = logical consequence"
      },
      {
        "label": "Scope filter",
        "html": "Reject any option introducing a brand-new topic or unmentioned time period."
      },
      {
        "label": "‘Cannot be inferred’ flip",
        "html": "Eliminate the 3–4 statements that ARE backed directly by the text."
      }
    ]
  },
  {
    "id": 3,
    "slug": "strengthen-weaken",
    "title": "Strengthen & Weaken",
    "trick": "Attack or defend the <strong>LINK</strong> between premise and conclusion—usually by introducing or ruling out an <strong>alternate cause</strong>, reversed causality, or biased sample.",
    "formulas": [
      {
        "label": "To WEAKEN a causal claim",
        "html": "Give an alternate cause, reverse cause/effect, or show X happened without Y."
      },
      {
        "label": "To STRENGTHEN a causal claim",
        "html": "Rule out an alternate cause or show a clean control group comparison."
      },
      {
        "label": "Premise-acceptance rule",
        "html": "Never choose an option that merely denies an explicit fact given in the prompt."
      }
    ]
  },
  {
    "id": 4,
    "slug": "conclusion",
    "title": "Conclusions & Course of Action",
    "trick": "A good banking <strong>Course of Action</strong> must be practical, proportional, legally valid, and directly reduce the root problem—without creating a worse side-effect.",
    "formulas": [
      {
        "label": "3-check Course of Action filter",
        "html": "1) Solves root issue? &nbsp; 2) Realistic &amp; proportional? &nbsp; 3) No extreme harm?"
      },
      {
        "label": "Cause vs Effect check",
        "html": "Ask chronologically: did A drive B, or are both effects of a shared root cause C?"
      },
      {
        "label": "Strong vs Weak argument",
        "html": "Reject emotional appeals, vague claims, and copycat ‘other countries do it’ reasoning."
      }
    ]
  }
];
