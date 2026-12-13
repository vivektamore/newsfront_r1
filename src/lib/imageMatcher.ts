import fs from 'fs';
import path from 'path';
import { PrimaryCategorySlug } from '@/lib/categories';

const STOP_WORDS = new Set([
  'the', 'a', 'an', 'and', 'or', 'but', 'for', 'from', 'with', 'into', 'over',
  'under', 'how', 'why', 'what', 'when', 'where', 'who', 'to', 'of', 'in', 'on',
  'at', 'by', 'is', 'are', 'was', 'were', 'be', 'being', 'been', 'this', 'that',
  'your', 'their', 'our', 'its', 'new', 'latest', 'guide', 'strategy', 'strategies',
  'analysis', 'inside', 'scramble', 'stop', 'going', 'report', '2025', '2026',
]);

const TOPIC_IMAGE_RULES: Array<{ keywords: string[]; url: string }> = [
  {
    keywords: ['agent', 'autonomous', 'robot', 'robotics', 'rogue', 'safety'],
    url: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80',
  },
  {
    keywords: ['openai', 'chatgpt', 'gpt', 'claude', 'gemini', 'llm', 'model', 'transformer'],
    url: 'https://images.unsplash.com/photo-1684369175833-4b445ad6bfb5?auto=format&fit=crop&w=1200&q=80',
  },
  {
    keywords: ['security', 'cyber', 'privacy', 'governance', 'ethics', 'compliance', 'breach'],
    url: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80',
  },
  {
    keywords: ['code', 'developer', 'programming', 'api', 'javascript', 'react', 'next', 'schema'],
    url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
  },
  {
    keywords: ['core update', 'google', 'serp', 'ranking', 'search', 'indexing', 'crawl', 'seo'],
    url: 'https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?auto=format&fit=crop&w=1200&q=80',
  },
  {
    keywords: ['speed', 'vitals', 'performance', 'latency', 'benchmark', 'server', 'cloud'],
    url: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80',
  },
  {
    keywords: ['analytics', 'data', 'telemetry', 'ga4', 'attribution', 'metrics', 'chart'],
    url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
  },
  {
    keywords: ['ads', 'ppc', 'paid', 'meta', 'advertising', 'campaign', 'roas', 'bidding'],
    url: 'https://images.unsplash.com/photo-1533750349088-cd871a92f312?auto=format&fit=crop&w=1200&q=80',
  },
  {
    keywords: ['email', 'newsletter', 'crm', 'retention', 'lifecycle'],
    url: 'https://images.unsplash.com/photo-1596526131083-e8c633c948d2?auto=format&fit=crop&w=1200&q=80',
  },
  {
    keywords: ['ecommerce', 'shop', 'retail', 'product', 'conversion', 'cro'],
    url: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=80',
  },
  {
    keywords: ['content', 'editorial', 'writing', 'publishing', 'journalism', 'media'],
    url: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=80',
  },
  {
    keywords: ['agency', 'agencies', 'marketing', 'consulting', 'growth', 'brand', 'strategy', 'business'],
    url: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80',
  },
];

const CATEGORY_FALLBACK_IMAGES: Record<PrimaryCategorySlug, string> = {
  ai: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1200&q=80',
  seo: 'https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?auto=format&fit=crop&w=1200&q=80',
  'digital-marketing': 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
};

function extractSearchKeywords(text: string): string {
  const words = text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 2 && !STOP_WORDS.has(w));
  return words.slice(0, 4).join(' ');
}

function matchCuratedTopicImage(topic: string, category: PrimaryCategorySlug): string | null {
  const lower = topic.toLowerCase();
  for (const rule of TOPIC_IMAGE_RULES) {
    if (rule.keywords.some((kw) => lower.includes(kw))) {
      return rule.url;
    }
  }
  return null;
}

async function tryGenerateOpenAiImage(topic: string): Promise<string | null> {
  const apiKey = process.env.OPENAI_API_KEY?.trim();
  if (!apiKey || process.env.AI_IMAGE_GENERATION !== 'true') return null;

  try {
    const res = await fetch('https://api.openai.com/v1/images/generations', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'dall-e-3',
        prompt: `Clean modern editorial photography or minimalist 3D illustration for a technology and digital marketing publication article titled: "${topic}". High contrast, professional lighting, no text or watermarks.`,
        size: '1792x1024',
        response_format: 'b64_json',
      }),
      signal: AbortSignal.timeout(25000),
    });
    if (!res.ok) return null;
    const data = await res.json();
    const b64 = data?.data?.[0]?.b64_json;
    if (!b64) return null;

    const uploadsDir = path.join(process.cwd(), 'public', 'uploads');
    if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true });
    const filename = `ai-hero-${Date.now()}.png`;
    fs.writeFileSync(path.join(uploadsDir, filename), Buffer.from(b64, 'base64'));
    return `/uploads/${filename}`;
  } catch {
    return null;
  }
}

async function trySearchWikimediaImage(query: string): Promise<string | null> {
  const cleanQuery = extractSearchKeywords(query);
  if (!cleanQuery) return null;

  try {
    const url = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(
      cleanQuery
    )}&gsrnamespace=6&gsrlimit=8&prop=imageinfo&iiprop=url|mime|size&iiurlwidth=1200&format=json&origin=*`;

    const res = await fetch(url, {
      headers: { 'User-Agent': 'UnleashSearchOptimization/2.0 (Editorial CMS)' },
      signal: AbortSignal.timeout(6000),
    });
    if (!res.ok) return null;

    const data = await res.json();
    const pages = Object.values(data?.query?.pages || {}) as Array<{
      imageinfo?: Array<{
        url?: string;
        thumburl?: string;
        mime?: string;
        width?: number;
        height?: number;
      }>;
    }>;

    for (const page of pages) {
      const info = page.imageinfo?.[0];
      if (!info) continue;
      const isRaster = info.mime === 'image/jpeg' || info.mime === 'image/png';
      const isLandscape = (info.width || 0) >= 900 && (info.width || 0) > (info.height || 0);
      if (isRaster && isLandscape && (info.thumburl || info.url)) {
        return info.thumburl || info.url || null;
      }
    }
    return null;
  } catch {
    return null;
  }
}

export async function resolveTopicFeatureImage(
  topic: string,
  category: PrimaryCategorySlug,
  imageSearchQuery?: string
): Promise<{ url: string; alt: string }> {
  const generatedUrl = await tryGenerateOpenAiImage(topic);
  if (generatedUrl) {
    return { url: generatedUrl, alt: `${topic} editorial hero illustration` };
  }

  const curatedUrl = matchCuratedTopicImage(`${topic} ${imageSearchQuery || ''}`, category);
  if (curatedUrl) {
    return { url: curatedUrl, alt: `${topic} editorial feature image` };
  }

  const wikiUrl = await trySearchWikimediaImage(imageSearchQuery || topic);
  if (wikiUrl) {
    return { url: wikiUrl, alt: `${topic} editorial feature image` };
  }

  return {
    url: CATEGORY_FALLBACK_IMAGES[category],
    alt: `${topic} editorial feature image`,
  };
}
