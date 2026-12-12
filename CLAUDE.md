# Cam Dyer website — notes for Claude

Static site (no build step) hosted on Netlify, auto-deployed from this GitHub repo on every push to `main`.

- `index.html` — the whole page (HTML, CSS, JS). Only change it for layout/feature work.
- `config.js` — ALL routine updates go here: scores (`results`), Cam's per-game stats + box score links (`games`), senior points fallback, GoFundMe `raised`/`goal`, `milestones`, `quotes`, extra `photos`, `vlogs`, `youtubeChannelId`, `ads`, `adsense`, `sponsors`, social links.
- `photos/` — images (keep each file under ~20 MB). Give every new Brockport photo a date ("YYYY-MM-DD", 4th field in the PHOTOS list or `date:` in config `photos`): the Brockport section shows only the last month of dated photos, older ones sit behind a "More photos" button.
- Game IDs: g01 = first game of the 2026-27 schedule (Nov 14 at SUNY Delhi), numbered in schedule order.

Routine after-game update: add `results.gXX`, add `games.gXX` {pts, reb, ast, stl, blk, box}, update the schedule row in index.html to Final + score, AND refresh `season` totals in config.js from gobrockport.com/sports/mens-basketball/stats/2026-2027 (every season stat on the page is computed from `season`). Then update the static SEO copy (see below). Commit "Game XX: <opponent>", push once.
Always check config.js still parses (node --check config.js) before pushing.
Sponsors/ads on Cam's personal site are NIL activity — Derrick handles compliance with SUNY Brockport.

SEO/AEO: when career points, season averages or honors change, also update the static "About Cam Dyer" section + FAQ in index.html, the JSON-LD block in <head>, and llms.txt (and bump lastmod in sitemap.xml). Keep facts identical across all four.

VIDEOS (from Nov 29, 2026): new videos go on YouTube (@camdyer8) FIRST, then get embedded on the site by ID — never commit new .mp4 files (Netlify bandwidth/credits). Highlights → config `highlights` (adds "▶ Highlights" links on schedule rows); vlogs → `vlogs[].youtube`; reels → `reels[].youtube`. When the existing site-hosted mp4s get YouTube IDs, switch them to youtube and delete the mp4s.

SHOP / ORDERS (from Dec 12, 2026): merch items with `order: true` in config.js are ordered directly on the site (color + size + qty + contact), saved by the Netlify Function `netlify/functions/order.mjs` (/api/order) into Netlify Blobs store "hoodie-orders". Derrick's private tally page is /orders.html (reads /api/orders; passcode = Netlify env var ORDERS_PASSCODE). Payment handles live in config `pay` (cashapp/venmo/paypal/zelle). Allowed sizes/colors/price are ALSO hard-coded in netlify/functions/shared.mjs — change both together. Other merch is hidden with `hidden: true`.
