export const spec = {
  "visibility": "Private SaaS Repository",
  "summary": "pnpm + Turborepo monorepo (5 packages) uniting a Next.js 15 App Router web app (26 pages, 49 API handlers), a React 19 + Shadow-DOM Chrome MV3 clipper extension, Drizzle ORM (27 PostgreSQL tables), Better Auth RBAC, Gemini 2.5 Flash bilingual Copilot, Upstash Redis/QStash, and Gmail SMTP → Resend transactional mail.",
  "repoStructure": "CareerOS/\n├── apps/\n│   ├── web/                   # Next.js 15 (26 pages, 19 skeletons, 49 API routes, SWR)\n│   └── extension/             # Chrome MV3 Clipper (React 19, Vite 6, CRXJS, Shadow DOM)\n├── packages/\n│   ├── db/                    # Drizzle ORM (27 PostgreSQL tables), pool & storage scripts\n│   ├── shared/                # Skill matcher, JD structurer, SSRF verifier & Zod schemas\n│   └── ui/                    # WCAG light/dark CSS tokens & SVG brand marks\n├── DESIGN.md                  # Visual language specification\n├── PRODUCT.md                 # Product specification\n└── turbo.json                 # Turborepo task pipeline",
  "roles": [
    {
      "role": "Guest / Visitor",
      "scope": "/ · /market-pulse · /u/[handle]",
      "access": "JD Diagnostic Sandbox, live 24-track Market Pulse calculator & public verified proof portfolios."
    },
    {
      "role": "USER (Candidate)",
      "scope": "/focus · /pipeline · /cv-studio · /copilot",
      "access": "Application dossiers, 3-type CV vault, GitHub proof verification, bilingual AI Copilot, Roadmaps & billing."
    },
    {
      "role": "SUPER_ADMIN",
      "scope": "/admin/*",
      "access": "Single-SQL KPI telemetry, atomic bKash approvals/refunds, user overrides, 152-skill taxonomy CRUD & audit trail."
    }
  ],
  "stateMachines": [
    {
      "title": "Application Diagnostic Loop",
      "flow": [
        "Clip / Paste JD",
        "Structured Gaps",
        "Dossier Locked",
        "Interview / Debrief",
        "Proof Roadmap"
      ]
    },
    {
      "title": "Manual bKash Billing Transition",
      "flow": [
        "INITIATED",
        "Conditional SQL Check",
        "APPROVED / REJECTED / REFUNDED",
        "Audit Trail + Receipt"
      ]
    }
  ],
  "dataModels": [
    "27 PostgreSQL tables via Drizzle ORM (@careeros/db)",
    "ApplicationDossier",
    "JobDescription",
    "RoleTrack (24 tracks)",
    "CanonicalSkill (152 skills)",
    "ProofVerification",
    "ProofRoadmap",
    "CopilotArtifact",
    "CvVaultDocument (CV / RESUME / COVER_LETTER)",
    "ExtensionToken",
    "Offer / Coupon / PaymentTransaction",
    "AuditLog"
  ],
  "apiSurface": [
    {
      "group": "Auth & Sessions",
      "endpoints": "/api/auth/*",
      "purpose": "Better Auth email/password, OAuth & role-aware redirects."
    },
    {
      "group": "Core Platform API",
      "endpoints": "/api/v1/* (49 total route handlers)",
      "purpose": "JD intake, pipeline dossiers, CV vault, Role DNA, Proof Roadmaps & Copilot."
    },
    {
      "group": "Public Cached Telemetry",
      "endpoints": "/api/v1/public/market-pulse · /api/v1/public/offers",
      "purpose": "Edge-cached (s-maxage=60, stale-while-revalidate=300) demand index & offers."
    },
    {
      "group": "Extension & Async Jobs",
      "endpoints": "Scoped Bearer Clipper API · QStash CRON",
      "purpose": "MV3 job-board clipping, rate limiting & scheduled daily digests."
    }
  ],
  "verification": [
    "Strict TypeScript 5.8 typecheck across all 5 packages (pnpm typecheck)",
    "Vitest 3 unit, JD extractor & API guardrail test suites (pnpm test)",
    "SSRF-safe proof URL validation blocking internal/private IP ranges",
    "11 cross-client Outlook-safe email templates with health & test card in /admin/system"
  ],
  "evaluation": [
    {
      "label": "Public Sandbox & Market Pulse",
      "detail": "Try the JD Diagnostic Sandbox on / and the 24-track stack calculator at usecareeros.vercel.app/market-pulse."
    },
    {
      "label": "Extension Workflow",
      "detail": "Preview token setup & Chrome MV3 clipper onboarding at usecareeros.vercel.app/extension-connect."
    }
  ]
};
