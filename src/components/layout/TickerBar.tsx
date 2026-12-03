'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArticleType } from '@/types';

export function TickerBar() {
  const [latestArticle, setLatestArticle] = useState<ArticleType | null>(null);

  useEffect(() => {
    fetch('/api/articles?limit=1', { cache: 'no-store' })
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.articles) && data.articles.length > 0) {
          setLatestArticle(data.articles[0]);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <div className="bg-[#101b32] text-[#eaf1ff] text-[0.75rem] font-medium border-b border-white/10">
      <div className="max-w-[82.5rem] mx-auto px-6 flex items-center justify-between h-10">
        <div className="flex items-center gap-4 min-w-0 pr-6">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#ba1a1a] text-white text-[0.6875rem] font-bold tracking-wider shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
            LIVE
          </span>
          <div className="flex items-center gap-2 truncate">
            {latestArticle ? (
              <Link
                href={`/article/${latestArticle.slug}`}
                className="truncate text-[#eaf1ff] hover:text-[#38bdf8] transition-colors"
              >
                {latestArticle.title}
              </Link>
            ) : (
              <span className="truncate text-[#c3c6d7]">
                Digital Intelligence, AI Research &amp; Search Systems Dispatch
              </span>
            )}
          </div>
        </div>

        <div className="hidden lg:flex items-center gap-6 shrink-0">
          <div className="flex items-center gap-2 text-xs">
            <span className="text-[#eaf1ff] font-semibold">Global Edition</span>
          </div>

          <div className="h-3.5 w-px bg-white/20"></div>

          <div className="flex items-center gap-2">
            <Link href="/rss.xml" className="text-white/80 hover:text-[#38bdf8] p-1" title="RSS Feed">
              <span className="material-symbols-outlined text-[16px]">rss_feed</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
