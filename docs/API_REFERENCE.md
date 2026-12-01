# NewsFront — REST API Reference

## Public Endpoints
- `GET /api/articles`: Retrieve published articles. Supports `?category=`, `?subcategory=`, `?q=`, `?limit=`.
- `GET /api/articles/:id`: Retrieve single article document by ID or slug.
- `POST /api/newsletter/subscribe`: Record double opt-in subscription with categories.

## Administrative & Automation Endpoints
- `POST /api/articles`: Create new draft or scheduled article.
- `PUT /api/articles`: Update existing article metadata, prose, or publishing status.
- `DELETE /api/articles/:id`: Delete article by ID.
- `POST /api/ai/generate`: Trigger AI research and drafting pipeline.
  - Body: `{ "topic": string, "provider": "openai" | "anthropic" | "gemini", "category": string }`
- `GET /api/worker/run`: Trigger manual background execution cycle of the publishing queue.
