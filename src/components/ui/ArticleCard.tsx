import React from 'react';
import Link from 'next/link';
import { ArticleType } from '@/types';

interface ArticleCardProps {
  article: ArticleType;
  variant?: 'hero' | 'flagship' | 'feed' | 'horizontal' | 'compact';
}

export function ArticleCard({ article, variant = 'feed' }: ArticleCardProps) {
  if (variant === 'hero') {
    return (
      <article className="group flex flex-col justify-between bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 border border-[#e2e8f0]">
        <div>
          {/* Media with Badges */}
          <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden mb-4 bg-slate-100">
            <img
              src={article.heroImage.url}
              alt={article.heroImage.alt}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#101b32]/90 via-[#101b32]/30 to-transparent"></div>

            <div className="absolute top-4 left-4 flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-[#2563eb] text-white text-[0.6875rem] tracking-wider uppercase font-extrabold shadow-sm">
                Exclusive Deep Dive
              </span>
              <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[#0b1c30] text-[0.6875rem] tracking-wider uppercase font-bold">
                {article.subcategory || article.category}
              </span>
            </div>

            {article.stats.ctrDelta && (
              <div className="absolute bottom-4 right-4 hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#101b32]/85 backdrop-blur-md text-[#38bdf8] font-mono text-xs">
                <span className="material-symbols-outlined text-[15px]">query_stats</span>
                {article.stats.ctrDelta}
              </div>
            )}
          </div>

          {/* Headline & Deck */}
          <div className="flex flex-col gap-2">
            <Link href={`/article/${article.slug}`}>
              <h1 className="font-headline text-2xl lg:text-3xl font-extrabold text-[#0b1c30] group-hover:text-[#2563eb] transition-colors tracking-tight leading-tight">
                {article.title}
              </h1>
            </Link>
            <p className="text-base text-[#434655] leading-relaxed line-clamp-3">
              {article.deck}
            </p>
          </div>
        </div>

        {/* Byline Strip */}
        <div className="mt-6 pt-4 bg-[#eff4ff] rounded-xl p-3 flex flex-wrap items-center justify-between gap-3 border border-[#dce9ff]">
          <Link href={`/authors/${article.author.slug}`} className="flex items-center gap-3 group/auth">
            <img
              src={article.author.avatar}
              alt={article.author.name}
              className="w-10 h-10 rounded-full object-cover shadow-sm border border-white"
            />
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="text-sm font-bold text-[#0b1c30] group-hover/auth:text-[#2563eb] transition-colors">
                  {article.author.name}
                </span>
                {article.author.verified && (
                  <span className="material-symbols-outlined text-[15px] text-[#2563eb]">verified</span>
                )}
              </div>
              <span className="text-xs text-[#434655] line-clamp-1">
                {article.author.title} • {new Date(article.publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-3 text-xs text-[#434655]">
            <span className="flex items-center gap-1 font-mono">
              <span className="material-symbols-outlined text-[15px]">schedule</span>
              {article.readingTimeMinutes} min read
            </span>
            {article.isTrending && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#ffdad6] text-[#ba1a1a] font-bold text-[10px]">
                Trending 🔥
              </span>
            )}
          </div>
        </div>
      </article>
    );
  }

  if (variant === 'flagship') {
    return (
      <article className="group bg-white rounded-xl p-4 flex flex-col justify-between shadow-sm hover:shadow-md transition-all duration-300 border border-[#e2e8f0]">
        <div>
          <div className="relative w-full aspect-[16/10] rounded-lg overflow-hidden mb-3 bg-slate-100">
            <img
              src={article.heroImage.url}
              alt={article.heroImage.alt}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-[#101b32] text-white text-[10px] tracking-wider uppercase font-bold">
              {article.subcategory || article.category}
            </span>
          </div>

          <Link href={`/article/${article.slug}`}>
            <h2 className="font-headline text-lg font-bold text-[#0b1c30] group-hover:text-[#2563eb] transition-colors line-clamp-2 leading-snug">
              {article.title}
            </h2>
          </Link>

          <p className="text-xs text-[#434655] mt-1.5 line-clamp-2">
            {article.deck}
          </p>
        </div>

        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-[#434655]">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-full bg-[#2563eb] text-white flex items-center justify-center font-bold text-[9px]">
              {article.author.name.charAt(0)}
            </div>
            <span className="font-medium text-[#0b1c30] truncate max-w-[110px]">{article.author.name}</span>
          </div>
          <div className="flex items-center gap-2">
            <span>{article.readingTimeMinutes}m</span>
            <span>•</span>
            <span className="font-mono text-slate-400">Recent</span>
          </div>
        </div>
      </article>
    );
  }

  // Default 'feed' variant (4-column grid card from Section 2)
  return (
    <article className="group bg-white rounded-xl p-4 flex flex-col justify-between shadow-sm hover:shadow-md transition-all duration-300 border border-[#e2e8f0]">
      <div>
        <div className="relative aspect-[3/2] w-full rounded-lg overflow-hidden mb-3 bg-slate-100">
          <img
            src={article.heroImage.url}
            alt={article.heroImage.alt}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {article.isBreaking && (
            <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full bg-[#ba1a1a] text-white text-[10px] font-bold">
              BREAKING
            </span>
          )}
        </div>

        <span className="text-[11px] font-bold text-[#2563eb] uppercase tracking-wider block mb-1">
          {article.subcategory || article.category}
        </span>

        <Link href={`/article/${article.slug}`}>
          <h3 className="font-headline text-base font-bold text-[#0b1c30] group-hover:text-[#2563eb] transition-colors line-clamp-2 leading-snug">
            {article.title}
          </h3>
        </Link>

        <p className="text-xs text-[#434655] mt-2 line-clamp-2">
          {article.summary || article.deck}
        </p>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-[#434655]">
        <div className="flex items-center gap-1.5">
          <span className="truncate max-w-[120px] font-medium text-slate-700">{article.author.name}</span>
        </div>
        <div className="flex items-center gap-2 font-mono text-slate-400 text-[11px]">
          <span>{article.readingTimeMinutes} min</span>
        </div>
      </div>
    </article>
  );
}
