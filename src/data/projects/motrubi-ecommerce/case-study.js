export const caseStudy = {
  "role": "Full-Stack Engineer",
  "category": "B2C + B2B Dealership",
  "tier": "Shipped Platform",
  "problem": "Motorcycle dealerships juggle individual retail buyers and commercial wholesale accounts in separate spreadsheets, creating inconsistent pricing, fulfillment tracking, and quote PDFs.",
  "objective": "Unify showroom browsing, retail checkout, wholesale dealer procurement, and inventory operations under one cohesive Rosso Corsa Editorial platform.",
  "highlights": [
    {
      "value": "4 Roles",
      "label": "Customer, Dealer, Merch., Admin"
    },
    {
      "value": "8 Categories",
      "label": "Sport to Scrambler showroom"
    },
    {
      "value": "4 Divisions",
      "label": "Showroom, Vault, Dyno, Delivery"
    },
    {
      "value": "PDF Quotes",
      "label": "Server/client jsPDF wholesale export"
    }
  ],
  "architectureFlow": [
    {
      "step": "Next.js 16 Showroom",
      "detail": "React 19, TypeScript, Radix UI & Lenis"
    },
    {
      "step": "NextAuth Session",
      "detail": "Protected routes across 4 distinct roles"
    },
    {
      "step": "Express REST API",
      "detail": "Helmet, rate limiting, Zod & order state machine"
    },
    {
      "step": "MongoDB Atlas",
      "detail": "Inventory, B2B quotes, reviews & statements"
    },
    {
      "step": "Payments & Docs",
      "detail": "Stripe, COD, jsPDF quotes, EmailJS & ImgBB"
    }
  ],
  "decisions": [
    {
      "decision": "Explicit order fulfillment state machine",
      "alternative": "Unrestricted status strings updated by any role",
      "rationale": "Restricts transitions (e.g., processing → cancelled for staff only) and differentiates COD vs Stripe flows."
    },
    {
      "decision": "Dedicated Merchandiser role separate from Admin",
      "alternative": "Giving every staff member full Admin privileges",
      "rationale": "Applies least-privilege separation between catalog curation and user/settings governance."
    },
    {
      "decision": "Rosso Corsa Editorial design system (DESIGN.md)",
      "alternative": "Generic light-only e-commerce template",
      "rationale": "Pairs obsidian showroom imagery with crisp tabular specs (Barlow Condensed + Inter + JetBrains Mono)."
    }
  ],
  "security": [
    "Helmet HTTP headers, rate limiting & Zod API validation",
    "NextAuth role-gated Customer, Dealer, Merchandiser & Admin routes",
    "Automated backend tests directory (Motrubi-Backend/tests/)",
    "Stripe payment verification decoupled from COD flow"
  ],
  "craft": [
    "Complete DESIGN.md & PRODUCT.md documentation",
    "Downloadable B2B wholesale PDF quotes (jsPDF)",
    "Clean decoupled frontend + backend folder layout",
    "High-contrast editorial showroom UI"
  ]
};
