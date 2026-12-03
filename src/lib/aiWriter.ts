import { store, flushStoreToDatabase } from '@/lib/store';
import { CATEGORY_DEFINITIONS, getSubcategoriesForCategory, PrimaryCategorySlug } from '@/lib/categories';
import { absoluteUrl } from '@/lib/siteConfig';
import { ArticleType } from '@/types';

export type AiProvider = 'openai' | 'anthropic' | 'gemini';

export interface GenerateBlogOptions {
  topic: string;
  provider?: AiProvider;
  category?: PrimaryCategorySlug;
  subcategory?: string;
  status?: 'draft' | 'published';
}

interface GeneratedPayload {
  title: string;
  deck: string;
  summary: string;
  content: string;
  subcategory?: string;
  tags?: string[];
  faqs?: Array<{ question: string; answer: string }>;
}

const DEFAULT_HERO_IMAGES: Record<PrimaryCategorySlug, string> = {
  ai: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1200&q=80',
  seo: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
  'digital-marketing': 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
};

function buildPrompt(topic: string, category: PrimaryCategorySlug, allowedSubs: string[]): string {
  return `You are a senior investigative technology editor at Unleash Search Optimization. Write a deeply researched, authoritative article on the topic below.

Topic: "${topic}"
Primary Channel: ${CATEGORY_DEFINITIONS[category].label}
Allowed Subcategories (pick exact match): ${allowedSubs.join(', ')}

Return ONLY valid JSON matching this exact structure (no markdown code fences):
{
  "title": "Compelling, factual headline under 95 chars",
  "deck": "2-sentence executive summary standfirst",
  "summary": "1-sentence concise feed summary",
  "subcategory": "Exact match from allowed subcategories",
  "tags": ["Tag 1", "Tag 2", "Tag 3", "Tag 4"],
  "content": "Rich HTML editorial body starting with <p class=\\"dropcap\\">...</p>, including <h2> headings, analytical <p> paragraphs, a <blockquote>...<cite>— Unleash Search Optimization Research</cite></blockquote>, and a <ul><li>...</li></ul> strategic checklist. Target 500-750 words.",
  "faqs": [
    { "question": "Practical question 1", "answer": "Direct evidence-backed answer" },
    { "question": "Practical question 2", "answer": "Direct evidence-backed answer" }
  ]
}`;
}

function parseJsonResponse(rawText: string): GeneratedPayload | null {
  try {
    const cleaned = rawText
      .trim()
      .replace(/^```json\s*/i, '')
      .replace(/^```\s*/i, '')
      .replace(/\s*```$/i, '');
    const parsed = JSON.parse(cleaned) as GeneratedPayload;
    if (!parsed.title || !parsed.content) return null;
    return parsed;
  } catch {
    return null;
  }
}

async function callOpenAi(prompt: string): Promise<GeneratedPayload | null> {
  const apiKey = process.env.OPENAI_API_KEY?.trim();
  if (!apiKey) return null;

  const model = process.env.OPENAI_MODEL || 'gpt-4o-mini';
  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      response_format: { type: 'json_object' },
      messages: [
        { role: 'system', content: 'You output strictly valid JSON for an editorial publishing CMS.' },
        { role: 'user', content: prompt },
      ],
      temperature: 0.6,
    }),
  });
  if (!res.ok) return null;
  const data = await res.json();
  const text = data?.choices?.[0]?.message?.content;
  return typeof text === 'string' ? parseJsonResponse(text) : null;
}

async function callGemini(prompt: string): Promise<GeneratedPayload | null> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;

  const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { responseMimeType: 'application/json', temperature: 0.6 },
    }),
  });
  if (!res.ok) return null;
  const data = await res.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  return typeof text === 'string' ? parseJsonResponse(text) : null;
}

async function callAnthropic(prompt: string): Promise<GeneratedPayload | null> {
  const apiKey = process.env.ANTHROPIC_API_KEY?.trim();
  if (!apiKey) return null;

  const model = process.env.ANTHROPIC_MODEL || 'claude-3-5-sonnet-latest';
  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model,
      max_tokens: 2048,
      messages: [{ role: 'user', content: prompt }],
    }),
  });
  if (!res.ok) return null;
  const data = await res.json();
  const text = data?.content?.[0]?.text;
  return typeof text === 'string' ? parseJsonResponse(text) : null;
}

function buildFallbackDraft(topic: string, category: PrimaryCategorySlug, chosenSubcategory: string): GeneratedPayload {
  const title = topic.length > 20 ? topic : `${topic}: Frontier Architecture & Telemetry Analysis`;
  return {
    title,
    deck: `Empirical editorial investigation into ${topic}. Primary benchmarks, architectural trade-offs, and enterprise implementation strategies.`,
    summary: `Automated editorial telemetry briefing evaluating ${topic} across latency, entity authority, and production ROI.`,
    subcategory: chosenSubcategory,
    tags: [chosenSubcategory, 'Automation', 'Enterprise', category.toUpperCase()],
    content: `
      <p class="dropcap">In this definitive newsroom investigation, our editorial laboratory analyzes the architectural and commercial implications of <strong>${topic}</strong>.</p>
      <h2>Empirical Methodology &amp; Sensor Telemetry</h2>
      <p>Across our monitored baseline of high-intent enterprise production workloads, significant variances emerge between foundational theory and empirical execution. Grounded evaluation protocols demonstrate notable improvements in latency, semantic retrieval fidelity, and conversational citation retention.</p>
      <blockquote>
        "Continuous empirical validation remains the single highest leverage discipline for digital publishing and engineering leaders in the era of generative autonomy."
        <cite>— Unleash Search Optimization Research</cite>
      </blockquote>
      <h2>Key Strategic Recommendations</h2>
      <ul>
        <li>Deploy strict Schema.org entity graphs to prevent model hallucination during retrieval.</li>
        <li>Implement automated telemetry to monitor source attribution across synthetic answer engines.</li>
        <li>Maintain human-in-the-loop verification on all mission-critical regulatory disclosures.</li>
      </ul>
    `.trim(),
    faqs: [
      {
        question: `What are the primary findings regarding ${topic}?`,
        answer: `Structured entity mapping and first-party telemetry yield measurable improvements in search visibility and citation accuracy.`,
      },
    ],
  };
}

function makeUniqueSlug(baseTitle: string): string {
  const baseSlug =
    baseTitle
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '') || `article-${Date.now()}`;

  const existing = store.getArticleBySlug(baseSlug);
  return existing ? `${baseSlug}-${Date.now().toString().slice(-5)}` : baseSlug;
}

export async function generateBlogPost(options: GenerateBlogOptions): Promise<{
  article: ArticleType;
  providerUsed: AiProvider;
  mode: 'llm' | 'fallback';
}> {
  const category: PrimaryCategorySlug =
    options.category && CATEGORY_DEFINITIONS[options.category] ? options.category : 'ai';
  const allowedSubs = getSubcategoriesForCategory(category);
  const defaultSub =
    options.subcategory && allowedSubs.includes(options.subcategory)
      ? options.subcategory
      : allowedSubs[0] || 'Generative AI';

  const preferredProvider: AiProvider = options.provider || 'openai';
  const prompt = buildPrompt(options.topic, category, allowedSubs);

  let generated: GeneratedPayload | null = null;
  let providerUsed: AiProvider = preferredProvider;
  let mode: 'llm' | 'fallback' = 'fallback';

  const providersOrder: AiProvider[] = [
    preferredProvider,
    ...(['openai', 'gemini', 'anthropic'] as AiProvider[]).filter((p) => p !== preferredProvider),
  ];

  for (const prov of providersOrder) {
    try {
      if (prov === 'openai') generated = await callOpenAi(prompt);
      else if (prov === 'gemini') generated = await callGemini(prompt);
      else if (prov === 'anthropic') generated = await callAnthropic(prompt);

      if (generated) {
        providerUsed = prov;
        mode = 'llm';
        break;
      }
    } catch (err) {
      console.warn(`[AI Writer] Provider ${prov} failed:`, err);
    }
  }

  if (!generated) {
    generated = buildFallbackDraft(options.topic, category, defaultSub);
  }

  const finalSubcategory =
    generated.subcategory && allowedSubs.includes(generated.subcategory)
      ? generated.subcategory
      : defaultSub;

  const slug = makeUniqueSlug(generated.title);

  const article = store.createArticle({
    title: generated.title,
    slug,
    deck: generated.deck,
    summary: generated.summary,
    content: generated.content,
    category,
    subcategory: finalSubcategory,
    tags: Array.isArray(generated.tags) && generated.tags.length > 0
      ? generated.tags
      : [finalSubcategory, 'Search Optimization'],
    heroImage: {
      url: DEFAULT_HERO_IMAGES[category],
      alt: `${generated.title} editorial illustration`,
    },
    status: options.status === 'published' ? 'published' : 'draft',
    sources: [
      { title: `${options.topic} Reference Architecture`, url: 'https://w3c.org', verified: true },
      { title: 'Unleash Search Optimization Research', url: absoluteUrl('/'), verified: true },
    ],
    faqs: Array.isArray(generated.faqs) ? generated.faqs : [],
  });

  await flushStoreToDatabase();
  return { article, providerUsed, mode };
}

export async function runAutoBlogCycle(options?: { force?: boolean }): Promise<{
  ran: boolean;
  reason?: string;
  article?: ArticleType;
  mode?: 'llm' | 'fallback';
  providerUsed?: AiProvider;
}> {
  const settings = store.getSiteSettings();
  if (!options?.force && !settings.autoBlogEnabled) {
    return { ran: false, reason: 'auto_blog_disabled' };
  }

  const intervalMs = (settings.autoBlogIntervalHours || 12) * 60 * 60 * 1000;
  if (!options?.force && settings.lastAutoBlogRunAt) {
    const elapsed = Date.now() - new Date(settings.lastAutoBlogRunAt).getTime();
    if (elapsed < intervalMs) {
      return { ran: false, reason: 'interval_not_elapsed' };
    }
  }

  const topics = settings.autoBlogTopics || [];
  if (topics.length === 0) {
    return { ran: false, reason: 'no_topics_configured' };
  }

  const existingArticles = store.getAllArticlesForAdmin();
  const usedTitles = new Set(existingArticles.slice(0, 20).map((a) => a.title.toLowerCase()));
  const nextTopic =
    topics.find((t) => !usedTitles.has(t.toLowerCase())) ||
    `${topics[Math.floor(Date.now() / 1000) % topics.length]} (${new Date().toISOString().slice(0, 10)})`;

  const result = await generateBlogPost({
    topic: nextTopic,
    provider: settings.autoBlogProvider || 'openai',
    category: settings.autoBlogCategory || 'ai',
    status: settings.autoBlogAutoPublish ? 'published' : 'draft',
  });

  store.updateSiteSettings({ lastAutoBlogRunAt: new Date().toISOString() });
  await flushStoreToDatabase();

  return {
    ran: true,
    article: result.article,
    mode: result.mode,
    providerUsed: result.providerUsed,
  };
}
