ALTER TABLE soft_hill.site_content DROP CONSTRAINT IF EXISTS site_content_section_check;

INSERT INTO soft_hill.site_content (section, content)
SELECT 'about', content FROM soft_hill.site_content WHERE section = 'team'
ON CONFLICT (section) DO UPDATE SET content = EXCLUDED.content, updated_at = now();

DELETE FROM soft_hill.site_content WHERE section = 'team';

ALTER TABLE soft_hill.site_content ADD CONSTRAINT site_content_section_check
  CHECK (section IN ('services', 'blogs', 'contact', 'about'));
