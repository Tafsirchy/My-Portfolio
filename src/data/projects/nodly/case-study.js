export const caseStudy = {
  "role": "Creator & Full-Stack Engineer",
  "category": "Multi-Tenant SaaS",
  "tier": "Flagship Architecture",
  "demoHint": "Includes a built-in 1-click Demo Role Switcher on /login for all 4 personas (Super Admin, Owner, Designer, Client).",
  "problem": "Creative agencies lose hours every week to two friction points: chaotic review loops across WhatsApp/Google Drive with unlimited unpaid revisions, and fragmented billing between international Stripe clients and local bKash/Nagad transfers.",
  "objective": "Replace scattered feedback and invoicing tools with one serene, white-labeled client portal enforcing approvals, revision limits, and dual-currency billing out of the box.",
  "highlights": [
    {
      "value": "4 Roles",
      "label": "Super Admin, Owner, Member, Client"
    },
    {
      "value": "2 Currencies",
      "label": "Stripe USD + bKash/Nagad BDT"
    },
    {
      "value": "3 Channels",
      "label": "Multi-channel alert delivery"
    },
    {
      "value": "V1 ↔ V2",
      "label": "Coordinate pins & locked approvals"
    }
  ],
  "architectureFlow": [
    {
      "step": "Agency / Client UI",
      "detail": "Next.js 16.5, React 19.3 & Radix primitives"
    },
    {
      "step": "Better Auth RBAC",
      "detail": "Tenant isolation & zero-password magic links"
    },
    {
      "step": "Approval State Machine",
      "detail": "DRAFT → IN_REVIEW → APPROVED (LOCKED)"
    },
    {
      "step": "Prisma 6 + PostgreSQL",
      "detail": "Tenants, revisions, pins & invoice ledger"
    },
    {
      "step": "Billing & Alerts",
      "detail": "Stripe, TrxID proofs, S3, Resend & pdf-lib"
    }
  ],
  "decisions": [
    {
      "decision": "Better Auth multi-tenant RBAC + passwordless client links",
      "alternative": "Requiring external clients to register and remember passwords",
      "rationale": "Removes onboarding friction for clients while scoping every session strictly to assigned projects."
    },
    {
      "decision": "Server-enforced revision caps & locked approval states",
      "alternative": "Informal comment threads without state transitions",
      "rationale": "Eliminates scope creep and preserves an immutable audit trail once a client clicks 'Give the Nod'."
    },
    {
      "decision": "Hybrid Stripe (USD) + bKash/Nagad/Bank proof (BDT) ledger",
      "alternative": "Supporting only Stripe and forcing local clients offline",
      "rationale": "Matches real agency revenue operations across both international and Bangladesh clients with pdf-lib receipts."
    }
  ],
  "security": [
    "Multi-tenant RBAC scoping via Better Auth 1.7",
    "Zod request validation across API mutations",
    "Presigned S3 asset uploads via AWS SDK v3",
    "Upstash Redis rate limiting & immutable approval audit logs"
  ],
  "craft": [
    "DESIGN.md & HANDOVER.md authored alongside implementation",
    "Automated server-side PDF invoices & receipts via pdf-lib",
    "Sandboxed external embeds (Figma, Loom, Drive) + coordinate pin engine",
    "Instant 1-click Demo Role Switcher for frictionless evaluation"
  ]
};
