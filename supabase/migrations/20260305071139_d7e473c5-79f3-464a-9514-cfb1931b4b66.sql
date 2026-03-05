INSERT INTO content_sources (name, url, source_type, categories, is_active, scrape_frequency_hours)
VALUES 
  ('License Global', 'https://www.licenseglobal.com/rss.xml', 'rss', ARRAY['Licensing', 'Entertainment'], true, 12),
  ('TechCrunch IP', 'https://techcrunch.com/tag/intellectual-property/feed/', 'rss', ARRAY['Tech', 'IP News'], true, 12),
  ('WIPO Magazine', 'https://www.wipo.int/wipo_magazine/en/rss/index.xml', 'rss', ARRAY['IP Law', 'Global Policy'], true, 24),
  ('The Fashion Law', 'https://www.thefashionlaw.com/feed/', 'rss', ARRAY['Fashion', 'Trademarks'], true, 12),
  ('IPWatchdog', 'https://ipwatchdog.com/feed/', 'rss', ARRAY['Patents', 'IP Law'], true, 12),
  ('World Trademark Review', 'https://www.worldtrademarkreview.com/feed', 'rss', ARRAY['Trademarks', 'Brand Protection'], true, 24),
  ('Licensing International', 'https://licensinginternational.org/feed/', 'rss', ARRAY['Licensing', 'Industry News'], true, 12)
ON CONFLICT DO NOTHING;