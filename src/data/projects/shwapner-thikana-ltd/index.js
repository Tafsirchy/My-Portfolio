import { caseStudy } from './case-study.js';
import { spec } from './spec.js';

export const project = {
  ...{
    "id": 1,
    "slug": "shwapner-thikana-ltd",
    "title": "Shwapner Thikana LTD",
    "description": "A full-stack PropTech and eco-luxury real estate platform built with Next.js 16, React 19, Express, and MongoDB Atlas. Features an interactive geospatial Master Plan map search and 3-role dashboards for Customers, Agents, and Administrators.",
    "images": [
      "/assets/STLTD1.jpg"
    ],
    "technologies": [
      "Next.js",
      "React",
      "Tailwind CSS",
      "Express.js",
      "MongoDB",
      "JWT",
      "NextAuth",
      "Framer Motion"
    ],
    "liveUrl": "https://www.shwapnerthikana.com",
    "architecture": "Decoupled Frontend & Backend APIs",
    "challenges": "Delivering interactive geospatial Master Plan discovery inside Next.js 16 while enforcing clean 3-role access boundaries across Customer, Agent, and Admin workspaces.",
    "futurePlans": "AI-assisted property matching, 360-degree virtual property tours, and real-time WebSocket chat between buyers and agents.",
    "featured": true
  },
  caseStudy,
  spec,
};

export { caseStudy, spec };
export default project;
