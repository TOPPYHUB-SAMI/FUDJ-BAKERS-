# FUDJ Bakers website

Static site for [fudjbakers.com](https://fudjbakers.com), served by GitHub Pages from the `main` branch root. `CNAME` stays `fudjbakers.com`.

The storefront is a hash-routed shop for Lahore cakes, desserts and gifts. It keeps the existing catalog, Card Studio, Buy it for me, birthday planner, corporate gifting, restaurant wholesale, cart and checkout, and adds a gifting homepage, Gift Finder, gift-box builder, custom cake designer, abroad landing view, policy pages, Meta Pixel and SEO files.

## Files

- `index.html` — page shell, SEO tags and Meta Pixel.
- `css/app.css` — storefront styles.
- `js/shopify-checkout.js` — Shopify variant map and cart-permalink checkout.
- `js/catalogue-data.js` and `js/catalogue.js` — launch catalogue records and the draft activation gate.
- `js/app.js` — catalog, cart, checkout and interactive flows.
- `js/mug-studio.js` — Mug Photo Studio for camera capture, crop, enhance and subject print prep.
- `catalogue/` — exact Collection 01 CSVs, Collection 02 CSVs under `catalogue/collection-02/`, plus generated `catalogue.json`.
- `assets/concept/` — AI concept images for draft SKUs. These are not production photographs.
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
- Bakery, gift and service cards use the Layers-style studio shoot in `img/`. Keep `mug.jpg` as a front-facing white mug for the Photo Mug customizer.
- Local Flowers (`FL001`–`FL006`), Chocolate Gifts (`GF001`–`GF004`), New Baby (`NB001`–`NB004`), Everyday & Occasion Baskets (`BH001`–`BH004`) and Signature FUDJ Gifts (`SG001`–`SG004`) stay `DRAFT` with `quantity_available: 0` and `production_image: null`. They show as Concept Preview · Coming Soon, and Add to Cart stays hidden until `status === "ACTIVE"`, quantity is above 0, and a verified production photo exists. Concept images are badged Concept Preview and are not verified product photographs.
