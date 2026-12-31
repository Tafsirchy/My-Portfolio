export const caseStudy = {
  "role": "Creator & Full-Stack Engineer",
  "category": "Two-Sided Marketplace",
  "tier": "Flagship Monorepo",
  "demoHint": "Includes live role switching and zero-cost seeded demo API running at thikkoro-api.vercel.app.",
  "problem": "Bangladesh's appliance repair market is split between high-commission agencies (20–30%) and unverified local mechanics with zero accountability, forcing customers into risky cold calls or spam.",
  "objective": "Connect households directly with NID-verified technicians through Cash-on-Service trust and a fair prepaid Lead-Credit business model.",
  "highlights": [
    {
      "value": "maxUnlocks = 3",
      "label": "Hard anti-spam lead cap"
    },
    {
      "value": "100% Cash",
      "label": "Zero upfront customer fee"
    },
    {
      "value": "7/7 Passing",
      "label": "Automated API test suite"
    },
    {
      "value": "Monorepo",
      "label": "Next.js 15 + Express 5 + Prisma 6"
    }
  ],
  "architectureFlow": [
    {
      "step": "Next.js 15 Web App",
      "detail": "Bilingual intake, voice note & directory UI"
    },
    {
      "step": "Express 5 REST API",
      "detail": "Helmet, CORS, Multer uploads & Zod schemas"
    },
    {
      "step": "Ports & Adapters",
      "detail": "Swappable demo store ↔ Supabase/bKash/SMS"
    },
    {
      "step": "Prisma 6 Schema",
      "detail": "Users, jobs, credits, unlocks & verification"
    },
    {
      "step": "Live Dual Deploy",
      "detail": "Vercel web + Vercel serverless API health"
    }
  ],
  "decisions": [
    {
      "decision": "Cash-on-Service + Lead-Credit monetization",
      "alternative": "20–30% escrow commission on every cash repair",
      "rationale": "Matches local payment trust while preventing platform bypass via masked phone/address unlocking."
    },
    {
      "decision": "Strict maxUnlocks = 3 cap per posted issue",
      "alternative": "Unlimited technicians unlocking the same customer phone",
      "rationale": "Protects customers from call floods and guarantees fair lead quality for paying technicians."
    },
    {
      "decision": "15-second Bangla voice-note problem reporting",
      "alternative": "Long text-only diagnostic forms",
      "rationale": "Improves accessibility for local users and helps technicians bring the right spare parts on visit one."
    }
  ],
  "security": [
    "JWT auth middleware + role-gated admin verification",
    "Helmet headers, Zod schema validation & masked contact fields",
    "7/7 passing API tests via tsx --test runner",
    "Prisma schema validation scripts (db:validate)"
  ],
  "craft": [
    "Clean npm workspaces monorepo (apps/web + apps/api)",
    "Separate live /health and /api/meta/bootstrap probes",
    "Project blueprint & handover docs inside repository",
    "Bilingual EN / বাংলা UX with NID + Selfie verification concept"
  ]
};
