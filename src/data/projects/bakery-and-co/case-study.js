export const caseStudy = {
  "role": "Full-Stack Engineer",
  "category": "D2C Food Commerce",
  "tier": "Shipped Platform",
  "problem": "Independent bakeries often rely on manual DMs for custom orders, leaving customers without clear pricing, delivery tracking, or real-time order status updates.",
  "objective": "Deliver an elevated artisan bakery storefront with effortless checkout, map-based delivery tracking, and dedicated operational dashboards.",
  "highlights": [
    {
      "value": "3 Roles",
      "label": "Customer, Manager & Admin"
    },
    {
      "value": "10+ Sections",
      "label": "Artisan storefront experience"
    },
    {
      "value": "Leaflet",
      "label": "Live delivery map tracking"
    },
    {
      "value": "Stripe",
      "label": "Integrated online checkout"
    }
  ],
  "architectureFlow": [
    {
      "step": "Next.js 16 Storefront",
      "detail": "Category discovery, gallery & Zustand cart"
    },
    {
      "step": "Role Auth Layer",
      "detail": "Customer, Manager & Admin dashboard guards"
    },
    {
      "step": "Express API",
      "detail": "Product catalog, orders & status updates"
    },
    {
      "step": "MongoDB",
      "detail": "Menu items, users, carts & fulfillment state"
    },
    {
      "step": "Stripe & Leaflet",
      "detail": "Payment capture & route tracking map"
    }
  ],
  "decisions": [
    {
      "decision": "Dedicated Manager role for daily fulfillment",
      "alternative": "Sharing full Admin credentials with kitchen staff",
      "rationale": "Lets managers process bakery orders and menu items without exposing sensitive platform settings."
    },
    {
      "decision": "Zustand persistent cart store",
      "alternative": "React Context re-rendering the entire storefront tree",
      "rationale": "Keeps cart updates instant and isolated across browsing, wishlist, and checkout steps."
    },
    {
      "decision": "Client-isolated Leaflet delivery map",
      "alternative": "Text-only status badges",
      "rationale": "Gives customers immediate spatial clarity for time-sensitive fresh bakery deliveries."
    }
  ],
  "security": [
    "Role-based guards for Customer, Manager, and Admin routes",
    "Stripe checkout integration with zero raw card storage",
    "Structured Next.js App Router + ESLint configuration",
    "Decoupled API service layer separating UI from DB access"
  ],
  "craft": [
    "Clean editorial food photography presentation",
    "Modular components/ + store/ + utils/ architecture",
    "Responsive mobile-first ordering & tracking UX",
    "Consistent shadcn/Radix configuration (components.json)"
  ]
};
