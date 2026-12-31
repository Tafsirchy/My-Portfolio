export const spec = {
  "visibility": "Private Commercial Repository",
  "summary": "Decoupled Next.js 16 + Express 5.2 D2C bakery storefront backed by MongoDB Atlas (Mongoose 9.5), Stripe checkout, Zustand state stores, Leaflet delivery tracking, and 3-role dashboards.",
  "repoStructure": "Online-Bakery-Shop/\n├── client/                    # Next.js 16 App Router frontend\n│   ├── app/                   # Auth, shop & role dashboards\n│   ├── components/            # Shared & feature UI (Leaflet map, carousels)\n│   └── store/                 # Zustand stores (auth, cart, wishlist)\n└── server/                    # Express 5.2 backend server\n    ├── controllers/           # Auth, order & product logic\n    ├── models/                # Mongoose schemas (User, Product, Order)\n    └── services/              # Stripe & transactional email",
  "roles": [
    {
      "role": "Customer",
      "scope": "Storefront & Orders",
      "access": "Browse artisan categories, wishlist, Stripe checkout & Leaflet tracking."
    },
    {
      "role": "Manager",
      "scope": "Operations View",
      "access": "Process daily bakery orders, statuses & menu availability."
    },
    {
      "role": "Administrator",
      "scope": "Admin Dashboard",
      "access": "Full catalog, user role & platform governance."
    }
  ],
  "stateMachines": [
    {
      "title": "Bakery Fulfillment",
      "flow": [
        "Order Placed",
        "Preparing",
        "Out for Delivery (Map)",
        "Delivered"
      ]
    }
  ],
  "dataModels": [
    "User",
    "Product",
    "Order"
  ],
  "apiSurface": [
    {
      "group": "Menu & Search",
      "endpoints": "GET /api/products",
      "purpose": "Advanced category filtering & product discovery."
    },
    {
      "group": "Orders & Payments",
      "endpoints": "Order & Stripe service routes",
      "purpose": "Checkout capture, tracking state & transactional emails."
    }
  ],
  "verification": [
    "Modular client/ (app, components, store, utils) + server/ separation",
    "Role-guarded Customer, Manager & Admin dashboards",
    "ESLint config & consistent component primitives (components.json)",
    "Live deployment at online-bakery-shop-frontend.vercel.app"
  ],
  "evaluation": [
    {
      "label": "Live Storefront",
      "detail": "Browse categories, cart, and responsive ordering flow at online-bakery-shop-frontend.vercel.app."
    }
  ]
};
