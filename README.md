<div align="center">
  <h1>Mini Store</h1>
  <p><strong>A little more joy in the everyday.</strong></p>
  <p>A responsive Next.js storefront built around the Fake Store API, with a calm editorial layout and a simple product discovery flow.</p>
</div>

---

## Project overview

Mini Store is a student project that brings together shared layouts, static routes, dynamic routes, the Fetch API, `next/link`, and product imagery in one small storefront.

The desktop layout follows the recovered Figma measurements available for this task: a 1440px canvas, 64px side gutters, a three-column product grid, and a 560px square detail-image target. I could not retrieve the live Figma screenshot or its layer data because the connected Figma account reached its MCP usage limit, and the public share URL was not readable from this environment. Exact typography, imagery, color, spacing, and pixel-level parity must therefore be confirmed against the Figma file before submission.

### Pages and routes

| Page | Route | Type | Purpose |
|---|---|---|---|
| Home | `/` | Static page with server-fetched catalogue data | Store introduction and featured products |
| Products | `/products` | Static route | Full product grid and category links |
| About | `/about` | Static route | Store story and supporting illustration |
| Product details | `/products/[id]` | Dynamic route | Product fetched using `params.id` |
| Category | `/category/[name]` | Dynamic route | Products filtered by category (bonus) |

## Features

- Shared Navbar and Footer rendered by `app/layout.js`.
- `Link` from `next/link` for internal navigation.
- Fetch API calls to `https://fakestoreapi.com` through a configurable environment variable.
- Product cards and detail view use the required HTML `<img>` element.
- Product details include image, name, price, description, category, and a back-to-home link.
- Responsive product grid and detail layout for desktop, tablet, and mobile.
- Loading skeletons, invalid-product not-found state, and route-specific error states with retry actions.
- Category browsing as the optional dynamic route.
- Reduced-motion support, visible keyboard focus, and accessible navigation labels.
- API and utility tests covering successful responses, missing products, malformed data, server errors, and network failures.

## Tech stack

- Next.js 16 (App Router)
- React 19
- JavaScript (ES Modules)
- CSS with custom properties and responsive breakpoints
- Lucide React icons
- Fake Store API
- Node.js built-in test runner

## Run locally

**Requirements:** Node.js 20.9 or newer and npm.

### Windows PowerShell (recommended)

1. Extract the ZIP archive.
2. Open PowerShell inside the `mini-store` folder.
3. Run:

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
.\setup.ps1
```

The setup script creates `.env.local`, installs dependencies, and starts the development server.

### Manual setup

```bash
npm install
```

Copy `.env.example` to `.env.local`, then start the app:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

```env
STORE_API_URL=https://fakestoreapi.com
```

The API base URL is kept outside the application code so it can be changed without editing page components.

## Useful commands

| Command | Description |
|---|---|
| `npm run dev` | Start the local development server |
| `npm run build` | Create a production build |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |
| `npm test` | Run API and utility unit tests |

## Project structure

```text
mini-store/
├── app/
│   ├── about/page.js
│   ├── category/[name]/
│   │   ├── error.js
│   │   ├── loading.js
│   │   └── page.js
│   ├── products/
│   │   ├── [id]/
│   │   │   ├── error.js
│   │   │   ├── loading.js
│   │   │   ├── not-found.js
│   │   │   └── page.js
│   │   ├── error.js
│   │   ├── loading.js
│   │   └── page.js
│   ├── globals.css
│   ├── layout.js
│   ├── loading.js
│   ├── error.js
│   ├── not-found.js
│   └── page.js
├── components/
│   ├── Breadcrumbs.jsx
│   ├── ProductCard.jsx
│   ├── ProductGrid.jsx
│   ├── RouteError.jsx
│   ├── SectionHeading.jsx
│   ├── SiteFooter.jsx
│   └── SiteHeader.jsx
├── lib/
│   ├── store-api.js
│   └── store-utils.js
├── public/
├── tests/
│   ├── store-api.test.js
│   └── store-utils.test.js
├── docs/superpowers/plans/
├── .env.example
├── eslint.config.mjs
├── next.config.mjs
├── package.json
├── setup.ps1
└── README.md
```

## Verification report

See [`docs/verification-report.md`](docs/verification-report.md) for the assignment coverage, checks that passed, and the remaining local/Figma verification steps.

## API reference

- All products: `GET /products`
- Single product: `GET /products/{id}`
- All categories: `GET /products/categories`
- Products by category: `GET /products/category/{category}`

API responses are cached for five minutes by Next.js. The Home and Products pages fetch the catalogue; the product details route fetches one product using the route parameter.

## Assignment checklist

- [x] Shared Navbar and Footer in the root layout
- [x] Static Home and About routes
- [x] Dynamic product detail route using `params.id`
- [x] HTML `<img>` on cards and the details page
- [x] Internal navigation with `next/link`
- [x] Fetch API for product listing and individual products
- [x] Responsive layout
- [x] Loading UI
- [x] Invalid product handling
- [x] Route-level API error boundaries with retry actions
- [x] Category dynamic route (bonus)
- [x] 12 automated API and utility tests
- [ ] Production build after installing dependencies
- [ ] Pixel-level visual comparison against the live Figma frame
- [ ] Capture screenshots of Home and Product Details for submission

---

<p align="center">Built as a learning project. Product data is provided by Fake Store API.</p>
