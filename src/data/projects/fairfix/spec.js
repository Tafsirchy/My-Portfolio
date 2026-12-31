export const spec = {
  "visibility": "Private Marketplace Repository",
  "summary": "Next.js 15.5 modular monolith implementing strict Hexagonal Architecture (Ports & Adapters), 5-role reverse-bidding repair marketplace, roadside SOS, and 26/26 passing Vitest tests.",
  "repoStructure": "FairFix/\n├── supabase/migrations/\n│   └── 001_initial_schema.sql # Production Postgres/PostGIS + RLS policies\n├── src/\n│   ├── app/                   # Bilingual Next.js 15.5 UI & /api/v1/** controllers\n│   ├── components/            # AppShell, Leaflet SOS maps & workflow modals\n│   ├── config/                # Zod env schema (env.ts) & DI container (container.ts)\n│   ├── core/                  # Pure domain entities, policies, ports & services\n│   │   └── __tests__/core.test.ts # 26 domain & security unit tests\n│   └── adapters/              # Mock/Demo ↔ Supabase, R2, Redis, SSLCommerz, SMS\n├── DESIGN.md                  # Calm visual system specification\n└── fairfix-system-design-architecture-blueprint.md",
  "roles": [
    {
      "role": "owner",
      "scope": "/garage",
      "access": "Post faults, compare bids, approve revised quotes, book SOS & view car logbook."
    },
    {
      "role": "mechanic",
      "scope": "Workshop Portal",
      "access": "Submit itemized bids, upload hidden-damage & old-part photo proofs."
    },
    {
      "role": "parts_shop",
      "scope": "Parts Desk",
      "access": "Quote & fulfill Dholaikhal original/reconditioned/aftermarket spare parts."
    },
    {
      "role": "rescue_driver",
      "scope": "SOS / Pickup",
      "access": "Accept roadside dispatches, mobile visits, flatbed tows & 360° pickup steps."
    },
    {
      "role": "admin",
      "scope": "Admin Console",
      "access": "Benchmark pricing cache, dispute resolution, verification & alert logs."
    }
  ],
  "stateMachines": [
    {
      "title": "Request Lifecycle",
      "flow": [
        "open",
        "bidding",
        "in_progress",
        "revised_pending",
        "completion_pending",
        "completed"
      ]
    },
    {
      "title": "Payment Hold",
      "flow": [
        "pending",
        "held",
        "release_pending",
        "released",
        "frozen_dispute / refunded"
      ]
    },
    {
      "title": "SOS & Dispatch",
      "flow": [
        "assigned",
        "en_route",
        "arrived",
        "in_transit",
        "delivered"
      ]
    }
  ],
  "dataModels": [
    "Vehicle",
    "ServiceLogbook",
    "RepairRequest",
    "Bid",
    "RevisedQuote",
    "PaymentHold",
    "Dispatch",
    "Dispute",
    "Notification"
  ],
  "apiSurface": [
    {
      "group": "Auth & Profile",
      "endpoints": "/api/v1/auth/{otp/request, otp/verify, session} · /profile",
      "purpose": "OTP/session authentication & user profile management."
    },
    {
      "group": "Pricing & Logbook",
      "endpoints": "/api/v1/pricing/estimate · /vehicles · /logbook/[plate]",
      "purpose": "Fair Dhaka benchmarks & plate-linked digital history."
    },
    {
      "group": "Requests & Bidding",
      "endpoints": "/api/v1/requests · /[id]/bids · /bids/[id]",
      "purpose": "Anti-collusion reverse bidding & itemized quotes."
    },
    {
      "group": "Payments & Proof",
      "endpoints": "/bids/[id]/accept · /payments/webhook · /revised-quote · /complete",
      "purpose": "Signed escrow-style hold, revised deltas & old-part proof."
    },
    {
      "group": "SOS & Logistics",
      "endpoints": "/api/v1/dispatches · /[id]/{location, quote, escalate}",
      "purpose": "Live mobile mechanic dispatch & 1-click flatbed escalation."
    },
    {
      "group": "Disputes & Admin",
      "endpoints": "/requests/[id]/dispute · /admin/{overview, communications, disputes}",
      "purpose": "Dispute arbitration & multi-channel delivery logs."
    }
  ],
  "verification": [
    "26/26 passing Vitest domain, security & notification unit tests",
    "Zero framework, SDK, or process.env imports inside src/core/",
    "Strict contact masking & anti-collusion bidding enforced in API policies",
    "Production Postgres/PostGIS migration & RLS schema ready in supabase/"
  ],
  "evaluation": [
    {
      "label": "Demo Account Switcher",
      "detail": "Switch across all 5 roles & 7 seeded personas directly from the navbar on fairfixbd.vercel.app."
    },
    {
      "label": "Zero-Config Mode",
      "detail": "Runs end-to-end under APP_MODE=demo with simulated payment, SMS, email & storage adapters."
    }
  ]
};
