-- Waitlist entries for the AI Compute Token pre-launch page.
-- Email is stored lowercase and is unique, so a repeat submit updates the same row.

CREATE TABLE IF NOT EXISTS waitlist_entries (
  id              BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  email           TEXT          NOT NULL,
  country         TEXT          NOT NULL,
  purchase_volume NUMERIC(20,2),
  source          TEXT          NOT NULL DEFAULT 'token-page',
  user_agent      TEXT,
  ip_hash         TEXT,
  created_at      TIMESTAMPTZ   NOT NULL DEFAULT now(),
  updated_at      TIMESTAMPTZ   NOT NULL DEFAULT now(),
  CONSTRAINT waitlist_entries_email_key UNIQUE (email),
  CONSTRAINT waitlist_entries_email_lower CHECK (email = lower(email)),
  CONSTRAINT waitlist_entries_volume_nonneg CHECK (purchase_volume IS NULL OR purchase_volume >= 0)
);

CREATE INDEX IF NOT EXISTS waitlist_entries_created_at_idx ON waitlist_entries (created_at);
