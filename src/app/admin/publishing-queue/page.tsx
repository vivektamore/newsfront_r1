import React from 'react';
import Link from 'next/link';
import { store } from '@/lib/store';

export default function AdminPublishingQueuePage() {
  const queue = store.getPublishingQueue();

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#e2e8f0]">
        <div>
          <h1 className="font-headline text-2xl font-extrabold text-[#0b1c30]">
            Autonomous Background Publishing Queue & History
          </h1>
          <p className="text-xs text-[#434655] mt-0.5">
            Idempotent persistent job queue with retry protection, worker logs, and instant manual cycle trigger.
          </p>
        </div>

        <Link
          href="/api/worker/run"
          target="_blank"
          className="px-4 py-2 rounded-lg bg-[#2563eb] text-white text-xs font-bold hover:bg-[#1d4ed8] transition-colors shadow-sm inline-flex items-center gap-1.5"
        >
          <span className="material-symbols-outlined text-[16px]">play_circle</span>
          Trigger Worker Cycle Now
        </Link>
      </div>

      <div className="bg-white rounded-2xl border border-[#e2e8f0] shadow-sm overflow-hidden">
        <div className="p-4 bg-[#eff4ff] border-b border-[#dce9ff] flex items-center justify-between text-xs text-[#005b7c] font-bold">
          <span>Worker Status: ONLINE (PID daemon active)</span>
          <span>Timezone: Asia/Kolkata</span>
        </div>

        <table className="w-full text-left text-xs text-[#0b1c30]">
          <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] font-bold border-b border-slate-200">
            <tr>
              <th className="py-3 px-4">Job ID</th>
              <th className="py-3 px-4">Article Target</th>
              <th className="py-3 px-4">Scheduled Execution</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4">Worker Log</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-mono text-[11px]">
            {queue.length > 0 ? (
              queue.map((job) => (
                <tr key={job.id} className="hover:bg-slate-50">
                  <td className="py-3.5 px-4 text-[#2563eb] font-bold">{job.id}</td>
                  <td className="py-3.5 px-4">{job.articleId}</td>
                  <td className="py-3.5 px-4">{job.scheduledFor}</td>
                  <td className="py-3.5 px-4">
                    <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 font-bold uppercase text-[10px]">
                      {job.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-slate-500 max-w-xs truncate">{job.log}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="py-8 text-center text-slate-400 font-sans text-xs">
                  All scheduled publication jobs have completed. Queue is clean.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
