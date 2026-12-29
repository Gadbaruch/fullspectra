# Stores — grow the discount checks on developers' own sites

Runs weekly. Follow `agent/LOOP.md` first. The nightly deploy workflow runs `npm run prices`,
which reads official stores into `data/prices/current.json`; the site shows a sale when a
store's current price is ≥ 5% under its own regular price and the reading is ≤ 3 days old (see
PLAN.md "Sale prices" and DECISIONS.md). This task **adds readers** so more tools are covered.
It never writes prices itself.

## Steps
1. Read `scripts/prices/fetch.ts`, `src/lib/prices.ts`, `data/prices/sources.json` and the
   existing tests to see how readers are built.
2. Pick the next developers: first those in `agent/state/sale-signals.json` (sales seen in the
   news), then the developers with the most listed paid tools that no reader covers yet.
3. For each, find how their **own** store sells (FastSpring, Paddle, Shopify `/products/<x>.js`,
   WooCommerce Store API, Gumroad, Lemon Squeezy, a JSON price in the page, structured data
   `Offer`/`price`), and whether robots.txt allows us. Official developer stores and official
   platform stores (App Store, Google Play, Steam) only; no retailers (Plugin Boutique, KVR, etc.
   wait for Gad's affiliate decision).
4. Add the reader: prefer a generic reader per store platform (one parser, many developers listed
   in `data/prices/sources.json`) over per-site code. One request per product page per night,
   real user agent, robots.txt checked, no headless browser unless the price only exists after
   scripts run. Must read the store's own regular price as well as the current price.
5. Tests: add a fixture-based test for each new parser (saved snippet of the store's markup in
   the test, not the whole page). `npm test` and `npm run prices -- --dry` must pass; check the
   dry-run readings against what the store page shows today.
6. Publish `stores: +N readers (…)`; one dated line in `DECISIONS.md` if a new store platform was
   added. Clear handled entries from `sale-signals.json`.
7. **Affiliate links:** run `npm run affiliates` and add its "Programmes" lines to the report. Never
   edit `data/affiliates.json`: Gad signs agreements and fills in IDs (`docs/affiliates.md`).

## Report
`## <time> stores — +N developers covered (X of Y paid listings now have a reader)`, plus any
store that couldn't be read and why.
