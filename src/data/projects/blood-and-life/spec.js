export const spec = {
  "visibility": "Private Civic / Humanitarian Repository",
  "summary": "Bilingual Next.js 16 emergency blood dispatch PWA on MongoDB Atlas (11 Mongoose models), Upstash Redis rate limiting, split-token JWT + TOTP 2FA, and 26-check security regression suite.",
  "repoStructure": "Blood-Life/\n├── Blood&Life/\n│   ├── public/                # PWA manifest.json & service worker (sw.js)\n│   ├── scripts/\n│   │   └── security-verify.mjs # 26-check automated security regression suite\n│   └── src/\n│       ├── middleware.ts      # CSP, HSTS, COOP, 2MB guard, CSRF & RBAC\n│       ├── app/               # Public hubs, auth, dashboards & /api/* handlers\n│       ├── components/        # 5-step registration, certs, SOS modal, bell hub\n│       ├── lib/               # Auth, 4-tier geo JSON, Resend, Web Push, Telegram\n│       └── models/            # 11 Mongoose schemas & indexes\n├── DESIGN.md                  # Clinical Editorial UI specification\n└── SECURITY_AUDIT.md          # Hardening & security audit report",
  "roles": [
    {
      "role": "Donor",
      "scope": "/dashboard",
      "access": "90-day biological recovery dial, pledges, donation ledger & QR honor certs."
    },
    {
      "role": "Requester",
      "scope": "/dashboard",
      "access": "Create SOS cases, inspect verification status & confirm completed transfusions."
    },
    {
      "role": "Volunteer",
      "scope": "/dashboard/volunteer",
      "access": "Zoom/pan prescription verification, donor moderation & fraud triage."
    },
    {
      "role": "Admin",
      "scope": "/dashboard",
      "access": "Live telemetry, user suspension, role management & severity AuditLog monitor."
    }
  ],
  "stateMachines": [
    {
      "title": "Emergency SOS Flow",
      "flow": [
        "Created",
        "Volunteer Verified",
        "Atomic Pledge ($inc)",
        "Recipient Confirmed"
      ]
    },
    {
      "title": "Donor Eligibility",
      "flow": [
        "Eligible",
        "Donation Logged",
        "90-Day Cooldown",
        "Auto-Unlocked"
      ]
    }
  ],
  "dataModels": [
    "User",
    "DonorRegistration",
    "DonationRequest",
    "CommunityDonorSubmission",
    "HospitalInventory",
    "TransfusionLog",
    "FraudReport",
    "Notification",
    "PushSubscription",
    "RefreshToken",
    "AuditLog"
  ],
  "apiSurface": [
    {
      "group": "Auth & 2FA",
      "endpoints": "/api/auth/* (incl. 2fa/setup, enable, disable, verify-login)",
      "purpose": "Split-token JWT rotation, OTP verification & TOTP 2FA."
    },
    {
      "group": "SOS Requests",
      "endpoints": "/api/requests/{create, search, [id]}",
      "purpose": "Case publishing, verification, atomic pledging & expiry."
    },
    {
      "group": "Donors & Geo",
      "endpoints": "/api/donors/* · /api/geo/bangladesh",
      "purpose": "4-tier Division → Union search & rate-limited contact reveal."
    },
    {
      "group": "Hospitals & Fraud",
      "endpoints": "/api/hospitals/* · /api/fraud/* · /api/certificates/[id]",
      "purpose": "Surgery/ICU demand, blacklist verifier & QR certificates."
    },
    {
      "group": "Alerts & Ops",
      "endpoints": "/api/notifications/* · /api/admin/* · /api/cron/* · /api/health",
      "purpose": "In-app/email/Web Push/Telegram dispatch & DB telemetry."
    }
  ],
  "verification": [
    "26-check automated security regression suite (scripts/security-verify.mjs)",
    "RFC 6238 TOTP 2FA with AES-256-GCM encryption & 8 SHA-256 backup codes",
    "CSP, HSTS (preload), COOP, 2MB payload limit & multi-layer CSRF middleware",
    "Upstash Redis sliding-window limiter with in-memory fallback"
  ],
  "evaluation": [
    {
      "label": "Live Public Hubs",
      "detail": "Test 4-tier search, Fraud Shield, Clinical Deferral Shield & QR cert verifier at blood-life-drab.vercel.app."
    },
    {
      "label": "Security Architecture",
      "detail": "Review default phone masking (0171•• •••234) and 90-day cooldown logic."
    }
  ]
};
