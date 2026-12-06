# Fullspectra

## Run it
```bash
npm install
npm run dev            # http://localhost:4321 (real listings + dev fixtures)
npm run build:prod     # production build: real listings only, fixtures excluded
node scripts/make-fixtures.mjs   # regenerate data/fixtures/
npm test               # unit tests
```
After editing files in `data/`, restart `npm run dev` (the dev server doesn't watch that folder).

### Run the built site with functions (search, /go, newsletter, suggest)
```bash
npm run build && npx wrangler d1 migrations apply fullspectra --local && npx wrangler pages dev dist
```

### Deploy (Cloudflare Pages, when ready)
1. `npx wrangler d1 create fullspectra`, paste the `database_id` into `wrangler.toml`.
2. `npx wrangler d1 migrations apply fullspectra --remote`
3. Connect the repo in Cloudflare Pages: build command `npm run build:prod`, output `dist`, bind D1 as `DB`.
4. Newsletter: add `BUTTONDOWN_API_KEY` as an encrypted Pages variable.
5. Read suggestions: `npx wrangler d1 execute fullspectra --remote --command "SELECT * FROM suggestions ORDER BY created_at DESC"`

Listings live in `data/listings/*.md` (schema: `docs/listing-schema.md`, validated by `src/content.config.ts`). The taxonomy is `data/taxonomy.json`.

---

# Handover package (original)

Everything Claude Code needs to build the Fullspectra MVP.

## How to start
1. Create an empty folder (or Git repo) and copy the contents of this package into it.
2. Open Claude Code in that folder. It reads `CLAUDE.md` automatically.
3. Say: **"Read CLAUDE.md and start Phase 0."**
4. Answer its questions, approve the plan, then go phase by phase.

## What's inside
| Path | What it is |
|---|---|
| `CLAUDE.md` | The build brief: phases, stack direction, hard rules. |
| `docs/product-brief.md` | Product, taxonomy, page structure, rules (source of truth). |
| `docs/design-spec.md` | Tokens, components, layouts, mobile behaviour. |
| `docs/listing-schema.md` | Listing format versions and backfill rules (v7). |
| `data/taxonomy.json` | Category tree with descriptions, intros, Feels per category. Counts and sample products are placeholders. |
| `data/listings/` | The two real approved listings (PatchWorld, Jambl). |
| `reference/mockup-main.dc.html` | Source of the approved interactive mockup (design-canvas format; read, don't run). |
| `skills/music-tool-listing.md` | The curation agent's process, for context. |

Live mockup: https://claude.ai/artifact/LcZ3qqYZYq8QczPGaRQ82t — share screenshots with Claude Code if it asks; it can't open that link itself.

## Before launch (not code)
- Domain + trademark check for Fullspectra.
- Disclosure lines on PatchWorld and Jambl.
- Master keyword list per category.
- Real seed listings across every category.
