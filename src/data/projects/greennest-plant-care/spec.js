export const spec = {
  "visibility": "Private D2C Repository",
  "summary": "Next.js 15 App Router D2C indoor plant storefront & botanical consultation platform with React 19, Tailwind v4, Firebase Auth + Demo Mode, URL-synced filters, and server-validated API handlers.",
  "repoStructure": "GreenNest/\n├── public/                    # Local imagery + synced plants.json & expert.json\n├── src/\n│   ├── app/\n│   │   ├── api/               # /plants, /plants/[id], /experts, /orders, /consultations\n│   │   ├── auth/              # Chrome-free login & register (Firebase + Demo Mode)\n│   │   ├── plants/[id]/       # SSG product pages + dynamic metadata\n│   │   └── globals.css        # Tailwind v4 @theme design tokens\n│   ├── data/                  # Shared catalog & botanist domain layer\n│   └── utils/                 # Deterministic pricing & validation helpers\n├── DESIGN.md                  # Editorial botanical design system\n└── PRODUCT.md                 # Product specification",
  "roles": [
    {
      "role": "Shopper / Guest",
      "scope": "Storefront & Care Hub",
      "access": "Filter 16 species, run Plant Finder quiz, symptom checker & ⌘K search."
    },
    {
      "role": "Member (Firebase / Demo)",
      "scope": "Account & Checkout",
      "access": "Persistent cart/orders, promo codes & 1-on-1 botanist consultations."
    }
  ],
  "stateMachines": [
    {
      "title": "Checkout Flow",
      "flow": [
        "Variant Select (4\"/6\"/8\")",
        "Cart Drawer ($50 Free Ship)",
        "Promo Code",
        "Server-Validated Order"
      ]
    }
  ],
  "dataModels": [
    "Plant (16 curated species)",
    "Expert / Botanist (4 specialists)",
    "Order",
    "ConsultationBooking",
    "Review"
  ],
  "apiSurface": [
    {
      "group": "Catalog",
      "endpoints": "GET /api/plants · GET /api/plants/[id]",
      "purpose": "Filtered queries (q, category, light, care, petSafe, maxPrice)."
    },
    {
      "group": "Consultations",
      "endpoints": "GET /api/experts · POST /api/consultations",
      "purpose": "Botanist slots, session tiers & validated booking confirmation."
    },
    {
      "group": "Checkout",
      "endpoints": "POST /api/orders",
      "purpose": "Server-recalculated totals, promo validation & stock clamping."
    }
  ],
  "verification": [
    "Domain unit tests via built-in Node Test Runner",
    "ESLint 9 React Hooks analysis & hydration-safe useSyncExternalStore",
    "Auto-generated /sitemap.xml, /robots.txt & per-plant SSG metadata",
    "Legacy redirect middleware (/plantDetails/[id] → /plants/[id])"
  ],
  "evaluation": [
    {
      "label": "1-Click Demo Login",
      "detail": "Visit /auth/login on mygreennest.vercel.app and click Try Demo to test member flows."
    },
    {
      "label": "Quick Tricks",
      "detail": "Press Ctrl/⌘+K for quick search; try promo codes GREEN10 or WELCOME15 in checkout."
    }
  ]
};
