import React from 'react';
import Link from 'next/link';
import { store } from '@/lib/store';

export const metadata = {
  title: 'Trending Now & Industry Intelligence Radar | Unleash Search Optimization',
  description: 'Real-time telemetry tracking emerging technology shifts, algorithmic volatility, and digital marketing trends.',
};

export default function TrendingPage() {
  const trends = store.getTrends();

  return (
    <div className="max-w-[82.5rem] mx-auto px-6 py-10">
      {/* Header */}
      <div className="mb-10 pb-6 border-b border-[#e2e8f0]">
        <div className="flex items-center gap-2 mb-2">
          <span className="material-symbols-outlined text-[#2563eb] text-[24px]">local_fire_department</span>
          <span className="text-xs font-bold text-[#2563eb] uppercase tracking-wider">
            Momentum Radar & Trend Forensics
          </span>
        </div>
        <h1 className="font-headline text-3xl lg:text-4xl font-extrabold text-[#0b1c30]">
          Trending Industry Intelligence
        </h1>
        <p className="text-sm text-[#434655] mt-2 max-w-2xl leading-relaxed">
          Aggregated velocity telemetry monitoring breaking algorithm movements, AI tool releases, and high-impact digital shifts. Updated continuously.
        </p>
      </div>

      {/* Trends Table */}
      <div className="bg-white rounded-2xl border border-[#e2e8f0] shadow-sm overflow-hidden">
        <div className="p-4 bg-[#eff4ff] border-b border-[#dce9ff] flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-[#005b7c]">
            Active Monitored Topics ({trends.length})
          </span>
          <span className="text-xs font-mono text-[#005b7c]">
            Source Evidence Verified • NewsFront Telemetry
          </span>
        </div>

        {trends.length > 0 ? (
          <div className="divide-y divide-slate-100">
            {trends.map((trend) => (
            <div key={trend.id} className="p-6 hover:bg-slate-50 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-start gap-4">
                <span className="font-headline text-3xl font-extrabold text-[#2563eb] shrink-0 w-10">
                  {String(trend.rank).padStart(2, '0')}
                </span>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#eff4ff] text-[#2563eb] text-[10px] font-bold uppercase tracking-wider">
                      {trend.category}
                    </span>
                    <span className="text-xs text-slate-400">• First detected: {trend.firstDetected}</span>
                  </div>
                  <h3 className="font-headline text-xl font-bold text-[#0b1c30]">
                    {trend.topic}
                  </h3>
                  <p className="text-xs text-[#434655] mt-1 max-w-2xl">
                    {trend.editorialBrief}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-6 shrink-0 self-end md:self-center">
                <div className="text-right">
                  <span className="inline-flex items-center gap-1 font-mono text-sm font-bold text-[#10b981]">
                    <span className="material-symbols-outlined text-[16px]">arrow_upward</span>
                    {trend.volumeDelta} vol
                  </span>
                  <div className="text-[11px] text-slate-400 mt-0.5">
                    {trend.sourceCount} Source citations
                  </div>
                </div>

                <Link
                  href={`/search?q=${encodeURIComponent(trend.topic)}`}
                  className="px-4 py-2 rounded-lg bg-[#eff4ff] text-[#2563eb] text-xs font-bold hover:bg-[#2563eb] hover:text-white transition-all shadow-sm"
                >
                  View Intel →
                </Link>
              </div>
            </div>
          ))}
          </div>
        ) : (
          <div className="p-16 text-center text-xs text-slate-500">
            No active monitored trends yet.
          </div>
        )}
      </div>
    </div>
  );
}
