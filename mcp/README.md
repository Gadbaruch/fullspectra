# Fullspectra MCP server

Lets AI assistants (Claude, ChatGPT, Cursor and anything else that speaks the Model Context Protocol) query Fullspectra directly: "free alternatives to Serum", "granular synths for iPad under €30", "Strudel vs TidalCycles", "what's on sale in reverbs".

It's read-only and has no sign-in. It needs no database: it reads the public feed (`https://fullspectra.org/api/listings.json`, rebuilt nightly with prices) and keeps it in memory for an hour. There are no dependencies.

## Tools

| Tool | What it does |
|---|---|
| `search_tools` | Words + filters: Feels, category, `max_price` (sale price counts), currency, `free_only`, `runs_on`, `formats`, `level`, `on_sale_only`, `sort` |
| `get_tool` | Everything about one tool, by slug or name |
| `find_alternatives` | Same shelf first, then the rest of the category sharing a Feel; `cheaper_only`, `free_only`, `max_price`, `any_category` |
| `compare_tools` | 2–5 tools side by side (facts only, no winner) |
| `current_sales` | Official sales from the last 3 days, biggest discount first |
| `list_categories` | The category tree with counts and page links |
| `list_feels` | The Feels vocabulary with counts |

Every result carries the listing's `page` link, and the server tells assistants to cite it. Feels that aren't in the vocabulary aren't an error; they're searched as words, with a note.

## Files

- `src/tools.ts`: the tools, as pure functions over the feed (tested in `tests/mcp.test.ts`)
- `src/server.ts`: MCP / JSON-RPC handling and the cached feed loader
- `src/http.ts`: Streamable HTTP transport (stateless, JSON responses, CORS), `POST /mcp`
- `src/worker.ts`: Cloudflare Workers entry; `wrangler.toml` is its config
- `src/stdio.ts`: local stdio entry; `src/dev-http.ts`: local HTTP server for testing

## Use it locally

```bash
npm run mcp            # stdio
npm run mcp:http       # http://localhost:8787/mcp
```

Set `FULLSPECTRA_FEED=dist/api/listings.json` to use a local build instead of the live feed.

Claude Code: `claude mcp add fullspectra -- node /path/to/FullSpectra/mcp/src/stdio.ts`

Claude Desktop (`claude_desktop_config.json`):

```json
{ "mcpServers": { "fullspectra": { "command": "node", "args": ["/path/to/FullSpectra/mcp/src/stdio.ts"] } } }
```

Node 22.18 or newer is needed, because it runs the TypeScript directly.

Live: `https://fullspectra-mcp.jamscreen.workers.dev/mcp` (Cloudflare account "jamscreen"; redeploy with `cd mcp && npx wrangler deploy`).

## Official MCP Registry

Listed as `org.fullspectra/fullspectra` from `server.json`. The namespace is proved by HTTP: `public/.well-known/mcp-registry-auth` holds the public key; the private key is on Gad's Mac (`~/.config/fullspectra/mcp-registry-key.hex`, never commit it). To publish a new version, bump `version` in `server.json`, then:

```bash
cd mcp && mcp-publisher login http --domain fullspectra.org --private-key-file ~/.config/fullspectra/mcp-registry-key.hex && mcp-publisher publish
```

## Put it online (Cloudflare Workers, free tier: 100,000 requests a day)

1. Create a free Cloudflare account. This is Gad's to do.
2. `cd mcp && npx wrangler login && npx wrangler deploy`. Wrangler prints the URL, e.g. `https://fullspectra-mcp.<account>.workers.dev`.
3. Check it: `curl https://fullspectra-mcp.<account>.workers.dev/` shows the server info, and the MCP endpoint is `/mcp`.
4. In GitHub → repo Settings → Secrets and variables → Actions → Variables, add `PUBLIC_MCP_URL` = `https://…/mcp`. The next deploy lists it in `llms.txt`.
5. Optional: a nicer address (`mcp.fullspectra.org`) as a Workers custom domain or route, once the domain's DNS is on Cloudflare.

The code uses only standard `Request`/`Response`, so Deno Deploy, Vercel or Netlify functions work too if Cloudflare doesn't suit.

Then submit the URL to the places assistants look: the official MCP Registry, Claude's and ChatGPT's connector directories, and lists like mcp.so and Smithery.
