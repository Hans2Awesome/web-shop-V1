# WS Pricelist

Digital product pricelist built with Next.js 15, TypeScript, and Tailwind CSS. The site lists e-books, software licenses, or game vouchers with WhatsApp ordering.

## Project Status
- Theme tokens define a purple primary palette with a bright CTA accent.
- Environment variables trimmed to `DATABASE_URL` and `WA_NUMBER` (currently pointing to the provided remote database and WhatsApp number `6289520120043`).
- Products table schema, migrations, seeds, REST API endpoints, the interactive gallery UI (search/search-sort), the popularity ranking (`rate_popularity`), and the product detail page with metadata/OG tags are implemented per PRD steps 1-6.
- UI kini difokuskan pada katalog APK premium dengan kurasi satu kategori.

## Stack and Tooling
- Framework: Next.js 15 (App Router)
- Language: TypeScript
- Styling: Tailwind CSS v4 with custom design tokens
- Database: PostgreSQL via Drizzle ORM
- Runtime: Node.js 18+

## Getting Started
1. Install dependencies
   ```bash
   npm install
   ```
2. Copy the sample environment
   ```bash
   cp .env.example .env
   ```
   Update `DATABASE_URL` and `WA_NUMBER` if you are not using the provided staging credentials.
3. Boot PostgreSQL (Docker profile)
   ```bash
   npm run db:dev
   ```
   Or connect to your own PostgreSQL instance and adjust `DATABASE_URL`.
4. Apply schema and seed sample data
   ```bash
   npm run db:push
   npm run db:seed
   ```
5. Start the development server
   ```bash
   npm run dev
   ```
   Visit http://localhost:3000.

## Environment Variables
| Name | Description |
| --- | --- |
| `DATABASE_URL` | PostgreSQL connection string consumed by Drizzle and API routes. |
| `WA_NUMBER` | WhatsApp destination (international format, no `+`) for the order CTA. |

## Directory Layout
```
app/
  api/
    products/
      [id]/route.ts
      route.ts
  loading.tsx
  page.tsx
  layout.tsx
  globals.css
  products/
    [id]/
      loading.tsx
      not-found.tsx
      page.tsx
db/
  index.ts
  schema/
    products.ts
  seed.ts
components/
  catalogue-controls.tsx
  product-card.tsx
  product-price.tsx
  product-image-rotator.tsx
drizzle/
lib/
  format.ts
  images.ts
  repositories/
    products.ts
  validators/
    product.ts
  utils.ts
public/
  media/
    image/
      (cached product images)
  (other static assets)
PRD.md
```

## Frontend Overview
- Home page (`/`) streams product data on the server, then hydrates client controls for search plus a sort button group (Produk Populer, Nama, Harga).
- `CatalogueControls` syncs UI state with URL query params (debounced search, category pills, sort dropdown).
- `ProductCard` renders imagery, category tags, stock badges, pricing (with discount formatting), and the "Order Sekarang" WhatsApp deep link, now linking to the detail page.
- Product detail page (`/products/:id`) shows a double-image carousel (auto-rotating every 2.5s), full description, stock/status meta, price block, and WhatsApp CTA with dedicated metadata/open-graph tags.
- `app/loading.tsx` and `app/products/[id]/loading.tsx` provide skeletons while data loads.

## Image Handling
- Database columns `image_url1` and `image_url2` store primary/secondary remote assets (legacy `image_url` is treated as slot #1 when the new columns are empty).
- Remote images are downloaded on first access to `public/media/image/{productId}-{slot}.{ext}` (`ext` limited to `.jpg`/`.png`). Subsequent requests reuse the cached file; manual uploads can follow the same naming convention (e.g. `42-1.png`).
- When neither remote URL nor local file exists, the UI falls back to a neutral gradient placeholder.
- Override the destination folder by setting `MEDIA_DIR` if you do not want to use the default `public/media/image`.

## REST API
- `GET /api/products` – Paginated listing with `q`, `category`, `sort` (`price-asc`, `price-desc`, `name-asc`, `name-desc`), `page`, and `limit` query params. Returns `{ data, meta }`.
- `GET /api/products/:id` – Product detail lookup, returns `{ data }` or a 404 error payload.

All endpoints disable caching (`no-store`) and validate input via Zod. Errors follow `{ error, details? }`.

## Useful npm Scripts
- `npm run dev` – Start the Next.js development server.
- `npm run build` – Generate a production build.
- `npm start` – Serve the production build.
- `npm run db:generate` – Regenerate SQL migrations from the Drizzle schema.
- `npm run db:push` – Push schema changes to the configured database.
- `npm run db:seed` – Seed baseline products for local testing.
- `npm run db:dev` / `npm run db:dev-down` – Start/stop the Docker-backed dev database.
- `npm run db:up` / `npm run db:down` – Start/stop the production-profile Docker stack.

## Manual Verification Checklist
1. Ensure PostgreSQL is running and seeded with `npm run db:push && npm run db:seed`.
2. Visit `/` and confirm search + sort button interactions update the URL (`?q`, `?sort`) and results.
3. Click a product card to open `/products/:id`; verify metadata (browser tab) and WhatsApp CTA.
4. Test a non-existent ID (e.g. `/products/999999`) to confirm the graceful 404 screen.

---
Use this README together with `PRD.md` to guide subsequent milestones (deployment hardening, analytics, etc.).
