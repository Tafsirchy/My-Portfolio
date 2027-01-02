import { caseStudy } from './case-study.js';
import { spec } from './spec.js';

export const project = {
  ...{
    "id": 14,
    "slug": "careeros",
    "title": "CareerOS",
    "description": "An active career diagnostic and readiness SaaS built for CS students and junior software engineers on Next.js 15, React 19, Drizzle ORM (27 PostgreSQL tables), Better Auth, Google Gemini 2.5 Flash, and a Chrome MV3 Clipper extension. Turns raw JDs and rejections into SSRF-verified skill upgrades, bilingual (EN/বাংলা) AI dossiers, and hiring momentum.",
    "images": [
      "/assets/CareerOS.jpg"
    ],
    "technologies": [
      "Next.js",
      "TypeScript",
      "React",
      "Tailwind CSS",
      "PostgreSQL",
      "Drizzle ORM",
      "BetterAuth",
      "Upstash Redis",
      "Gemini AI",
      "Chrome MV3"
    ],
    "liveUrl": "https://usecareeros.vercel.app",
    "architecture": "pnpm + Turborepo Monorepo (Web + Chrome MV3 + 3 Packages)",
    "challenges": "Architecting a 5-package Turborepo uniting Next.js 15 (26 pages, 49 API handlers), a Shadow-DOM Chrome MV3 job clipper, 27 Drizzle PostgreSQL tables, bilingual Gemini 2.5 Flash Copilot artifacts, SSRF-hardened GitHub proof verification, and atomic conditional SQL bKash billing transitions.",
    "futurePlans": "Automated daily digest tuning, expanded job-board clipper adapters, and university placement cohort analytics.",
    "featured": true
  },
  caseStudy,
  spec,
};

export { caseStudy, spec };
export default project;
