CREATE TABLE IF NOT EXISTS contact_limits (
  key TEXT PRIMARY KEY,
  count INTEGER NOT NULL,
  expires_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS contact_limits_expiry ON contact_limits(expires_at);
CREATE TABLE IF NOT EXISTS contact_submissions (
  id TEXT PRIMARY KEY,
  fingerprint TEXT NOT NULL UNIQUE,
  status TEXT NOT NULL CHECK(status IN ('processing','accepted','partial','uncertain','rejected')),
  expires_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS contact_submissions_expiry ON contact_submissions(expires_at);
