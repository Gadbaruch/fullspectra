-- Outbound click counts for /go/<slug>. Counts only; no personal data.
CREATE TABLE IF NOT EXISTS clicks (
  slug   TEXT NOT NULL,
  target TEXT NOT NULL,          -- 'dev' or a store id such as 'steam'
  day    TEXT NOT NULL,          -- YYYY-MM-DD, UTC
  count  INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (slug, target, day)
);
