# FUDJ Bakers website

Static site for [fudjbakers.com](https://fudjbakers.com), served by GitHub Pages from the `main` branch root. `CNAME` stays `fudjbakers.com`.

The storefront is a hash-routed shop for Lahore cakes, desserts and gifts. It keeps the existing catalog, Card Studio, Buy it for me, birthday planner, corporate gifting, restaurant wholesale, cart and checkout, and adds a gifting homepage, Gift Finder, gift-box builder, custom cake designer, abroad landing view, policy pages, Meta Pixel and SEO files.

## Files

- `index.html` — page shell, SEO tags and Meta Pixel.
- `css/app.css` — storefront styles.
- `js/shopify-checkout.js` — Shopify variant map and cart-permalink checkout.
- `js/app.js` — catalog, cart, checkout and interactive flows.
- `img/` — product photos as WebP files, plus the logo and mug JPGs.
- `favicon.ico` — site icon, generated from the FUDJ logo.
- `CNAME` — custom domain `fudjbakers.com`.
- `.nojekyll` — tells GitHub Pages to serve the files as-is.
- `robots.txt` and `sitemap.xml` — search metadata.
- `README.txt` — original notes from the website package.

No server, database, or build step is needed. The cart is kept in the visitor's own browser (`localStorage`).

## Store notes

- Catalog checkout redirects to the live FUDJ Bakers Shopify store. Buy-it-for-me requests with no catalog items stay on-site as a concierge confirmation.
- Customers can track with their FUDJ order number or ask for an update on WhatsApp.
- Customer review and unboxing stories are published only after a real delivery and with permission.
- WhatsApp help is optional. Shopping stays self-service.
- Product photos remain licensed stock or generated styling images until FUDJ’s own photos replace them. Keep `mug.jpg` as a front-facing white mug.
