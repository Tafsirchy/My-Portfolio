export const spec = {
  "visibility": "Private Commercial Repository",
  "summary": "pnpm Turborepo monorepo separating a Next.js storefront from a NestJS API backed by Prisma, PostgreSQL, Redis caching, JWT + Passport.js RBAC, OTP verification, and Stripe.",
  "repoStructure": "corporate-ecommerce/\n├── apps/\n│   ├── frontend/              # Next.js App Router storefront & dashboards\n│   │   └── src/\n│   │       ├── app/           # Pages, layouts & route segments\n│   │       ├── components/    # Reusable UI modules\n│   │       ├── hooks/         # Custom React hooks\n│   │       ├── lib/           # API helpers & utilities\n│   │       └── store/         # Zustand state stores\n│   └── backend/               # NestJS typed API server\n│       ├── prisma/            # Database schema & seeds\n│       └── src/\n│           ├── auth/          # JWT, Passport.js & OTP verification\n│           ├── products/      # Catalog, flash sales & tier pricing\n│           ├── orders/        # Retail orders & B2B RFQ workflows\n│           └── users/         # Membership tiers & accounts\n├── turbo.json                 # Monorepo task pipeline\n└── USER_GUIDE_AND_DOCUMENTATION.md",
  "roles": [
    {
      "role": "Retail Customer",
      "scope": "Storefront",
      "access": "Flash-sale catalog, cart, Stripe checkout & order tracking."
    },
    {
      "role": "Corporate / B2B Buyer",
      "scope": "Wholesale Portal",
      "access": "Tiered membership pricing, bulk ordering & RFQ/quotation requests."
    },
    {
      "role": "Administrator",
      "scope": "Admin Console",
      "access": "Product catalog, pricing tiers, RFQ approvals & order operations."
    }
  ],
  "stateMachines": [
    {
      "title": "B2B RFQ Workflow",
      "flow": [
        "Requested",
        "Quoted",
        "Approved",
        "Converted to Order"
      ]
    },
    {
      "title": "Order Lifecycle",
      "flow": [
        "Pending",
        "Confirmed",
        "Processing",
        "Shipped / Delivered"
      ]
    }
  ],
  "dataModels": [
    "User",
    "MembershipTier",
    "Product",
    "FlashSale",
    "Cart",
    "Order",
    "RFQ / Quotation"
  ],
  "apiSurface": [
    {
      "group": "Auth & Trust",
      "endpoints": "/api/auth/*",
      "purpose": "Login, register, OTP verification & JWT/Passport RBAC."
    },
    {
      "group": "Catalog",
      "endpoints": "/api/products",
      "purpose": "Retail & B2B product catalog with Redis-cached pricing."
    },
    {
      "group": "Cart",
      "endpoints": "/api/cart",
      "purpose": "Persistent shopping cart management."
    },
    {
      "group": "Orders & RFQ",
      "endpoints": "/api/orders",
      "purpose": "Retail checkout, bulk orders & fulfillment tracking."
    }
  ],
  "verification": [
    "TypeScript monorepo separation across apps/frontend & apps/backend",
    "Prisma ORM schema generation & database push verification",
    "JWT + Passport.js guards paired with OTP account verification",
    "Live custom-domain production deployment at smart24.live"
  ],
  "evaluation": [
    {
      "label": "Live Storefront",
      "detail": "Browse retail catalog, flash sales, and B2B bulk flows directly at smart24.live."
    },
    {
      "label": "Architecture Focus",
      "detail": "Evaluate how storefront SEO routes stay decoupled from NestJS business logic."
    }
  ]
};
