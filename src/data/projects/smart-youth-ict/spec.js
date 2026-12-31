export const spec = {
  "visibility": "Private Commercial Repository",
  "summary": "Decoupled Next.js + Express EdTech and commerce platform combining interactive React Leaflet hub mapping, dynamic video resources, Stripe checkout, Zustand state, and MongoDB.",
  "repoStructure": "syict/\n├── syict-frontend/            # Next.js App Router web app\n│   ├── src/                   # Pages, components, lib & Zustand store\n│   ├── messages/              # Localization / content dictionaries\n│   └── public/                # Optimized static assets\n└── syict-backend/             # Express REST API server\n    ├── src/\n    │   ├── controllers/       # Request handlers\n    │   ├── models/            # Mongoose schemas\n    │   ├── routes/            # REST endpoints\n    │   └── middlewares/       # Auth & validation guards\n    └── scripts/               # Instructor & service seed utilities",
  "roles": [
    {
      "role": "Learner / Visitor",
      "scope": "Public Site",
      "access": "Explore Youth Hub maps, video resources, courses & featured picks."
    },
    {
      "role": "Member / Buyer",
      "scope": "Account & Cart",
      "access": "NextAuth login, persistent cart & multi-step Stripe checkout."
    },
    {
      "role": "Administrator",
      "scope": "Admin Panel",
      "access": "Manage hubs, educational resources, instructors, services & orders."
    }
  ],
  "stateMachines": [
    {
      "title": "Enrollment & Checkout",
      "flow": [
        "Browse / Hub Map",
        "Add to Cart",
        "Stripe Checkout",
        "Order Confirmed"
      ]
    }
  ],
  "dataModels": [
    "User",
    "Instructor",
    "Service / Course",
    "Product",
    "Order",
    "YouthHub"
  ],
  "apiSurface": [
    {
      "group": "Catalog & Media",
      "endpoints": "GET /api/products",
      "purpose": "Filtering, pagination, sorting & educational offerings."
    },
    {
      "group": "Hubs & Services",
      "endpoints": "/api/services · /api/instructors",
      "purpose": "Seeded training hubs, instructors & program data."
    },
    {
      "group": "Orders & Auth",
      "endpoints": "Auth & checkout endpoints",
      "purpose": "NextAuth sessions, admin controls & Stripe payments."
    }
  ],
  "verification": [
    "Backend Jest configuration (jest.config.js) & isolation check script",
    "Database connectivity verification (test-mongo.js) & seed scripts",
    "ESLint checks & Git hooks enforced on repository commits",
    "Live custom-domain production deployment at smartyouthict.com"
  ],
  "evaluation": [
    {
      "label": "Live Platform",
      "detail": "Explore interactive Youth Hub locations and learning media at smartyouthict.com."
    },
    {
      "label": "Client Isolation",
      "detail": "Notice how React Leaflet renders cleanly without breaking SSR."
    }
  ]
};
