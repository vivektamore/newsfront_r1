'use client';

import React from 'react';
import Link from 'next/link';

export function TickerBar() {
  return (
    <div className="bg-[#101b32] text-[#eaf1ff] text-[0.75rem] font-medium border-b border-white/10">
      <div className="max-w-[82.5rem] mx-auto px-6 flex items-center justify-between h-10">
        <div className="flex items-center gap-4 min-w-0 pr-6">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#ba1a1a] text-white text-[0.6875rem] font-bold tracking-wider animate-pulse shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
            BREAKING
          </span>
          <div className="flex items-center gap-2 truncate">
            <Link href="/article/google-completes-march-2025-core-update" className="truncate text-[#eaf1ff] hover:text-[#38bdf8] transition-colors">
              Google Confirms March 2025 Core Algorithm Update Rollout Complete — Key Volatility Metrics & Recovery Insights
            </Link>
            <span className="text-[#c3c6d7] text-xs shrink-0">• 8 mins ago</span>
          </div>
        </div>

        <div className="hidden lg:flex items-center gap-6 shrink-0">
          <div className="flex items-center gap-4 font-mono text-xs">
            <span className="flex items-center gap-1 text-[#38bdf8]">
              <span className="text-[#eaf1ff]">NVDA</span> +3.2%
            </span>
            <span className="flex items-center gap-1 text-[#38bdf8]">
              <span className="text-[#eaf1ff]">GOOGL</span> +1.8%
            </span>
            <span className="flex items-center gap-1 text-[#10b981]">
              <span className="text-[#eaf1ff]">SERP SENSOR</span> 8.9 VOLATILE
            </span>
          </div>

          <div className="h-3.5 w-px bg-white/20"></div>

          <div className="flex items-center gap-2 text-xs">
            <span className="text-[#eaf1ff] font-semibold cursor-pointer">US Edition</span>
            <span className="text-white/40">|</span>
            <span className="text-[#c3c6d7] hover:text-white cursor-pointer transition-colors">Global</span>
            <span className="text-white/40">|</span>
            <span className="text-[#c3c6d7] hover:text-white cursor-pointer transition-colors">EU</span>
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
