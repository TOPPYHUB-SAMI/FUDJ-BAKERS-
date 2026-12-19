FUDJ Cakes & More - demo online store (website package)
=======================================================

WHAT THIS IS
A complete one-page online shop for FUDJ (Lahore): cakes, cheesecakes,
cookies, bread, balloons, greeting cards with a Card Studio, photo mugs,
chocolates and gift baskets, a delivery calendar, a birthday planner,
a "Buy it for me" service, cart, checkout and a shop-owner orders screen.

FILES
  index.html   The whole site: HTML, CSS and JavaScript in one file.
  img/         Product photos as WebP files, plus the logo and mug JPGs.
               index.html loads product photos as img/<name>.webp, so keep
               this folder next to index.html.
  README.txt   This note.

It is a static site. No server, database or build step is needed.
Upload index.html and the img folder to the web root (or any folder)
and open index.html. The cart is kept in the visitor's own browser
(localStorage).

PLACEHOLDERS TO REPLACE BEFORE GOING LIVE
  - Prices, delivery fees and times are dummy values. They are in the
    product list near the top of the <script> section of index.html.
  - Bank transfer details at checkout are fake ("Sample Bank Ltd").
    Search index.html for "Bank transfer details (demo)".
  - Orders are not saved on a server. At checkout the order is sent as
    a WhatsApp message to a PLACEHOLDER number. Change it in index.html:
      const WA='923034455341';
    and the footer text "WhatsApp +92 303 4455341".
  - The "Shop owner: orders" screen shows made-up sample orders and only
    sees orders placed in that same browser. Hide or remove it, or
    connect a real order system, before going live.
  - Remove the "Demo store" wording in the footer once real prices and
    details are in.
  - Product photos are placeholder images. Swap in FUDJ's own photos
    with the same file names in img/ (square WebP works best). Keep
    mug.jpg as a front-facing white mug, because customer photos are
    drawn on top of it.

NOTES FOR WHOEVER INSTALLS IT
  - Do not overwrite the current live site without a backup.
  - Lines that mention window.claude are optional hooks for the preview
    tool and do nothing on a normal website. They can stay or be removed.
