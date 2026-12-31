export const spec = {
  "visibility": "Private SaaS Repository",
  "summary": "Multi-tenant Next.js 16.5 SaaS client portal on PostgreSQL + Prisma 6.19 (16 models), Better Auth RBAC, pin-point visual annotations, revision caps, and hybrid Stripe + bKash/Nagad billing.",
  "repoStructure": "Nodly/\n├── prisma/\n│   ├── schema.prisma          # 16 multi-tenant models\n│   ├── migrations/            # Versioned SQL migrations\n│   └── seed.ts                # Idempotent seed (2 agencies, 5 personas)\n├── src/\n│   ├── app/\n│   │   ├── (auth)/            # Login, signup, password reset & magic links\n│   │   ├── (dashboard)/       # /dashboard, /clients, /projects, /invoices, /settings\n│   │   ├── portal/            # White-labeled client portal (/portal/projects/[id])\n│   │   ├── admin/             # Platform Super Admin control center\n│   │   └── api/v1/            # 30+ rate-limited RBAC endpoints + Better Auth\n│   └── components/\n│       ├── ui/                # Calm Ink design primitives\n│       ├── layout/            # AgencyShell, PortalShell, NotificationBell\n│       └── features/          # VisualAnnotator, VersionCompareSlider, ApprovalModal\n├── DESIGN.md                  # Visual language specification\n└── HANDOVER.md                # Deployment & handover guide",
  "roles": [
    {
      "role": "SUPER_ADMIN",
      "scope": "/admin",
      "access": "Multi-tenant governance, workspace oversight & adapter telemetry."
    },
    {
      "role": "OWNER",
      "scope": "/dashboard",
      "access": "Full agency financials, branding, projects, team & BD payment proof review."
    },
    {
      "role": "MEMBER",
      "scope": "/dashboard",
      "access": "Task-focused workspace with assigned deliverables & open visual pins."
    },
    {
      "role": "CLIENT",
      "scope": "/portal",
      "access": "Passwordless magic-link portal scoped strictly to assigned projects."
    }
  ],
  "stateMachines": [
    {
      "title": "Deliverable Approval",
      "flow": [
        "DRAFT",
        "IN_REVIEW",
        "REVISION_REQUESTED",
        "APPROVED (LOCKED)"
      ]
    },
    {
      "title": "Billing & Proofs",
      "flow": [
        "Issued",
        "TrxID Proof / Stripe Checkout",
        "Verified",
        "PDF Receipt"
      ]
    }
  ],
  "dataModels": [
    "Workspace (Tenant)",
    "User / Session",
    "Project",
    "Deliverable",
    "Revision / Version",
    "AnnotationPin",
    "Invoice",
    "PaymentProof",
    "Notification",
    "AuditLog (+6 supporting models)"
  ],
  "apiSurface": [
    {
      "group": "Core REST Surface",
      "endpoints": "/api/v1/* (30+ endpoints)",
      "purpose": "Tenant-scoped projects, deliverables, pins, approvals & invoices."
    },
    {
      "group": "Stripe Webhooks",
      "endpoints": "POST /api/v1/webhooks/stripe",
      "purpose": "Signed Stripe Checkout verification for USD billing."
    },
    {
      "group": "PDF Documents",
      "endpoints": "GET /api/v1/invoices/[id]/pdf",
      "purpose": "Server-side PDF invoice & paid receipt generation (pdf-lib)."
    },
    {
      "group": "Auth & Security",
      "endpoints": "Better Auth RBAC endpoints",
      "purpose": "Per-request cached getAuthContext() with 0ms public fast path."
    }
  ],
  "verification": [
    "TypeScript 5.8 strict checking (npm run typecheck) & Prisma migrations",
    "Co-located sin1 serverless execution + pooled Prisma Postgres config",
    "Server-enforced revision caps (usedRevisions >= maxRevisions)",
    "Upstash Redis rate limiting, S3 presigned uploads & immutable audit log"
  ],
  "evaluation": [
    {
      "label": "1-Click Role Switcher",
      "detail": "Use the built-in Demo Role Switcher on /login or top sandbox bar at getnodly.vercel.app."
    },
    {
      "label": "Dual Currency Check",
      "detail": "Compare Global Client (Stripe USD) vs Bangladesh Client (bKash/Nagad/Bank BDT) portals."
    }
  ]
};
