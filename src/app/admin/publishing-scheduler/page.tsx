'use client';

import React, { useState } from 'react';
import { initialArticles } from '@/lib/initialData';

export default function AdminPublishingSchedulerPage() {
  const [selectedArticleId, setSelectedArticleId] = useState(initialArticles[0].id);
  const [scheduleDateTime, setScheduleDateTime] = useState('2025-03-15T06:00');
  const [timezone] = useState('Asia/Kolkata (+05:30)');
  const [scheduledJobs, setScheduledJobs] = useState<any[]>([
    {
      id: 'job-1',
      title: 'Google Completes March 2025 Core Update',
      scheduledAt: '2025-03-15 06:00:00 IST',
      status: 'Queued',
    },
  ]);

  const handleSchedule = () => {
    const art = initialArticles.find(a => a.id === selectedArticleId);
    if (!art) return;

    setScheduledJobs([
      ...scheduledJobs,
      {
        id: `job-${Date.now()}`,
        title: art.title,
        scheduledAt: `${scheduleDateTime} IST`,
        status: 'Queued',
      },
    ]);
    alert('Article successfully queued for background publishing!');
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="pb-4 border-b border-[#e2e8f0]">
        <h1 className="font-headline text-2xl font-extrabold text-[#0b1c30]">
          Publishing Scheduler & Background Worker
        </h1>
        <p className="text-xs text-[#434655] mt-0.5">
          Schedule exact date/time publication across Asia/Kolkata timezone with automated worker execution.
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-[#e2e8f0] p-6 shadow-sm space-y-4">
        <h3 className="font-headline text-base font-bold text-[#0b1c30]">
          Schedule An Article For Release
        </h3>

        <div>
          <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Select Article</label>
          <select
            value={selectedArticleId}
            onChange={(e) => setSelectedArticleId(e.target.value)}
            className="w-full p-2.5 rounded-lg border border-slate-200 text-xs font-semibold text-[#0b1c30]"
          >
            {initialArticles.map((a) => (
              <option key={a.id} value={a.id}>
                {a.title} ({a.category.toUpperCase()})
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Target Date & Time</label>
            <input
              type="datetime-local"
              value={scheduleDateTime}
              onChange={(e) => setScheduleDateTime(e.target.value)}
              className="w-full p-2.5 rounded-lg border border-slate-200 text-xs font-mono font-bold"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Timezone</label>
            <input
              type="text"
              readOnly
              value={timezone}
              className="w-full p-2.5 rounded-lg border border-slate-200 bg-slate-50 text-xs font-mono text-slate-600"
            />
          </div>
        </div>

        <button
          onClick={handleSchedule}
          className="px-6 py-2.5 rounded-lg bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-xs font-bold transition-colors shadow-sm"
        >
          Queue For Publication
        </button>
      </div>

      {/* Queued Jobs */}
      <div className="bg-white rounded-2xl border border-[#e2e8f0] p-6 shadow-sm">
        <h3 className="font-headline text-base font-bold text-[#0b1c30] mb-4">
          Active Background Publishing Queue ({scheduledJobs.length})
        </h3>
        <div className="space-y-3">
          {scheduledJobs.map((j) => (
            <div key={j.id} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs">
              <div>
                <span className="font-bold text-[#0b1c30] block">{j.title}</span>
                <span className="text-[11px] font-mono text-slate-500">Release: {j.scheduledAt}</span>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 font-bold uppercase text-[10px]">
                {j.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
