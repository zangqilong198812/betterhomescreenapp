CREATE TABLE IF NOT EXISTS wallpaper_studio (
  id INTEGER PRIMARY KEY CHECK(id=1),
  revision TEXT NOT NULL,
  baseline TEXT NOT NULL,
  draft TEXT NOT NULL,
  publishing_until INTEGER NOT NULL DEFAULT 0
);
