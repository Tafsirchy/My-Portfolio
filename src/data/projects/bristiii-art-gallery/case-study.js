export const caseStudy = {
  "role": "Full-Stack Engineer",
  "category": "Art Gallery & Commerce",
  "tier": "Shipped Platform",
  "problem": "Conventional e-commerce grids flatten fine art into generic product SKUs, losing the quiet atmosphere, provenance trust, and storytelling collectors expect.",
  "objective": "Transform online art acquisition into an immersive digital gallery featuring generative canvas art, seamless Stripe purchasing, and curator workflows.",
  "highlights": [
    {
      "value": "11 Sections",
      "label": "Curated gallery entrance flow"
    },
    {
      "value": "GSAP Canvas",
      "label": "Breathing Canopy & Pencil Sketch"
    },
    {
      "value": "PDFKit",
      "label": "Authenticity & invoice certificates"
    },
    {
      "value": "Next 16 + E5",
      "label": "Modern Express 5 + MongoDB API"
    }
  ],
  "architectureFlow": [
    {
      "step": "Gallery Frontend",
      "detail": "Next.js 16, GSAP motion & Zustand store"
    },
    {
      "step": "OAuth & JWT Auth",
      "detail": "Collector accounts & curator permissions"
    },
    {
      "step": "Express 5 Backend",
      "detail": "Curator CRUD, orders & PDFKit engine"
    },
    {
      "step": "MongoDB",
      "detail": "Artworks, wishlists, collections & orders"
    },
    {
      "step": "Stripe Checkout",
      "detail": "Secure acquisition & certificate dispatch"
    }
  ],
  "decisions": [
    {
      "decision": "Generative canvas pieces ('Breathing Canopy', 'Live Pencil Sketch')",
      "alternative": "Static banner images on a standard storefront",
      "rationale": "Creates a memorable, art-forward gallery mood that reinforces the domain directly in the browser."
    },
    {
      "decision": "PDFKit certificates & invoices generated server-side",
      "alternative": "Plain HTML order receipts only",
      "rationale": "Gives art buyers downloadable, gallery-grade documentation alongside every acquisition."
    },
    {
      "decision": "Museum-grade restraint around high-contrast artwork",
      "alternative": "Heavy borders, badges, and promo clutter over art",
      "rationale": "Keeps the artwork as the focal point while preserving clear acquisition flows."
    }
  ],
  "security": [
    "OAuth & JWT authentication across collector and curator roles",
    "Stripe-managed payment processing",
    "Separated frontend/ and backend/ runtime boundaries",
    "Validated artwork acquisition & order endpoints"
  ],
  "craft": [
    "Custom generative art & 3D-style shelf exploration",
    "11 intentionally paced editorial homepage sections",
    "Curator tools for collection & exhibition management",
    "Smooth GSAP choreography tuned for App Router"
  ]
};
