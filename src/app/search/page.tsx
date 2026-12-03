'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ArticleType } from '@/types';
import { ArticleCard } from '@/components/ui/ArticleCard';

function SearchPageContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [articles, setArticles] = useState<ArticleType[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch('/api/articles', { cache: 'no-store' })
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.articles)) {
          setArticles(data.articles);
        }
      })
      .catch((err) => console.error('Failed to load searchable articles:', err))
      .finally(() => setIsLoading(false));
  }, []);

  const filteredArticles = articles.filter((article) => {
    const matchesQuery =
      !query ||
      article.title.toLowerCase().includes(query.toLowerCase()) ||
      article.deck.toLowerCase().includes(query.toLowerCase()) ||
      article.tags.some((t) => t.toLowerCase().includes(query.toLowerCase()));

    const matchesCategory =
      selectedCategory === 'all' || article.category === selectedCategory;

    return matchesQuery && matchesCategory;
  });

  return (
    <div className="max-w-[82.5rem] mx-auto px-6 py-10">
      {/* Search Bar Container */}
      <div className="bg-[#101b32] text-white rounded-2xl p-8 mb-10 border border-white/10">
        <span className="text-xs font-bold uppercase tracking-wider text-[#38bdf8] block mb-2">
          Global Entity Search
        </span>
        <h1 className="font-headline text-3xl font-extrabold text-white mb-6">
          Advanced Search & Knowledge Graph Telemetry
        </h1>

        <div className="relative max-w-3xl">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search keywords, algorithm updates, AI models, authors..."
            className="w-full pl-12 pr-4 py-4 rounded-xl bg-white text-[#0b1c30] text-base placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-[#38bdf8]/40 shadow-lg"
          />
          <span className="material-symbols-outlined absolute left-4 top-4 text-slate-400 text-[24px]">
            search
          </span>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2 mt-6 overflow-x-auto pb-1">
          {['all', 'ai', 'seo', 'digital-marketing'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-colors shrink-0 ${
                selectedCategory === cat
                  ? 'bg-[#2563eb] text-white'
                  : 'bg-[#1c2947] text-slate-300 hover:text-white'
              }`}
            >
              {cat === 'all' ? 'All Channels' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Results Meta */}
      <div className="flex items-center justify-between pb-6 mb-6 border-b border-[#e2e8f0]">
        <span className="text-sm text-[#434655]">
          Showing <strong>{filteredArticles.length}</strong> verified editorial results
          {query ? ` for "${query}"` : ''}
        </span>
      </div>

      {/* Results Grid */}
      {filteredArticles.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArticles.map((article) => (
            <ArticleCard key={article.id} article={article} variant="feed" />
          ))}
        </div>
      ) : (
        <div className="text-center py-24 bg-white rounded-2xl border border-dashed border-slate-300">
          <span className="material-symbols-outlined text-5xl text-slate-400 mb-3">search_off</span>
          <h3 className="font-headline text-lg font-bold text-[#0b1c30] mb-1">No matching results found</h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Try adjusting your search query, clearing filters, or browsing our primary channels.
          </p>
        </div>
      )}
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="max-w-[82.5rem] mx-auto px-6 py-10 text-center text-xs text-slate-400 font-mono">Loading search index...</div>}>
      <SearchPageContent />
    </Suspense>
  );
}
