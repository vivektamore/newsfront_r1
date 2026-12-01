'use client';

import React from 'react';

export default function AdminAnalyticsPage() {
  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#e2e8f0]">
        <div>
          <h1 className="font-headline text-2xl font-extrabold text-[#0b1c30]">
            Publishing Analytics & Audience Intelligence
          </h1>
          <p className="text-xs text-[#434655] mt-0.5">
            Full-funnel traffic sources, organic vs. direct readership, and zero-click referral attribution.
          </p>
        </div>

        <button
          onClick={() => {}}
          className="px-4 py-2 rounded-lg bg-[#2563eb] text-white text-xs font-bold hover:bg-[#1d4ed8] transition-colors shadow-sm inline-flex items-center gap-1.5"
        >
          <span className="material-symbols-outlined text-[16px]">file_download</span>
          Export CSV Telemetry
        </button>
      </div>

      {/* Traffic Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: '30-Day Unique Visitors', value: '428,940', delta: '+18.4%' },
          { label: 'Average Reading Time', value: '4m 38s', delta: '+12.1%' },
          { label: 'Newsletter Conversion', value: '6.8%', delta: '+2.3%' },
          { label: 'AI Overview Citations', value: '14,200', delta: '+41.2%' },
        ].map((item, i) => (
          <div key={i} className="bg-white p-5 rounded-2xl border border-[#e2e8f0] shadow-sm">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">{item.label}</span>
            <span className="font-headline text-2xl font-extrabold text-[#0b1c30] mt-1 block">{item.value}</span>
            <span className="text-xs font-mono font-bold text-[#10b981] mt-1 block">{item.delta} vs last month</span>
          </div>
        ))}
      </div>

      {/* Channel Breakdown */}
      <div className="bg-white rounded-2xl border border-[#e2e8f0] p-6 shadow-sm">
        <h3 className="font-headline text-base font-bold text-[#0b1c30] mb-4">
          Traffic Acquisition Breakdown
        </h3>
        <div className="space-y-4">
          {[
            { channel: 'Organic Search (Google, Bing)', share: '48%', color: 'bg-[#2563eb]' },
            { channel: 'Direct & Brand Bookmarks', share: '24%', color: 'bg-[#101b32]' },
            { channel: 'AI Synthesized Referrals (Perplexity, SGE)', share: '18%', color: 'bg-[#38bdf8]' },
            { channel: 'Social & Newsletter Dispatch', share: '10%', color: 'bg-[#10b981]' },
          ].map((ch, i) => (
            <div key={i}>
              <div className="flex justify-between text-xs font-bold text-[#0b1c30] mb-1">
                <span>{ch.channel}</span>
                <span className="font-mono">{ch.share}</span>
              </div>
              <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div className={`h-full ${ch.color}`} style={{ width: ch.share }}></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
