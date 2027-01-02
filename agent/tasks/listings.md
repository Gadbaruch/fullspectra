# Listings — research and publish new tools

Runs hourly through the day (18 runs); target 12 listings per run (~200 a day; Gad, 28 Dec 2026).
200 is a target, not a quota: never publish a thinner listing to reach it. Follow
`agent/LOOP.md` first.

## Steps
1. Take the highest-`score` `queued` items from `agent/queue.json` (oldest `added` breaks ties).
   Skip items with `status: claimed` (another session is researching them) unless `claimed_at` is
   more than 6 hours old; then treat them as `queued` again.
   Items with a `reason` are **held** (checked before, something blocked them): pass over them,
   except up to 2 per run whose reason is over 14 days old; re-check those and re-date the reason,
   or mark them `skipped` if nothing changed.
   Take 12, as two batches of 6 with one commit and one live check each; take fewer when they're big
   (DAWs, environments) and stop at the time budget.
   **Fewer than 12 workable items?** Fill the gap yourself from `reports/discovery/candidates.json`
   (most outlets / recent mentions first, not listed, not in the queue under any status), adding them
   to the queue in the scout's format, then carry on.
2. For each, run the full flow in the repo's `skills/music-tool-listing.md`: read that file, not
   any music-tool-listing skill loaded in the session, which may be an older version (duplicate check, facts from the
   developer's own site and official stores, reality check, classify into the deepest fitting
   shelf of `data/taxonomy.json`, Feels keywords, differentiators vs the shelf's current tools,
   demos, mentions, community, used-by only with a source, images per the image rules). Current
   `schema_version` from `docs/listing-schema.md`.
3. If an item turns out to be out of scope (not software, a single-host add-on, discontinued with
   no official page, cracked/leaked, no official link at all), mark it `skipped` with a one-line
   `reason` and move on. Already listed → `duplicate`.
4. When a new listing joins a shelf, re-check every existing peer's differentiators against it
   (skill: see `skills/music-tool-listing.md`): rewrite a claim where it no longer holds, set the
   peer's `peers_checked` to today, and add a History line to its notes file (`data/notes/<slug>.md`).
   The build warns "not checked against new shelf peers: <slug>" until that's done;
   clear all such warnings for this run's listings before pushing, in the same commit.
5. **Curated lists** (skill Step 6b): check every list in `data/lists/*.md` and add each new tool
   where it genuinely fits the list's premise and `how_picked` (one-line `why` from the listing's
   facts, no prices except "free", 8–14 picks per list, update stated counts such as "Four are
   free", set `updated`). Never create new lists. Same commit as the listings.
6. Update the queue (`status: listed`, `slug`), `npm run build`, then publish each
   batch in **one** commit: `listings: +N (<names>)`.

## Quality bar (a fast listing is still a careful listing)
- **Differentiators (schema v13+):** 2–4 `differentiators`, each one sentence (≤ 200 chars) on
  something concrete that sets the tool apart from its shelf peers (feature, workflow, platform,
  price model, sound), never a quality claim or praise word. No `vs` lists (v14): the check
  date is `peers_checked`, which defaults to `added`. The Summary covers only what it is, how it works and who it's for. The build
  fails on fewer than 2 differentiators or on praise words.
- Open pages with `npm run get -- <url> …`, never curl: it checks robots.txt first (skill Step 2).
- Every fact traceable to a page you read this run. Unknown → *Missing / to check*, not a guess.
- Prices: list prices only (`price_usd`, optional `price_eur`), never sale prices.
- If you're unsure between two shelves, pick the one a buyer would look in first and note the
  other in *Missing / to check*.
- If the build warns about the new listing, fix the warning before pushing.

## Report
`## <time> listings — +N published` and one line per listing: `Name — Category › Shelf — /tools/<slug>/ · added to: <list titles>`,
then skipped items with reasons.
