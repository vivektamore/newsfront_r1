import { ArticleType, AuthorType, TrendType, WebStoryType, EbookType, ToolType } from '@/types';

export const initialAuthors: AuthorType[] = [
  {
    id: 'auth-editorial',
    name: 'Unleash Editorial',
    slug: 'editorial-desk',
    title: 'Editorial Team',
    bio: 'Official editorial and research desk at Unleash Search Optimization publishing verified industry reporting and analysis.',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80',
    expertise: ['AI & Technology', 'SEO & Search', 'Digital Marketing'],
    credentials: ['Verified Newsroom Desk'],
    socialLinks: {},
    verified: true,
    totalArticles: 0,
  },
];

export const initialArticles: ArticleType[] = [];

export const initialTrends: TrendType[] = [];

export const initialWebStories: WebStoryType[] = [];

export const initialEbooks: EbookType[] = [];

export const initialTools: ToolType[] = [];
