import React from 'react';
import Link from 'next/link';
import { store } from '@/lib/store';

export default function AdminTrendsPage() {
  const trends = store.getTrends();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#e2e8f0]">
        <div>
          <h1 className="font-headline text-2xl font-extrabold text-[#0b1c30]">
            Trend Intelligence Center & Opportunity Engine
          </h1>
          <p className="text-xs text-[#434655] mt-0.5">
            Identify emerging conversational search trends, algorithmic deltas, and automated brief opportunities.
          </p>
        </div>

        <Link
          href="/admin/ai"
          className="px-4 py-2 rounded-lg bg-[#2563eb] text-white text-xs font-bold hover:bg-[#1d4ed8] transition-colors shadow-sm inline-flex items-center gap-1.5"
        >
          <span className="material-symbols-outlined text-[16px]">add_task</span>
          Auto-Generate Brief from Trend
        </Link>
      </div>

      <div className="bg-white rounded-2xl border border-[#e2e8f0] shadow-sm overflow-hidden">
        <table className="w-full text-left text-xs text-[#0b1c30]">
          <thead className="bg-[#eff4ff] text-[#005b7c] uppercase tracking-wider text-[10px] font-bold border-b border-[#dce9ff]">
            <tr>
              <th className="py-3 px-4">Rank</th>
              <th className="py-3 px-4">Topic / Trend</th>
              <th className="py-3 px-4">Category</th>
              <th className="py-3 px-4">Momentum Delta</th>
              <th className="py-3 px-4">Lifecycle</th>
              <th className="py-3 px-4">Assigned Editor</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {trends.map((tr) => (
              <tr key={tr.id} className="hover:bg-slate-50 transition-colors">
                <td className="py-3.5 px-4 font-headline text-base font-bold text-[#2563eb]">
                  0{tr.rank}
                </td>
                <td className="py-3.5 px-4 font-bold text-xs text-[#0b1c30]">
                  {tr.topic}
                </td>
                <td className="py-3.5 px-4 font-semibold text-[10px] uppercase text-slate-600">
                  {tr.category}
                </td>
                <td className="py-3.5 px-4 font-mono font-bold text-[#10b981]">
                  {tr.volumeDelta}
                </td>
                <td className="py-3.5 px-4">
                  <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-bold uppercase">
                    {tr.lifecycle}
                  </span>
                </td>
                <td className="py-3.5 px-4 text-slate-600">
                  {tr.assignedEditor || 'Unassigned'}
                </td>
                <td className="py-3.5 px-4 text-right">
                  <Link
                    href={`/admin/articles/new?brief=${encodeURIComponent(tr.topic)}`}
                    className="px-3 py-1 rounded-md bg-[#eff4ff] text-[#2563eb] text-[11px] font-bold hover:bg-[#2563eb] hover:text-white transition-colors"
                  >
                    Draft Article
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
