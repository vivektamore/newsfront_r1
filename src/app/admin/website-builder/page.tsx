'use client';

import React, { useState } from 'react';

export default function AdminWebsiteBuilderPage() {
  const [sections, setSections] = useState([
    { id: 'sec-hero', name: 'Editorial Masthead & Lead Hero Grid (8+4)', active: true },
    { id: 'sec-radar', name: 'Momentum Radar (Trending Topics Bar)', active: true },
    { id: 'sec-feed', name: 'Real-Time Intelligence Feed (4-Column)', active: true },
    { id: 'sec-ai', name: 'AI Intelligence Hub (Dark Slate Container)', active: true },
    { id: 'sec-stories', name: 'Web Stories Carousel (9:16 Visual Studio)', active: true },
    { id: 'sec-ebooks', name: 'Resource Library & Research Reports', active: true },
    { id: 'sec-newsletter', name: 'In-Feed Newsletter Subscription Block', active: true },
  ]);

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#e2e8f0]">
        <div>
          <h1 className="font-headline text-2xl font-extrabold text-[#0b1c30]">
            Website Builder & Navigation Management Studio
          </h1>
          <p className="text-xs text-[#434655] mt-0.5">
            Reorder homepage sections, manage mega menus, announcement tickers, and global branding.
          </p>
        </div>

        <button
          onClick={() => alert('Layout settings published to production CDN!')}
          className="px-4 py-2 rounded-lg bg-[#2563eb] text-white text-xs font-bold hover:bg-[#1d4ed8] transition-colors shadow-sm"
        >
          Publish Layout Changes
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-[#e2e8f0] p-6 shadow-sm space-y-3">
        <h3 className="font-headline text-sm font-bold text-[#0b1c30] mb-2">
          Homepage Section Arrangement (Drag & Drop Hierarchy)
        </h3>

        {sections.map((sec, i) => (
          <div
            key={sec.id}
            className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs font-bold text-[#0b1c30]"
          >
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-slate-400 text-[18px]">drag_indicator</span>
              <span className="font-mono text-slate-400">0{i + 1}</span>
              <span>{sec.name}</span>
            </div>

            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] uppercase font-bold">
                Active
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
