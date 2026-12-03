import React from 'react';
import Link from 'next/link';
import { TrendType } from '@/types';

interface MomentumRadarProps {
  trends: TrendType[];
}

export function MomentumRadar({ trends }: MomentumRadarProps) {
  const top5 = trends.slice(0, 5);
  if (top5.length === 0) return null;

  return (
    <section className="w-full bg-[#eff4ff] py-4 mb-16 border-y border-[#dce9ff]">
      <div className="max-w-[82.5rem] mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-start lg:items-center gap-4">
          {/* Title & Icon */}
          <div className="flex items-center gap-2 shrink-0 pr-4 border-r border-[#dce9ff]">
            <span className="material-symbols-outlined text-[#2563eb] text-[24px]">trending_up</span>
            <span className="font-headline text-sm font-extrabold text-[#0b1c30] tracking-tight uppercase">
              Momentum Radar
            </span>
          </div>

          {/* 5-Item Responsive Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 w-full">
            {top5.map((item, idx) => (
              <Link
                key={item.id}
                href="/trending"
                className="group flex items-start gap-3 p-2.5 rounded-lg bg-white hover:bg-[#dce9ff]/60 border border-[#e2e8f0] transition-colors"
              >
                <span className="font-headline text-lg font-extrabold text-[#2563eb] shrink-0">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[#0b1c30] group-hover:text-[#2563eb] transition-colors truncate">
                    {item.topic}
                  </p>
                  <span className="inline-flex items-center gap-0.5 font-mono text-[11px] text-[#10b981] font-bold">
                    <span className="material-symbols-outlined text-[13px]">arrow_upward</span>
                    {item.volumeDelta} vol
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
