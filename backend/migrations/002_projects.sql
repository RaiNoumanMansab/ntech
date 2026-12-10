CREATE TABLE IF NOT EXISTS soft_hill.projects (
  slug text PRIMARY KEY CHECK (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' AND length(slug) <= 80),
  title text NOT NULL CHECK (length(title) BETWEEN 1 AND 100),
  category text NOT NULL CHECK (length(category) BETWEEN 1 AND 80),
  summary text NOT NULL CHECK (length(summary) BETWEEN 1 AND 350),
  challenge text NOT NULL CHECK (length(challenge) BETWEEN 1 AND 2000),
  approach text NOT NULL CHECK (length(approach) BETWEEN 1 AND 2000),
  features text[] NOT NULL CHECK (cardinality(features) BETWEEN 1 AND 8),
  published boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
