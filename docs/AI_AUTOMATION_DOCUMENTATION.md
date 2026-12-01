# NewsFront — AI Automation & Publishing Engine

## Architectural Pipeline

```
Topic Discovery (Trends / RSS)
       │
       ▼
Empirical Research & Telemetry Retrieval (W3C / Public Repositories)
       │
       ▼
Entity Sourcing & Verification Gate
       │
       ▼
Conversational Outline Generation
       │
       ▼
Article Longform Synthesis (OpenAI GPT-4o / Claude 3.5 Sonnet / Gemini Pro)
       │
       ▼
Deterministic Schema.org & SEO Metadata Injection
       │
       ▼
Human-in-the-Loop Review or Trusted Low-Risk Auto-Approval
       │
       ▼
Persistent Background Queue Scheduling (Asia/Kolkata Timezone)
       │
       ▼
Autonomous Worker Publication & Dynamic Sitemap / RSS Update
```

## Multi-Provider Abstraction
- **OpenAI**: Primary provider for structured analysis and rapid drafting.
- **Anthropic**: High-entropy longform investigative journalism and code analysis.
- **Google Gemini**: Search integration and multimodal ingestion.

## Quality & Fact-Checking Safeguards
- All statistics must link to verified external URLs.
- Hallucinated quotes and fabricated identities are strictly rejected at the schema level.
