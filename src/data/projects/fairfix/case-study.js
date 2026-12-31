export const caseStudy = {
  "role": "Architect & Full-Stack Engineer",
  "category": "Hexagonal Marketplace",
  "tier": "Flagship Architecture",
  "demoHint": "Runs completely zero-config in demo mode (APP_MODE=demo) with seeded workshops, vehicles, and 1-click role switching.",
  "problem": "Vehicle owners in Dhaka deal with opaque repair quotes, unexpected mid-job markups, uncertain spare-part authenticity, and unreliable roadside rescue without a verifiable service history.",
  "objective": "Engineer a trustworthy, bilingual reverse-bidding marketplace where pricing, hidden damage approvals, old-part proof, and SOS dispatch are enforced by explicit state machines.",
  "highlights": [
    {
      "value": "26/26",
      "label": "Passing Vitest unit tests"
    },
    {
      "value": "5 Roles",
      "label": "Owner, Workshop, Parts, SOS, Admin"
    },
    {
      "value": "Ports & Adapters",
      "label": "Zero framework imports in core"
    },
    {
      "value": "BN / EN",
      "label": "Bilingual + 10s voice-note intake"
    }
  ],
  "architectureFlow": [
    {
      "step": "Next.js 15.5 UI",
      "detail": "Bilingual React 19 shell & Leaflet SOS maps"
    },
    {
      "step": "Thin REST API",
      "detail": "/api/v1/** controllers with Zod validation"
    },
    {
      "step": "src/core/ Domain",
      "detail": "Pure entities, state machines & auth policies"
    },
    {
      "step": "Ports & Container",
      "detail": "src/config/container.ts runtime wiring"
    },
    {
      "step": "Swappable Adapters",
      "detail": "Demo store ↔ Supabase, R2, Redis, SSLCommerz"
    }
  ],
  "decisions": [
    {
      "decision": "Strict Hexagonal Architecture (Ports & Adapters)",
      "alternative": "Calling Supabase/payment SDKs directly inside API routes",
      "rationale": "Keeps domain rules unit-testable in isolation and lets the entire app run in zero-cost demo mode before production cutover."
    },
    {
      "decision": "Hidden Damage Protocol (revised_pending state)",
      "alternative": "Allowing verbal workshop price increases mid-job",
      "rationale": "Requires photo proof and explicit owner approval before charging any delta—eliminating surprise bills."
    },
    {
      "decision": "Masked phone numbers until signed booking confirmation",
      "alternative": "Publishing owner phone numbers openly on public jobs",
      "rationale": "Prevents off-platform bypass and spam while preserving trust via competing itemized quotes."
    }
  ],
  "security": [
    "Pure authorization policy layer tested with 26/26 Vitest checks",
    "Zod validation at every /api/v1/** boundary",
    "Phone masking until webhook-confirmed payment",
    "Old-part photo proof required to close repair into service logbook"
  ],
  "craft": [
    "Complete system design blueprint & DESIGN.md in repo",
    "Immutable Carfax-style Digital Service Logbook per vehicle plate",
    "1-click SOS mechanic-to-flatbed tow credit escalation",
    "Zero-credential APP_MODE=demo evaluator workflow"
  ]
};
