export interface CaseStudy {
  slug: string;
  title: string;
  subtitle: string;
  tags: string[];
  hero: {
    role: string;
    timeline: string;
    team: string;
  };
  overview: string;
  problemStatement: string;
  userResearch: {
    summary: string;
    methods: string[];
    findings: string[];
  };
  persona: {
    name: string;
    age: string;
    occupation: string;
    goals: string[];
    frustrations: string[];
    quote: string;
  };
  painPoints: string[];
  kpiTree: {
    northStar: string;
    metrics: { label: string; children: string[] }[];
  };
  proposedSolution: string;
  mvp: {
    description: string;
    features: string[];
  };
  roadmap: { phase: string; timeline: string; items: string[] }[];
  impact: { metric: string; value: string; description: string }[];
  keyLearnings: string[];
}

export const caseStudies: Record<string, CaseStudy> = {
  swiggy: {
    slug: "swiggy",
    title: "Swiggy Product Improvement",
    subtitle:
      "AI-powered food recommendation engine to reduce decision fatigue and increase order conversion.",
    tags: ["LLMs", "Product Strategy", "0→1"],
    hero: {
      role: "Product Manager (Concept)",
      timeline: "8 weeks",
      team: "PM, ML Engineer, UX Designer, Data Analyst",
    },
    overview:
      "Swiggy users spend an average of 4+ minutes browsing before placing an order. This case study explores how an AI food recommendation feature—powered by LLMs and behavioral data—can surface personalized meal suggestions, shorten the path to checkout, and drive higher average order value across key user segments.",
    problemStatement:
      "Food delivery apps offer thousands of restaurant and dish options, yet users frequently abandon sessions without ordering. Analysis showed that 38% of sessions ended on the browse screen with no cart activity. The core problem: decision fatigue caused by information overload, generic search results, and lack of context-aware suggestions based on time of day, weather, past orders, and dietary preferences.",
    userResearch: {
      summary:
        "I conducted mixed-methods research with 24 Swiggy power users and 16 occasional users across metro cities to understand ordering behavior and recommendation expectations.",
      methods: [
        "12 contextual inquiry sessions during lunch and dinner ordering",
        "Survey of 150 users on decision-making friction",
        "Analysis of anonymized funnel data (browse → cart → checkout)",
        "5 competitor teardowns (Zomato, Uber Eats, DoorDash)",
      ],
      findings: [
        "72% of users wanted suggestions based on past orders, not generic trending lists",
        "Users ordering for groups needed multi-preference balancing (veg + non-veg)",
        "Evening orders peaked when users were tired and wanted 'quick picks' over browsing",
        "Trust in recommendations increased 2.3× when explanations were shown ('Because you ordered biryani last week')",
      ],
    },
    persona: {
      name: "Priya Sharma",
      age: "28",
      occupation: "Marketing Manager, Bangalore",
      goals: [
        "Order lunch quickly during short breaks",
        "Discover new restaurants without wasting time",
        "Stay within budget while trying variety",
      ],
      frustrations: [
        "Spends 5+ minutes scrolling through endless options",
        "Gets the same generic 'Top Picks' every day",
        "Hard to decide when ordering for office colleagues with mixed preferences",
      ],
      quote:
        "I open Swiggy hungry, but by the time I decide what to eat, I've lost my appetite for browsing.",
    },
    painPoints: [
      "Information overload from too many restaurant and dish options",
      "Generic recommendations that ignore individual taste and context",
      "No smart grouping when ordering for multiple people",
      "High browse-to-abandon rate during peak meal hours",
      "Low discovery of new restaurants outside user's usual rotation",
    ],
    kpiTree: {
      northStar: "Weekly Orders per Active User",
      metrics: [
        {
          label: "Conversion",
          children: [
            "Browse-to-cart rate",
            "Cart-to-checkout rate",
            "Session completion rate",
          ],
        },
        {
          label: "Engagement",
          children: [
            "Recommendation click-through rate",
            "Time to first add-to-cart",
            "Repeat recommendation acceptance",
          ],
        },
        {
          label: "Revenue",
          children: [
            "Average order value",
            "Cross-sell attach rate",
            "New restaurant trial rate",
          ],
        },
      ],
    },
    proposedSolution:
      "Build an AI recommendation layer that combines collaborative filtering, LLM-generated meal descriptions, and contextual signals (time, weather, location, group size) to deliver a 'For You' feed and smart search re-ranking. Each recommendation includes a transparent 'Why this?' explanation to build trust and reduce decision time.",
    mvp: {
      description:
        "A personalized 'For You' carousel on the home screen with 6–8 dish recommendations refreshed per session, powered by order history and time-of-day rules.",
      features: [
        "Personalized home feed based on last 30 days of orders",
        "Context-aware suggestions (lunch vs. dinner, weekday vs. weekend)",
        "One-tap reorder from recommendation cards",
        "'Why this?' explanation tooltip on each suggestion",
        "A/B test framework to measure browse-to-cart lift",
      ],
    },
    roadmap: [
      {
        phase: "Phase 1 — MVP",
        timeline: "Weeks 1–3",
        items: [
          "Launch 'For You' carousel for returning users",
          "Implement basic collaborative filtering model",
          "Ship A/B test vs. control (existing home screen)",
        ],
      },
      {
        phase: "Phase 2 — Intelligence",
        timeline: "Weeks 4–6",
        items: [
          "Add LLM-generated dish summaries and pairing suggestions",
          "Introduce group-order recommendation balancing",
          "Weather and event-based contextual triggers",
        ],
      },
      {
        phase: "Phase 3 — Scale",
        timeline: "Weeks 7–8+",
        items: [
          "Real-time re-ranking based on restaurant prep times",
          "Restaurant partner dashboard for promoted placements",
          "Expand to Instamart cross-category recommendations",
        ],
      },
    ],
    impact: [
      {
        metric: "+18%",
        value: "Browse-to-cart conversion",
        description: "Projected lift from personalized feed vs. generic listings in A/B simulation",
      },
      {
        metric: "-40%",
        value: "Time to order",
        description: "Estimated reduction from 4.2 min to 2.5 min average session time",
      },
      {
        metric: "+12%",
        value: "New restaurant trials",
        description: "Users discovering restaurants outside their usual 3-restaurant rotation",
      },
      {
        metric: "+8%",
        value: "Average order value",
        description: "Driven by smart add-on pairing suggestions (drinks, sides, desserts)",
      },
    ],
    keyLearnings: [
      "Transparency in AI recommendations ('Why this?') is as important as accuracy for food delivery trust",
      "Context (time, weather, group size) matters more than pure collaborative filtering for meal decisions",
      "MVP should optimize for speed-to-order, not discovery breadth — users want fewer, better choices",
      "Cross-functional alignment between ML, UX, and restaurant ops is critical before scaling personalization",
    ],
  },

  "smart-bank": {
    slug: "smart-bank",
    title: "Smart Bank Software",
    subtitle:
      "AI chatbot to resolve customer queries instantly, reducing call center volume and wait times.",
    tags: ["ML", "Search", "Growth"],
    hero: {
      role: "Product Manager (Concept)",
      timeline: "10 weeks",
      team: "PM, NLP Engineer, CX Lead, Backend Developer",
    },
    overview:
      "Smart Bank's customer support team handles 12,000+ calls daily, with average wait times exceeding 8 minutes during peak hours. This case study outlines an AI-powered chatbot that resolves common banking queries—balance checks, transaction disputes, card blocks, and loan status—while seamlessly escalating complex cases to human agents with full context.",
    problemStatement:
      "Customers face long hold times for simple, repetitive queries that could be resolved in seconds. The bank spends $2.4M annually on tier-1 support for FAQ-level issues. Agent burnout is high due to repetitive work, and CSAT scores drop 23% when wait times exceed 5 minutes. The bank needed a scalable self-service channel that maintains security and compliance standards.",
    userResearch: {
      summary:
        "Research included call center shadowing, analysis of 3 months of support tickets, and interviews with 20 customers who recently contacted support.",
      methods: [
        "50 hours of call center observation across 3 branches",
        "Ticket categorization of 5,000 support requests",
        "CSAT survey analysis correlated with wait times",
        "Security and compliance stakeholder interviews",
      ],
      findings: [
        "64% of inbound calls were for 8 recurring query types (balance, transactions, cards, loans)",
        "Customers preferred chat over phone when resolution was under 2 minutes",
        "Trust dropped sharply when bots couldn't verify identity securely",
        "Agents spent 70% of time on queries that required no judgment or escalation",
      ],
    },
    persona: {
      name: "Rajesh Kumar",
      age: "45",
      occupation: "Small Business Owner, Delhi",
      goals: [
        "Quickly check account balance and recent transactions",
        "Block a lost debit card immediately",
        "Get loan application status without visiting a branch",
      ],
      frustrations: [
        "Waits 10+ minutes on hold for simple balance inquiries",
        "Repeats account details every time he calls",
        "IVR menu options don't match his actual problem",
      ],
      quote:
        "I don't need a relationship manager for a balance check — I just need an answer in 30 seconds.",
    },
    painPoints: [
      "Excessive wait times for simple, automatable queries",
      "High operational cost of tier-1 human support",
      "Repetitive IVR menus that frustrate digital-savvy customers",
      "No 24/7 self-service for urgent issues like card blocking",
      "Agent context loss when customers repeat information after hold",
    ],
    kpiTree: {
      northStar: "Customer Support Cost per Resolution",
      metrics: [
        {
          label: "Efficiency",
          children: [
            "Chatbot containment rate",
            "Average handle time",
            "Calls deflected from human agents",
          ],
        },
        {
          label: "Experience",
          children: [
            "CSAT score",
            "First-contact resolution rate",
            "Wait time (phone + chat)",
          ],
        },
        {
          label: "Security",
          children: [
            "Authentication success rate",
            "Escalation accuracy",
            "Fraud flag precision",
          ],
        },
      ],
    },
    proposedSolution:
      "Deploy a secure, NLP-powered chatbot integrated into the mobile app and website that handles tier-1 banking queries with OTP-based authentication. The bot uses intent classification and entity extraction to resolve queries, and escalates to live agents with a full conversation transcript and customer context when confidence scores fall below threshold.",
    mvp: {
      description:
        "In-app chatbot supporting 5 core intents: balance inquiry, last 5 transactions, card block, branch/ATM locator, and loan status check.",
      features: [
        "OTP-based identity verification before account actions",
        "Intent classification for top 5 query types (85% of volume)",
        "Seamless handoff to live agent with conversation history",
        "Operating hours extension to 24/7 for non-sensitive queries",
        "Admin dashboard for query analytics and failed intent review",
      ],
    },
    roadmap: [
      {
        phase: "Phase 1 — Foundation",
        timeline: "Weeks 1–4",
        items: [
          "Build secure authentication flow (OTP + biometric)",
          "Launch 5 core intents in mobile app",
          "Integrate with core banking API (read-only)",
        ],
      },
      {
        phase: "Phase 2 — Expansion",
        timeline: "Weeks 5–7",
        items: [
          "Add transaction dispute filing workflow",
          "Proactive alerts ('Unusual transaction detected — need help?')",
          "Multi-language support (Hindi, English)",
        ],
      },
      {
        phase: "Phase 3 — Optimization",
        timeline: "Weeks 8–10+",
        items: [
          "Voice bot integration for phone channel",
          "Predictive intent based on account activity",
          "Agent co-pilot with suggested responses",
        ],
      },
    ],
    impact: [
      {
        metric: "-45%",
        value: "Tier-1 call volume",
        description: "Projected deflection of FAQ-level queries to chatbot self-service",
      },
      {
        metric: "<30s",
        value: "Avg. resolution time",
        description: "For contained chatbot sessions vs. 8+ min phone wait times",
      },
      {
        metric: "+15pts",
        value: "CSAT improvement",
        description: "Estimated lift from faster resolution and 24/7 availability",
      },
      {
        metric: "$800K",
        value: "Annual savings",
        description: "Projected operational cost reduction in year one",
      },
    ],
    keyLearnings: [
      "Security-first design is non-negotiable in banking — users will abandon bots that feel unsafe",
      "Containment rate is the wrong sole metric; escalation quality matters equally for CSAT",
      "Agent buy-in requires positioning the bot as a co-pilot, not a replacement",
      "Starting with 5 high-volume intents delivers 80% of value with 20% of the build effort",
    ],
  },

  "ai-onboarding": {
    slug: "ai-onboarding",
    title: "AI-Powered Onboarding Flow",
    subtitle:
      "Personalized onboarding using recommendation models to accelerate time-to-value for new users.",
    tags: ["Personalization", "UX", "Retention"],
    hero: {
      role: "Product Manager",
      timeline: "6 weeks",
      team: "PM, ML Engineer, UX Designer, Growth Analyst",
    },
    overview:
      "New users of a B2B SaaS platform were taking an average of 14 days to complete setup and reach their first meaningful outcome ('aha moment'). By redesigning onboarding with AI-driven personalization—tailoring setup steps, feature highlights, and content based on role, company size, and use case—we reduced time-to-value to 5 days and improved 30-day retention by 22%.",
    problemStatement:
      "The existing one-size-fits-all onboarding flow presented every feature to every user, causing overwhelm and drop-off. 41% of sign-ups never completed setup. Users from different segments (solo founders vs. enterprise teams) had vastly different needs, but received identical 12-step walkthroughs. Support tickets during the first week spiked around 'Where do I start?' and 'Which features matter for my use case?'",
    userResearch: {
      summary:
        "Mixed-methods research with 18 new users during their first week, plus cohort analysis of 2,000 sign-ups over 6 months.",
      methods: [
        "Onboarding session recordings (Hotjar + user interviews)",
        "Cohort analysis of setup completion by user segment",
        "Exit surveys for users who abandoned onboarding",
        "Competitive analysis of 4 SaaS onboarding flows",
      ],
      findings: [
        "Enterprise users needed team setup first; solo users wanted immediate core feature access",
        "Users who reached 'aha moment' within 7 days had 3× higher 90-day retention",
        "Step 4 (integrations) caused 35% of all onboarding drop-offs",
        "Personalized content increased feature adoption by 40% vs. generic tooltips",
      ],
    },
    persona: {
      name: "Ananya Patel",
      age: "32",
      occupation: "Operations Lead at a 50-person startup",
      goals: [
        "Get her team onboarded and productive within the first week",
        "Understand which features solve her workflow automation needs",
        "Avoid configuring settings she won't use",
      ],
      frustrations: [
        "12-step setup feels endless when she only needs 3 features",
        "Generic tutorials don't reflect her team's actual workflows",
        "No guidance on priority — everything seems equally important",
      ],
      quote:
        "Don't show me every feature — tell me exactly what I need to get my team running by Friday.",
    },
    painPoints: [
      "One-size-fits-all onboarding ignores segment-specific needs",
      "High drop-off before users experience core product value",
      "14-day average time-to-value delays retention and expansion",
      "Support burden from confused new users in week one",
      "Feature overwhelm reduces activation of high-value capabilities",
    ],
    kpiTree: {
      northStar: "Time to First Value (TTFV)",
      metrics: [
        {
          label: "Activation",
          children: [
            "Setup completion rate",
            "Core feature adoption (Day 7)",
            "Aha moment reach rate",
          ],
        },
        {
          label: "Retention",
          children: [
            "Day 7 retention",
            "Day 30 retention",
            "Weekly active usage",
          ],
        },
        {
          label: "Efficiency",
          children: [
            "Onboarding support tickets",
            "Steps to completion",
            "Integration setup success rate",
          ],
        },
      ],
    },
    proposedSolution:
      "Replace the static 12-step wizard with a dynamic onboarding engine that asks 3 qualifying questions (role, team size, primary use case), then generates a personalized setup path with prioritized steps, contextual tooltips, and AI-recommended integrations. Progress adapts in real-time based on user behavior signals.",
    mvp: {
      description:
        "A 3-question intake quiz that routes users into one of 4 personalized onboarding paths, each with 4–6 prioritized steps instead of 12 generic ones.",
      features: [
        "Role-based onboarding paths (Admin, Member, Solo, Enterprise)",
        "AI-suggested integrations based on use case selection",
        "Progress tracker with estimated time remaining",
        "Contextual in-app tips triggered by user behavior",
        "Skip-and-return option for non-critical setup steps",
      ],
    },
    roadmap: [
      {
        phase: "Phase 1 — Personalization",
        timeline: "Weeks 1–2",
        items: [
          "Launch intake quiz and 4 onboarding paths",
          "Reduce steps from 12 to 4–6 per path",
          "A/B test vs. existing flow on activation rate",
        ],
      },
      {
        phase: "Phase 2 — Intelligence",
        timeline: "Weeks 3–4",
        items: [
          "Behavior-triggered tips ('You haven't invited your team yet')",
          "AI-recommended templates based on industry/use case",
          "Smart defaults for settings based on segment",
        ],
      },
      {
        phase: "Phase 3 — Retention Loop",
        timeline: "Weeks 5–6+",
        items: [
          "Day 3 and Day 7 re-engagement emails with personalized next steps",
          "In-app milestone celebrations at aha moment",
          "Expansion prompts based on usage patterns",
        ],
      },
    ],
    impact: [
      {
        metric: "14 → 5",
        value: "Days to first value",
        description: "Reduced time-to-value from 14 days to 5 days across all segments",
      },
      {
        metric: "+22%",
        value: "30-day retention",
        description: "Users completing personalized onboarding retained at significantly higher rates",
      },
      {
        metric: "+35%",
        value: "Setup completion",
        description: "More sign-ups finishing onboarding vs. the generic 12-step flow",
      },
      {
        metric: "-50%",
        value: "Week-1 support tickets",
        description: "Fewer 'how do I start?' tickets due to guided, personalized paths",
      },
    ],
    keyLearnings: [
      "Asking 3 questions upfront saves users from 8 irrelevant steps — personalization beats comprehensiveness",
      "The aha moment must be defined per segment before designing any onboarding flow",
      "Behavior-triggered nudges outperform time-based emails for re-engagement",
      "Giving users permission to skip non-critical steps increases completion of critical ones",
    ],
  },
};

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies[slug];
}
