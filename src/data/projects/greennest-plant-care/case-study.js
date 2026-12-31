export const caseStudy = {
  "role": "Creator & Full-Stack Engineer",
  "category": "D2C Commerce & Care",
  "tier": "Shipped Platform",
  "demoHint": "Includes 1-click Demo Member Mode on /auth/login plus promo codes GREEN10 / WELCOME15 in checkout.",
  "problem": "First-time indoor plant buyers hesitate to order online because they aren't sure which species fit their daylight, schedule, or pets—and lose plants quickly without tailored symptom diagnostics.",
  "objective": "Pair calm editorial plant merchandising with interactive room-matching tools, symptom care guides, and frictionless botanist consultations.",
  "highlights": [
    {
      "value": "16 Species",
      "label": "URL-synced filterable catalog"
    },
    {
      "value": "3-Step Quiz",
      "label": "Interactive Plant Finder matcher"
    },
    {
      "value": "6 Symptoms",
      "label": "Care Hub diagnostic checker"
    },
    {
      "value": "⌘K / Ctrl+K",
      "label": "Global instant quick search"
    }
  ],
  "architectureFlow": [
    {
      "step": "Next.js 15 App Router",
      "detail": "SSR/SSG catalog, quiz & editorial home"
    },
    {
      "step": "StoreProvider",
      "detail": "useSyncExternalStore + localStorage cart"
    },
    {
      "step": "AuthProvider",
      "detail": "Firebase Auth + 1-click Demo evaluation"
    },
    {
      "step": "Route Handlers",
      "detail": "/api/plants, /experts, /orders, /consultations"
    },
    {
      "step": "Shared Domain Layer",
      "detail": "src/data/* & deterministic pricing utilities"
    }
  ],
  "decisions": [
    {
      "decision": "useSyncExternalStore for cart & order persistence",
      "alternative": "Uncontrolled useEffect state causing hydration mismatches",
      "rationale": "Guarantees tear-free, hydration-safe updates between SSR markup and localStorage across tabs."
    },
    {
      "decision": "Dual-mode Firebase Auth + 1-click Demo Mode",
      "alternative": "Forced signup wall blocking reviewers from dashboards",
      "rationale": "Maintains real Email/Google OAuth while letting recruiters evaluate orders and bookings instantly."
    },
    {
      "decision": "URL query-parameter synced catalog filters",
      "alternative": "Ephemeral React state reset on refresh or share",
      "rationale": "Makes filtered views (light level, pet-safe, price) shareable and back-button friendly."
    }
  ],
  "security": [
    "Firebase Authentication (Email/Password, Google OAuth, resets)",
    "Server-validated /api/orders & /api/consultations handlers",
    "Deterministic server/shared pricing utility (src/utils/pricing.js)",
    "ESLint 9 React Hooks analysis & domain unit tests"
  ],
  "craft": [
    "DESIGN.md & PRODUCT.md product specs in repository",
    "GPU-composited Framer Motion with reducedMotion='user'",
    "Pot size (4\", 6\", 8\") & ceramic finish live variant pricing",
    "Keyboard-first global ⌘K / Ctrl+K command palette search"
  ]
};
