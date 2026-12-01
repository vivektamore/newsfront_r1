import React from 'react';
import Link from 'next/link';
import { store } from '@/lib/store';

export default function AdminEbooksPage() {
  const ebooks = store.getEbooks();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#e2e8f0]">
        <div>
          <h1 className="font-headline text-2xl font-extrabold text-[#0b1c30]">
            eBook & Research Resource Studio
          </h1>
          <p className="text-xs text-[#434655] mt-0.5">
            Manage whitepapers, research monographs, gated lead forms, and PDF download telemetry.
          </p>
        </div>

        <Link
          href="/ebooks"
          target="_blank"
          className="px-4 py-2 rounded-lg bg-[#2563eb] text-white text-xs font-bold hover:bg-[#1d4ed8] transition-colors shadow-sm inline-flex items-center gap-1.5"
        >
          <span className="material-symbols-outlined text-[16px]">menu_book</span>
          View Public eBook Library
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {ebooks.map((ebook) => (
          <div key={ebook.id} className="bg-white rounded-2xl border border-[#e2e8f0] p-6 shadow-sm flex gap-6">
            <div className="w-28 aspect-[3/4] rounded-lg overflow-hidden bg-slate-900 border shrink-0">
              <img src={ebook.coverImage} alt={ebook.title} className="w-full h-full object-cover" />
            </div>

            <div className="flex-1 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold text-[#2563eb] uppercase tracking-wider block mb-1">
                  {ebook.category}
                </span>
                <h3 className="font-headline text-base font-bold text-[#0b1c30] leading-snug">
                  {ebook.title}
                </h3>
                <div className="flex items-center gap-3 mt-2 text-xs font-mono text-slate-400">
                  <span>{ebook.pagesCount} Pages</span>
                  <span>•</span>
                  <span>{ebook.fileSize}</span>
                  <span>•</span>
                  <span className="text-emerald-600 font-bold">{ebook.downloadCount} Leads</span>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                  ebook.isGated ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'
                }`}>
                  {ebook.isGated ? 'Gated Lead Form' : 'Public Download'}
                </span>
                <a
                  href={`/ebooks/${ebook.slug}`}
                  target="_blank"
                  className="text-xs font-bold text-[#2563eb] hover:underline"
                >
                  View Landing Page →
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
