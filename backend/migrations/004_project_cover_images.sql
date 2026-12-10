ALTER TABLE soft_hill.projects ADD COLUMN cover_image text;

UPDATE soft_hill.projects
SET cover_image = '/project-covers/' || slug || '.webp'
WHERE slug IN ('wuma-match', 'agiletech-studio');
