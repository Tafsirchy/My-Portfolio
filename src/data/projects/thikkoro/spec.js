export const spec = {
  "visibility": "Private Marketplace Repository",
  "summary": "TypeScript npm workspaces monorepo pairing Next.js 15 App Router with an Express 5 + Prisma 6 (9-model) API implementing Hexagonal adapters, Cash-on-Service, and Lead-Credit monetization.",
  "repoStructure": "ThikKoro/\n├── apps/\n│   ├── web/                   # Next.js 15 App Router bilingual frontend\n│   └── api/                   # Express 5 + TypeScript + Zod + Prisma 6 API\n│       └── prisma/\n│           └── schema.prisma  # 9-model PostgreSQL schema (Supabase-ready)\n│       └── src/\n│           ├── config/        # Zod env switchboard & Prisma singleton\n│           ├── domain/        # Pure entities, enums & view DTOs\n│           ├── repositories/  # IDataStore (Memory mutex ↔ Prisma FOR UPDATE)\n│           ├── providers/     # Payment, SMS & Storage mock/prod adapters\n│           └── middlewares/   # Request ID, JWT auth & validation\n└── thikkoro-agent-friendly-project-blueprint.md",
  "roles": [
    {
      "role": "Customer",
      "scope": "Web Client",
      "access": "Post appliance faults with photos/15s Bangla voice note; pay 100% cash on-site."
    },
    {
      "role": "Technician",
      "scope": "Lead Feed & Wallet",
      "access": "Spend prepaid Lead Credits to unlock masked customer details (max 3/job)."
    },
    {
      "role": "Admin",
      "scope": "Ops Console",
      "access": "NID + Selfie technician verification, categories & lead-credit governance."
    }
  ],
  "stateMachines": [
    {
      "title": "Lead-Credit Unlock",
      "flow": [
        "Fault Posted (Masked)",
        "Tech Unlocks (≤ 3)",
        "Direct Call",
        "Cash-on-Service Complete"
      ]
    }
  ],
  "dataModels": [
    "9-model Prisma PostgreSQL schema covering Users, Technicians, Categories, DhakaAreas, Jobs, VoiceNotes, LeadUnlocks, CreditLedger & Verification"
  ],
  "apiSurface": [
    {
      "group": "Health & Bootstrap",
      "endpoints": "GET /health · GET /api/meta/bootstrap",
      "purpose": "Live API mode probe, categories, Dhaka areas & provider flags."
    },
    {
      "group": "Jobs & Leads",
      "endpoints": "Job posting, voice intake & unlock endpoints",
      "purpose": "Problem-first feed with masked contact & maxUnlocks = 3 guard."
    },
    {
      "group": "Auth & Admin",
      "endpoints": "JWT auth & technician verification routes",
      "purpose": "Role separation & verification moderation."
    }
  ],
  "verification": [
    "7/7 passing automated API tests (npm run test:api via tsx --test)",
    "Prisma schema validation (db:validate) & full monorepo typecheck",
    "Mutex-protected in-memory store mirroring Prisma FOR UPDATE locking",
    "Separate live health endpoint at thikkoro-api.vercel.app/health"
  ],
  "evaluation": [
    {
      "label": "Demo Role Switcher",
      "detail": "Switch roles right in the header at thikkoro.vercel.app (backed by live demo API)."
    },
    {
      "label": "Health Telemetry",
      "detail": "Verify active mode & API status live at thikkoro-api.vercel.app/health."
    }
  ]
};
