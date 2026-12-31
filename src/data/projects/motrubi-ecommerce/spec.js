export const spec = {
  "visibility": "Private Commercial Repository",
  "summary": "Decoupled Next.js 16 + React 19 showroom and Express + MongoDB Atlas API supporting retail motorcycle orders, B2B dealership wholesale quotes (jsPDF), and 4 RBAC roles.",
  "repoStructure": "Motrubi/\n├── Motrubi-Frontend/          # Next.js 16, React 19, TypeScript, Radix UI & Lenis\n├── Motrubi-Backend/           # Express REST API, Zod validation & DB layer\n│   ├── src/                   # Domain routes, auth & order state machine\n│   ├── tests/                 # Backend automated test suite\n│   ├── server.js              # Entry point (helmet, rate-limit, CORS)\n│   └── db.js                  # MongoDB Atlas connection layer\n├── DESIGN.md                  # Rosso Corsa Editorial design tokens\n└── PRODUCT.md                 # Product vision & role specification",
  "roles": [
    {
      "role": "customer",
      "scope": "Showroom & Orders",
      "access": "Browse 8 categories, compare specs, wishlist, review & Stripe/COD checkout."
    },
    {
      "role": "dealer",
      "scope": "B2B Portal",
      "access": "Verification flow, wholesale quotes (PDF export), own listings & statements."
    },
    {
      "role": "merchandiser",
      "scope": "Catalog Ops",
      "access": "Manage inventory, pricing, featured curation, fulfillment & review moderation."
    },
    {
      "role": "admin",
      "scope": "Platform Control",
      "access": "Users, roles, dealer approvals, promotions, settings & analytics."
    }
  ],
  "stateMachines": [
    {
      "title": "Order Fulfillment",
      "flow": [
        "pending (COD) / confirmed (Stripe)",
        "processing",
        "shipped",
        "delivered"
      ]
    }
  ],
  "dataModels": [
    "User",
    "Motorcycle",
    "Order",
    "DealerApplication",
    "WholesaleQuote",
    "Review",
    "Promotion",
    "Wishlist"
  ],
  "apiSurface": [
    {
      "group": "Showroom & Orders",
      "endpoints": "Authenticated Express REST API",
      "purpose": "8-category search, fulfillment state machine & Stripe webhooks."
    },
    {
      "group": "Dealership & Docs",
      "endpoints": "B2B quote & statement endpoints",
      "purpose": "Wholesale benefits, verification & jsPDF quote exports."
    },
    {
      "group": "Security Middleware",
      "endpoints": "helmet · rate-limit · Zod",
      "purpose": "Hardened HTTP headers, throttling & strict input validation."
    }
  ],
  "verification": [
    "Automated backend tests located in Motrubi-Backend/tests/",
    "Strict role-gated order cancellation (staff-only once processing)",
    "Helmet headers, rate limiting & Zod API validation middleware",
    "DESIGN.md & PRODUCT.md maintained inside repository"
  ],
  "evaluation": [
    {
      "label": "Live Showroom",
      "detail": "Explore the 8-category motorcycle catalog and 4 motorsport divisions at motrubi.vercel.app."
    },
    {
      "label": "Editorial System",
      "detail": "Rosso Corsa Editorial tokens pairing Barlow Condensed, Inter & JetBrains Mono."
    }
  ]
};
