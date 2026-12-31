import { caseStudy } from './case-study.js';
import { spec } from './spec.js';

export const project = {
  ...{
    "id": 9,
    "slug": "smart24-corporate-ecommerce",
    "title": "Smart24 Corporate E-Commerce",
    "description": "A commercial B2B and B2C corporate e-commerce platform pairing a Next.js storefront with a NestJS API. Supports retail flash sales, bulk procurement, membership tiers, RFQ/quotation workflows, Redis caching, JWT + Passport.js RBAC with OTP verification, and Stripe checkout.",
    "images": [
      "/assets/S24.png"
    ],
    "technologies": [
      "Next.js",
      "TypeScript",
      "NestJS",
      "Prisma",
      "PostgreSQL",
      "Redis",
      "Stripe",
      "Tailwind CSS",
      "Zustand"
    ],
    "liveUrl": "https://smart24.live",
    "architecture": "Turborepo Monorepo (Next.js + NestJS)",
    "challenges": "Architecting a high-concurrency Turborepo monorepo uniting Next.js and NestJS, handling bulk B2B RFQ workflows alongside retail flash sales, and keeping tiered membership pricing responsive through Redis caching.",
    "futurePlans": "Multi-language localization, personalized product recommendations, and third-party logistics (3PL) shipping rate integrations.",
    "featured": true,
    "disableIframe": true
  },
  caseStudy,
  spec,
};

export { caseStudy, spec };
export default project;
