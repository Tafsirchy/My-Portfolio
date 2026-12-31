export const caseStudy = {
  "role": "Creator & Full-Stack Engineer",
  "category": "Healthcare SaaS",
  "tier": "Shipped Platform",
  "demoHint": "Interactive demo profile (Dr. Rafiqul Hasan DEMO) with sample chambers, live queue, and Staff Panel.",
  "problem": "Independent physicians rely on fragmented phone calls, Facebook posts, and paper registers—leaving patients unsure which chamber is open, what fees apply, or which serial is currently being served.",
  "objective": "Create a trustworthy bilingual front door for patients paired with a paper-free assistant workhouse, Door QR walk-in, and TV waiting-room kiosk.",
  "highlights": [
    {
      "value": "121 Passing",
      "label": "Vitest unit test suite"
    },
    {
      "value": "6/6 E2E",
      "label": "Playwright end-to-end tests"
    },
    {
      "value": "EN / বাংলা",
      "label": "Bilingual clinic experience"
    },
    {
      "value": "Door QR + TV",
      "label": "Walk-in & kiosk queue modes"
    }
  ],
  "architectureFlow": [
    {
      "step": "Patient Front Door",
      "detail": "Chamber switcher, fee check & live serial"
    },
    {
      "step": "TanStack Query + Zod",
      "detail": "Validated forms (RHF) & fresh queue sync"
    },
    {
      "step": "Shared Domain Pkg",
      "detail": "@mychamber/shared contracts in pnpm monorepo"
    },
    {
      "step": "Adapter Boundary",
      "detail": "Ready for Postgres, Supabase, S3/R2 & SMS"
    },
    {
      "step": "Clinic Operations",
      "detail": "Assistant desk, Door QR, TV kiosk & .vcf card"
    }
  ],
  "decisions": [
    {
      "decision": "Single-doctor focused 'Calm & Coral' editorial UX",
      "alternative": "Cluttered multi-hospital aggregator template",
      "rationale": "Reduces patient anxiety and surfaces chamber location, fees, and live serial immediately above the fold."
    },
    {
      "decision": "Both Vitest unit (121) and Playwright E2E (6/6) coverage",
      "alternative": "Manual click-testing alone",
      "rationale": "Verifies critical bilingual queue, booking, and role-switch flows reliably before clinic handover."
    },
    {
      "decision": "Dedicated MIGRATE.md & shared workspace package",
      "alternative": "Tightly coupled demo code with no migration path",
      "rationale": "Lets real practices connect PostgreSQL, SMS gateways, and Resend cleanly during onboarding."
    }
  ],
  "security": [
    "Zod runtime validation with React Hook Form resolvers",
    "Role-separated assistant workhouse & doctor studio views",
    "OTP booking flow design & explicit DEMO watermark badges",
    "Automated TypeScript, unit (121), and Playwright E2E verification"
  ],
  "craft": [
    "pnpm workspaces monorepo (apps/ + packages/)",
    "DESIGN.md, blueprint & MIGRATE.md pre-handover guide",
    "Downloadable .vcf digital visiting card & QR flows",
    "Calm, accessible contrast tailored for clinical use"
  ]
};
