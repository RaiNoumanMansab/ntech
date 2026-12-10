CREATE SCHEMA IF NOT EXISTS soft_hill;
REVOKE ALL ON SCHEMA soft_hill FROM PUBLIC;

CREATE TABLE IF NOT EXISTS soft_hill.admin_users (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  username text NOT NULL UNIQUE,
  password_hash text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS soft_hill.admin_sessions (
  token_hash text PRIMARY KEY,
  admin_id bigint NOT NULL REFERENCES soft_hill.admin_users ON DELETE CASCADE,
  expires_at timestamptz NOT NULL
);

CREATE TABLE IF NOT EXISTS soft_hill.enquiries (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name text NOT NULL CHECK (length(name) BETWEEN 1 AND 100),
  email text NOT NULL CHECK (length(email) BETWEEN 3 AND 254),
  phone text NOT NULL CHECK (length(phone) BETWEEN 7 AND 50),
  message text NOT NULL CHECK (length(message) BETWEEN 1 AND 1500),
  status text NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'in_progress', 'closed')),
  request_id uuid UNIQUE,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS enquiries_status_created_idx
  ON soft_hill.enquiries (status, created_at DESC, id DESC);
