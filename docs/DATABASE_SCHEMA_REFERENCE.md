# NewsFront — Database Schema Reference

## Primary Entities

### 1. Article (`ArticleType`)
- `id` (String, PK)
- `title` (String, required)
- `slug` (String, unique indexed)
- `deck` (String)
- `content` (HTML/Prose string)
- `summary` (String)
- `category` ('ai' | 'seo' | 'digital-marketing' | 'tech' | 'growth')
- `subcategory` (String)
- `tags` (Array of Strings)
- `heroImage` ({ url: String, alt: String, caption?: String })
- `author` (Author reference object)
- `status` ('draft' | 'pending_review' | 'approved' | 'scheduled' | 'published' | 'archived')
- `publishedAt` (ISO Date string)
- `updatedAt` (ISO Date string)
- `scheduledAt` (ISO Date string)
- `readingTimeMinutes` (Number)
- `stats` ({ views: Number, shares: Number, bookmarks: Number, ctrDelta?: String })
- `seo` ({ title: String, description: String, canonicalUrl?: String, keywords: String[] })
- `sources` (Array of { title: String, url: String, verified: Boolean })
- `faqs` (Array of { question: String, answer: String })

### 2. Author (`AuthorType`)
- `id`, `name`, `slug`, `title`, `avatar`, `bio`, `expertise`, `credentials`, `socialLinks`, `verified`

### 3. Trend (`TrendType`)
- `id`, `rank`, `topic`, `category`, `volumeDelta`, `momentum`, `lifecycle`, `firstDetected`, `sourceCount`

### 4. WebStory (`WebStoryType`)
- `id`, `title`, `slug`, `coverImage`, `category`, `publishedAt`, `pages` (Array of slides)

### 5. Ebook (`EbookType`)
- `id`, `title`, `slug`, `category`, `description`, `coverImage`, `pagesCount`, `fileSize`, `isGated`
