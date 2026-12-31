import { caseStudy } from './case-study.js';
import { spec } from './spec.js';

export const project = {
  ...{
    "id": 11,
    "slug": "thikkoro",
    "title": "ThikKoro",
    "description": "A bilingual (বাংলা / EN) two-sided home and office appliance repair marketplace for Bangladesh built on a 100% Cash-on-Service and Lead-Credit model. TypeScript npm monorepo combining Next.js 15, Express 5, and Prisma 6 (Supabase-ready) with Hexagonal adapters, voice-note problem intake, and max-3-unlock anti-spam rules.",
    "images": [
      "/assets/ThikKoro.jpg"
    ],
    "technologies": [
      "Next.js",
      "TypeScript",
      "React",
      "Tailwind CSS",
      "Express.js",
      "Prisma",
      "PostgreSQL",
      "Zod",
      "JWT"
    ],
    "liveUrl": "https://thikkoro.vercel.app",
    "architecture": "TypeScript Monorepo (Next.js 15 + Express 5)",
    "challenges": "Designing a Hexagonal Ports & Adapters monorepo separating zero-cost demo persistence from Supabase PostgreSQL (Prisma 6), bKash, SSL Wireless SMS, and Cloudinary while strictly capping technician lead unlocks at 3 per job.",
    "futurePlans": "Full Supabase PostgreSQL switch, automated bKash lead-credit top-ups, SSL Wireless SMS dispatch, and Cloudinary voice/photo storage.",
    "featured": true
  },
  caseStudy,
  spec,
};

export { caseStudy, spec };
export default project;
