ALTER TABLE soft_hill.projects
  ADD COLUMN IF NOT EXISTS website_url text,
  ADD COLUMN IF NOT EXISTS is_reference boolean NOT NULL DEFAULT false;
