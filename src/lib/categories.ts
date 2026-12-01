export type PrimaryCategorySlug = 'ai' | 'seo' | 'digital-marketing';

export interface CategoryDefinition {
  slug: PrimaryCategorySlug;
  label: string;
  shortLabel: string;
  hubTitle: string;
  hubSubtitle: string;
  icon: string;
  subcategories: string[];
}

export const CATEGORY_DEFINITIONS: Record<PrimaryCategorySlug, CategoryDefinition> = {
  ai: {
    slug: 'ai',
    label: 'AI & Technology',
    shortLabel: 'AI & Tech',
    hubTitle: 'AI & Technology Intelligence Hub',
    hubSubtitle: 'Neural model telemetry, autonomous agents, and enterprise generative deployment.',
    icon: 'psychology',
    subcategories: [
      'Generative AI',
      'AI Agents',
      'AI Models and LLMs',
      'AI Tools',
      'AI Automation',
      'AI Search',
      'AI Research',
      'AI Ethics',
    ],
  },
  seo: {
    slug: 'seo',
    label: 'SEO & Search',
    shortLabel: 'SEO & Search',
    hubTitle: 'SEO & Search Intelligence Hub',
    hubSubtitle: 'Reverse-engineering search algorithms, crawling architecture, and Generative Engine Optimization.',
    icon: 'query_stats',
    subcategories: [
      'Technical SEO',
      'Google Algorithm Updates',
      'GEO',
      'AEO',
      'Schema',
      'Enterprise SEO',
      'Local SEO',
      'Ecommerce',
    ],
  },
  'digital-marketing': {
    slug: 'digital-marketing',
    label: 'Digital Marketing',
    shortLabel: 'Digital Marketing',
    hubTitle: 'Digital Marketing & Performance Growth Hub',
    hubSubtitle: 'Multi-variant autonomous ad creatives, CRO experimentation, and full-funnel attribution.',
    icon: 'ads_click',
    subcategories: [
      'PPC & Paid Media',
      'Content Marketing',
      'CRO',
      'Marketing Automation',
      'Email Automation',
      'Analytics',
    ],
  },
};

export function getSubcategoriesForCategory(category: string): string[] {
  const def = CATEGORY_DEFINITIONS[category as PrimaryCategorySlug];
  return def ? def.subcategories : [];
}
