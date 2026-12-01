'use client';

import React, { useState } from 'react';

export default function AdminSeoControlCenter() {
  const [redirects, setRedirects] = useState([
    { source: '/legacy-google-update-2024', destination: '/article/google-completes-march-2025-core-update', code: 301 },
    { source: '/sge-guide-draft', destination: '/article/zero-click-search-epoch-generative-engines', code: 301 },
  ]);
  const [sitemapPinged, setSitemapPinged] = useState(false);

  const handlePingSitemaps = () => {
    setSitemapPinged(true);
    setTimeout(() => setSitemapPinged(false), 3000);
  };

  return (
    <div className="space-y-8 max-w-5xl">
      {/* Header */}
      <div className="pb-4 border-b border-[#e2e8f0]">
        <div className="flex items-center gap-2 mb-1">
          <span className="material-symbols-outlined text-[#2563eb] text-[24px]">query_stats</span>
          <span className="text-xs font-bold uppercase tracking-wider text-[#2563eb]">
            Search Engine Architecture
          </span>
        </div>
        <h1 className="font-headline text-2xl font-extrabold text-[#0b1c30]">
          SEO Control Center & Indexing Telemetry
        </h1>
        <p className="text-xs text-[#434655] mt-1">
          Monitor dynamic XML sitemaps, robots.txt directives, 301 redirects, and Schema.org knowledge graph health.
        </p>
      </div>

      {/* SEO Health Tiles */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-[#e2e8f0] shadow-sm">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Index Status</span>
          <span className="font-headline text-2xl font-extrabold text-[#10b981] mt-1 block">100% Valid</span>
          <span className="text-[11px] text-slate-400 mt-1 block">0 Crawl errors reported</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#e2e8f0] shadow-sm">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Dynamic Sitemap</span>
          <span className="font-headline text-2xl font-extrabold text-[#0b1c30] mt-1 block">/sitemap.xml</span>
          <button
            onClick={handlePingSitemaps}
            className="text-xs font-bold text-[#2563eb] hover:underline mt-1 block"
          >
            {sitemapPinged ? '✓ Search Engines Pinged!' : 'Ping Google & Bing Sitemaps →'}
          </button>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#e2e8f0] shadow-sm">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Structured Data</span>
          <span className="font-headline text-2xl font-extrabold text-[#005b7c] mt-1 block">Schema.org v26</span>
          <span className="text-[11px] text-slate-400 mt-1 block">NewsArticle + ItemList Active</span>
        </div>
      </div>

      {/* 301 Redirect Manager */}
      <div className="bg-white rounded-2xl border border-[#e2e8f0] p-6 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-headline text-base font-bold text-[#0b1c30]">
            301 Canonical Redirect Engine
          </h3>
          <button
            onClick={() => {
              const src = prompt('Enter Source URL path:');
              const dst = prompt('Enter Destination URL path:');
              if (src && dst) setRedirects([...redirects, { source: src, destination: dst, code: 301 }]);
            }}
            className="px-3 py-1.5 rounded-lg bg-[#eff4ff] text-[#2563eb] text-xs font-bold hover:bg-[#dce9ff]"
          >
            + Add 301 Rule
          </button>
        </div>

        <table className="w-full text-left text-xs text-[#0b1c30]">
          <thead className="bg-[#eff4ff] text-[#005b7c] uppercase text-[10px] font-bold">
            <tr>
              <th className="py-2.5 px-3">Source URL Path</th>
              <th className="py-2.5 px-3">Destination Canonical</th>
              <th className="py-2.5 px-3">HTTP Code</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-mono text-[11px]">
            {redirects.map((r, i) => (
              <tr key={i} className="hover:bg-slate-50">
                <td className="py-2.5 px-3 text-red-600">{r.source}</td>
                <td className="py-2.5 px-3 text-[#2563eb]">{r.destination}</td>
                <td className="py-2.5 px-3">{r.code} Permanent</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
