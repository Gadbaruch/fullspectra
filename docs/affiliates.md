# Affiliate links

`data/affiliates.json` holds the programmes. Everything is **off** until a programme has an ID, and
an unfinished one changes nothing on the site. IDs aren't secret (they're visible in the links).

## Turning one on
1. Gad applies, accepts the terms and enters payout and tax details.
2. Check the terms: are our links allowed, and is there disclosure wording they require?
3. Copy the link format from the programme's own dashboard; never guess it:
   - it adds something to the address → `"params": { "<name>": "<your id>" }`
   - it goes through a network → `"deeplink": "https://…{url}…"` (`{url}` = the official link, encoded)
4. `npm test && npm run build`, click one link, and check the visit shows up in the dashboard.

## Rules
- Being an affiliate never changes order, ranking, Feels or what gets listed.
- Listings keep plain official links. Tracked ones are made at build time, only on the Visit
  developer, store, sale and Links buttons. The feeds, AI connector and schema.org data stay plain,
  and the link checker never clicks an affiliate link.
- Every tracked link carries a "paid link" tag inside it (`PaidTag.astro`: use it with every `outAttrs()`),
  and a note by the buttons names the shop; footer and privacy page say so too. All of it
  appears on its own when the first programme is on.
- Tracked links carry `rel="sponsored"`.

`npm run affiliates` shows what's on and how many paid listings each programme covers.

## Shop links (Plugin Boutique)
- `npm run stores` finds our paid tools in Plugin Boutique's public sitemap, opens each page and links it
  only when the maker and name match ours and it's for sale. It runs nightly in the deploy workflow, so new
  listings get their link by themselves. At most two pages a second, 100 a night; pages are re-checked every 14 days.
- Results live in `data/stores/plugin-boutique.json`, written by the script only. Listings aren't edited;
  a link added by hand to a listing's `stores` wins.
- **Never send people to a dearer shop:** the button is hidden when the shop asks clearly more than the
  best price we know (list price, or the developer's current sale), or when we have no price to compare.
  iPad app prices don't count. `src/lib/stores.ts`, `src/lib/shops.ts`.
- **`hold`** in that file leaves a maker out, with the reason. Waves is held: the shop sells at full list
  price while waves.com runs deals most of the year.
- Links the script finds stay out of the public feed, the AI connector and schema.org data.

## Plugin Boutique's terms (Beatport Group, read 29 Dec 2026)
- 15% of the price before tax, paid quarterly. Nothing counts before full approval, and it isn't paid later.
- Every link must be labelled on the same page, visible without scrolling or clicking, naming the relationship.
- Links are allowed on our own site and social pages. **Emails aren't mentioned:** links in
  sale emails stay plain (no ID) until they say yes in writing.
- No paid search or social ads without written permission, no buying through our own links, and our own
  banners need approval (plain text links are fine).
