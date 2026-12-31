export const caseStudy = {
  "role": "Creator & Full-Stack Engineer",
  "category": "Civic & Healthcare PWA",
  "tier": "Flagship Security Build",
  "problem": "During hospital emergencies in Bangladesh, families face broker interference, outdated donor phone lists, privacy leaks, and dangerous premature re-donation attempts.",
  "objective": "Build a transparent, non-profit emergency blood logistics network prioritizing donor safety, anti-fraud trust, and resilient multi-channel dispatch.",
  "highlights": [
    {
      "value": "64 Districts",
      "label": "4-tier Division → Union search"
    },
    {
      "value": "90-Day",
      "label": "Biological recovery cooldown"
    },
    {
      "value": "TOTP 2FA",
      "label": "Split-token JWT + backup codes"
    },
    {
      "value": "26 Checks",
      "label": "Automated security regression suite"
    }
  ],
  "architectureFlow": [
    {
      "step": "Bilingual PWA Client",
      "detail": "Next.js 16, Canvas cert studio & Service Worker"
    },
    {
      "step": "Edge Middleware",
      "detail": "CSP, HSTS, COOP, 2MB limit & CSRF guard"
    },
    {
      "step": "Auth & Rate Limiter",
      "detail": "15m/7d split JWT, TOTP 2FA & Upstash Redis"
    },
    {
      "step": "MongoDB Atlas",
      "detail": "11 Mongoose models & atomic $inc pledges"
    },
    {
      "step": "Multi-Channel Dispatch",
      "detail": "Resend email, VAPID Web Push & Telegram bot"
    }
  ],
  "decisions": [
    {
      "decision": "Split-token JWT (15m) + rotating SHA-256 refresh token (7d)",
      "alternative": "Single long-lived JWT stored in localStorage",
      "rationale": "Shrinks compromise blast radius and enables global session revocation via tokenVersion."
    },
    {
      "decision": "Upstash Redis sliding-window limiter with in-memory fallback",
      "alternative": "Unthrottled public contact reveal endpoints",
      "rationale": "Stops phone scraping and brute-force attacks across serverless instances while masking phone numbers by default."
    },
    {
      "decision": "Atomic MongoDB $inc updates + 90-day cooldown engine",
      "alternative": "Read-modify-write unit counts in application memory",
      "rationale": "Prevents race-condition over-pledging on urgent SOS cases and protects donor biological safety."
    }
  ],
  "security": [
    "RFC 6238 TOTP 2FA with AES-256-GCM secret encryption & 8 backup codes",
    "Strict CSP, HSTS (preload), COOP, CSRF & 2MB payload guards",
    "bcrypt (cost 12) + CSPRNG 6-digit OTP & enumeration-safe resets",
    "SECURITY_AUDIT.md + scripts/security-verify.mjs (26 checks)"
  ],
  "craft": [
    "Offline-capable PWA manifest + Web Push notification hub",
    "HTML5 Canvas donor honor frame generator & QR cert verification",
    "11 structured Mongoose schemas with audit logging",
    "Bilingual EN / বাংলা dictionaries & DESIGN.md system"
  ]
};
