import React from 'react';
import Link from 'next/link';
import { store } from '@/lib/store';

export default function AdminBacklinksPage() {
  const backlinks = store.getBacklinks();

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#e2e8f0]">
        <div>
          <h1 className="font-headline text-2xl font-extrabold text-[#0b1c30]">
            Backlink Architecture & Digital PR Management Studio
          </h1>
          <p className="text-xs text-[#434655] mt-0.5">
            Track referring domain equity, lost link opportunities, brand citations, and research asset pickup.
          </p>
        </div>

        <Link
          href="/admin/seo"
          className="px-4 py-2 rounded-lg bg-[#2563eb] text-white text-xs font-bold hover:bg-[#1d4ed8] transition-colors shadow-sm inline-flex items-center gap-1.5"
        >
          <span className="material-symbols-outlined text-[16px]">add_link</span>
          SEO & Referral Monitor
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-[#e2e8f0] shadow-sm">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Total Monitored Backlinks</span>
          <span className="font-headline text-2xl font-extrabold text-[#0b1c30] mt-1 block">{backlinks.length}</span>
          <span className="text-[11px] text-[#10b981] font-bold mt-1 block">Active Referring Domains</span>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-[#e2e8f0] shadow-sm">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Average Domain Authority</span>
          <span className="font-headline text-2xl font-extrabold text-[#2563eb] mt-1 block">
            {backlinks.length > 0
              ? `${(backlinks.reduce((s, b) => s + b.authorityScore, 0) / backlinks.length).toFixed(1)} DA`
              : '0.0 DA'}
          </span>
          <span className="text-[11px] text-slate-400 mt-1 block">Verified Referring Domains</span>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-[#e2e8f0] shadow-sm">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Opportunity Links</span>
          <span className="font-headline text-2xl font-extrabold text-amber-600 mt-1 block">
            {backlinks.filter((b) => b.status === 'opportunity').length}
          </span>
          <span className="text-[11px] text-slate-400 mt-1 block">Digital PR Outreach Queue</span>
        </div>
      </div>

      {/* Backlinks Table */}
      <div className="bg-white rounded-2xl border border-[#e2e8f0] shadow-sm overflow-hidden">
        <table className="w-full text-left text-xs text-[#0b1c30]">
          <thead className="bg-[#eff4ff] text-[#005b7c] uppercase text-[10px] font-bold border-b border-[#dce9ff]">
            <tr>
              <th className="py-3 px-4">Referring Domain</th>
              <th className="py-3 px-4">Anchor Text</th>
              <th className="py-3 px-4">Target NewsFront URL</th>
              <th className="py-3 px-4">DA Score</th>
              <th className="py-3 px-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {backlinks.map((b) => (
              <tr key={b.id} className="hover:bg-slate-50">
                <td className="py-3.5 px-4 font-bold text-[#0b1c30]">{b.sourceDomain}</td>
                <td className="py-3.5 px-4 italic text-slate-600">"{b.anchorText}"</td>
                <td className="py-3.5 px-4 font-mono text-[11px] text-[#2563eb] max-w-xs truncate">{b.targetUrl}</td>
                <td className="py-3.5 px-4 font-mono font-bold">{b.authorityScore}</td>
                <td className="py-3.5 px-4">
                  <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold uppercase">
                    {b.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
