# FUDJ Bakers website

Static site for [fudjbakers.com](https://fudjbakers.com), served by GitHub Pages from the `main` branch root. `CNAME` stays `fudjbakers.com`.

This is a one-page shop: cakes, cheesecakes, cookies, bread, balloons, greeting cards with a Card Studio, photo mugs, chocolates, gift baskets, a delivery calendar, a birthday planner, a "Buy it for me" service, cart, checkout, and a shop-owner orders screen.

## Files

- `index.html` — the whole site: HTML, CSS, and JavaScript in one file.
- `img/` — photos and the logo as JPG files. `index.html` loads them as `img/<name>.jpg`, so keep this folder next to `index.html`.
- `favicon.ico` — site icon, generated from the FUDJ logo.
- `CNAME` — custom domain `fudjbakers.com`.
- `.nojekyll` — tells GitHub Pages to serve the files as-is.
- `README.txt` — original notes from the website package.

No server, database, or build step is needed. Upload `index.html` and `img/` to the web root and open the site. The cart is kept in the visitor's own browser (`localStorage`).

## Placeholders to replace before going live

- Prices, delivery fees, and times are dummy values. They are in the product list near the top of the `<script>` section of `index.html`.
- Bank transfer details at checkout are fake ("Sample Bank Ltd"). Search `index.html` for `Bank transfer details (demo)`.
- Orders are not saved on a server. At checkout the order is sent as a WhatsApp message to a placeholder number. Change it in `index.html`:
  `const WA='923034455341';`
  and the footer text `WhatsApp +92 303 4455341`.
- The "Shop owner: orders" screen shows made-up sample orders and only sees orders placed in that same browser. Hide or remove it, or connect a real order system, before going live.
- Remove the "Demo store" wording in the footer once real prices and details are in.
- Product photos are placeholder images. Swap in FUDJ's own photos with the same file names in `img/` (square or 4:3 works best). Keep `mug.jpg` as a front-facing white mug, because customer photos are drawn on top of it.
