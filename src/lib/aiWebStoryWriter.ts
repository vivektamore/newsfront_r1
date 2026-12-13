import { store, flushStoreToDatabase } from '@/lib/store';
import { CATEGORY_DEFINITIONS, PrimaryCategorySlug } from '@/lib/categories';
import { fetchLiveTrendingTopics } from '@/lib/trendFetcher';
import { resolveTopicFeatureImage } from '@/lib/imageMatcher';
import { AiProvider } from '@/lib/aiWriter';
import { WebStoryPageType, WebStoryType } from '@/types';

export interface GenerateWebStoryOptions {
  topic: string;
  provider?: AiProvider;
  category?: PrimaryCategorySlug;
  slidesCount?: number;
  ctaLink?: string;
  summaryContext?: string;
}

interface GeneratedSlidePayload {
  badge: string;
  headline: string;
  subhead: string;
  imageSearchQuery?: string;
  ctaText?: string;
}

interface GeneratedWebStoryPayload {
  title: string;
  imageSearchQuery?: string;
  slides: GeneratedSlidePayload[];
}

function buildWebStoryPrompt(
  topic: string,
  category: PrimaryCategorySlug,
  slidesCount: number,
  summaryContext?: string
): string {
  const contextLine = summaryContext ? `\nReference Summary: ${summaryContext.slice(0, 500)}` : '';
  return `You are a visual AMP Web Story editor at Unleash Search Optimization.
Create an engaging ${slidesCount}-slide vertical 9:16 Web Story on the topic below.

Topic: "${topic}"
Channel: ${CATEGORY_DEFINITIONS[category].label}${contextLine}

Rules:
- Each slide headline must be punchy and scannable (under 65 characters).
- Each slide subhead must be concise (1-2 short sentences, under 160 characters).
- Do NOT invent fake statistics or fake quotes.
- Return ONLY valid JSON (no markdown code fences):
{
  "title": "Compelling Web Story title under 75 chars",
  "imageSearchQuery": "2-4 visual keywords for cover photo",
  "slides": [
    {
      "badge": "COVER / INSIGHT / STEP 1 / TAKEAWAY",
      "headline": "Short punchy slide headline",
      "subhead": "Clear 1-2 sentence explanation for mobile readers.",
      "imageSearchQuery": "2-4 visual keywords for this slide photo",
      "ctaText": "Optional short CTA on final slide (e.g. Read Full Guide)"
    }
  ]
}`;
}

function parseStoryJson(rawText: string): GeneratedWebStoryPayload | null {
  try {
    const cleaned = rawText
      .trim()
      .replace(/^```json\s*/i, '')
      .replace(/^```\s*/i, '')
      .replace(/\s*```$/i, '');
    const parsed = JSON.parse(cleaned) as GeneratedWebStoryPayload;
    if (!parsed.title || !Array.isArray(parsed.slides) || parsed.slides.length === 0) return null;
    return parsed;
  } catch {
    return null;
  }
}

async function callOpenAiStory(prompt: string): Promise<GeneratedWebStoryPayload | null> {
  const apiKey = process.env.OPENAI_API_KEY?.trim();
  if (!apiKey) return null;
  const model = process.env.OPENAI_MODEL || 'gpt-4o-mini';
  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
    body: JSON.stringify({
      model,
      response_format: { type: 'json_object' },
      messages: [
        { role: 'system', content: 'You output strictly valid JSON for AMP Web Stories.' },
        { role: 'user', content: prompt },
      ],
      max_tokens: 2000,
      temperature: 0.6,
    }),
  });
  if (!res.ok) return null;
  const data = await res.json();
  const text = data?.choices?.[0]?.message?.content;
  return typeof text === 'string' ? parseStoryJson(text) : null;
}

async function callGeminiStory(prompt: string): Promise<GeneratedWebStoryPayload | null> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;
  const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { responseMimeType: 'application/json', temperature: 0.6, maxOutputTokens: 2048 },
    }),
  });
  if (!res.ok) return null;
  const data = await res.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  return typeof text === 'string' ? parseStoryJson(text) : null;
}

async function callAnthropicStory(prompt: string): Promise<GeneratedWebStoryPayload | null> {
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
  return typeof text === 'string' ? parseStoryJson(text) : null;
}

function buildFallbackStory(
  topic: string,
  category: PrimaryCategorySlug,
  slidesCount: number
): GeneratedWebStoryPayload {
  const shortTitle = topic.length > 70 ? `${topic.slice(0, 67)}...` : topic;
  const templates: GeneratedSlidePayload[] = [
    {
      badge: 'COVER STORY',
      headline: shortTitle,
      subhead: `Key insights and strategic takeaways from Unleash Search Optimization on ${CATEGORY_DEFINITIONS[category].label}.`,
      imageSearchQuery: topic,
    },
    {
      badge: 'WHY IT MATTERS',
      headline: 'The Core Shift Happening Now',
      subhead: `Teams across ${CATEGORY_DEFINITIONS[category].label} are adapting workflows around ${shortTitle} for stronger visibility.`,
      imageSearchQuery: `${CATEGORY_DEFINITIONS[category].label} technology`,
    },
    {
      badge: 'ARCHITECTURE',
      headline: 'Structured Signals Win Discovery',
      subhead: 'Clean semantic HTML, verified sourcing, and fast mobile delivery directly improve indexing and user retention.',
      imageSearchQuery: 'data analytics dashboard screen',
    },
    {
      badge: 'EXECUTION',
      headline: 'Phased Implementation Beats Guesswork',
      subhead: 'Start with a baseline audit, pilot on priority pages, and enforce pre-publish quality checks.',
      imageSearchQuery: 'software engineering team strategy',
    },
    {
      badge: 'CHECKLIST',
      headline: '3 Immediate Action Steps',
      subhead: '1. Audit schema markup. 2. Verify primary sources. 3. Monitor Core Web Vitals & Search Console.',
      imageSearchQuery: 'digital marketing optimization',
    },
    {
      badge: 'DEEP DIVE',
      headline: 'Explore the Complete Briefing',
      subhead: 'Read our full analysis, comparison tables, and implementation roadmap on Unleash Search Optimization.',
      imageSearchQuery: topic,
      ctaText: 'Read Full Analysis',
    },
  ];

  return {
    title: shortTitle,
    imageSearchQuery: topic,
    slides: templates.slice(0, Math.max(3, Math.min(slidesCount, templates.length))),
  };
}

function makeUniqueStorySlug(baseTitle: string): string {
  const baseSlug =
    baseTitle
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '') || `story-${Date.now()}`;
  const existing = store.getWebStoryBySlug(baseSlug);
  return existing ? `${baseSlug}-${Date.now().toString().slice(-5)}` : baseSlug;
}

export async function generateAiWebStory(options: GenerateWebStoryOptions): Promise<{
  story: WebStoryType;
  providerUsed: AiProvider;
  mode: 'llm' | 'fallback';
}> {
  const category: PrimaryCategorySlug =
    options.category && CATEGORY_DEFINITIONS[options.category] ? options.category : 'ai';
  const slidesCount = Math.max(3, Math.min(options.slidesCount || 6, 8));
  const preferredProvider: AiProvider = options.provider || 'openai';
  const prompt = buildWebStoryPrompt(options.topic, category, slidesCount, options.summaryContext);

  let generated: GeneratedWebStoryPayload | null = null;
  let providerUsed: AiProvider = preferredProvider;
  let mode: 'llm' | 'fallback' = 'fallback';

  const providersOrder: AiProvider[] = [
    preferredProvider,
    ...(['openai', 'gemini', 'anthropic'] as AiProvider[]).filter((p) => p !== preferredProvider),
  ];

  for (const prov of providersOrder) {
    try {
      if (prov === 'openai') generated = await callOpenAiStory(prompt);
      else if (prov === 'gemini') generated = await callGeminiStory(prompt);
      else if (prov === 'anthropic') generated = await callAnthropicStory(prompt);

      if (generated) {
        providerUsed = prov;
        mode = 'llm';
        break;
      }
    } catch (err) {
      console.warn(`[AI WebStory] Provider ${prov} failed:`, err);
    }
  }

  if (!generated) {
    generated = buildFallbackStory(options.topic, category, slidesCount);
  }

  const coverResolved = await resolveTopicFeatureImage(
    generated.title || options.topic,
    category,
    generated.imageSearchQuery
  );

  const pages: WebStoryPageType[] = [];
  for (let i = 0; i < generated.slides.length; i++) {
    const s = generated.slides[i];
    const isLast = i === generated.slides.length - 1;
    const mediaResolved =
      i === 0
        ? coverResolved
        : await resolveTopicFeatureImage(s.headline || options.topic, category, s.imageSearchQuery || options.topic);

    pages.push({
      id: `p-${Date.now()}-${i + 1}`,
      type: 'image',
      mediaUrl: mediaResolved.url,
      headline: s.headline,
      subhead: s.subhead,
      badge: s.badge || `SLIDE ${i + 1}`,
      ctaText: isLast ? s.ctaText || 'Read Full Analysis' : undefined,
      ctaLink: isLast ? options.ctaLink || `/category/${category}` : undefined,
    });
  }

  const settings = store.getSiteSettings();
  const slug = makeUniqueStorySlug(generated.title);

  const story = store.createWebStory({
    title: generated.title,
    slug,
    coverImage: coverResolved.url,
    category: CATEGORY_DEFINITIONS[category].label,
    pages,
    ampConfig: {
      autoAdsEnabled: Boolean(settings.adsenseAutoAdsEnabled ?? true),
      adClient: (settings.adsenseClientId || process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID || '').trim() || undefined,
      adSlot: (settings.adsenseSlotId || process.env.NEXT_PUBLIC_ADSENSE_SLOT_ID || '').trim() || undefined,
      analyticsId: (settings.gaMeasurementId || process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || '').trim() || undefined,
      posterSquare: coverResolved.url,
      posterLandscape: coverResolved.url,
    },
  });

  await flushStoreToDatabase();
  return { story, providerUsed, mode };
}

export async function runAutoWebStoryCycle(options?: { force?: boolean }): Promise<{
  ran: boolean;
  reason?: string;
  story?: WebStoryType;
  mode?: 'llm' | 'fallback';
  providerUsed?: AiProvider;
}> {
  const settings = store.getSiteSettings();
  if (!options?.force && !settings.autoWebStoryEnabled) {
    return { ran: false, reason: 'auto_webstory_disabled' };
  }

  const intervalMs = (settings.autoWebStoryIntervalHours || 12) * 60 * 60 * 1000;
  if (!options?.force && settings.lastAutoWebStoryRunAt) {
    const elapsed = Date.now() - new Date(settings.lastAutoWebStoryRunAt).getTime();
    if (elapsed < intervalMs) {
      return { ran: false, reason: 'interval_not_elapsed' };
    }
  }

  const targetCategory: PrimaryCategorySlug = settings.autoWebStoryCategory || 'ai';
  const existingStories = store.getWebStories();
  const usedStoryTitles = new Set(existingStories.slice(0, 30).map((s) => s.title.toLowerCase()));

  let topic: string | undefined;
  let ctaLink = `/category/${targetCategory}`;
  let summaryContext: string | undefined;

  if (settings.autoWebStorySourceMode !== 'live_trends') {
    const articles = store.getArticles({ status: 'published', limit: 20 });
    const candidate = articles.find((a) => !usedStoryTitles.has(a.title.toLowerCase()));
    if (candidate) {
      topic = candidate.title;
      ctaLink = `/article/${candidate.slug}`;
      summaryContext = candidate.deck || candidate.summary;
    }
  }

  if (!topic) {
    try {
      const liveTrends = await fetchLiveTrendingTopics(targetCategory);
      const freshTrend = liveTrends.find((t) => !usedStoryTitles.has(t.title.toLowerCase()));
      if (freshTrend) {
        topic = freshTrend.title;
      }
    } catch (err) {
      console.warn('[AutoWebStory] Live trend fetch failed:', err);
    }
  }

  if (!topic) {
    const fallbackTopics = settings.autoBlogTopics || [];
    if (fallbackTopics.length > 0) {
      topic = fallbackTopics[Math.floor(Date.now() / 1000) % fallbackTopics.length];
    } else {
      return { ran: false, reason: 'no_topics_available' };
    }
  }

  const result = await generateAiWebStory({
    topic,
    provider: settings.autoWebStoryProvider || 'openai',
    category: targetCategory,
    slidesCount: settings.autoWebStorySlidesCount || 6,
    ctaLink,
    summaryContext,
  });

  store.updateSiteSettings({ lastAutoWebStoryRunAt: new Date().toISOString() });
  await flushStoreToDatabase();

  return {
    ran: true,
    story: result.story,
    mode: result.mode,
    providerUsed: result.providerUsed,
  };
}
