# Wanderglass & Koko Lane — v0.5
Open public/index.html for a standalone preview. To run the test checkout starter, install Node.js, run npm install, copy .env.example to .env, enter your Stripe test secret locally, create test prices in Stripe and enter their price IDs in catalog.json, then run npm start and visit http://localhost:3000. Never publish .env.

This starter intentionally rejects live keys. Prices are unconfirmed and the storefront still displays Price pending. Before launch, synchronize displayed prices with server catalog, implement transactional inventory reservations and verified Stripe webhooks, order records, shipping, taxes, policies and admin authentication. No live payments or order fulfillment are implemented. Stripe calls have not been tested with an account.
