export const caseStudy = {
  "role": "Full-Stack Web Developer (Contractual)",
  "category": "PropTech & Real Estate",
  "tier": "Production (.com)",
  "problem": "Prospective property buyers lacked an intuitive way to explore plot availability on an actual Master Plan layout, while internal agents and admins needed unified lead and listing workflows.",
  "objective": "Modernize real estate discovery into a visual, map-first platform backed by strict role-based dashboards operating live on shwapnerthikana.com.",
  "highlights": [
    {
      "value": "3 Roles",
      "label": "Customer, Agent & Admin"
    },
    {
      "value": "Next.js 16",
      "label": "React 19 + Tailwind v4 UI"
    },
    {
      "value": "Master Plan",
      "label": "Geospatial property search"
    },
    {
      "value": "shwapnerthikana.com",
      "label": "Live custom production domain"
    }
  ],
  "architectureFlow": [
    {
      "step": "Next.js 16 + React 19",
      "detail": "Property showcase & interactive Master Plan"
    },
    {
      "step": "JWT & NextAuth",
      "detail": "3-role RBAC route & action guards"
    },
    {
      "step": "Express 4.21 API",
      "detail": "Listings, inquiries, agents & admin controls"
    },
    {
      "step": "MongoDB Atlas",
      "detail": "Properties, users, leads & subscriptions"
    },
    {
      "step": "Role Dashboards",
      "detail": "Dedicated Customer, Agent & Admin workspaces"
    }
  ],
  "decisions": [
    {
      "decision": "Interactive Master Plan map discovery",
      "alternative": "Flat paginated property grid alone",
      "rationale": "Matches how real estate buyers evaluate plots spatially—by proximity, road access, and block layout."
    },
    {
      "decision": "Dedicated 3-role RBAC workspaces",
      "alternative": "Single shared dashboard with ad-hoc UI hiding",
      "rationale": "Separates Customer inquiry tracking, Agent assignment flows, and Admin oversight cleanly at both API and UI layers."
    },
    {
      "decision": "Decoupled backend API repo with API_TESTING.md",
      "alternative": "Unstructured inline endpoints inside the frontend",
      "rationale": "Keeps deployment, database inspection, and endpoint QA documented independently of the marketing frontend."
    }
  ],
  "security": [
    "JWT authentication paired with NextAuth integration",
    "Strict Customer, Agent, and Admin RBAC checks",
    "Environment-template hygiene (.env.example) across both repos",
    "MongoDB Atlas managed database connectivity"
  ],
  "craft": [
    "Delivered contractually to live production (shwapnerthikana.com)",
    "Jest config & API testing documentation in repository",
    "Eco-luxury editorial design with Framer Motion choreography",
    "Clean multi-role responsive dashboards"
  ]
};
