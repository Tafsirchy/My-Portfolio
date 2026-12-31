export const spec = {
  "visibility": "Private Healthcare SaaS Repository",
  "summary": "pnpm monorepo implementing an adapter-first bilingual (EN / বাংলা) clinic operations platform with @mychamber/shared contracts, 121 Vitest unit tests, and 6/6 Playwright E2E tests.",
  "repoStructure": "MyChamber/\n├── apps/\n│   └── web/                   # Next.js 16 + React 19 + Tailwind v4 app\n│       ├── e2e/               # Playwright full-lifecycle E2E tests (6/6)\n│       └── src/\n│           ├── app/           # /, /book, /door/[slug], /queue, /panel/*\n│           └── server/\n│               ├── context.ts # Single-file adapter wiring\n│               └── adapters/  # DataStore, Auth, File, SMS, Email, SSE bus\n├── packages/\n│   └── shared/                # @mychamber/shared (Zod v4, i18n, queue & fee rules)\n├── DESIGN.md                  # 60-30-10 Calm & Coral design system\n└── MIGRATE.md                 # Complete clinic handover & migration checklist",
  "roles": [
    {
      "role": "Patient",
      "scope": "/ · /book · /booking/[token]",
      "access": "View active chamber, fees, live serial, book online & download .vcf card."
    },
    {
      "role": "Walk-In / Waiting Room",
      "scope": "/door/[slug] · /queue",
      "access": "Door QR walk-in registration & TV kiosk live queue display."
    },
    {
      "role": "Assistant",
      "scope": "/panel/today",
      "access": "Run live serial queue, check-ins & daily chamber operations."
    },
    {
      "role": "Doctor / Owner",
      "scope": "/panel/doctor · /panel/settings",
      "access": "Chamber schedules, ethics defaults, reports & platform configuration."
    }
  ],
  "stateMachines": [
    {
      "title": "Clinic Queue Flow",
      "flow": [
        "Booked / Door QR",
        "Checked In",
        "Now Serving",
        "Completed / Skipped"
      ]
    }
  ],
  "dataModels": [
    "DoctorProfile",
    "ChamberSchedule",
    "Booking",
    "QueueEntry",
    "PatientFeeRule",
    "Article",
    "DoorQRToken",
    "Reminder"
  ],
  "apiSurface": [
    {
      "group": "REST & Realtime",
      "endpoints": "/api/v1/* + SSE Stream",
      "purpose": "Booking, queue progression, schedules, fee engine & live serial updates."
    },
    {
      "group": "Shared Contracts",
      "endpoints": "@mychamber/shared (Zod v4)",
      "purpose": "Unified validation, EN/BN dictionary, Dhaka dates & conflict detector."
    },
    {
      "group": "Adapter Boundary",
      "endpoints": "src/server/adapters/types.ts",
      "purpose": "Single-file swap from local adapters to Postgres, S3/R2, SMS & Resend."
    }
  ],
  "verification": [
    "121 passing Vitest unit & component tests across workspaces",
    "6/6 passing Playwright full-lifecycle E2E tests",
    "TypeScript typecheck + next typegen verification",
    "BM&DC ethics default: public testimonials OFF unless explicitly enabled"
  ],
  "evaluation": [
    {
      "label": "Interactive Demo",
      "detail": "Explore Dr. Rafiqul Hasan (DEMO) chamber switcher, live serial & Staff Panel at mychamber-eta.vercel.app."
    },
    {
      "label": "Handover Readiness",
      "detail": "Built alongside MIGRATE.md detailing Postgres, MFA, SMS, Resend & cron cutover."
    }
  ]
};
