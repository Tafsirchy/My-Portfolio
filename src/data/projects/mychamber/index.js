import { caseStudy } from './case-study.js';
import { spec } from './spec.js';

export const project = {
  ...{
    "id": 10,
    "slug": "mychamber",
    "title": "MyChamber",
    "description": "A calm, bilingual (EN / বাংলা) single-doctor website and daily chamber management platform. Features live multi-chamber schedule switching, real-time serial queue tracking, OTP booking, Door QR walk-in, TV kiosk mode, digital visiting cards (.vcf), and role-based assistant & doctor studios.",
    "images": [
      "/assets/MyChamber.jpg"
    ],
    "technologies": [
      "Next.js",
      "TypeScript",
      "React",
      "Tailwind CSS",
      "TanStack Query",
      "React Hook Form",
      "Zod",
      "Vitest",
      "Playwright"
    ],
    "liveUrl": "https://mychamber-eta.vercel.app",
    "architecture": "pnpm Monorepo (Adapter-First)",
    "challenges": "Building a calm, low-anxiety healthcare interface for bilingual patients and clinic staff while verifying end-to-end flows with 121 Vitest unit tests and 6/6 Playwright E2E tests.",
    "futurePlans": "Clinic production rollout with live Bangladesh SMS serial alerts, digital prescription archiving, and multi-chamber shift analytics.",
    "featured": true
  },
  caseStudy,
  spec,
};

export { caseStudy, spec };
export default project;
