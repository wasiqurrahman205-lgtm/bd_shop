# ShopBD

A responsive React storefront for the Bangladesh market, built with Vite, Tailwind CSS, and original ShopBD branding.

## Run locally

```sh
npm install
npm run dev
```

Create a `.env` file from `.env.example` to enable Supabase email/password authentication and password reset. Without Supabase credentials, the shopping demo still works and stores its cart, wishlist, catalog edits, and orders in this browser.

## Integration notes

- The catalog currently uses sample products. Admin product and order changes are local to this browser.
- The checkout validates Bangladesh mobile numbers, calculates delivery and discounts, and records demo orders. bKash, Nagad, Rocket, and SSLCommerz are payment choices only; configure a payment provider before accepting real payments.
- Configure Supabase Auth and server-side authorization/data policies before using customer or admin features with real customer data. The included admin dashboard is a local demo, not a production security boundary.
