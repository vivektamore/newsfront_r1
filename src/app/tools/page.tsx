import React from 'react';
import Link from 'next/link';
import { store } from '@/lib/store';

export const metadata = {
  title: 'Industry Tools, AI Software & MarTech Directory | Unleash Search Optimization',
  description: 'Vetted, benchmarked, and reviewed AI writing, SEO, and marketing automation software tools.',
};

export default function ToolsDirectoryPage() {
  const tools = store.getTools();

  return (
    <div className="max-w-[82.5rem] mx-auto px-6 py-10">
      {/* Header */}
      <div className="bg-[#101b32] text-white rounded-2xl p-8 mb-10 border border-white/10">
        <div className="flex items-center gap-2 mb-2">
          <span className="material-symbols-outlined text-[#38bdf8] text-[24px]">construction</span>
          <span className="text-xs font-bold uppercase tracking-wider text-[#38bdf8]">
            Software Benchmarking Laboratory
          </span>
        </div>
        <h1 className="font-headline text-3xl sm:text-4xl font-extrabold text-white mb-3">
          Vetted Industry Tools & Software Directory
        </h1>
        <p className="text-base text-slate-300 max-w-2xl leading-relaxed">
          Rigorous independent benchmarks of frontier AI models, technical SEO spiders, and autonomous ad automation platforms.
        </p>
      </div>

      {/* Directory Grid */}
      {tools.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {tools.map((tool) => (
          <div
            key={tool.id}
            className="bg-white rounded-2xl p-6 border border-[#e2e8f0] shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center font-bold text-lg text-[#2563eb] border border-slate-200">
                    {tool.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-headline text-xl font-bold text-[#0b1c30]">
                      {tool.name}
                    </h3>
                    <span className="text-xs font-medium text-[#005b7c]">
                      {tool.category}
                    </span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="px-2.5 py-1 rounded-full bg-[#eff4ff] text-[#2563eb] text-xs font-bold">
                    ★ {tool.rating} / 5.0
                  </span>
                  <span className="block text-[11px] font-mono text-slate-400 mt-1">
                    {tool.pricingType}
                  </span>
                </div>
              </div>

              <p className="text-xs text-[#434655] leading-relaxed mb-4">
                {tool.tagline}
              </p>

              {/* Feature Chips */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {tool.features.map((feat, i) => (
                  <span key={i} className="px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[11px]">
                    ✓ {feat}
                  </span>
                ))}
              </div>

              {/* Editorial review block */}
              <div className="p-3 bg-[#f8f9ff] rounded-lg border border-[#e2e8f0] text-xs text-[#434655] italic">
                "{tool.editorialReview}"
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs text-slate-400">Verified NewsFront Partner</span>
              <a
                href={tool.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-lg bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-xs font-bold transition-colors inline-flex items-center gap-1 shadow-sm"
              >
                Visit Official Platform
                <span className="material-symbols-outlined text-[14px]">open_in_new</span>
              </a>
            </div>
          </div>
        ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-16 text-center text-xs text-slate-500">
          No tools published in the directory yet.
        </div>
      )}
    </div>
  );
}
