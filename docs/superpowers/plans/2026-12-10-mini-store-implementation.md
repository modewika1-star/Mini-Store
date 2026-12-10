# Mini Store implementation plan

## Goal and assumptions
Build the supplied Mini Store student assignment as a runnable Next.js App Router project. The assignment brief is the functional source of truth. The available design notes from the prior Figma review specify a 1440px desktop canvas, 64px page gutters, a three-column product grid, and a 560px square product-detail image. Figma's live design context and screenshot were unavailable during this implementation because the connected Figma tool was rate-limited; therefore, final pixel-level comparison remains an explicit follow-up.

## Architecture
- Next.js App Router with JavaScript and shared `app/layout.js`.
- Server-side Fetch API wrappers in `lib/store-api.js` for Fake Store API.
- Pure formatting/category helpers in `lib/store-utils.js`, covered by Node's built-in test runner.
- Reusable header, footer, breadcrumbs, product card, and product grid components.
- Standard `<img>` tags are used on product cards and details to satisfy the assignment's core requirement.

## Implementation tasks
1. Add the package manifest, environment example, Next.js configuration, and PowerShell setup scripts.
2. Add and test pure utility helpers for price formatting and category route matching.
3. Add Fake Store API fetch helpers with response validation and error handling.
4. Build the shared layout, navigation, footer, typography, and responsive page shell.
5. Build Home, Products, About, Product Details, and Category routes.
6. Add loading, not-found, and global error states.
7. Add README and verify unit tests, project structure, and archive integrity.

## Verification
- `npm test` runs deterministic helper tests without external network access.
- `npm run lint` and `npm run build` require dependencies to be installed.
- The live Fake Store API and visual parity against Figma must be checked from the user's machine because outbound package installation and the Figma screenshot tool were unavailable in this session.
