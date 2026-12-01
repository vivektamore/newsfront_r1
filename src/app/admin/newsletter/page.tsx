import React from 'react';
import Link from 'next/link';
import { store } from '@/lib/store';

export default function AdminNewsletterPage() {
  const subscribers = store.getSubscribers();

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#e2e8f0]">
        <div>
          <h1 className="font-headline text-2xl font-extrabold text-[#0b1c30]">
            Newsletter & Audience Management Studio
          </h1>
          <p className="text-xs text-[#434655] mt-0.5">
            Manage subscriber segments, automated briefing schedules, and delivery telemetry.
          </p>
        </div>

        <Link
          href="/newsletter"
          target="_blank"
          className="px-4 py-2 rounded-lg bg-[#2563eb] text-white text-xs font-bold hover:bg-[#1d4ed8] transition-colors shadow-sm inline-flex items-center gap-1.5"
        >
          <span className="material-symbols-outlined text-[16px]">send</span>
          View Public Subscription Form
        </Link>
      </div>

      <div className="bg-white rounded-2xl border border-[#e2e8f0] shadow-sm overflow-hidden">
        <div className="p-4 bg-[#eff4ff] border-b border-[#dce9ff] flex items-center justify-between text-xs text-[#005b7c] font-bold">
          <span>Active Subscribers ({subscribers.length})</span>
          <span>Double Opt-In Confirmed</span>
        </div>

        <table className="w-full text-left text-xs text-[#0b1c30]">
          <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] font-bold border-b border-slate-200">
            <tr>
              <th className="py-3 px-4">Subscriber Email</th>
              <th className="py-3 px-4">Topics / Subscriptions</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4">Subscribed Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {subscribers.map((sub, i) => (
              <tr key={i} className="hover:bg-slate-50">
                <td className="py-3.5 px-4 font-mono font-medium">{sub.email}</td>
                <td className="py-3.5 px-4">
                  <div className="flex gap-1">
                    {sub.categories.map((c) => (
                      <span key={c} className="px-2 py-0.5 rounded bg-slate-100 text-[10px] uppercase font-bold text-slate-600">
                        {c}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="py-3.5 px-4">
                  <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold uppercase">
                    {sub.status}
                  </span>
                </td>
                <td className="py-3.5 px-4 text-slate-400 font-mono text-[11px]">{sub.subscribedAt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
