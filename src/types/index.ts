export type ArticleStatus = 'draft' | 'pending_review' | 'approved' | 'scheduled' | 'published' | 'archived';

export interface AuthorType {
  id: string;
  name: string;
  slug: string;
  title: string;
  avatar: string;
  bio: string;
  expertise: string[];
  credentials: string[];
  socialLinks: {
    twitter?: string;
    linkedin?: string;
    website?: string;
    github?: string;
  };
  verified: boolean;
  totalArticles?: number;
  totalViews?: number;
}

export interface ArticleType {
  id: string;
  title: string;
  slug: string;
  deck: string;
  content: string;
  summary: string;
  category: 'ai' | 'seo' | 'digital-marketing' | 'tech' | 'growth';
  subcategory?: string;
  tags: string[];
  heroImage: {
    url: string;
    alt: string;
    caption?: string;
  };
  author: AuthorType;
  status: ArticleStatus;
  publishedAt: string;
  updatedAt: string;
  scheduledAt?: string;
  readingTimeMinutes: number;
  isFeatured?: boolean;
  isBreaking?: boolean;
  isTrending?: boolean;
  stats: {
    views: number;
    shares: number;
    bookmarks: number;
    ctrDelta?: string;
  };
  seo: {
    title: string;
    description: string;
    canonicalUrl?: string;
    keywords: string[];
    ogImage?: string;
    schemaType?: 'NewsArticle' | 'Article' | 'TechArticle';
    focusKeyword?: string;
    score?: number;
  };
  sources: Array<{
    title: string;
    url: string;
    verified: boolean;
  }>;
  faqs?: Array<{
    question: string;
    answer: string;
  }>;
}

export interface TrendType {
  id: string;
  rank: number;
  topic: string;
  category: string;
  volumeDelta: string;
  momentum: 'surging' | 'rising' | 'stable' | 'peaked';
  lifecycle: 'emerging' | 'peak' | 'sustained' | 'fading';
  firstDetected: string;
  lastUpdated: string;
  sourceCount: number;
  editorialBrief?: string;
  assignedEditor?: string;
}

export interface WebStoryPageType {
  id: string;
  type: 'image' | 'video';
  mediaUrl: string;
  headline: string;
  subhead?: string;
  badge?: string;
  ctaText?: string;
  ctaLink?: string;
}

export interface WebStoryType {
  id: string;
  title: string;
  slug: string;
  coverImage: string;
  category: string;
  publishedAt: string;
  pages: WebStoryPageType[];
  author: {
    name: string;
    avatar: string;
  };
  ampConfig?: {
    autoAdsEnabled?: boolean;
    adClient?: string;
    adSlot?: string;
    analyticsId?: string;
    posterSquare?: string;
    posterLandscape?: string;
  };
}

export interface EbookType {
  id: string;
  title: string;
  slug: string;
  category: string;
  description: string;
  coverImage: string;
  pagesCount: number;
  fileSize: string;
  publishedDate: string;
  downloadCount: number;
  isGated: boolean;
  isPremium?: boolean;
  tableOfContents: string[];
  keyTakeaways: string[];
}

export interface ToolType {
  id: string;
  name: string;
  slug: string;
  category: string;
  tagline: string;
  rating: number;
  pricingType: 'Free' | 'Freemium' | 'Paid' | 'Enterprise';
  websiteUrl: string;
  logo: string;
  features: string[];
  editorialReview: string;
}
