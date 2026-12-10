<!-- Mini Store | Project README -->

<div align="center">

# 🛍️ Mini Store | Everyday Finds

[![Live Demo](https://img.shields.io/badge/Live_Demo-Open_Store-16a34a?style=for-the-badge&logo=vercel&logoColor=white)](https://mini-store-2-mjs.vercel.app/)
[![GitHub](https://img.shields.io/badge/GitHub-Source_Code-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/modewika1-star/Mini-Store)

### A little more joy in the everyday.

A clean, responsive storefront for discovering useful products, exploring categories, and viewing every item in detail.

<p dir="rtl"><strong>متجر إلكتروني بسيط ومتجاوب يتيح استكشاف المنتجات، تصفح الأقسام، وعرض تفاصيل كل منتج من خلال تجربة استخدام هادئة ومنظمة.</strong></p>

<br />

[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=20232A)](https://react.dev/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES_Modules-F7DF1E?style=for-the-badge&logo=javascript&logoColor=222)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![CSS](https://img.shields.io/badge/CSS-Custom_Styles-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![Vercel](https://img.shields.io/badge/Vercel-Production-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com/)

<br />

<img src="https://img.shields.io/badge/Status-Live-16a34a?style=flat-square" alt="Live status" />
<img src="https://img.shields.io/badge/API-Fake_Store_API-64748b?style=flat-square" alt="Fake Store API" />
<img src="https://img.shields.io/badge/Tests-Node.js_Test_Runner-339933?style=flat-square&logo=nodedotjs&logoColor=white" alt="Node.js tests" />

</div>

---

## 📑 Table of Contents

- [Overview](#-overview)
- [Live Application](#-live-application)
- [Features](#-features)
- [Application Routes](#-application-routes)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Data & API Integration](#-data--api-integration)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [Available Scripts](#-available-scripts)
- [Error Handling](#-error-handling)
- [Project Information](#-project-information)

## 🚀 Overview

Mini Store is a responsive product-discovery storefront built with **Next.js App Router** and the **Fake Store API**.

Visitors can explore featured products, browse the full catalogue, open a dedicated page for each product, and discover items through category pages. The application uses a shared header and footer, reusable product components, and server-side data fetching to keep the experience consistent across routes.

This project brings together the main concepts of the Mini Store assignment:

- Shared layouts and reusable React components.
- Static pages and dynamic routes.
- Internal navigation with `next/link`.
- Product data retrieval with the Fetch API.
- Dynamic product images and details.
- Responsive styling and loading/error states.

## 🌐 Live Application

| Service | Link | Description |
| --- | --- | --- |
| **Live Storefront** | [mini-store-2-mjs.vercel.app](https://mini-store-2-mjs.vercel.app/) | Production application |
| **GitHub Repository** | [modewika1-star/Mini-Store](https://github.com/modewika1-star/Mini-Store) | Source code |
| **Product API** | [fakestoreapi.com](https://fakestoreapi.com/) | Product and category data |
| **Vercel Project** | [Mini Store Dashboard](https://vercel.com/2-mjs/mini-store) | Deployment settings and logs |

## ✨ Features

### 🛍️ Product Discovery

- Browse a featured product selection on the home page.
- Explore the complete product catalogue.
- View product images, names, categories, and prices.
- Open a dedicated details page for each product.
- Browse products by category.

### 📦 Product Details

- View the full product image and description.
- See the product price and category.
- Check the customer rating when the API provides one.
- Navigate back to the full catalogue or browse related category items.

### 🧭 Navigation & User Experience

- Shared site header and footer across application pages.
- Reusable product cards, product grid, section headings, and breadcrumbs.
- Responsive layouts for desktop, tablet, and mobile.
- Loading placeholders while route data is being prepared.
- Friendly not-found pages for unavailable products and routes.
- Retry actions for recoverable API errors.
- Visible keyboard-focus styles and reduced-motion support.

### 🧱 Application Structure

- Next.js App Router with server components for data-driven pages.
- Centralized API functions in `lib/store-api.js`.
- Reusable formatting and category helpers in `lib/store-utils.js`.
- Unit tests using the built-in Node.js test runner.

## 🧭 Application Routes

| Route | Page | Description |
| --- | --- | --- |
| `/` | Home | Store introduction and featured products |
| `/products` | Products | Full catalogue and category navigation |
| `/about` | About | Store story and project values |
| `/products/[id]` | Product Details | Dynamic product information based on its ID |
| `/category/[name]` | Category | Products filtered by a selected category |
| Unknown route | Not Found | Custom 404 page |

## 🧰 Tech Stack

| Area | Technology | Purpose |
| --- | --- | --- |
| **Framework** | Next.js 16 | App Router, layouts, server rendering, and routing |
| **UI Library** | React 19 | Component-based interface |
| **Language** | JavaScript (ES Modules) | Application and data-handling logic |
| **Styling** | CSS | Responsive layout, design tokens, and interface styling |
| **Icons** | Lucide React | Interface iconography |
| **Data Source** | Fake Store API | Product catalogue and category data |
| **Testing** | Node.js Test Runner | API and utility unit tests |
| **Code Quality** | ESLint 9 | JavaScript and Next.js linting |
| **Deployment** | Vercel | Production hosting and GitHub deployments |

## 🗂️ Project Structure

The codebase is organized by route, reusable interface components, and shared data utilities.

```text
Mini-Store/
├── app/
│   ├── about/
│   │   └── page.js
│   ├── category/
│   │   └── [name]/
│   │       ├── error.js
│   │       ├── loading.js
│   │       └── page.js
│   ├── products/
│   │   ├── [id]/
│   │   │   ├── error.js
│   │   │   ├── loading.js
│   │   │   ├── not-found.js
│   │   │   └── page.js
│   │   ├── error.js
│   │   ├── loading.js
│   │   └── page.js
│   ├── error.js
│   ├── globals.css
│   ├── layout.js
│   ├── loading.js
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
│   ├── about-studio.svg
│   └── favicon.svg
├── tests/
│   ├── store-api.test.js
│   └── store-utils.test.js
├── .env.example
├── .gitignore
├── eslint.config.mjs
├── jsconfig.json
├── next.config.mjs
├── package.json
├── run.ps1
└── setup.ps1
```

## 🔌 Data & API Integration

Mini Store retrieves product information from the **Fake Store API**. API access is centralized in `lib/store-api.js`, keeping network requests separate from page components.

### API Endpoints

| Operation | Method | Endpoint |
| --- | --- | --- |
| Get all products | `GET` | `/products` |
| Get one product | `GET` | `/products/{id}` |
| Get all categories | `GET` | `/products/categories` |
| Get products by category | `GET` | `/products/category/{category}` |

### Request Flow

1. A page calls the relevant function from `lib/store-api.js`.
2. The API helper sends a Fetch request to the configured API base URL.
3. The response is checked before it is returned to the page.
4. Next.js revalidates cached API data every **5 minutes**.
5. Loading, not-found, and error UI handle the relevant page states.

## 💻 Getting Started

### Prerequisites

- Node.js **20.9 or newer**
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/modewika1-star/Mini-Store.git
cd Mini-Store
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root and add:

```env
STORE_API_URL=https://fakestoreapi.com
```

See [Environment Variables](#-environment-variables) for details.

### 4. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Windows PowerShell helper scripts

The repository also includes scripts for Windows users:

```powershell
# Install dependencies, prepare .env.local, and start the app
.\setup.ps1

# Start the app when dependencies are already installed
.\run.ps1
```

## 🔐 Environment Variables

| Variable | Required | Default | Description |
| --- | --- | --- | --- |
| `STORE_API_URL` | No | `https://fakestoreapi.com` | Base URL used by the product API client |

The variable is read by the server-side API helper. Keep local environment files such as `.env.local` out of version control.

## 🧪 Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create an optimized production build |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |
| `npm test` | Run the Node.js unit test suite |

### Run quality checks

```bash
npm test
npm run lint
npm run build
```

## 🛡️ Error Handling

- **API request failures:** Network errors and unsuccessful responses are converted into readable store API errors.
- **Unexpected API data:** Response shapes are checked before pages use the returned data.
- **Invalid product IDs:** Invalid or unavailable products lead to the product not-found page.
- **Route errors:** Route-level error boundaries provide retry actions and navigation back to the catalogue.
- **Loading states:** Loading UI is provided for the main and data-driven routes.

## 📌 Project Information

| | |
| --- | --- |
| **Project** | Mini Store |
| **Repository** | [modewika1-star/Mini-Store](https://github.com/modewika1-star/Mini-Store) |
| **Live Application** | [mini-store-2-mjs.vercel.app](https://mini-store-2-mjs.vercel.app/) |
| **Framework** | Next.js 16 |
| **Application Type** | Responsive product-discovery storefront |
| **Data Source** | Fake Store API |
| **Hosting** | Vercel |

---

<div align="center">

Created by **[7ijazi](https://7ijazi.vercel.app/)**

<sub>Mini Store · Good finds. Good days. Everyday.</sub>

</div>
