# JONEKEY store

Next.js (App Router, TypeScript), plain CSS in `app/globals.css`, Supabase, hosted on Cloudflare.

## Design rules (do not break)
- No gradients, glows, gradient text, emoji, badge pills or decorative icon cards.
- Do not redesign existing sections. Change where data comes from, not how it looks.
- Never invent numbers, reviews or press quotes. Counters show real database values.
- Prices are PKR.

## Data
- `lib/catalog.ts` holds the `Perfume` type and `getPerfumes()`. The database must return this shape.
- `lib/content.ts` holds all homepage text. It moves to the database so admin can edit it.

## Security
- Row Level Security on every table. Public can only read published products.
- Secret keys stay on the server. Prices and stock are computed on the server.

Work on one task at a time, on a branch, and open a pull request.

## Storefront (added in patch 2)
- Pages: `/`, `/shop`, `/perfumes/[slug]`. The bag lives in `components/Bag.tsx` (localStorage).
- Admin must control: perfumes, collections, the `elite` flag, card colours, homepage text and the featured list in `lib/content.ts`.
- Checkout is not built. Never trust bag prices from the browser; recompute them on the server.

## Collections (patch 4)
- Admin must control each collection's title, fallback colour and background image (upload to Supabase Storage).
- Each perfume has `audience`: "her", "him" or "unisex". "For her" and "For him" are built from it (`inCollection`).

## Product card (patch 5)
- `components/ProductCard.tsx` is the only product card. Use it everywhere.
- New perfume fields: `scene` (3:4 background with a plinth), `stand` (0 to 1, where the bottle sits), `ink`, `feel`, `lasts`. Admin must edit all of them and upload scene and cut-out to Storage. `color` is gone.
- All catalogue values are invented demo data. Replace with real data before publishing.

## Header and phone behaviour (patch 6)
- `components/Header.tsx` is the floating header. Its search filters the catalogue passed from the layout.
- `components/useSwipe.ts`: phones swipe the sliders (no arrows). Elite cases run a light sequence on phones.
