import { caseStudy } from './case-study.js';
import { spec } from './spec.js';

export const project = {
  ...{
    "id": 6,
    "slug": "smart-youth-ict",
    "title": "Smart Youth ICT",
    "description": "A live commercial EdTech and commerce platform built with Next.js and Express. Combines interactive React Leaflet hub mapping, dynamic video learning resources, Stripe checkout, Zustand state management, and administrative operations on smartyouthict.com.",
    "images": [
      "/assets/SYICT1.jpg"
    ],
    "technologies": [
      "Next.js",
      "React",
      "Tailwind CSS",
      "Express.js",
      "MongoDB",
      "Stripe",
      "NextAuth",
      "Zustand"
    ],
    "liveUrl": "https://smartyouthict.com",
    "architecture": "Decoupled Frontend & Backend APIs",
    "challenges": "Integrating interactive React Leaflet mapping ('Youth Hub Locations') alongside Next.js App Router SSR, dynamic video learning modules, persistent Zustand cart state, and multi-step Stripe checkout.",
    "futurePlans": "Live interactive webinars, learner achievement badges, and expanded bilingual curriculum support.",
    "featured": true,
    "disableIframe": true
  },
  caseStudy,
  spec,
};

export { caseStudy, spec };
export default project;
