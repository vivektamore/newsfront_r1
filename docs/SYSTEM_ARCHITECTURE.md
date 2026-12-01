# NewsFront — System Architecture Specification

## Overview
NewsFront is a production-grade, enterprise digital publishing and market intelligence platform designed for high-velocity editorial operations, automated source verification, Generative Engine Optimization (GEO), and multi-model AI content synthesis.

## High-Level Topology

```
+-----------------------------------------------------------------------------------+
|                                  NEWSFRONT ARCHITECTURE                           |
+-----------------------------------------------------------------------------------+
|                                                                                   |
|  [Clients: Browsers / RSS Ingestors / LLM Answer Engines (Perplexity, SGE, GPTBot)]|
|                                         |                                         |
|                                         v                                         |
|  [Global CDN & Edge Caching: Cloudflare / Fastly]                                 |
|                                         |                                         |
|                                         v                                         |
|  [Next.js 15 App Router Frontend (Server-Rendered Broadsheet + ISR + Streaming)]  |
|     - Public Editorial Portal (12 Screens)                                        |
|     - Admin CMS & Studio (17 Screens)                                             |
|                                         |                                         |
|                                         v                                         |
|  [Next.js Server API Routes & Server Actions]                                      |
|     - REST Endpoints (/api/articles, /api/ai/generate, /api/worker/run)           |
|     - Role-Based Access Control & Server Authorization                            |
|                                         |                                         |
|         +-------------------------------+-------------------------------+         |
|         |                               |                               |         |
|         v                               v                               v         |
|  [Database Layer]              [AI Synthesis Engine]          [Autonomous Worker] |
|  - MongoDB / Mongoose          - OpenAI GPT-4o                - Publishing Worker |
|  - Local File-Backed Store     - Anthropic Claude 3.5 Sonnet  - Queue & Cron Loop |
|    Synchronizer (.newsfront)   - Google Gemini Pro 2.5        - Asia/Kolkata Time |
|                                - W3C Research Telemetry                           |
|                                                                                   |
+-----------------------------------------------------------------------------------+
```

## Core Tenets
1. **Zero-Friction Broadsheet Design**: Modeled directly on the approved Google Stitch AI "High-Velocity Tech Editorial" system. Deep Navy (`#101B32`), Electric Cobalt (`#2563EB`), Sky Accent (`#38BDF8`), and crisp hairline borders (`#E2E8F0`).
2. **Generative Engine Optimization (GEO)**: Deterministic Schema.org (`NewsArticle`, `ItemList`, `Organization`, `Person`), conversational quotability anchors, and verified source citations.
3. **Resilient Data Persistence**: Dual-engine persistence supporting MongoDB Mongoose clusters with instant zero-configuration local fallback.
4. **Autonomous Publishing Queue**: Deterministic background scheduler engineered for the `Asia/Kolkata` timezone with idempotent retry logic.
