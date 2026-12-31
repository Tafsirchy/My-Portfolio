export const caseStudy = {
  "role": "Full-Stack Engineer",
  "category": "B2B + B2C Commerce",
  "tier": "Production (.live)",
  "problem": "Corporate buyers and everyday retail shoppers have conflicting purchasing workflows: retail expects instant flash-sale checkout while B2B procurement requires tiered membership pricing, bulk quantities, and formal RFQ/quotation approvals.",
  "objective": "Ship both retail and wholesale commerce from one reliable, type-safe monorepo running on a custom .live production domain without splitting inventory or authentication.",
  "highlights": [
    {
      "value": "B2B + B2C",
      "label": "Unified retail & RFQ flows"
    },
    {
      "value": "NestJS",
      "label": "Dedicated typed backend API"
    },
    {
      "value": "Redis",
      "label": "Hot catalog & pricing cache"
    },
    {
      "value": "smart24.live",
      "label": "Live custom production domain"
    }
  ],
  "architectureFlow": [
    {
      "step": "Next.js Storefront",
      "detail": "SEO-friendly catalog, flash sales & Zustand cart"
    },
    {
      "step": "Auth & RBAC Guard",
      "detail": "JWT + Passport.js roles with OTP verification"
    },
    {
      "step": "NestJS Core API",
      "detail": "Modular retail, B2B RFQ & membership services"
    },
    {
      "step": "Prisma + PostgreSQL",
      "detail": "Relational orders, quotes & tier pricing"
    },
    {
      "step": "Redis & Stripe",
      "detail": "Caching layer & secure payment checkout"
    }
  ],
  "decisions": [
    {
      "decision": "Separate NestJS backend inside a pnpm Turborepo",
      "alternative": "Keeping all B2B business logic in Next.js Route Handlers",
      "rationale": "Enforces strict module boundaries, dependency injection, and independent scaling for RFQ, pricing, and auth services."
    },
    {
      "decision": "Redis caching layer in front of dynamic pricing",
      "alternative": "Querying PostgreSQL on every storefront and flash-sale read",
      "rationale": "Keeps catalog reads fast during peak flash-sale traffic while PostgreSQL stays the single source of truth."
    },
    {
      "decision": "Passport.js + JWT RBAC with OTP verification",
      "alternative": "Basic session auth without role tiers or OTP step-up",
      "rationale": "Protects wholesale pricing tiers, quotation approvals, and administrative endpoints from unauthorized access."
    }
  ],
  "security": [
    "JWT + Passport.js role-based access control",
    "OTP verification workflow for account trust",
    "Server-side Stripe checkout integration",
    "Strict TypeScript contracts across apps/frontend & apps/backend"
  ],
  "craft": [
    "pnpm workspaces + Turborepo build orchestration",
    "Shared documentation via USER_GUIDE_AND_DOCUMENTATION.md",
    "Live custom-domain production deployment (smart24.live)",
    "Render & Vercel deployment configuration in repo"
  ]
};
