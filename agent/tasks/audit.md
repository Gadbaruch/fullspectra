# Audit — the site checks itself and improves its categorisation

Runs nightly. Follow `agent/LOOP.md` first. Fix what you find; push in small commits per kind of
fix (`audit: links (…)`, `audit: facts (…)`, `audit: taxonomy (…)`).

## Every night
1. **Health:** `npm run build`, `npm test`, `npm run check`. Fix anything broken on main (that
   comes first: a broken main blocks every other task). Fix build warnings too (stale
   differentiator `vs` lists, old `schema_version`: backfill per `docs/listing-schema.md`).
2. **Links:** `npm run linkcheck` → `reports/loop/broken-links.json` (only links that failed twice
   in a row, or now redirect to another site). For each: find the right official page on the
   developer's site and fix the link; if the product is gone, say so in the listing (note +
   History) and drop dead store links; if the developer itself is gone, `status: rejected` with
   the reason. Commit `agent/state/links.json` too.
3. **Re-verify facts** on the 15 listings with the oldest `last_checked` in
   `agent/state/verified.json` (`{slug: date}`; missing = never): developer page still matches
   price, platforms, formats, last update, price model, and for free/freemium tools that `url`
   still shows the free version (see the free-edition rule in LOOP.md). Fix differences, add a History line,
   record the date.
4. **Missing images:** give up to 10 listings that have no image one, per the image rule in
   LOOP.md (official sources first, third-party only when none shows the current product).
5. **Visitor flags:** handled by the separate "Fix Fullspectra flags" scheduled task (daily ~09:00,
   skill Step 8). Don't process flag emails here.

## Sundays: categorisation
6. Look at the tree with the content: shelves/sub-shelves with > 40 tools (split?), < 3 tools
   (merge or fold?), tools whose keywords and summary fit another shelf better (move), sample
   counts and top products in `data/taxonomy.json` that drift from real content, Feels that are
   unused, near-duplicates or missing (a sound several listings describe in `why` text but no
   Feel covers).
7. Apply the clear improvements directly (Gad: everything live). For each structural change:
   update `data/taxonomy.json` (descriptions, intros), move listings' `category`, add redirects in
   `astro.config.mjs` for every renamed/removed URL, re-check affected differentiators, and log
   one dated line in `DECISIONS.md` with the reasoning. Feels list changes also follow the
   "Changing the rules (protocol)" section of the skill. At most 3 structural changes a week, so
   the site doesn't churn; note further ideas in the log under **For Gad**.

## Report
`## <time> audit — build ok/fixed, L links fixed, F facts updated, T taxonomy changes`, then one
line per change.
