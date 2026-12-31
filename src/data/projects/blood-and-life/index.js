import { caseStudy } from './case-study.js';
import { spec } from './spec.js';

export const project = {
  ...{
    "id": 4,
    "slug": "blood-and-life",
    "title": "BLOOD&LIFE",
    "description": "A bilingual (বাংলা / English) national emergency blood dispatch and voluntary donor coordination platform built for Bangladesh on Next.js 16, React 19, MongoDB Atlas, and Upstash Redis. Features 4-tier cascading geo search (64 Districts), 90-day recovery eligibility logic, Fraud Shield, QR certificates, split-token auth with TOTP 2FA, and Web Push PWA.",
    "images": [
      "/assets/Blood&Life.png"
    ],
    "technologies": [
      "Next.js",
      "TypeScript",
      "React",
      "Tailwind CSS",
      "MongoDB",
      "Mongoose",
      "Upstash Redis",
      "Resend",
      "Web Push"
    ],
    "liveUrl": "https://blood-life-drab.vercel.app",
    "architecture": "Security-Hardened Full-Stack Monolith + PWA",
    "challenges": "Engineering atomic MongoDB unit pledges ($inc), 90-day biological recovery cooldown enforcement, 4-tier Bangladesh geo cascading (Divisions to Unions), split-token JWT refresh rotation with AES-256-GCM encrypted TOTP 2FA, and Upstash Redis sliding-window rate limiting.",
    "futurePlans": "Automated SMS gateway fallback for rural low-connectivity areas, hospital blood bank inventory sync webhooks, and mandatory staff TOTP 2FA enforcement.",
    "featured": true
  },
  caseStudy,
  spec,
};

export { caseStudy, spec };
export default project;
