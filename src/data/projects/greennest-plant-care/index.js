import { caseStudy } from './case-study.js';
import { spec } from './spec.js';

export const project = {
  ...{
    "id": 5,
    "slug": "greennest-plant-care",
    "title": "GreenNest",
    "description": "A production-grade D2C indoor plant storefront and 1-on-1 botanical consultation platform built with Next.js 15, React 19, Tailwind CSS v4, Framer Motion, and Firebase Auth. Features a 16-species filterable catalog with pot/ceramic variant pricing, an interactive 3-step Plant Finder quiz, a symptom-based Care Hub diagnostic checker, botanist booking engine, Ctrl/⌘+K quick search, promo-code checkout, and 1-click Demo Mode.",
    "images": [
      "/assets/GN1.jpg"
    ],
    "technologies": [
      "Next.js",
      "React",
      "Tailwind CSS",
      "Framer Motion",
      "Firebase",
      "Lucide React"
    ],
    "liveUrl": "https://mygreennest.vercel.app",
    "architecture": "Full-Stack D2C Storefront (Next.js 15 App Router)",
    "challenges": "Unifying editorial e-commerce merchandising with SSG product pages, URL-synced catalog filters, useSyncExternalStore cart/order persistence, server-validated checkout and consultation route handlers, and dual-mode Firebase + zero-friction Demo authentication.",
    "futurePlans": "Integrating AI-assisted photo plant diagnostics, automated watering reminder schedules, and direct local nursery inventory partnerships.",
    "featured": true
  },
  caseStudy,
  spec,
};

export { caseStudy, spec };
export default project;
