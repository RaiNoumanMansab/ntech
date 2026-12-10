ALTER TABLE soft_hill.site_content DROP CONSTRAINT site_content_section_check;
ALTER TABLE soft_hill.site_content ADD CONSTRAINT site_content_section_check
  CHECK (section IN ('services', 'blogs', 'contact', 'team'));

INSERT INTO soft_hill.site_content (section, content) VALUES ('team', '[
  {"slug":"nouman-mansab","title":"Nouman Mansab","linkedin":"https://www.linkedin.com/in/nouman-mansab-4a8a2225a","published":true},
  {"slug":"sobia-batool","title":"Sobia Batool","linkedin":"https://www.linkedin.com/in/sobia-batool-37395a346","published":true}
]'::jsonb);
