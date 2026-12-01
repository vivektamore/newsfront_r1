# NewsFront — Technical SEO & Indexing Architecture

## Core SEO Implementation
- **Dynamic Sitemap**: Automatically generated at `/sitemap.xml` via `src/app/sitemap.ts`. Includes all published canonical URLs with accurate `lastmod` timestamps, excluding drafts and private admin routes.
- **Robots Directives**: Located at `/robots.txt` via `src/app/robots.ts`. Protects `/admin/` and `/api/` while explicitly allowing search engine crawlers and AI answer engines (`GPTBot`, `PerplexityBot`).
- **RSS 2.0 Feed**: Generated dynamically at `/rss.xml` with full GUIDs, publication dates, and author attribution.
- **Structured Data (Schema.org)**:
  - `Organization` & `WebSite` graph on Root Layout.
  - `NewsArticle` & `Article` schema with author Wikidata cross-references on every investigation.
  - `ItemList` schema for ranked lists and topic clusters.
- **301 Redirect Engine**: Managed under `/admin/seo` to protect backlink equity and prevent 404 crawl waste.
