import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { store } from '@/lib/store';

interface EbookDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: EbookDetailPageProps) {
  const { slug } = await params;
  const ebook = store.getEbookBySlug(slug);
  if (!ebook) return { title: 'Resource Not Found | Unleash Search Optimization' };

  return {
    title: `${ebook.title} — Executive Download | Unleash Search Optimization`,
    description: ebook.description,
  };
}

export default async function EbookDetailPage({ params }: EbookDetailPageProps) {
  const { slug } = await params;
  const ebook = store.getEbookBySlug(slug);

  if (!ebook) {
    notFound();
  }

  return (
    <div className="max-w-[82.5rem] mx-auto px-6 py-10">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-slate-500 mb-6">
        <Link href="/" className="hover:text-[#2563eb]">Home</Link>
        <span>/</span>
        <Link href="/ebooks" className="hover:text-[#2563eb]">eBooks & Reports</Link>
        <span>/</span>
        <span className="text-slate-800 font-medium truncate max-w-[200px]">{ebook.title}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Details & Table of Contents (7 Cols) */}
        <div className="lg:col-span-7 space-y-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="px-3 py-1 rounded-full bg-[#eff4ff] text-[#2563eb] text-xs font-bold uppercase tracking-wider">
                {ebook.category}
              </span>
              <span className="text-xs text-slate-500 font-mono">
                Published {ebook.publishedDate}
              </span>
            </div>
            <h1 className="font-headline text-3xl sm:text-4xl font-extrabold text-[#0b1c30] leading-tight mb-4">
              {ebook.title}
            </h1>
            <p className="text-base text-[#434655] leading-relaxed">
              {ebook.description}
            </p>
          </div>

          {/* Key Takeaways */}
          <div className="bg-[#eff4ff] rounded-2xl p-6 border border-[#dce9ff]">
            <h3 className="font-headline text-lg font-bold text-[#0b1c30] mb-3 flex items-center gap-2">
              <span className="material-symbols-outlined text-[#2563eb] text-[20px]">verified</span>
              Executive Takeaways & Key Findings
            </h3>
            <ul className="space-y-2">
              {ebook.keyTakeaways.map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-[#0b1c30]">
                  <span className="material-symbols-outlined text-xs text-[#2563eb] mt-1 shrink-0">check</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Table of Contents */}
          <div>
            <h3 className="font-headline text-xl font-bold text-[#0b1c30] mb-4">
              Complete Table of Contents ({ebook.pagesCount} Pages)
            </h3>
            <div className="bg-white rounded-xl border border-[#e2e8f0] divide-y divide-slate-100 overflow-hidden shadow-sm">
              {ebook.tableOfContents.map((chapter, i) => (
                <div key={i} className="p-4 flex items-center justify-between text-sm text-[#0b1c30] hover:bg-slate-50">
                  <span className="font-medium">{chapter}</span>
                  <span className="text-xs font-mono text-slate-400">Section 0{i + 1}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Download Lead Capture Card (5 Cols) */}
        <div className="lg:col-span-5 sticky top-24">
          <div className="bg-white rounded-2xl p-8 border border-[#e2e8f0] shadow-lg">
            <div className="aspect-[3/4] w-48 mx-auto rounded-xl overflow-hidden shadow-xl border-4 border-white mb-6 bg-slate-900">
              <img src={ebook.coverImage} alt={ebook.title} className="w-full h-full object-cover" />
            </div>

            <h3 className="font-headline text-xl font-extrabold text-[#0b1c30] text-center mb-2">
              Instant PDF Download
            </h3>
            <p className="text-xs text-slate-500 text-center mb-6">
              Download the complete unredacted PDF format ({ebook.fileSize}) directly to your inbox.
            </p>

            <form action="/api/newsletter/subscribe" method="POST" className="space-y-4">
              <input type="hidden" name="resource" value={ebook.title} />
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Corporate Email</label>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="name@company.com"
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#2563eb]"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3.5 rounded-lg bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-sm font-bold shadow-md transition-colors flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined text-[18px]">download</span>
                Request Immediate Download
              </button>
            </form>

            <p className="text-[11px] text-slate-400 text-center mt-4">
              We respect your privacy. No spam. Instant access link dispatched via email.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
