<div align="center">
  <h1>Mini Store</h1>
  <p><strong>A little more joy in the everyday.</strong></p>
  <p>A responsive product-discovery storefront built with Next.js and the Fake Store API.</p>
  <p>
    <a href="https://mini-store-2-mjs.vercel.app/">Live demo</a>
    ·
    <a href="https://github.com/modewika1-star/Mini-Store">Source code</a>
    ·
    <a href="https://fakestoreapi.com/">Fake Store API</a>
  </p>
</div>

---

## Overview

Mini Store is a small e-commerce-style storefront created as a Next.js learning project. Visitors can explore a product catalogue, open individual product pages, browse categories, and learn about the store through a shared site layout.

The project focuses on the core concepts in the assignment: App Router pages, static and dynamic routes, reusable components, the Fetch API, and internal navigation with `next/link`.

## Features

- **Product discovery:** Browse the complete catalogue and a featured selection on the home page.
- **Dynamic product details:** Open a dedicated page for each product, including its image, price, description, category, and rating when available.
- **Category browsing:** Explore products grouped by the categories returned by the API.
- **Shared layout:** Reusable site header, footer, page sections, breadcrumbs, product cards, and product grid.
- **Responsive interface:** Layouts adapt to desktop, tablet, and mobile screens.
- **Loading and error states:** Includes loading placeholders, not-found pages, and retry actions for failed requests.
- **Accessible interactions:** Semantic navigation, descriptive image text, and visible keyboard-focus styles.
- **Configurable API URL:** The data source is controlled through an environment variable.

## Pages and routes

| Page | Route | Route type |
|---|---|---|
| Home | `/` | Static |
| Products | `/products` | Static |
| About | `/about` | Static |
| Product details | `/products/[id]` | Dynamic |
| Product category | `/category/[name]` | Dynamic, bonus |

## Tech stack

| Technology | Purpose |
|---|---|
| Next.js 16 | App Router, routing, and server rendering |
| React 19 | UI composition |
| JavaScript (ES Modules) | Application logic |
| CSS | Responsive styling and design tokens |
| Lucide React | Interface icons |
| Fake Store API | Product and category data |
| Node.js test runner | Unit tests |

Product images intentionally use the standard HTML `<img>` element to satisfy the assignment requirements.

## Getting started

### Requirements

- Node.js **20.9 or newer**
- npm

### Windows PowerShell

The included setup script checks the Node.js version, creates `.env.local` from the example file when needed, installs dependencies, and starts the development server.

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
.\setup.ps1
```

To start the app later, with dependencies already installed:

```powershell
.\run.ps1
```

### Any platform

Install dependencies:

```bash
npm install
```

Create the local environment file:

```bash
# macOS / Linux
cp .env.example .env.local
```

On Windows PowerShell:

```powershell
Copy-Item .env.example .env.local
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

Set the following value in `.env.local`:

```env
STORE_API_URL=https://fakestoreapi.com
```

The application falls back to the same public API URL when this variable is not set. Do not commit `.env.local` or other files containing secrets.

## Available scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create an optimized production build |
| `npm run start` | Run the production server |
| `npm run lint` | Run ESLint |
| `npm test` | Run the unit test suite |

## Project structure

```text
Mini-Store/
├── app/
│   ├── about/
│   ├── category/[name]/
│   ├── products/
│   │   └── [id]/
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
├── .env.example
├── eslint.config.mjs
├── next.config.mjs
├── package.json
├── run.ps1
├── setup.ps1
└── README.md
```

## Data source

The application uses the [Fake Store API](https://fakestoreapi.com/) for catalogue information:

| Resource | Endpoint |
|---|---|
| All products | `GET /products` |
| One product | `GET /products/{id}` |
| Categories | `GET /products/categories` |
| Products by category | `GET /products/category/{category}` |

API requests are cached and revalidated by Next.js every five minutes.

## Quality checks

Run the checks locally before publishing:

```bash
npm test
npm run lint
npm run build
```

The unit tests cover API request handling, invalid product identifiers, missing products, unexpected API responses, network errors, price formatting, category slugs, and product ratings.

## Deployment

The project is configured for deployment on [Vercel](https://vercel.com/). Import this GitHub repository, keep the project root at `/`, use the detected Next.js framework settings, and add `STORE_API_URL` with the value shown above when configuring environment variables.

---

<div align="center">
  <p>Created by <a href="https://7ijazi.vercel.app/">7ijazi</a></p>
</div>
