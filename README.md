# Wanderglass & Koko Lane — v0.5
Open public/index.html for a standalone preview. To run the test checkout starter, install Node.js, run npm install, copy .env.example to .env, enter your Stripe test secret locally, create test prices in Stripe and enter their price IDs in catalog.json, then run npm start and visit http://localhost:3000. Never publish .env.

This starter intentionally rejects live keys. Prices are unconfirmed and the storefront still displays Price pending. Before launch, synchronize displayed prices with server catalog, implement transactional inventory reservations and verified Stripe webhooks, order records, shipping, taxes, policies and admin authentication. No live payments or order fulfillment are implemented. Stripe calls have not been tested with an account.

## Version 0.7 custom studio
Little Stories includes two demonstration collection builders with fixed hardware, SVG compositing, strand-only sample pricing, and shared local bag-based availability for ready-made recipes and custom selections. Ready-made demo recipes use strands 0, 1, 2. This is NOT production inventory: quantities are illustrative, local to a browser, and not decremented by paid orders. Custom checkout is deliberately blocked. Production requires actual strand images, SKU recipes, physical allocation, database transactions, expiring checkout reservations, verified Stripe webhooks and server-side pricing. Existing Stripe starter remains unchanged.

Version 0.8: separate hash-routed collection builder pages and illustrated strand selection cards. Demo inventory only.

Version 0.9: dedicated #bag page, quantity controls for each strand, click outside image dialog to dismiss. Demo inventory only; custom checkout remains disabled.

Version 0.10: centered clickable brand logos, removed upper-left Shop button, enlarged Koko Lane logo.

Version 0.11: sticky brand switch, logo header and navigation; scroll offsets follow header height.

Version 0.12: Left-aligned storefront tabs with active brand styling.

Version 0.13: brand tabs use cropped original logo wordmarks.

Version 0.14: product and bag quantity controls, grouped custom charms, shared demo strand limits. Wanderglass sample pieces limited to one; other ordinary Koko listings use a temporary cap of 99. Stripe test starter accepts repeated IDs; production stock validation pending.

## Version 0.15 — local management portal
Requires Node.js 22.13+ (built-in SQLite; no npm dependencies). Copy .env.example to .env and replace the administrator password. Run `npm start` from this folder. Open http://localhost:3000/admin and sign in as admin with that password. Storefront: http://localhost:3000/. Database is created under data/; back it up. Do not expose this local development server publicly. Use HTTPS and production authentication before deployment.

Manage existing product prices, costs and stock, and eight sample strand SKUs. Record manual test sales, including combined preset/custom orders; atomic SQLite transactions deduct shared loose strand stock. Cancellation restores stock once; shipped orders cannot be cancelled. Presets are made to order, not physically preassembled allocations. Sales reports reflect manual test orders only. Storefront reads stock from server when opened, but displayed pricing is still the v0.14 placeholder pricing. Online checkout is deliberately disabled until Stripe reservations, signed webhooks, taxes, shipping and price synchronization are implemented. No real payments are taken. Product creation, editable recipes, preassembled allocations, customer addresses and tracking are not yet implemented.

## Version 0.16 upgrade
Stop the old server. Back up the entire v15 folder. Extract v16 into a new folder, copy your existing `.env` and `data` folder from v15 (while stopped), then run `npm.cmd start`. Existing database records are retained; missing product metadata defaults to draft in the admin. Product creation, editing, single image upload, search and filters are available. Publishing is a stored status only; storefront synchronization and payments remain pending. Images are stored in the local database; limit 8 MB per upload. Do not expose this development server publicly.
