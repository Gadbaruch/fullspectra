-- Sign-ups waiting for the click in the confirmation email. Only a hash of the link's token is kept.
-- Deleted once confirmed, or by the first morning run after 2 days.
CREATE TABLE IF NOT EXISTS pending (
  token_hash TEXT PRIMARY KEY,
  email TEXT NOT NULL,
  currency TEXT NOT NULL,
  slugs TEXT NOT NULL,     -- JSON array
  created INTEGER NOT NULL -- ms
);
CREATE INDEX IF NOT EXISTS pending_email ON pending (email);

-- Confirmed. Unsubscribing deletes the row; nothing else about the person is stored.
CREATE TABLE IF NOT EXISTS subs (
  id INTEGER PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  key TEXT NOT NULL UNIQUE, -- in the unsubscribe link
  currency TEXT NOT NULL,
  slugs TEXT NOT NULL,      -- JSON array: the tools they're watching
  seen TEXT NOT NULL,       -- JSON { slug: [lowest price told, last day on sale] }
  checked TEXT NOT NULL,    -- last day handled, YYYY-MM-DD
  confirmed INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS subs_checked ON subs (checked);
