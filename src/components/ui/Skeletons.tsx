import React from 'react';

export function ArticleCardSkeleton() {
  return (
    <div className="bg-white rounded-xl p-4 border border-[#e2e8f0] animate-pulse">
      <div className="aspect-[3/2] w-full bg-slate-200 rounded-lg mb-3"></div>
      <div className="h-3 w-20 bg-slate-200 rounded mb-2"></div>
      <div className="h-5 w-full bg-slate-200 rounded mb-2"></div>
      <div className="h-4 w-3/4 bg-slate-200 rounded mb-4"></div>
      <div className="h-3 w-1/2 bg-slate-200 rounded"></div>
    </div>
  );
}

export function HomepageSkeleton() {
  return (
    <div className="max-w-[82.5rem] mx-auto px-6 py-8 animate-pulse space-y-8">
      {/* Hero 8+4 grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 bg-white rounded-2xl p-6 border border-[#e2e8f0]">
          <div className="aspect-[16/9] w-full bg-slate-200 rounded-xl mb-4"></div>
          <div className="h-8 w-3/4 bg-slate-200 rounded mb-3"></div>
          <div className="h-4 w-full bg-slate-200 rounded mb-2"></div>
          <div className="h-4 w-2/3 bg-slate-200 rounded"></div>
        </div>
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-xl p-4 border border-[#e2e8f0] h-64 bg-slate-100"></div>
          <div className="bg-white rounded-xl p-4 border border-[#e2e8f0] h-64 bg-slate-100"></div>
        </div>
      </div>
    </div>
  );
}

export function TableSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div className="w-full bg-white rounded-xl border border-[#e2e8f0] p-4 animate-pulse space-y-3">
      <div className="h-8 bg-slate-100 rounded w-full mb-4"></div>
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex gap-4 items-center">
          <div className="w-12 h-12 bg-slate-200 rounded shrink-0"></div>
          <div className="flex-1 space-y-2">
            <div className="h-4 bg-slate-200 rounded w-3/4"></div>
            <div className="h-3 bg-slate-200 rounded w-1/2"></div>
          </div>
          <div className="w-20 h-6 bg-slate-200 rounded"></div>
        </div>
      ))}
    </div>
  );
}
