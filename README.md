# Fullspectra

## Run it
```bash
npm install
npm run dev            # http://localhost:4321 (real listings + dev fixtures)
npm run preview        # serve the last build (search works here)
npm run build:prod     # production build: real listings only, fixtures excluded
node scripts/make-fixtures.mjs   # regenerate data/fixtures/
npm test               # unit tests
```
After editing files in `data/`, restart `npm run dev` (the dev server doesn't watch that folder).

### Forms (no server needed)
Copy `.env.example` to `.env` and fill in (details in `src/config.ts`):
- `PUBLIC_KIT_FORM_ID` — newsletter signups go to Kit.
- `PUBLIC_WEB3FORMS_KEY` — "Suggest a tool" submissions are emailed to you by Web3Forms.

### Deploy
It's a static site: any static host works. Build command `npm run build:prod`, output folder `dist`, Node 22, and the two `PUBLIC_*` values above as environment variables.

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
