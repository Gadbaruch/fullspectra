# Flag relay

The ⚑ Flag a problem control on listings and the `/report/` page POST here. The worker files each
flag as an issue in the private repo `Gadbaruch/fullspectra-flags` (one open issue per listing and
reason; repeats and details become comments). The daily "Fix Fullspectra flags" Claude run reads
and closes those issues.

- Deploy: `npx wrangler deploy` from this folder (free Workers plan).
- Secret: `npx wrangler secret put GITHUB_TOKEN`: a fine-grained GitHub token with access to
  `Gadbaruch/fullspectra-flags` only, permission Issues: read and write.
- The site finds the relay through the `PUBLIC_FLAG_ENDPOINT` Actions variable (the worker URL).
  Without it, flags fall back to Web3Forms email.
