# yard-stack Caseflow (Convex)

Local Convex backend for the four Caseflow surfaces: distributor, vendor, manufacturer, and store.

## Demo

1. `npx convex dev` — keeps `NEXT_PUBLIC_CONVEX_URL` in `.env.local` (do not commit).
2. `npm run dev` — Next.js app.
3. Open `/`, pick Vendor, place a checkout order, then confirm the same Caseflow order id on `/distributor/orders`, `/manufacturer/purchase-orders`, and `/store/account/orders`.

Seed is `createCaseflowSeed()` (Ghost Energy, LAVA, Seven Giants, Tuscan Cove, Next Wave Beverage). `ensureSeeded` is a no-op once those rows exist.
