# Trendy Eats — Food Truck Website

Professional, mobile-first website for **Trendy Eats**, a Southern soul food truck.

## Stack

- **Next.js 16** (App Router) + TypeScript
- **Tailwind CSS 4**
- **Zustand** (cart with localStorage persistence)
- **Lucide React** (icons)
- Prepared for: **Supabase** (DB/auth), **Square** (payments), **Google Maps**

## Features (working now)

- Full multi-page site: Home, Menu, Order Online, Find Truck, Catering, About, Contact
- Brand identity (black / cream / gold / orange)
- Digital menu with categories, photos, prices, customizations
- Add to cart, quantity controls, tax estimate, checkout flow
- Guest checkout with order confirmation
- Location page with map embed + weekly schedule
- Catering inquiry form
- Contact form
- Admin dashboard (password-protected demo) — menu sold-out toggles, location editor, overview
- Mobile sticky “Order Now” button
- SEO metadata and keywords
- Responsive design

## Run locally

```bash
cd trendy-eats
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

**Admin:** `/admin` — demo password `trendyeats2026`

## Activate real services

### 1. Supabase (menu, orders, location, auth)

1. Create a project at [supabase.com](https://supabase.com).
2. Copy URL and keys into `.env.local` (see `.env.example`).
3. Create tables, e.g.:

```sql
-- menu_items, orders, order_items, truck_locations, catering_requests, profiles
```

4. Replace `src/lib/data.ts` static data with Supabase client queries.
5. Protect `/admin` with Supabase Auth + role claim.

### 2. Square Payments

1. Create a Square Developer account and application.
2. Use **Sandbox** credentials first.
3. Add `NEXT_PUBLIC_SQUARE_APPLICATION_ID`, `SQUARE_ACCESS_TOKEN`, and location ID to `.env.local`.
4. Install SDK: `npm install square`.
5. Create `src/app/api/orders/route.ts` that:
   - Creates a Square Payment with the token from the Web Payments SDK
   - Saves the order to Supabase
   - Never stores raw card numbers
6. On the checkout page, load the Square Web Payments SDK and exchange the card for a nonce before calling your API.

Until this is wired, checkout still completes as a **demo order** (sessionStorage + confirmation page). Cash pickup works as a real-world option.

### 3. Google Maps

The location page uses a standard embed (no API key required for basic display). For advanced Maps JavaScript API features, add `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY`.

### 4. Email

Connect Resend, SendGrid, or Supabase Edge Functions to send order confirmations and catering alerts.

## Deploy

Recommended: **Vercel**

```bash
npm i -g vercel
vercel
```

Add environment variables in the Vercel project settings. Point your domain to the deployment.

## Project structure

```
src/
  app/           # Pages (home, menu, order, checkout, location, …)
  components/    # Header, Footer, MenuCard, MobileOrderButton
  lib/           # data.ts (menu, locations), utils.ts
  store/         # cart.ts (Zustand)
```

## Customization

- Menu items, prices, images: edit `src/lib/data.ts` (or Supabase later)
- Brand colors: `src/app/globals.css`
- Logo: replace the “TE” badge in Header/Footer with an image
- Tax rate: `TAX_RATE` in `src/lib/data.ts`

## Security notes

- Demo admin password is **not** production-safe.
- Do not commit `.env.local` or real Square/Supabase secrets.
- All card handling must go through Square — never store PAN/CVV.
