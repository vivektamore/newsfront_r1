import { PrimaryCategorySlug } from '@/lib/categories';

export interface LiveTrendingTopic {
  title: string;
  sourceName: string;
  sourceUrl: string;
  publishedAt: string;
  category: PrimaryCategorySlug;
}

const CHANNEL_QUERIES: Record<PrimaryCategorySlug, string> = {
  ai: 'artificial intelligence OR generative AI OR LLM agents',
  seo: 'Google Search SEO algorithm update OR technical SEO',
  'digital-marketing': 'digital marketing PPC analytics CRO growth',
};

function decodeXmlEntities(str: string): string {
  return str
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .trim();
}

function extractTag(block: string, tag: string): string {
  const match = block.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, 'i'));
  return match ? decodeXmlEntities(match[1]) : '';
}

async function fetchGoogleNewsTrends(
  query: string,
  category: PrimaryCategorySlug
): Promise<LiveTrendingTopic[]> {
  const url = `https://news.google.com/rss/search?q=${encodeURIComponent(query)}&hl=en-US&gl=US&ceid=US:en`;
  const res = await fetch(url, {
    headers: { 'User-Agent': 'UnleashSearchBot/1.0' },
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) return [];

  const xml = await res.text();
  const items = xml.match(/<item>[\s\S]*?<\/item>/gi) || [];
  const results: LiveTrendingTopic[] = [];

  for (const item of items.slice(0, 8)) {
    const rawTitle = extractTag(item, 'title');
    const link = extractTag(item, 'link');
    const pubDate = extractTag(item, 'pubDate');
    const sourceName = extractTag(item, 'source') || 'Google News';

    // Google News titles often end with " - Publisher Name"
    const cleanTitle = rawTitle.replace(/\s+-\s+[^-]+$/, '').trim();
    if (!cleanTitle || !link) continue;

    results.push({
      title: cleanTitle,
      sourceName,
      sourceUrl: link,
      publishedAt: pubDate ? new Date(pubDate).toISOString() : new Date().toISOString(),
      category,
    });
  }

  return results;
}

async function fetchHackerNewsTrends(
  query: string,
  category: PrimaryCategorySlug
): Promise<LiveTrendingTopic[]> {
  const shortQuery = query.split(' OR ')[0] || query;
  const url = `https://hn.algolia.com/api/v1/search_by_date?tags=story&hitsPerPage=5&query=${encodeURIComponent(shortQuery)}`;
  const res = await fetch(url, {
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) return [];

  const data = await res.json();
  const hits = Array.isArray(data?.hits) ? data.hits : [];
  return hits
    .filter((h: any) => h?.title && (h?.url || h?.objectID))
    .map((h: any) => ({
      title: String(h.title).trim(),
      sourceName: 'Hacker News',
      sourceUrl: String(h.url || `https://news.ycombinator.com/item?id=${h.objectID}`),
      publishedAt: h.created_at || new Date().toISOString(),
      category,
    }));
}

export async function fetchLiveTrendingTopics(
  category: PrimaryCategorySlug = 'ai',
  customQuery?: string
): Promise<LiveTrendingTopic[]> {
  const query = customQuery?.trim() || CHANNEL_QUERIES[category] || CHANNEL_QUERIES.ai;

  const [newsResult, hnResult] = await Promise.allSettled([
    fetchGoogleNewsTrends(query, category),
    fetchHackerNewsTrends(query, category),
  ]);

  const combined: LiveTrendingTopic[] = [
    ...(newsResult.status === 'fulfilled' ? newsResult.value : []),
    ...(hnResult.status === 'fulfilled' ? hnResult.value : []),
  ];

  // Deduplicate by normalized title
  const seen = new Set<string>();
  const unique: LiveTrendingTopic[] = [];
  for (const item of combined) {
    const key = item.title.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
    if (key.length < 10 || seen.has(key)) continue;
    seen.add(key);
    unique.push(item);
  }

  return unique.slice(0, 12);
}
