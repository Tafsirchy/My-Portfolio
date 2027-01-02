export const caseStudy = {
  "role": "Creator & Full-Stack Engineer",
  "category": "AI Career SaaS",
  "tier": "Flagship Monorepo",
  "demoHint": "Interactive JD Diagnostic Sandbox on / and live Market Pulse demand index at /market-pulse (usecareeros.vercel.app).",
  "problem": "Most job-search trackers are passive spreadsheets: they store links after you apply, lose track of which CV you sent, offer zero diagnostic feedback on rejections, and ignore bilingual (EN/বাংলা) and Bangladesh hiring realities.",
  "objective": "Ship an active diagnostic career operating system that structures raw JDs, verifies claimed skills against real GitHub repos, locks submitted application dossiers, and turns drop-offs into actionable Proof Roadmaps.",
  "highlights": [
    {
      "value": "49 Routes",
      "label": "REST API handlers (/auth & /v1)"
    },
    {
      "value": "27 Tables",
      "label": "Supabase PostgreSQL + Drizzle ORM"
    },
    {
      "value": "24 / 152",
      "label": "CSE tracks & canonical skills"
    },
    {
      "value": "Chrome MV3",
      "label": "Companion Shadow-DOM JD clipper"
    }
  ],
  "architectureFlow": [
    {
      "step": "Web + Chrome MV3",
      "detail": "Next.js 15 (26 pages, 19 skeletons) & Vite MV3 clipper"
    },
    {
      "step": "Better Auth & API",
      "detail": "49 REST handlers, RBAC guards & scoped bearer tokens"
    },
    {
      "step": "@careeros/shared",
      "detail": "Skill matcher, JD structurer, SSRF verifier & Zod"
    },
    {
      "step": "Drizzle + Postgres",
      "detail": "27 tables, private cv-vault bucket & audit trail"
    },
    {
      "step": "AI, Queue & Mail",
      "detail": "Gemini 2.5 Flash, Upstash Redis/QStash & SMTP/Resend"
    }
  ],
  "decisions": [
    {
      "decision": "5-package pnpm + Turborepo monorepo (web, extension, db, shared, ui)",
      "alternative": "Duplicating Zod schemas and matchers between web app and extension",
      "rationale": "Shares JD structuring, skill matching, SSRF checks, and WCAG light/dark design tokens across every surface."
    },
    {
      "decision": "Conditional SQL atomic billing (WHERE status = 'INITIATED' RETURNING id)",
      "alternative": "Read-then-write approval updates inside application memory",
      "rationale": "Prevents double-approval race conditions on manual bKash transactions while maintaining an immutable audit trail."
    },
    {
      "decision": "In-memory SWR cache + hover prefetch across AppShell and AdminShell",
      "alternative": "Refetching on every tab switch with blocking loading spinners",
      "rationale": "Eliminates skeleton flashes on repeat navigation alongside 19 layout-matched streaming loading.tsx routes."
    }
  ],
  "security": [
    "SSRF-hardened GitHub/proof URL validator blocking private/internal IP ranges",
    "Better Auth RBAC isolating SUPER_ADMIN (/admin) & suspended routes",
    "Atomic conditional SQL billing updates & immutable admin audit trail",
    "Scoped, revocable Chrome Clipper bearer tokens & private cv-vault storage"
  ],
  "craft": [
    "19 layout-matched loading.tsx routes with GPU-composited shimmer primitives",
    "11 Outlook-safe transactional email templates (SMTP primary → Resend fallback)",
    "Single-SQL consolidated KPI & funnel overview on /admin",
    "Soft-lock data guarantee: CVs, dossiers & proofs are never auto-deleted"
  ]
};
