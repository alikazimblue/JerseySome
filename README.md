# Loom & Line Storefront

Production-ready Next.js App Router scaffold for a premium budget-friendly shirt ecommerce platform.

## Stack

- Next.js App Router
- Tailwind CSS
- Firebase Authentication
- Cloud Firestore
- Firebase Admin SDK Server Actions

## Setup

1. Install Node.js 20+.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and add Firebase credentials.
4. Run `npm run dev`.

## Firebase Hosting

The hosting site is configured as `jerseysome` for Firebase project `cloth-2fee2`.

After installing the Firebase CLI, deploy with:

```powershell
firebase deploy --only hosting
```

## Firestore Collections

- `users/{uid}`: profile, addresses, order IDs, creation timestamp.
- `products/{productId}`: pricing, category, fit, sizes, colors, SKU inventory, ratings, featured state.
- `orders/{orderId}`: user or guest identity, items, totals, status, shipping address, payment intent.
- `reviews/{reviewId}`: product/user links, verified purchaser data, review text, images, date.

The app includes public product/review reads, protected account and checkout routes, auth workflows, a slide-out cart, product filtering, PDP structured data, server actions, loading states, and error boundaries.
