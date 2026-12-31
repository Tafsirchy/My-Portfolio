import { caseStudy } from './case-study.js';
import { spec } from './spec.js';

export const project = {
  ...{
    "id": 7,
    "slug": "bristiii-art-gallery",
    "title": "Bristiii",
    "description": "A minimalist museum-grade online art gallery and e-commerce platform built with Next.js 16, Express 5, MongoDB, Stripe, and GSAP. Features interactive generative art canvases ('The Breathing Canopy' & 'Live Pencil Sketch'), curator tools, OAuth/JWT auth, and PDFKit authenticity certificates.",
    "images": [
      "/assets/BRISTIII.png"
    ],
    "technologies": [
      "Next.js",
      "React",
      "GSAP",
      "Tailwind CSS",
      "Express.js",
      "MongoDB",
      "Stripe",
      "Zustand"
    ],
    "liveUrl": "https://bristiii-web.vercel.app",
    "architecture": "Decoupled Frontend & Backend (Monorepo)",
    "challenges": "Orchestrating GSAP transitions and real-time generative canvas components inside Next.js 16 App Router without hurting frame rate, while generating authenticated PDFKit certificates and Stripe checkouts.",
    "futurePlans": "AR room preview for visualizing artworks on real walls, real-time collector auctions for rare editions, and multi-currency pricing.",
    "featured": true,
    "disableIframe": false
  },
  caseStudy,
  spec,
};

export { caseStudy, spec };
export default project;
