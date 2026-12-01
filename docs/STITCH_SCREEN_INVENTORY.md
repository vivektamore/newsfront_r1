# NewsFront — Stitch AI Screen Inventory & Implementation Matrix

> **Design Theme**: High-Velocity Tech Editorial  
> **Stitch Project ID**: `15744362364879403543` ("NewsFront Editorial Publication Homepage")  
> **Typography**: Display/Headlines: `Manrope`, Body/Labels: `Inter`, Monospace/Metrics: `Inter` / `JetBrains Mono`  
> **Color System**: Primary Accent `#2563EB`, Deep Navy Canvas `#101B32`, Sky Accent `#38BDF8`, Canvas `#F8FAFC`, Surface Cards `#FFFFFF`, Text Primary `#0F172A`, Text Muted `#64748B`, Hairline `#E2E8F0`, Trend Green `#10B981`, Breaking Red `#EF4444`.

---

## Screen Inventory Overview

| # | Screen Name | Classification | Route | Stitch Screen ID | Status |
|---|---|---|---|---|---|
| 01 | Digital Publishing Homepage | Public | `/` | `e05a9d233230472b80e229295dda89fb` | In Progress |
| 02 | AI & Technology Editorial Hub | Public | `/category/ai` | `8953a62e6837422ea9254de302555caa` | In Progress |
| 03 | SEO & Search Intelligence Hub | Public | `/category/seo` | `31adf535d2514f498a111147c1810883` | In Progress |
| 04 | Digital Marketing & Growth Hub | Public | `/category/digital-marketing` | `39e0292b6bd04b99bfd00a2f06c82898` | In Progress |
| 05 | Trending Now & Industry Intelligence Hub | Public | `/trending` | `69b9eca00af446508c7b264c10ea7d93` | In Progress |
| 06 | Editorial Investigation / Article Details | Public | `/article/[slug]` | `b47593a359aa42c787536cf7608fcaab` | In Progress |
| 07 | Web Stories: Visual Editorial Intelligence | Public | `/web-stories` | `6be2f3809df042bc87c38b9c960f3514` | In Progress |
| 08 | Resource Library: Reports, eBooks & Research | Public | `/ebooks` | `37fbe8deab0a4f0092fef61ea4d30098` | In Progress |
| 08B | Resource Detail & Gated Download | Public | `/ebooks/[slug]` | `bc16943232c74471a98bbfd29c533976` | In Progress |
| 09 | Author Profile & Credentials: Dr. Aris Thorne | Public | `/authors/[slug]` | `25ef84aeef834217be5c05d05e418d2a` | In Progress |
| 10 | Advanced Search & Entity Intelligence | Public | `/search` | `1776f15ab59841fda73b019edcac861d` | In Progress |
| 11 | Industry Tools & MarTech Directory | Public | `/tools` | `5dde1aed5cdc45dead6d715ca37d7360` | In Progress |
| 12 | Newsletters & Executive Subscriptions Hub | Public | `/newsletter` | `d6304a88e2a74c7d8e00bca37f988326` | In Progress |
| 13 | Super Admin Operations CMS Dashboard | Admin | `/admin` | `d8de367804394f3e8d2be76fea3f7487` | In Progress |
| 14 | Article Management & Editorial Workflow | Admin | `/admin/articles` | `078e42a129ac4be98f7cc0d125b7a4e9` | In Progress |
| 15 | Professional Article Editor & Newsroom | Admin | `/admin/articles/new`, `[id]/edit` | `b1f2bb0e949e4be08215711a7c58ae92` | In Progress |
| 16 | AI Intelligence Editorial Control Center | Admin | `/admin/ai` | `09291d3c65df482dae72e98922a246ee` | In Progress |
| 17 | Trend Intelligence Center & Opportunity Engine | Admin | `/admin/trends` | `99842b9860a7480e8264bd2e1ffae5f5` | In Progress |
| 18 | Web Stories Visual Studio & Narrative Builder | Admin | `/admin/web-stories` | `e98abc3d2ba145ee8b5beb4980c86b7e` | In Progress |
| 19 | eBook & Resource Management Studio | Admin | `/admin/ebooks` | `927481d6095c4daea56d93ad14fc82cc` | In Progress |
| 20 | Media Library & Digital Asset Studio | Admin | `/admin/media` | `ca08f48e13344f7683127e60ea4b181c` | In Progress |
| 21 | Author & Contributor Management Studio | Admin | `/admin/authors` | `3e2cd2d682784d148047680c8c66ec1b` | In Progress |
| 22 | SEO Control Center & Search Architecture | Admin | `/admin/seo` | `c0652cacd6ad4d9da26aa1c187235c88` | In Progress |
| 23 | Publishing Analytics & Performance Studio | Admin | `/admin/analytics` | `32bd46fddb274a588cf395aac8170bab` | In Progress |
| 24 | Website Builder & Navigation Studio | Admin | `/admin/website-builder` | `42940045f7ed409d9b64efe7cf75fe62` | In Progress |
| 25 | Newsletter & Audience Management Studio | Admin | `/admin/newsletter` | `1ffe3615405644479966dd50812add18` | In Progress |
| 26 | Editorial Calendar & Workflow Studio | Admin | `/admin/editorial-calendar` | `24d95b7b83274b8aa065e8ebfdb48b0e` | In Progress |
| 27 | Monetization & Ad Placements Studio | Admin | `/admin/monetization` | System Design Extension | In Progress |
| 28 | User Management, Roles & Security | Admin | `/admin/users`, `/admin/roles` | System Design Extension | In Progress |
| 29 | Global Settings & API Integrations | Admin | `/admin/settings`, `/admin/integrations` | System Design Extension | In Progress |
| 30 | AI Publishing Scheduler & Background Queue | Admin | `/admin/publishing-scheduler`, `/queue` | System Design Extension | In Progress |
| 31 | Backlinks & Digital PR CRM Studio | Admin | `/admin/backlinks` | System Design Extension | In Progress |

---

## Detailed Screen Specifications

### 01. Public Homepage (`/`)
- **Stitch Reference**: `projects/15744362364879403543/screens/e05a9d233230472b80e229295dda89fb`
- **Main Components**: Top Breaking News & Ticker Bar, Deep Navy Global Masthead, Mega-Menu Dropdowns, Trending Topics Ribbon, 8+4 Broadsheet Hero (Lead feature + Flagship Stack), Momentum Radar Bar, Real-Time Intelligence 4-column feed with category filter pills, AI Intelligence section (Dark slate theme), Category Showcases (SEO, Digital Marketing), Web Stories 9:16 carousel, Research & Reports teaser, High-conversion Newsletter card, Comprehensive Footer.
- **Data Requirements**: Published articles sorted by priority/featured, breaking ticker items, live financial/SERP sensor indicators, trending topic tags, author references.
- **API Dependencies**: `GET /api/articles?featured=true`, `GET /api/trends`, `GET /api/web-stories?limit=6`, `POST /api/newsletter/subscribe`.
- **Database Models**: `Article`, `Author`, `Category`, `Trend`, `NewsletterSubscriber`.

### 02. AI & Technology Hub (`/category/ai`)
- **Stitch Reference**: `projects/15744362364879403543/screens/8953a62e6837422ea9254de302555caa`
- **Main Components**: AI Hero spotlight banner, Subcategory navigation bar (Generative AI, LLMs, AI Agents, Tools, Automation, Ethics), Breaking AI news stream, Benchmark comparisons matrix, In-depth technical tutorials, AI Research papers breakdown, Newsletter capture block.
- **Data Requirements**: Articles categorized under `ai` and subcategories, AI model launch logs, benchmarks.
- **API Dependencies**: `GET /api/articles?category=ai&subcategory=...`, `GET /api/ai/benchmarks`.

### 03. SEO & Search Intelligence Hub (`/category/seo`)
- **Stitch Reference**: `projects/15744362364879403543/screens/31adf535d2514f498a111147c1810883`
- **Main Components**: Live SERP Volatility tracker widget, Google Core Algorithm timeline, Technical guides, Case studies, Schema optimization interactive playground, GEO/AEO optimization briefs.
- **Data Requirements**: Articles tagged `seo`, algorithm history records, SERP sensor scores.
- **API Dependencies**: `GET /api/articles?category=seo`, `GET /api/seo/algorithm-updates`.

### 04. Digital Marketing & Performance Growth Hub (`/category/digital-marketing`)
- **Stitch Reference**: `projects/15744362364879403543/screens/39e0292b6bd04b99bfd00a2f06c82898`
- **Main Components**: MarTech stack comparisons, Paid media strategies, CRO playbooks, Email marketing benchmarks, Ad creative split test analyses, Category sub-filters.
- **Data Requirements**: Articles tagged `digital-marketing`, performance case studies.

### 05. Trending Now (`/trending`)
- **Stitch Reference**: `projects/15744362364879403543/screens/69b9eca00af446508c7b264c10ea7d93`
- **Main Components**: Ranked momentum index (01 to 20), Search velocity delta metrics (`+88% vol`), Topic lifecycle stages (Emerging, Peak, Sustained, Fading), Associated articles, Editorial opportunity briefs.
- **Data Requirements**: `Trend` entity records with velocity, category, evidence URLs.

### 06. Article Details (`/article/[slug]`)
- **Stitch Reference**: `projects/15744362364879403543/screens/b47593a359aa42c787536cf7608fcaab`
- **Main Components**: Dynamic reading progress indicator bar, Breadcrumb hierarchy, Title & deck, Author byline badge with credential popover, Publication/Update timestamps, 16:9 Hero image with caption, Sticky Table of Contents, Rich editorial content with pull quotes, Data tables, Embedded infographics, FAQ accordion schema, Source references list, Author biography box, Next/Previous recommendation cards.
- **Data Requirements**: Full article document, Author profile, Category, Related articles, SEO structured data.

### 07. Web Stories Discovery (`/web-stories`)
- **Stitch Reference**: `projects/15744362364879403543/screens/6be2f3809df042bc87c38b9c960f3514`
- **Main Components**: Featured full-screen story banner, 9:16 vertical cards grid, Category selector, Interactive story player modal (auto-advance progress bars, keyboard arrow navigation, tap left/right, pause on hold, share, related article call-to-action).
- **Data Requirements**: `WebStory` records with pages, text layers, media assets.

### 08 & 08B. Resource Library & eBook Detail (`/ebooks`, `/ebooks/[slug]`)
- **Stitch References**: `37fbe8deab0a4f0092fef61ea4d30098` & `bc16943232c74471a98bbfd29c533976`
- **Main Components**: Resource catalog, Category filters, Search bar, Resource card with download counter & file size, Detailed preview page, Table of contents, Gated download form with lead capture and email delivery, Free vs. Executive whitepaper badges.

### 09. Author Profile (`/authors/[slug]`)
- **Stitch Reference**: `projects/15744362364879403543/screens/25ef84aeef834217be5c05d05e418d2a`
- **Main Components**: Verified author hero badge, Professional designation, Biography, Editorial credentials, Social verification links, Key publication metrics, Published articles list with sorting, Contributed research reports.

### 10. Advanced Search (`/search`)
- **Stitch Reference**: `projects/15744362364879403543/screens/1776f15ab59841fda73b019edcac861d`
- **Main Components**: Omni-search bar with instant suggestions, Faceted filters (Content type, Category, Date range, Reading time, Author), Tabbed results (All, Articles, Reports, Stories, Tools), Search highlight snippets, Pagination.

### 11. Tools & Resources Directory (`/tools`)
- **Stitch Reference**: `projects/15744362364879403543/screens/5dde1aed5cdc45dead6d715ca37d7360`
- **Main Components**: Filterable directory of vetted AI & MarTech tools, Category tags, Pricing badges (Free, Freemium, Enterprise), Editorial review score, Feature checklists, Direct external links with verified affiliate tracking attributes.

### 12. Newsletters & Subscriptions (`/newsletter`)
- **Stitch Reference**: `projects/15744362364879403543/screens/d6304a88e2a74c7d8e00bca37f988326`
- **Main Components**: 5 Flagship newsletter cards (AI Intelligence Weekly, SEO Briefing, Digital Marketing Daily, Executive Digest, Tech & Growth), Frequency selectors, Sample newsletter previews, Multi-preference subscription form with double opt-in consent.

---

## Admin Screens Specifications

### 13. Super Admin Operations CMS Dashboard (`/admin`)
- **Stitch Reference**: `projects/15744362364879403543/screens/d8de367804394f3e8d2be76fea3f7487`
- **Components**: Standard Left Admin Sidebar with active state indicators, Global Top Header with quick actions & user profile, 8 KPI metric cards (Total Articles, Published, Review Pending, Total Visitors, Page Views, Subscribers, Downloads, SERP Volatility), Traffic & Engagement Analytics Chart, Recent Editorial Activity list, System Health & Background Queue status.

### 14. Article Management (`/admin/articles`)
- **Stitch Reference**: `projects/15744362364879403543/screens/078e42a129ac4be98f7cc0d125b7a4e9`
- **Components**: Status tab filters (All, Published, Drafts, In Review, Scheduled, Archived), Bulk action toolbar, Data table with thumbnail, title, category, author, status badges, publication date, view counter, Quick action dropdowns (Edit, Preview, Duplicate, Schedule, Publish, Unpublish, Delete).

### 15. Article Editor (`/admin/articles/new`, `[id]/edit`)
- **Stitch Reference**: `projects/15744362364879403543/screens/b1f2bb0e949e4be08215711a7c58ae92`
- **Components**: Three-Panel Newsroom Studio:
  - *Left*: Article Structure Outline, Content Blocks Palette (Headings, Paragraphs, Images, Quotes, Tables, Callouts, FAQs, Code, CTAs).
  - *Center*: Document Editor canvas with autosave, word count, reading time calculator, revision history.
  - *Right*: SEO Settings (Title, Meta Description, Slug, Canonical, Schema, OG Image, Keyword checklist), Categorization, Author assignment, Publishing Controls (Draft, Submit for Review, Schedule Date/Time, Publish Now), AI Copilot (Generate Outline, Suggest Headlines, Fact Check, Internal Link Suggestions).

### 16. AI Intelligence Editorial Control Center (`/admin/ai`)
- **Stitch Reference**: `projects/15744362364879403543/screens/09291d3c65df482dae72e98922a246ee`
- **Components**: AI Pipeline Trigger (Topic Discovery -> Web Research -> Outline -> Generation -> Quality Audit), Provider Selector (OpenAI GPT-4o, Anthropic Claude 3.5 Sonnet, Google Gemini 2.5 Pro), Cost & Token usage telemetry, Generated draft reviews.

### 17. Trend Intelligence & Editorial Opportunity Engine (`/admin/trends`)
- **Stitch Reference**: `projects/15744362364879403543/screens/99842b9860a7480e8264bd2e1ffae5f5`
- **Components**: Trend Radar Discovery table, Real-time momentum charts, Source citations verify, One-click "Generate Article Brief from Trend", Assigned editor management.

### 18. Web Stories Visual Studio (`/admin/web-stories`)
- **Stitch Reference**: `projects/15744362364879403543/screens/e98abc3d2ba145ee8b5beb4980c86b7e`
- **Components**: 9:16 Canvas Editor, Page slides strip, Element layers (Text, Background Image/Video, Call-to-action button, Sticker), Real-time mobile preview, Publishing workflow.

### 19. eBook & Resource Studio (`/admin/ebooks`)
- **Stitch Reference**: `projects/15744362364879403543/screens/927481d6095c4daea56d93ad14fc82cc`
- **Components**: Resource management table, PDF & Cover uploader, Gated/Free access toggle, Download analytics and lead capture export.

### 20. Media Library & DAM (`/admin/media`)
- **Stitch Reference**: `projects/15744362364879403543/screens/ca08f48e13344f7683127e60ea4b181c`
- **Components**: Drag-and-drop file uploader, Grid/List view toggle, Metadata editor (Alt text, Caption, Copyright attribution), CDN URL copy, Image crop & dimension inspection.

### 21. Author & Contributor Management (`/admin/authors`)
- **Stitch Reference**: `projects/15744362364879403543/screens/3e2cd2d682784d148047680c8c66ec1b`
- **Components**: Author directory, Invite new contributor modal, Bio and expertise editor, Author performance metrics (Total Views, Articles, Engagement rate), Role permissions.

### 22. SEO Control Center (`/admin/seo`)
- **Stitch Reference**: `projects/15744362364879403543/screens/c0652cacd6ad4d9da26aa1c187235c88`
- **Components**: Global metadata manager, Dynamic XML Sitemap status & ping trigger, Robots.txt editor, 301 Redirect manager, Structured Data Validator (Schema.org), Google Search Console sync, Broken links monitor.

### 23. Publishing Analytics Studio (`/admin/analytics`)
- **Stitch Reference**: `projects/15744362364879403543/screens/32bd46fddb274a588cf395aac8170bab`
- **Components**: Audience traffic trends, Top-performing articles, Traffic source breakdown (Organic, Direct, Social, AI Referrals), Conversion tracking for newsletters and eBooks, CSV export.

### 24. Website Builder & Navigation Studio (`/admin/website-builder`)
- **Stitch Reference**: `projects/15744362364879403543/screens/42940045f7ed409d9b64efe7cf75fe62`
- **Components**: Homepage section layout manager (drag-and-drop reordering of Featured, Latest, AI Hub, SEO Hub, Web Stories, eBooks), Mega-Menu editor, Announcement bar manager, Footer link configuration.

### 25. Newsletter & Audience Studio (`/admin/newsletter`)
- **Stitch Reference**: `projects/15744362364879403543/screens/1ffe3615405644479966dd50812add18`
- **Components**: Subscriber list with filter by topic interests, Campaign composer, Automated weekly digest builder, Send history, Open/Click telemetry.

### 26. Editorial Calendar & Workflow Studio (`/admin/editorial-calendar`)
- **Stitch Reference**: `projects/15744362364879403543/screens/24d95b7b83274b8aa065e8ebfdb48b0e`
- **Components**: Calendar view (Month, Week, Day) and Kanban Board view (Idea -> Assigned -> In Review -> Approved -> Scheduled -> Published), Drag-and-drop scheduling, Writer workload indicator.

### 27 to 31. System Extensions (Monetization, Users/RBAC, Settings, Scheduler, Backlinks)
- Inherits exact Tailwind theme, table styles, modals, and forms defined in Stitch design system `designMd`.
