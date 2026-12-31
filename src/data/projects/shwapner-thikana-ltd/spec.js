export const spec = {
  "visibility": "Private Commercial Repository",
  "summary": "Decoupled Next.js 16 + React 19 and Express 4.21 real estate platform with interactive geospatial Master Plan discovery, MongoDB Atlas, and 3-role RBAC dashboards.",
  "repoStructure": "STLTD/\n├── real-estate-frontend/      # Next.js 16 + React 19 web client\n│   ├── src/\n│   │   ├── app/               # App Router pages & dashboards\n│   │   ├── components/        # Master Plan map & eco-luxury UI\n│   │   ├── lib/               # Auth & API utilities\n│   │   └── hooks/             # Custom React hooks\n│   └── public/                # Optimized property media\n└── real-estate-backend/       # Express 4.21 API server\n    ├── src/\n    │   ├── models/            # Mongoose schemas (User, Property, Lead)\n    │   ├── routes/            # REST endpoints\n    │   ├── controllers/       # Business logic\n    │   ├── middlewares/       # Auth, role & upload guards\n    │   └── utils/             # JWT, email & media helpers\n    └── API_TESTING.md         # Endpoint QA documentation",
  "roles": [
    {
      "role": "Customer",
      "scope": "Discovery & Dashboard",
      "access": "Explore Master Plan, browse properties, submit & track inquiries."
    },
    {
      "role": "Agent",
      "scope": "Agent Workspace",
      "access": "Manage assigned property leads, follow-ups & buyer communication."
    },
    {
      "role": "Administrator",
      "scope": "Admin Control",
      "access": "Oversee listings, users, role assignments, agents & subscribers."
    }
  ],
  "stateMachines": [
    {
      "title": "Lead Pipeline",
      "flow": [
        "Inquiry Submitted",
        "Agent Assigned",
        "Follow-Up",
        "Closed / Scheduled"
      ]
    }
  ],
  "dataModels": [
    "User",
    "Property",
    "Lead",
    "Subscriber"
  ],
  "apiSurface": [
    {
      "group": "Properties",
      "endpoints": "Property discovery & Master Plan routes",
      "purpose": "Geospatial search, plot availability & luxury listings."
    },
    {
      "group": "Leads & Agents",
      "endpoints": "Inquiry & management endpoints",
      "purpose": "Lead capture, agent workflows & status tracking."
    },
    {
      "group": "Auth & Roles",
      "endpoints": "JWT + NextAuth protected endpoints",
      "purpose": "Strict Customer, Agent & Admin RBAC enforcement."
    }
  ],
  "verification": [
    "Dedicated API_TESTING.md endpoint documentation in backend repo",
    "Jest configuration (jest.config.mjs) & ESLint 9 checks on frontend",
    "Environment template hygiene (.env.example) across both repos",
    "Live custom-domain production deployment at shwapnerthikana.com"
  ],
  "evaluation": [
    {
      "label": "Live Platform",
      "detail": "Browse the interactive Master Plan and property portfolio at shwapnerthikana.com."
    },
    {
      "label": "RBAC Design",
      "detail": "Three isolated dashboards separate Customer, Agent, and Admin tasks cleanly."
    }
  ]
};
