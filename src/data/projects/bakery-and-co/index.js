import { caseStudy } from './case-study.js';
import { spec } from './spec.js';

export const project = {
  ...{
    "id": 8,
    "slug": "bakery-and-co",
    "title": "Bakery & Co.",
    "description": "An artisan D2C bakery e-commerce platform built with Next.js 16, Express, MongoDB, Stripe, and Leaflet. Features seasonal offer carousels, persistent Zustand carts, real-time Leaflet delivery tracking, and 3-role dashboards for Customers, Managers, and Administrators.",
    "images": [
      "/assets/BEKARY.png"
    ],
    "technologies": [
      "Next.js",
      "React",
      "Tailwind CSS",
      "Express.js",
      "MongoDB",
      "Stripe",
      "Leaflet",
      "Zustand"
    ],
    "liveUrl": "https://online-bakery-shop-frontend.vercel.app",
    "architecture": "Decoupled Frontend & Backend APIs",
    "challenges": "Integrating interactive Leaflet delivery tracking with Next.js 16 App Router, synchronizing persistent Zustand shopping state, and enforcing 3-role authorization across Customer, Manager, and Admin views.",
    "futurePlans": "Manager inventory analytics, dietary preference recommendations, and a repeat-customer loyalty points program.",
    "featured": true,
    "disableIframe": false
  },
  caseStudy,
  spec,
};

export { caseStudy, spec };
export default project;
