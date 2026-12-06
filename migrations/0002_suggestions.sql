-- Tool suggestions from the public "Suggest a tool" form. Feeds the curator queue.
CREATE TABLE IF NOT EXISTS suggestions (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  url        TEXT NOT NULL,
  note       TEXT,
  email      TEXT,                    -- optional, only to reply to the person
  created_at TEXT NOT NULL,
  status     TEXT NOT NULL DEFAULT 'new'  -- new · drafted · added · rejected
);
