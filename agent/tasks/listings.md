# Listings — research and publish new tools

Runs hourly through the day (18 runs); target ~6 listings per run (~100 a day). Follow
`agent/LOOP.md` first.

## Steps
1. Take the highest-`score` `queued` items from `agent/queue.json` (oldest `added` breaks ties).
   Take 6; take fewer when they're big (DAWs, environments) and stop at the time budget.
2. For each, run the full flow in the repo's `skills/music-tool-listing.md`: read that file, not
   any music-tool-listing skill loaded in the session, which may be an older version (duplicate check, facts from the
   developer's own site and official stores, reality check, classify into the deepest fitting
   shelf of `data/taxonomy.json`, Feels keywords, differentiators vs the shelf's current tools,
   demos, mentions, community, used-by only with a source, images per the image rules). Current
   `schema_version` from `docs/listing-schema.md`.
3. If an item turns out to be out of scope (not software, a single-host add-on, discontinued with
   no official page, cracked/leaked, no official link at all), mark it `skipped` with a one-line
   `reason` and move on. Already listed → `duplicate`.
4. When a new listing changes a shelf, the other listings on that shelf get a build warning for
   differentiators not checked against it: re-check their claims against the newcomer and update
   their `vs` lists in the same commit (as the v13 backfill did).
5. Update the queue (`status: listed`, `slug`), `npm run build`, then publish all of this run's
   listings in **one** commit: `listings: +N (<names>)`.

## Quality bar (a fast listing is still a careful listing)
- **Differentiators (schema v13+):** 2–4 `differentiators`, each one sentence (≤ 200 chars) on
  something concrete that sets the tool apart from its shelf peers (feature, workflow, platform,
  price model, sound), never a quality claim or praise word; list the peer slugs it was checked
  against in `vs`. The Summary covers only what it is, how it works and who it's for. The build
  fails on fewer than 2 differentiators or on praise words.
- Every fact traceable to a page you read this run. Unknown → *Missing / to check*, not a guess.
- Prices: list prices only (`price_usd`, optional `price_eur`), never sale prices.
- If you're unsure between two shelves, pick the one a buyer would look in first and note the
  other in *Missing / to check*.
- If the build warns about the new listing, fix the warning before pushing.

## Report
`## <time> listings — +N published` and one line per listing: `Name — Category › Shelf — /tools/<slug>/`,
then skipped items with reasons.
