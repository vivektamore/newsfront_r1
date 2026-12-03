import React from 'react';
import Link from 'next/link';
import { store } from '@/lib/store';

export const metadata = {
  title: 'Resource Library: Research Reports, eBooks & Playbooks | Unleash Search Optimization',
  description: 'In-depth benchmark studies, executive monographs, and enterprise implementation playbooks.',
};

export default function EbooksPage() {
  const ebooks = store.getEbooks();

  return (
    <div className="max-w-[82.5rem] mx-auto px-6 py-10">
      {/* Header */}
      <div className="bg-[#101b32] text-white rounded-2xl p-8 mb-12 border border-white/10">
        <div className="flex items-center gap-2 mb-2">
          <span className="material-symbols-outlined text-[#38bdf8] text-[24px]">menu_book</span>
          <span className="text-xs font-bold uppercase tracking-wider text-[#38bdf8]">
            Executive Intelligence Library
          </span>
        </div>
        <h1 className="font-headline text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-3">
          Research Reports, eBooks & Industry Monographs
        </h1>
        <p className="text-base text-slate-300 max-w-2xl leading-relaxed">
          Primary empirical investigations, algorithmic telemetry datasets, and tactical enterprise architecture playbooks.
        </p>
      </div>

      {/* Catalog Grid */}
      {ebooks.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {ebooks.map((ebook) => (
          <div
            key={ebook.id}
            className="bg-white rounded-2xl p-6 border border-[#e2e8f0] shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div className="flex flex-col sm:flex-row gap-6 mb-6">
              <div className="w-full sm:w-40 aspect-[3/4] rounded-xl overflow-hidden bg-slate-900 border-2 border-slate-100 shadow-md shrink-0">
                <img
                  src={ebook.coverImage}
                  alt={ebook.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#eff4ff] text-[#2563eb] text-[10px] font-bold uppercase tracking-wider">
                    {ebook.category}
                  </span>
                  {ebook.isPremium && (
                    <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold uppercase">
                      Executive Tier
                    </span>
                  )}
                </div>

                <Link href={`/ebooks/${ebook.slug}`}>
                  <h3 className="font-headline text-lg sm:text-xl font-bold text-[#0b1c30] hover:text-[#2563eb] transition-colors leading-snug">
                    {ebook.title}
                  </h3>
                </Link>

                <p className="text-xs text-[#434655] mt-2 line-clamp-3 leading-relaxed">
                  {ebook.description}
                </p>

                <div className="flex items-center gap-4 mt-4 text-xs font-mono text-slate-400">
                  <span>{ebook.pagesCount} Pages</span>
                  <span>•</span>
                  <span>{ebook.fileSize}</span>
                  <span>•</span>
                  <span>{ebook.downloadCount.toLocaleString()} Downloads</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
              <Link
                href={`/ebooks/${ebook.slug}`}
                className="w-full py-2.5 rounded-lg bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-xs font-bold text-center transition-colors shadow-sm inline-flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined text-[16px]">visibility</span>
                Inspect Table of Contents & Download
              </Link>
            </div>
          </div>
        ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-16 text-center text-xs text-slate-500">
          No research reports or eBooks published yet.
        </div>
      )}
    </div>
  );
}
