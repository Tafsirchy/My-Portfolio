import { caseStudy } from './case-study.js';
import { spec } from './spec.js';

export const project = {
  ...{
    "id": 2,
    "slug": "motrubi-ecommerce",
    "title": "MotruBi",
    "description": "A full-stack motorcycle e-commerce and B2B dealership platform built with Next.js 16, React 19, Express, MongoDB Atlas, and Stripe. Unites an 8-category showroom, wholesale quotes with jsPDF export, 4 motorsport service divisions, API hardening (helmet, rate-limit, Zod), backend tests, and 4 role-based dashboards.",
    "images": [
      "/assets/MotruBi1.jpg"
    ],
    "technologies": [
      "Next.js",
      "TypeScript",
      "React",
      "Tailwind CSS",
      "Express",
      "MongoDB",
      "Stripe",
      "NextAuth.js",
      "Zod",
      "Radix UI"
    ],
    "liveUrl": "https://motrubi.vercel.app",
    "architecture": "Decoupled Frontend & Backend APIs",
    "challenges": "Orchestrating retail Stripe/COD checkout and B2B wholesale quote PDF workflows inside a decoupled Next.js 16 + Express platform with 4 RBAC roles and an enforced order fulfillment state machine.",
    "futurePlans": "Shipping carrier tracking webhooks, expanded multi-currency dealer billing statements, and side-by-side motorcycle spec comparisons.",
    "featured": true
  },
  caseStudy,
  spec,
};

export { caseStudy, spec };
export default project;
