import { caseStudy } from './case-study.js';
import { spec } from './spec.js';

export const project = {
  ...{
    "id": 13,
    "slug": "fairfix",
    "title": "FairFix",
    "description": "A bilingual (বাংলা / EN) guided reverse-bidding auto repair, Dholaikhal spare parts, dynamic roadside SOS, and digital service logbook marketplace for Bangladesh. Built on Next.js 15.5 with explicit Hexagonal Architecture (Ports & Adapters), 5 roles, Leaflet SOS routing, and 26/26 passing Vitest tests.",
    "images": [
      "/assets/FairFix.jpg"
    ],
    "technologies": [
      "Next.js",
      "TypeScript",
      "React",
      "Tailwind CSS",
      "Zod",
      "Leaflet",
      "Vitest"
    ],
    "liveUrl": "https://fairfixbd.vercel.app",
    "architecture": "Hexagonal Modular Monolith (Ports & Adapters)",
    "challenges": "Decoupling pure TypeScript domain entities, state machines, and authorization policies inside src/core/ with zero framework or env imports, wired cleanly to pluggable mock/demo and production adapters (Supabase, R2, Upstash Redis, SSLCommerz, BD SMS, Resend).",
    "futurePlans": "Live production cutover to Supabase PostgreSQL, R2 storage, Upstash Redis caching, signed SSLCommerz/bKash webhooks, and expanded Dhaka/nationwide SOS dispatch.",
    "featured": true
  },
  caseStudy,
  spec,
};

export { caseStudy, spec };
export default project;
