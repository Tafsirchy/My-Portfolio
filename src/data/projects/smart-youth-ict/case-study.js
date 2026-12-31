export const caseStudy = {
  "role": "Full-Stack Web Developer",
  "category": "EdTech & Commerce",
  "tier": "Production (.com)",
  "problem": "Youth tech learners struggled to discover verified local ICT training hubs, curated video resources, and paid course/service enrollments in one cohesive digital experience.",
  "objective": "Deliver a fast, discoverable public platform combining geographic hub discovery, learning media, and seamless online checkout under a live .com domain.",
  "highlights": [
    {
      "value": "2 Repos",
      "label": "Decoupled frontend & API"
    },
    {
      "value": "Leaflet",
      "label": "Interactive Youth Hub maps"
    },
    {
      "value": "Stripe",
      "label": "Multi-step secure checkout"
    },
    {
      "value": "smartyouthict.com",
      "label": "Live custom production domain"
    }
  ],
  "architectureFlow": [
    {
      "step": "Next.js Web Client",
      "detail": "Landing, video learning & React Leaflet hub maps"
    },
    {
      "step": "NextAuth & State",
      "detail": "Protected sessions & persistent Zustand store"
    },
    {
      "step": "Express REST API",
      "detail": "Courses, hubs, orders & admin management"
    },
    {
      "step": "MongoDB",
      "detail": "Users, instructors, services & order records"
    },
    {
      "step": "Stripe Payments",
      "detail": "Verified multi-step enrollment checkout"
    }
  ],
  "decisions": [
    {
      "decision": "Decoupled Express backend repository",
      "alternative": "Monolithic frontend coupled directly to database calls",
      "rationale": "Allows independent backend deployment, seeding scripts, and API maintenance separate from UI updates."
    },
    {
      "decision": "React Leaflet for interactive hub discovery",
      "alternative": "Static list of hub addresses",
      "rationale": "Lets students visually locate nearby Youth Hubs while keeping map dependencies isolated on the client."
    },
    {
      "decision": "Zustand for cart & checkout state",
      "alternative": "Heavy boilerplate global state setup",
      "rationale": "Provides minimal, predictable persistence across multi-step browsing and Stripe checkout."
    }
  ],
  "security": [
    "NextAuth session management across protected routes",
    "Role-gated administrative management tools",
    "Stripe-handled payment capture with zero raw card handling",
    "Backend Jest test setup & isolation check scripts"
  ],
  "craft": [
    "Production custom-domain DNS & deployment (smartyouthict.com)",
    "Dedicated backend seed scripts for instructors and services",
    "ESLint & Git hooks for consistent code checks",
    "Responsive marketing, media, and dashboard layouts"
  ]
};
