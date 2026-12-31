export const spec = {
  "visibility": "Private Commercial Repository",
  "summary": "Minimalist Next.js 16 + Express 5 online art gallery combining GSAP generative canvas experiences, MongoDB (Mongoose 9.6), Stripe checkout, OAuth/JWT auth, and PDFKit certificates.",
  "repoStructure": "Artwork-E-commerce-Platform/\n├── frontend/                  # Next.js 16 App Router, GSAP & generative canvases\n└── backend/                   # Express 5 API, Mongoose 9.6, Stripe & PDFKit\n    └── src/models/            # Artworks, users, collections & orders",
  "roles": [
    {
      "role": "Collector / Visitor",
      "scope": "Gallery Entrance",
      "access": "Explore 11 editorial sections, generative art, wishlist & Stripe purchase."
    },
    {
      "role": "Curator / Admin",
      "scope": "Curator Workspace",
      "access": "Curate exhibitions, manage artworks, orders & PDFKit authenticity certs."
    }
  ],
  "stateMachines": [
    {
      "title": "Acquisition Flow",
      "flow": [
        "Browse / Wishlist",
        "Cart",
        "Stripe Checkout",
        "PDFKit Certificate Issued"
      ]
    }
  ],
  "dataModels": [
    "User",
    "Artwork",
    "Collection",
    "Wishlist",
    "Order"
  ],
  "apiSurface": [
    {
      "group": "Gallery Catalog",
      "endpoints": "GET /api/products (?category, search, minPrice, maxPrice, sort)",
      "purpose": "Curated filtering and price/sort queries."
    },
    {
      "group": "Checkout & Certs",
      "endpoints": "Stripe & PDFKit backend routes",
      "purpose": "Secure acquisition and downloadable certificates."
    }
  ],
  "verification": [
    "Separated frontend/ and backend/ runtime boundaries",
    "OAuth/JWT auth enforcement on collector & curator actions",
    "Stripe-managed payment capture & server-side PDFKit generation",
    "Live deployment at bristiii-web.vercel.app"
  ],
  "evaluation": [
    {
      "label": "Interactive Art",
      "detail": "Preview \"The Breathing Canopy\" and \"Live Pencil Sketch\" directly at bristiii-web.vercel.app."
    }
  ]
};
