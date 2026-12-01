import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { store } from '@/lib/store';
import { ArticleCard } from '@/components/ui/ArticleCard';

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ subcategory?: string }>;
}

export async function generateMetadata({ params }: CategoryPageProps) {
  const { slug } = await params;
  const titles: Record<string, string> = {
    ai: 'AI & Technology Intelligence Hub — Generative Models & Agents',
    seo: 'SEO & Search Intelligence Hub — Core Algorithms & Technical SEO',
    'digital-marketing': 'Digital Marketing & Performance Growth Hub — Paid Media & CRO',
  };

  const title = titles[slug] || `${slug.toUpperCase()} Intelligence Hub`;
  return {
    title: `${title} | NewsFront`,
    description: `Definitive editorial investigations, benchmarks, and tactical guides in ${slug}.`,
  };
}

export default async function CategoryPage({ params, searchParams }: CategoryPageProps) {
  const { slug } = await params;
  const { subcategory } = await searchParams;

  const validCategories = ['ai', 'seo', 'digital-marketing', 'tech', 'growth'];
  if (!validCategories.includes(slug)) {
    // If not standard, check if there are articles matching it
    const test = store.getArticles({ category: slug });
    if (test.length === 0 && slug !== 'all') {
      notFound();
    }
  }

  const categoryTitles: Record<string, { title: string; subtitle: string; icon: string; subcategories: string[] }> = {
    ai: {
      title: 'AI & Technology Intelligence Hub',
      subtitle: 'Neural model telemetry, autonomous agents, and enterprise generative deployment.',
      icon: 'psychology',
      subcategories: ['All', 'Generative AI', 'AI Agents', 'AI Models and LLMs', 'AI Tools', 'AI Automation', 'AI Search', 'AI Ethics'],
    },
    seo: {
      title: 'SEO & Search Intelligence Hub',
      subtitle: 'Reverse-engineering search algorithms, crawling architecture, and Generative Engine Optimization.',
      icon: 'query_stats',
      subcategories: ['All', 'Technical SEO', 'Google Algorithm Updates', 'GEO', 'AEO', 'Schema', 'Enterprise SEO'],
    },
    'digital-marketing': {
      title: 'Digital Marketing & Performance Growth Hub',
      subtitle: 'Multi-variant autonomous ad creatives, CRO experimentation, and full-funnel attribution.',
      icon: 'ads_click',
      subcategories: ['All', 'PPC & Paid Media', 'Content Marketing', 'CRO', 'Marketing Automation', 'Analytics'],
    },
  };

  const config = categoryTitles[slug] || {
    title: `${slug.toUpperCase()} Hub`,
    subtitle: `Curated editorial investigations in ${slug}.`,
    icon: 'folder',
    subcategories: ['All'],
  };

  const articles = store.getArticles({
    category: slug,
    subcategory: subcategory && subcategory !== 'All' ? subcategory : undefined,
  });

  const featuredStory = articles[0];
  const remainingStories = articles.slice(1);

  return (
    <div className="max-w-[82.5rem] mx-auto px-6 py-10">
      {/* Category Header */}
      <div className="bg-[#101b32] text-white rounded-2xl p-8 mb-10 border border-white/10">
        <div className="flex items-center gap-2 mb-3">
          <span className="material-symbols-outlined text-[#38bdf8] text-[24px]">{config.icon}</span>
          <span className="text-xs font-bold uppercase tracking-wider text-[#38bdf8]">
            Editorial Channel
          </span>
        </div>
        <h1 className="font-headline text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-3">
          {config.title}
        </h1>
        <p className="text-base text-slate-300 max-w-2xl leading-relaxed">
          {config.subtitle}
        </p>

        {/* Subcategory Pills */}
        <div className="mt-8 pt-6 border-t border-white/10 flex items-center gap-2 overflow-x-auto pb-2">
          {config.subcategories.map((sub) => {
            const isSelected = (!subcategory && sub === 'All') || subcategory === sub;
            return (
              <Link
                key={sub}
                href={sub === 'All' ? `/category/${slug}` : `/category/${slug}?subcategory=${encodeURIComponent(sub)}`}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold shrink-0 transition-colors ${
                  isSelected
                    ? 'bg-[#2563eb] text-white shadow-sm'
                    : 'bg-[#1c2947] text-slate-300 hover:text-white hover:bg-white/10'
                }`}
              >
                {sub}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Featured Lead Story */}
      {featuredStory && (
        <div className="mb-12">
          <ArticleCard article={featuredStory} variant="hero" />
        </div>
      )}

      {/* Grid of Remaining Stories */}
      {remainingStories.length > 0 ? (
        <div>
          <h2 className="font-headline text-xl font-bold text-[#0b1c30] mb-6">
            Latest in {config.title}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {remainingStories.map((article) => (
              <ArticleCard key={article.id} article={article} variant="feed" />
            ))}
          </div>
        </div>
      ) : !featuredStory ? (
        <div className="text-center py-20 bg-white rounded-xl border border-dashed border-slate-300">
          <span className="material-symbols-outlined text-4xl text-slate-400 mb-2">article</span>
          <p className="text-sm text-slate-500">No articles published in this subcategory yet.</p>
        </div>
      ) : null}
    </div>
  );
}
