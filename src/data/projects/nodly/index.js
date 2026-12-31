import { caseStudy } from './case-study.js';
import { spec } from './spec.js';

export const project = {
  ...{
    "id": 12,
    "slug": "nodly",
    "title": "Nodly",
    "description": "A white-labeled multi-tenant agency and client portal built with Next.js 16, Prisma, and PostgreSQL. Isolates tenants under Better Auth RBAC with pin-point visual deliverable annotations, V1 ↔ V2 comparison sliders, server-enforced revision caps, 3-channel alerts, and hybrid Stripe (USD) + bKash/Nagad/Bank (BDT) billing.",
    "images": [
      "/assets/Nodly.jpg"
    ],
    "technologies": [
      "Next.js",
      "TypeScript",
      "React",
      "Tailwind CSS",
      "Prisma",
      "PostgreSQL",
      "BetterAuth",
      "Stripe",
      "Upstash Redis",
      "Resend"
    ],
    "liveUrl": "https://getnodly.vercel.app",
    "architecture": "Multi-Tenant SaaS (Next.js + Prisma)",
    "challenges": "Isolating multi-tenant agency workspaces across four Better Auth roles, enforcing deliverable state machines and revision caps server-side, and unifying global Stripe (USD) with local bKash/Nagad/Bank TrxID verification and pdf-lib receipts.",
    "futurePlans": "Automated mobile-banking webhook verification, custom agency domain provisioning, and expanded real-time collaborative annotation threads.",
    "featured": true
  },
  caseStudy,
  spec,
};

export { caseStudy, spec };
export default project;
