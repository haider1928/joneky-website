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
