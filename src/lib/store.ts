import fs from 'fs';
import os from 'os';
import path from 'path';
import { initialArticles, initialAuthors, initialTrends, initialWebStories, initialEbooks, initialTools } from './initialData';
import { ArticleType, AuthorType, TrendType, WebStoryType, EbookType, ToolType } from '@/types';
import { isDatabaseConfigured, loadStateFromDatabase, saveStateToDatabase } from './db';

// Persistent file path for local state in development, with tmp fallback for read-only hosts
const DATA_FILE = path.join(process.cwd(), '.newsfront_db.json');
const TMP_DATA_FILE = path.join(os.tmpdir(), '.newsfront_db.json');
let useTmpFile = false;
let dbHydrated = false;

interface DatabaseSchema {
  articles: ArticleType[];
  authors: AuthorType[];
  trends: TrendType[];
  webStories: WebStoryType[];
  ebooks: EbookType[];
  tools: ToolType[];
  subscribers: Array<{ email: string; subscribedAt: string; categories: string[]; status: string }>;
  publishingQueue: Array<{
    id: string;
    articleId: string;
    scheduledFor: string;
    status: 'queued' | 'publishing' | 'published' | 'failed';
    retries: number;
    log: string;
  }>;
  backlinks: Array<{
    id: string;
    targetUrl: string;
    sourceDomain: string;
    anchorText: string;
    authorityScore: number;
    status: 'active' | 'lost' | 'opportunity';
    discoveredDate: string;
  }>;
  siteSettings: {
    siteName: string;
    tagline: string;
    announcement: string;
    breakingNews: string;
    serpSensorScore: number;
    aiAutoPublishingEnabled: boolean;
    defaultTimezone: string;
    activeAiProvider: string;
    autoBlogEnabled?: boolean;
    autoBlogProvider?: 'openai' | 'anthropic' | 'gemini';
    autoBlogIntervalHours?: number;
    autoBlogAutoPublish?: boolean;
    autoBlogCategory?: 'ai' | 'seo' | 'digital-marketing';
    autoBlogTopics?: string[];
    autoBlogUseLiveTrends?: boolean;
    lastAutoBlogRunAt?: string | null;
    autoWebStoryEnabled?: boolean;
    autoWebStoryProvider?: 'openai' | 'anthropic' | 'gemini';
    autoWebStoryIntervalHours?: number;
    autoWebStoryCategory?: 'ai' | 'seo' | 'digital-marketing';
    autoWebStorySlidesCount?: number;
    autoWebStorySourceMode?: 'latest_articles' | 'live_trends';
    lastAutoWebStoryRunAt?: string | null;
    articleRequirements?: {
      targetWords: string;
      tone: string;
      includeKeyTakeaways: boolean;
      includeComparisonTable: boolean;
      includeChecklist: boolean;
      includeFaqs: boolean;
      includeSources: boolean;
      customInstructions: string;
    };
    gaMeasurementId?: string;
    adsenseClientId?: string;
    adsenseSlotId?: string;
    adsenseAutoAdsEnabled?: boolean;
    googleSiteVerification?: string;
    bingSiteVerification?: string;
  };
}

const DEFAULT_AUTO_BLOG_TOPICS = [
  'Enterprise AI Agents & Multi-Model Orchestration Latency Benchmarks',
  'Generative Engine Optimization (GEO) & Answer Engine Citation Signals',
  'Technical SEO Architecture for JavaScript-Heavy Publishing Platforms',
  'Automated Creative Testing & Attribution Modeling in Paid Acquisition',
];

const DEFAULT_ARTICLE_REQUIREMENTS = {
  targetWords: '1500-2500',
  tone: 'Investigative & Technical',
  includeKeyTakeaways: true,
  includeComparisonTable: true,
  includeChecklist: true,
  includeFaqs: true,
  includeSources: true,
  customInstructions: 'Focus on actionable implementation details, clear headings, and verifiable facts.',
};

function withSettingsDefaults(settings: Partial<DatabaseSchema['siteSettings']> | undefined): DatabaseSchema['siteSettings'] {
  return {
    siteName: settings?.siteName || 'Unleash Search Optimization',
    tagline: settings?.tagline || 'Digital Intelligence, AI Research & Search Optimization',
    announcement:
      settings?.announcement ||
      'Real-time reporting on AI architectures, search systems, and digital growth.',
    breakingNews:
      settings?.breakingNews ||
      'Unleash Search Optimization Dispatch',
    serpSensorScore: typeof settings?.serpSensorScore === 'number' ? settings.serpSensorScore : 0,
    aiAutoPublishingEnabled: settings?.aiAutoPublishingEnabled ?? true,
    defaultTimezone: settings?.defaultTimezone || 'Asia/Kolkata',
    activeAiProvider: settings?.activeAiProvider || 'openai',
    autoBlogEnabled: settings?.autoBlogEnabled ?? process.env.AUTO_BLOG_ENABLED === 'true',
    autoBlogProvider: settings?.autoBlogProvider || 'openai',
    autoBlogIntervalHours: settings?.autoBlogIntervalHours || 12,
    autoBlogAutoPublish: settings?.autoBlogAutoPublish ?? false,
    autoBlogCategory: settings?.autoBlogCategory || 'ai',
    autoBlogTopics:
      Array.isArray(settings?.autoBlogTopics) && settings.autoBlogTopics.length > 0
        ? settings.autoBlogTopics
        : DEFAULT_AUTO_BLOG_TOPICS,
    autoBlogUseLiveTrends: settings?.autoBlogUseLiveTrends ?? true,
    lastAutoBlogRunAt: settings?.lastAutoBlogRunAt ?? null,
    autoWebStoryEnabled: settings?.autoWebStoryEnabled ?? false,
    autoWebStoryProvider: settings?.autoWebStoryProvider || 'openai',
    autoWebStoryIntervalHours: settings?.autoWebStoryIntervalHours || 12,
    autoWebStoryCategory: settings?.autoWebStoryCategory || 'ai',
    autoWebStorySlidesCount: settings?.autoWebStorySlidesCount || 6,
    autoWebStorySourceMode: settings?.autoWebStorySourceMode || 'latest_articles',
    lastAutoWebStoryRunAt: settings?.lastAutoWebStoryRunAt ?? null,
    articleRequirements: {
      ...DEFAULT_ARTICLE_REQUIREMENTS,
      ...(settings?.articleRequirements || {}),
    },
    gaMeasurementId: settings?.gaMeasurementId ?? (process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || ''),
    adsenseClientId: settings?.adsenseClientId ?? (process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID || ''),
    adsenseSlotId: settings?.adsenseSlotId ?? (process.env.NEXT_PUBLIC_ADSENSE_SLOT_ID || ''),
    adsenseAutoAdsEnabled: settings?.adsenseAutoAdsEnabled ?? true,
    googleSiteVerification: settings?.googleSiteVerification ?? (process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || ''),
    bingSiteVerification: settings?.bingSiteVerification ?? (process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION || ''),
  };
}

function loadDatabase(): DatabaseSchema {
  try {
    const activeFile = useTmpFile && fs.existsSync(TMP_DATA_FILE) ? TMP_DATA_FILE : DATA_FILE;
    if (fs.existsSync(activeFile)) {
      const content = fs.readFileSync(activeFile, 'utf-8');
      const parsed = JSON.parse(content) as DatabaseSchema;
      parsed.siteSettings = withSettingsDefaults(parsed.siteSettings);
      return parsed;
    }
    if (fs.existsSync(TMP_DATA_FILE)) {
      const content = fs.readFileSync(TMP_DATA_FILE, 'utf-8');
      const parsed = JSON.parse(content) as DatabaseSchema;
      parsed.siteSettings = withSettingsDefaults(parsed.siteSettings);
      return parsed;
    }
  } catch (err) {
    console.warn('Could not read existing database file, initializing defaults:', err);
  }

  const initialData: DatabaseSchema = {
    articles: initialArticles,
    authors: initialAuthors,
    trends: initialTrends,
    webStories: initialWebStories,
    ebooks: initialEbooks,
    tools: initialTools,
    subscribers: [],
    publishingQueue: [],
    backlinks: [],
    siteSettings: {
      siteName: 'Unleash Search Optimization',
      tagline: 'Digital Intelligence, AI Research & Search Optimization',
      announcement: 'Real-time reporting on AI architectures, search systems, and digital growth.',
      breakingNews: 'Unleash Search Optimization Dispatch',
      serpSensorScore: 0,
      aiAutoPublishingEnabled: true,
      defaultTimezone: 'Asia/Kolkata',
      activeAiProvider: 'openai',
      autoBlogEnabled: process.env.AUTO_BLOG_ENABLED === 'true',
      autoBlogProvider: 'openai',
      autoBlogIntervalHours: 12,
      autoBlogAutoPublish: false,
      autoBlogCategory: 'ai',
      autoBlogTopics: DEFAULT_AUTO_BLOG_TOPICS,
      lastAutoBlogRunAt: null,
      autoWebStoryEnabled: false,
      autoWebStoryProvider: 'openai',
      autoWebStoryIntervalHours: 12,
      autoWebStoryCategory: 'ai',
      autoWebStorySlidesCount: 6,
      autoWebStorySourceMode: 'latest_articles',
      lastAutoWebStoryRunAt: null,
    },
  };

  saveDatabase(initialData);
  return initialData;
}

function writeDiskDatabase(data: DatabaseSchema) {
  const serialized = JSON.stringify(data, null, 2);
  if (!useTmpFile) {
    try {
      fs.writeFileSync(DATA_FILE, serialized, 'utf-8');
      return;
    } catch {
      useTmpFile = true;
    }
  }
  try {
    fs.writeFileSync(TMP_DATA_FILE, serialized, 'utf-8');
  } catch (err) {
    console.error('Failed to save database file:', err);
  }
}

function saveDatabase(data: DatabaseSchema) {
  writeDiskDatabase(data);
  if (isDatabaseConfigured()) {
    void saveStateToDatabase(data);
  }
}

export async function hydrateStoreFromDatabase(): Promise<boolean> {
  if (dbHydrated || !isDatabaseConfigured()) return false;
  dbHydrated = true;
  const remoteState = await loadStateFromDatabase<DatabaseSchema>();
  if (remoteState && Array.isArray(remoteState.articles)) {
    remoteState.siteSettings = withSettingsDefaults(remoteState.siteSettings);
    db = remoteState;
    writeDiskDatabase(remoteState);
    console.log('[Store] Hydrated local cache from MySQL.');
    return true;
  }
  // Seed MySQL with initial local database on first boot
  await saveStateToDatabase(db);
  return false;
}

export async function flushStoreToDatabase(): Promise<void> {
  if (isDatabaseConfigured()) {
    await saveStateToDatabase(db);
  }
}

// Global in-memory cache synchronized with file
let db = loadDatabase();

export const store = {
  // Articles
  getArticles(filter?: { category?: string; subcategory?: string; status?: string; search?: string; limit?: number }) {
    db = loadDatabase();
    let result = [...db.articles];

    if (filter?.status === 'all') {
      // Return all statuses when explicitly requested
    } else if (filter?.status) {
      result = result.filter(a => a.status === filter.status);
    } else {
      // Default to published articles for public view unless explicitly queried
      result = result.filter(a => a.status === 'published');
    }

    if (filter?.category && filter.category !== 'all') {
      result = result.filter(a => a.category.toLowerCase() === filter.category?.toLowerCase());
    }

    if (filter?.subcategory) {
      result = result.filter(a => a.subcategory?.toLowerCase() === filter.subcategory?.toLowerCase());
    }

    if (filter?.search) {
      const q = filter.search.toLowerCase();
      result = result.filter(a =>
        a.title.toLowerCase().includes(q) ||
        a.deck.toLowerCase().includes(q) ||
        a.tags.some(t => t.toLowerCase().includes(q))
      );
    }

    if (filter?.limit) {
      result = result.slice(0, filter.limit);
    }

    return result;
  },

  getAllArticlesForAdmin() {
    db = loadDatabase();
    return db.articles;
  },

  getArticleBySlug(slug: string): ArticleType | undefined {
    db = loadDatabase();
    return db.articles.find(a => a.slug === slug);
  },

  getArticleById(id: string): ArticleType | undefined {
    db = loadDatabase();
    return db.articles.find(a => a.id === id);
  },

  createArticle(articleData: Partial<ArticleType>): ArticleType {
    db = loadDatabase();
    const id = articleData.id || `art-${Date.now()}`;
    const slug = articleData.slug || articleData.title?.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || `article-${Date.now()}`;

    // Resolve author
    let author = db.authors[0];
    const authorInput = articleData.author as any;
    if (authorInput) {
      if (typeof authorInput === 'string') {
        const found = db.authors.find(a => a.id === authorInput || a.slug === authorInput);
        if (found) author = found;
      } else if (authorInput.name) {
        author = authorInput;
      }
    }

    const isPublished = (articleData.status || 'draft') === 'published';

    const newArticle: ArticleType = {
      id,
      title: articleData.title || 'Untitled Article',
      slug,
      deck: articleData.deck || '',
      summary: articleData.summary || articleData.deck || '',
      content: articleData.content || '',
      category: (articleData.category as any) || 'ai',
      subcategory: articleData.subcategory || 'General',
      tags: Array.isArray(articleData.tags) ? articleData.tags : ['Technology'],
      heroImage: articleData.heroImage || {
        url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
        alt: articleData.title || 'Editorial article visual',
      },
      author,
      status: articleData.status || 'draft',
      publishedAt: isPublished ? (articleData.publishedAt || new Date().toISOString()) : '',
      updatedAt: new Date().toISOString(),
      readingTimeMinutes: articleData.readingTimeMinutes || Math.max(1, Math.ceil((articleData.content?.split(/\s+/).length || 200) / 200)),
      isFeatured: articleData.isFeatured || false,
      isBreaking: articleData.isBreaking || false,
      isTrending: articleData.isTrending || false,
      stats: {
        views: articleData.stats?.views || 1,
        shares: articleData.stats?.shares || 0,
        bookmarks: articleData.stats?.bookmarks || 0,
        ctrDelta: articleData.stats?.ctrDelta,
      },
      seo: articleData.seo || {
        title: articleData.title || '',
        description: articleData.summary || articleData.deck || '',
        keywords: Array.isArray(articleData.tags) ? articleData.tags : [],
      },
      sources: articleData.sources || [
        { title: 'NewsFront Verified Research Registry', url: 'https://newsfront.io', verified: true }
      ],
      faqs: articleData.faqs || [],
    };

    db.articles.unshift(newArticle);
    saveDatabase(db);
    return newArticle;
  },

  updateArticle(id: string, updates: Partial<ArticleType>): ArticleType | null {
    db = loadDatabase();
    const index = db.articles.findIndex(a => a.id === id);
    if (index === -1) return null;

    db.articles[index] = {
      ...db.articles[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    };

    saveDatabase(db);
    return db.articles[index];
  },

  deleteArticle(id: string): boolean {
    db = loadDatabase();
    const prevCount = db.articles.length;
    db.articles = db.articles.filter(a => a.id !== id);
    if (db.articles.length !== prevCount) {
      saveDatabase(db);
      return true;
    }
    return false;
  },

  // Authors
  getAuthors(): AuthorType[] {
    db = loadDatabase();
    return db.authors;
  },

  getAuthorBySlug(slug: string): AuthorType | undefined {
    db = loadDatabase();
    return db.authors.find(a => a.slug === slug);
  },

  // Trends
  getTrends(): TrendType[] {
    db = loadDatabase();
    return db.trends;
  },

  // Web Stories
  getWebStories(): WebStoryType[] {
    db = loadDatabase();
    return db.webStories;
  },

  getWebStoryById(id: string): WebStoryType | undefined {
    db = loadDatabase();
    return db.webStories.find(s => s.id === id);
  },

  getWebStoryBySlug(slug: string): WebStoryType | undefined {
    db = loadDatabase();
    return db.webStories.find(s => s.slug === slug);
  },

  createWebStory(storyData: Partial<WebStoryType>): WebStoryType {
    db = loadDatabase();
    const id = storyData.id || `story-${Date.now()}`;
    const slug = storyData.slug || storyData.title?.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || `story-${Date.now()}`;

    const newStory: WebStoryType = {
      id,
      title: storyData.title || 'Untitled Web Story',
      slug,
      coverImage: storyData.coverImage || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
      category: storyData.category || 'AI & Tech',
      publishedAt: storyData.publishedAt || new Date().toISOString(),
      author: storyData.author || {
        name: db.authors[0]?.name || 'Editorial Team',
        avatar: db.authors[0]?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      },
      pages: Array.isArray(storyData.pages) && storyData.pages.length > 0 ? storyData.pages : [
        {
          id: `p-${Date.now()}-1`,
          type: 'image',
          mediaUrl: storyData.coverImage || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
          headline: storyData.title || 'Breaking Industry Story',
          subhead: 'Live editorial narrative on NewsFront.',
          badge: 'EDITORIAL STORY',
          ctaText: 'Read Full Analysis',
          ctaLink: '/',
        }
      ],
      ampConfig: storyData.ampConfig,
    };

    db.webStories.unshift(newStory);
    saveDatabase(db);
    return newStory;
  },

  updateWebStory(id: string, updates: Partial<WebStoryType>): WebStoryType | null {
    db = loadDatabase();
    const index = db.webStories.findIndex(
      s => s.id === id || (updates.slug && s.slug === updates.slug)
    );
    if (index === -1) {
      if (updates.title) {
        return this.createWebStory({ ...updates, id });
      }
      return null;
    }

    db.webStories[index] = {
      ...db.webStories[index],
      ...updates,
    };

    saveDatabase(db);
    return db.webStories[index];
  },

  deleteWebStory(id: string): boolean {
    db = loadDatabase();
    const prevCount = db.webStories.length;
    db.webStories = db.webStories.filter(s => s.id !== id);
    if (db.webStories.length !== prevCount) {
      saveDatabase(db);
      return true;
    }
    return false;
  },

  // eBooks
  getEbooks(): EbookType[] {
    db = loadDatabase();
    return db.ebooks;
  },

  getEbookBySlug(slug: string): EbookType | undefined {
    db = loadDatabase();
    return db.ebooks.find(e => e.slug === slug);
  },

  // Tools
  getTools(): ToolType[] {
    db = loadDatabase();
    return db.tools;
  },

  // Newsletter
  addSubscriber(email: string, categories: string[] = ['ai', 'seo', 'digital-marketing']) {
    db = loadDatabase();
    const existing = db.subscribers.find(s => s.email.toLowerCase() === email.toLowerCase());
    if (existing) {
      existing.categories = Array.from(new Set([...existing.categories, ...categories]));
      existing.status = 'active';
    } else {
      db.subscribers.push({
        email,
        subscribedAt: new Date().toISOString(),
        categories,
        status: 'active',
      });
    }
    saveDatabase(db);
    return { success: true, count: db.subscribers.length };
  },

  getSubscribers() {
    db = loadDatabase();
    return db.subscribers;
  },

  // Site Settings
  getSiteSettings() {
    db = loadDatabase();
    return db.siteSettings;
  },

  updateSiteSettings(updates: Partial<DatabaseSchema['siteSettings']>) {
    db = loadDatabase();
    db.siteSettings = { ...db.siteSettings, ...updates };
    saveDatabase(db);
    return db.siteSettings;
  },

  // Backlinks
  getBacklinks() {
    db = loadDatabase();
    return db.backlinks;
  },

  // Publishing Queue
  getPublishingQueue() {
    db = loadDatabase();
    return db.publishingQueue;
  },

  addToPublishingQueue(articleId: string, scheduledFor: string) {
    db = loadDatabase();
    const id = `job-${Date.now()}`;
    const job = {
      id,
      articleId,
      scheduledFor,
      status: 'queued' as const,
      retries: 0,
      log: `Job queued at ${new Date().toISOString()}`,
    };
    db.publishingQueue.push(job);
    saveDatabase(db);
    return job;
  },

  processPublishingQueue(): Array<{ articleId: string; title: string }> {
    db = loadDatabase();
    const now = new Date().getTime();
    const published: Array<{ articleId: string; title: string }> = [];

    db.publishingQueue.forEach(job => {
      if (job.status === 'queued') {
        const schedTime = new Date(job.scheduledFor).getTime();
        if (schedTime <= now) {
          const article = db.articles.find(a => a.id === job.articleId);
          if (article) {
            article.status = 'published';
            article.publishedAt = new Date().toISOString();
            job.status = 'published';
            job.log += ` | Published successfully at ${new Date().toISOString()}`;
            published.push({ articleId: article.id, title: article.title });
          }
        }
      }
    });

    if (published.length > 0) {
      saveDatabase(db);
    }
    return published;
  },
};
