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
5. **Fresh-eye review (critic):** pick 6 listings at random from those published in the last 7
   days, plus 2 random older ones (`shuf`; not from this run). Review each as a sceptical visitor
   who wants to choose a tool, **without reading its History or the research notes first**:
   - Check facts against the developer's own page (price and editions, platforms, formats,
     free-edition link, last update), every link and store, that images show this product's
     current interface, that each Feel fits the sound and isn't about quality, that differentiators
     are true against today's shelf, that the category is the deepest right one, and that "used by"
     has a source that says it.
   - Then ask what a visitor would still miss on this page: the question they'd come with that it
     doesn't answer.
   Fix every error (History line: `critic: <what>`). Append one JSON line per listing reviewed to
   `agent/state/critic.jsonl`:
   `{"date","slug","errors":[{"kind","what","fixed":true,"rule":"<step that should have caught it, or 'none'>"}],"gap":"<visitor question it doesn't answer, or ''>"}`
   (kinds as in `tasks/retro.md` §1; empty `errors` when clean). Retro reads this weekly, so be
   specific about `rule`.
6. **Visitor flags:** handled by the separate "Fix Fullspectra flags" scheduled task (daily ~09:00,
   skill Step 8). Don't process flag emails here.

## Sundays: categorisation
7. Look at the tree with the content: shelves/sub-shelves with > 40 tools (split?), < 3 tools
   (merge or fold?), tools whose keywords and summary fit another shelf better (move), sample
   counts and top products in `data/taxonomy.json` that drift from real content, Feels that are
   unused, near-duplicates or missing (a sound several listings describe in `why` text but no
   Feel covers).
8. Apply the clear improvements directly (Gad: everything live). For each structural change:
   update `data/taxonomy.json` (descriptions, intros), move listings' `category`, add redirects in
   `astro.config.mjs` for every renamed/removed URL, re-check affected differentiators, and log
   one dated line in `DECISIONS.md` with the reasoning. Feels list changes also follow the
   "Changing the rules (protocol)" section of the skill. At most 3 structural changes a week, so
   the site doesn't churn; note further ideas in the log under **For Gad**.

## Report
First `npm run usage -- --log`: it adds yesterday's visitors (Milan day) to today's log as its own
`## <time> visitors — …` section, counts only (the log is public). Commit it with the audit's report.
Don't run it in other tasks; it skips a day already logged.

`## <time> audit — build ok/fixed, L links fixed, F facts updated, C critic errors in 8 reviewed, T taxonomy changes`, then one
line per change.
