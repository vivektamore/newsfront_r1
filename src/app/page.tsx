import React from 'react';
import Link from 'next/link';
import { store } from '@/lib/store';
import { ArticleCard } from '@/components/ui/ArticleCard';
import { MomentumRadar } from '@/components/ui/MomentumRadar';
import { AdUnit } from '@/components/ads/AdUnit';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const allArticles = store.getArticles();
  const trends = store.getTrends();
  const webStories = store.getWebStories();
  const ebooks = store.getEbooks();
  const settings = store.getSiteSettings();
  const adsenseClientId = (settings.adsenseClientId || process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID || '').trim();
  const adsenseSlotId = (settings.adsenseSlotId || process.env.NEXT_PUBLIC_ADSENSE_SLOT_ID || '').trim();

  const heroArticle = allArticles[0];
  const flagshipArticles = allArticles.slice(1, 3);
  const feedArticles = allArticles.slice(0, 4);
  const aiArticles = allArticles.filter((a) => a.category === 'ai');
  const seoArticles = allArticles.filter((a) => a.category === 'seo');
  const marketingArticles = allArticles.filter((a) => a.category === 'digital-marketing');

  return (
    <div className="w-full pb-20">
      {/* SECTION 1: EDITORIAL MASTHEAD & LEAD HERO GRID (8 + 4) */}
      <section className="max-w-[82.5rem] mx-auto px-6 pt-8 pb-12 w-full">
        {/* Top Editorial Indicator & Date Anchor */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-6 border-b border-[#e2e8f0]">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center justify-center w-2.5 h-2.5 rounded-full bg-[#ba1a1a] animate-ping"></span>
            <span className="text-[0.6875rem] text-[#2563eb] uppercase font-extrabold tracking-widest">
              Global Digital Dispatch
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs text-slate-500">
            <span>Updated: {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}</span>
            <span className="hidden sm:inline text-slate-300">|</span>
            <span className="hidden sm:inline font-mono font-bold text-[#005b7c]">
              LIVE TELEMETRY
            </span>
          </div>
        </div>

        {/* 8 + 4 Broadsheet Grid */}
        {heroArticle ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Dominant Hero Feature (8 Cols) */}
            <div className="lg:col-span-8">
              <ArticleCard article={heroArticle} variant="hero" />
            </div>

            {/* Supporting Flagship Stories (4 Cols Stacked) */}
            {flagshipArticles.length > 0 && (
              <div className="lg:col-span-4 flex flex-col gap-6">
                {flagshipArticles.map((article) => (
                  <ArticleCard key={article.id} article={article} variant="flagship" />
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-12 text-center">
            <span className="material-symbols-outlined text-4xl text-[#2563eb] mb-2">newspaper</span>
            <h2 className="font-headline text-xl font-bold text-[#0b1c30] mb-1">
              Newsroom Ready for Publication
            </h2>
            <p className="text-xs text-slate-500 max-w-md mx-auto mb-5">
              No articles have been published yet. New stories and research dispatches will appear here as soon as they go live.
            </p>
            <Link
              href="/newsletter"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-[#2563eb] text-white text-xs font-bold hover:bg-[#1d4ed8] transition-colors"
            >
              Subscribe for Updates →
            </Link>
          </div>
        )}
      </section>

      {/* SECTION 4: TRENDING NOW & MOMENTUM RADAR */}
      <MomentumRadar trends={trends} />

      {/* SECTION 2: LATEST NEWS & REAL-TIME EDITORIAL FEED */}
      <section className="max-w-[82.5rem] mx-auto px-6 w-full mb-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2.5 h-2.5 rounded-full bg-[#2563eb]"></span>
              <span className="text-[0.6875rem] font-bold text-[#2563eb] tracking-widest uppercase">
                Live Dispatch Stream
              </span>
            </div>
            <h2 className="font-headline text-2xl lg:text-3xl font-extrabold text-[#0b1c30] tracking-tight">
              Real-Time Intelligence Feed
            </h2>
          </div>

          {/* Pill Filters */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 max-w-full">
            <Link href="/" className="px-3.5 py-1.5 rounded-full bg-[#101b32] text-white text-xs font-semibold shrink-0">
              All Updates
            </Link>
            <Link href="/category/ai" className="px-3.5 py-1.5 rounded-full bg-[#eff4ff] text-[#434655] hover:bg-[#dce9ff] text-xs font-semibold shrink-0 transition-colors">
              AI & Machine Learning
            </Link>
            <Link href="/category/seo" className="px-3.5 py-1.5 rounded-full bg-[#eff4ff] text-[#434655] hover:bg-[#dce9ff] text-xs font-semibold shrink-0 transition-colors">
              SEO & Core Updates
            </Link>
            <Link href="/category/digital-marketing" className="px-3.5 py-1.5 rounded-full bg-[#eff4ff] text-[#434655] hover:bg-[#dce9ff] text-xs font-semibold shrink-0 transition-colors">
              Paid Media
            </Link>
          </div>
        </div>

        {/* 4-Column Dynamic Feed Grid */}
        {feedArticles.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {feedArticles.map((article) => (
              <ArticleCard key={article.id} article={article} variant="feed" />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl border border-slate-200 p-8 text-center text-xs text-slate-400">
            Published stories will appear here automatically.
          </div>
        )}
        <AdUnit clientId={adsenseClientId} slotId={adsenseSlotId} />
      </section>

      {/* SECTION 3: AI INTELLIGENCE HUB (DEEP SLATE SECTION) */}
      <section className="w-full bg-[#101b32] text-white py-16 mb-20 border-y border-white/10">
        <div className="max-w-[82.5rem] mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#38bdf8] animate-pulse"></span>
                <span className="text-xs font-bold text-[#38bdf8] uppercase tracking-widest">
                  Frontier AI Laboratory
                </span>
              </div>
              <h2 className="font-headline text-3xl font-extrabold text-white tracking-tight">
                AI Intelligence & Autonomous Agents
              </h2>
            </div>
            <Link
              href="/category/ai"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#38bdf8] hover:text-white transition-colors"
            >
              Explore All AI Developments
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </Link>
          </div>

          {aiArticles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {aiArticles.slice(0, 3).map((article) => (
                <div key={article.id} className="bg-[#1c2947] rounded-xl p-5 border border-white/10 flex flex-col justify-between hover:border-[#38bdf8]/50 transition-colors">
                  <div>
                    <div className="aspect-[16/10] w-full rounded-lg overflow-hidden mb-3 bg-black/40">
                      <img src={article.heroImage.url} alt={article.heroImage.alt} className="w-full h-full object-cover" />
                    </div>
                    <span className="text-[10px] font-bold text-[#38bdf8] uppercase tracking-wider block mb-1">
                      {article.subcategory || 'Artificial Intelligence'}
                    </span>
                    <Link href={`/article/${article.slug}`}>
                      <h3 className="font-headline text-base font-bold text-white hover:text-[#38bdf8] transition-colors line-clamp-2">
                        {article.title}
                      </h3>
                    </Link>
                    <p className="text-xs text-slate-300 mt-2 line-clamp-2">
                      {article.deck}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
                    <span>{article.author.name}</span>
                    <span className="font-mono">{article.readingTimeMinutes}m read</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-[#1c2947] rounded-xl p-8 border border-white/10 text-center text-xs text-slate-300">
              No AI &amp; Technology stories published yet.
            </div>
          )}
        </div>
      </section>

      {/* WEB STORIES 9:16 CAROUSEL */}
      {webStories.length > 0 && (
        <section className="max-w-[82.5rem] mx-auto px-6 w-full mb-20">
          <div className="flex items-center justify-between mb-8">
            <div>
              <span className="text-xs font-bold text-[#2563eb] uppercase tracking-wider block mb-1">
                Visual Narrative Studio
              </span>
              <h2 className="font-headline text-2xl lg:text-3xl font-extrabold text-[#0b1c30]">
                Featured Web Stories (9:16)
              </h2>
            </div>
            <Link href="/web-stories" className="text-xs font-bold text-[#2563eb] hover:underline flex items-center gap-1">
              View All Stories
              <span className="material-symbols-outlined text-sm">chevron_right</span>
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {webStories.map((story) => (
              <Link
                key={story.id}
                href={`/web-stories?play=${story.slug}`}
                className="group relative aspect-[9/16] max-h-[480px] rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 border border-slate-200 block bg-slate-900"
              >
                <img
                  src={story.coverImage}
                  alt={story.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                />
                <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/70 to-transparent pointer-events-none" />
                <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black/95 via-black/60 to-transparent pointer-events-none" />

                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  <div className="w-12 h-12 rounded-full bg-white/30 backdrop-blur-md flex items-center justify-center text-white shadow-xl ring-2 ring-white/50">
                    <span className="material-symbols-outlined text-[28px]">play_arrow</span>
                  </div>
                </div>

                <div className="absolute top-3 left-3 z-10">
                  <span className="px-2.5 py-1 rounded-full bg-[#2563eb] text-white text-[9px] font-extrabold tracking-wider uppercase shadow-xs">
                    {story.category}
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 right-4 z-10">
                  <h4 className="font-headline text-xs sm:text-sm font-bold text-white group-hover:text-[#38bdf8] transition-colors leading-snug line-clamp-3 drop-shadow-md">
                    {story.title}
                  </h4>
                  <div className="flex items-center gap-1.5 mt-2 text-[11px] text-slate-300">
                    <span className="material-symbols-outlined text-[13px] text-[#38bdf8]">play_circle</span>
                    <span>{story.pages.length} Slides</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* EBOOKS & RESEARCH INTELLIGENCE */}
      {ebooks[0] && (
        <section className="max-w-[82.5rem] mx-auto px-6 w-full mb-12">
          <div className="bg-[#eff4ff] rounded-2xl p-8 border border-[#dce9ff]">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
              <div className="max-w-xl">
                <span className="text-[11px] font-bold text-[#2563eb] uppercase tracking-wider block mb-2">
                  Executive Research Monograph
                </span>
                <h2 className="font-headline text-2xl lg:text-3xl font-extrabold text-[#0b1c30] mb-3">
                  {ebooks[0].title}
                </h2>
                <p className="text-sm text-[#434655] leading-relaxed mb-6">
                  {ebooks[0].description}
                </p>
                <div className="flex items-center gap-4">
                  <Link
                    href={`/ebooks/${ebooks[0].slug}`}
                    className="px-6 py-3 rounded-lg bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-xs font-bold transition-all shadow-md inline-flex items-center gap-2"
                  >
                    <span className="material-symbols-outlined text-[16px]">download</span>
                    Download Research Report ({ebooks[0].fileSize})
                  </Link>
                  <Link href="/ebooks" className="text-xs font-bold text-[#2563eb] hover:underline">
                    Browse All Research Reports →
                  </Link>
                </div>
              </div>

              <div className="w-full lg:w-72 shrink-0">
                <div className="aspect-[3/4] rounded-xl overflow-hidden shadow-xl border-4 border-white bg-slate-900 relative">
                  <img
                    src={ebooks[0].coverImage}
                    alt={ebooks[0].title}
                    className="w-full h-full object-cover opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-4">
                    <span className="text-white text-xs font-bold">{ebooks[0].pagesCount} Pages</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
