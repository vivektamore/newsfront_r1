import React from 'react';

export default function AdminMonetizationPage() {
  return (
    <div className="space-y-6 max-w-4xl">
      <div className="pb-4 border-b border-[#e2e8f0]">
        <h1 className="font-headline text-2xl font-extrabold text-[#0b1c30]">
          Monetization, Sponsored Placements & Direct Ad Operations
        </h1>
        <p className="text-xs text-[#434655] mt-0.5">
          Manage enterprise brand partnerships, sponsored research monographs, and affiliate attribution.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-[#e2e8f0] shadow-sm">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Monthly Sponsored Run</span>
          <span className="font-headline text-2xl font-extrabold text-[#10b981] mt-1 block">$48,250</span>
          <span className="text-[11px] text-slate-400 mt-1 block">4 Active Enterprise Sponsors</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#e2e8f0] shadow-sm">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">eBook Lead Capture</span>
          <span className="font-headline text-2xl font-extrabold text-[#2563eb] mt-1 block">1,840 Leads</span>
          <span className="text-[11px] text-slate-400 mt-1 block">$25 CPL Average</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#e2e8f0] shadow-sm">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Affiliate Yield</span>
          <span className="font-headline text-2xl font-extrabold text-[#005b7c] mt-1 block">$12,410</span>
          <span className="text-[11px] text-slate-400 mt-1 block">Vetted Directory Tools</span>
        </div>
      </div>
    </div>
  );
}
