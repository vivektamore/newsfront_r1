'use client';

import React, { useState, useEffect } from 'react';
import { ArticleType } from '@/types';

export default function AdminPublishingSchedulerPage() {
  const [articles, setArticles] = useState<ArticleType[]>([]);
  const [selectedArticleId, setSelectedArticleId] = useState('');
  const [scheduleDateTime, setScheduleDateTime] = useState(() => {
    const d = new Date(Date.now() + 3600 * 1000);
    return d.toISOString().slice(0, 16);
  });
  const [timezone] = useState('Asia/Kolkata (+05:30)');
  const [scheduledJobs, setScheduledJobs] = useState<Array<{ id: string; title: string; scheduledAt: string; status: string }>>([]);

  useEffect(() => {
    fetch('/api/articles?status=all', { cache: 'no-store' })
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.articles)) {
          setArticles(data.articles);
          if (data.articles.length > 0) {
            setSelectedArticleId(data.articles[0].id);
          }
          const existingScheduled = data.articles
            .filter((a: ArticleType) => a.status === 'scheduled')
            .map((a: ArticleType) => ({
              id: a.id,
              title: a.title,
              scheduledAt: a.scheduledAt || a.updatedAt,
              status: 'Scheduled',
            }));
          setScheduledJobs(existingScheduled);
        }
      })
      .catch((err) => console.error('Failed to load articles for scheduler:', err));
  }, []);

  const handleSchedule = async () => {
    const art = articles.find((a) => a.id === selectedArticleId);
    if (!art) return;

    try {
      const res = await fetch('/api/articles', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: art.id,
          status: 'scheduled',
          scheduledAt: new Date(scheduleDateTime).toISOString(),
        }),
      });
      const data = await res.json();
      if (data.success) {
        setScheduledJobs((prev) => [
          {
            id: art.id,
            title: art.title,
            scheduledAt: `${scheduleDateTime} IST`,
            status: 'Queued',
          },
          ...prev.filter((j) => j.id !== art.id),
        ]);
      }
    } catch (err) {
      console.error('Failed to schedule article:', err);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="pb-4 border-b border-[#e2e8f0]">
        <h1 className="font-headline text-2xl font-extrabold text-[#0b1c30]">
          Publishing Scheduler &amp; Background Worker
        </h1>
        <p className="text-xs text-[#434655] mt-0.5">
          Schedule exact date/time publication across Asia/Kolkata timezone with automated worker execution.
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-[#e2e8f0] p-6 shadow-sm space-y-4">
        <h3 className="font-headline text-base font-bold text-[#0b1c30]">
          Schedule An Article For Release
        </h3>

        {articles.length === 0 ? (
          <p className="text-xs text-slate-500">No articles in CMS yet. Create a draft first in Newsroom Editor.</p>
        ) : (
          <>
            <div>
              <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Select Article</label>
              <select
                value={selectedArticleId}
                onChange={(e) => setSelectedArticleId(e.target.value)}
                className="w-full p-2.5 rounded-lg border border-slate-200 text-xs font-semibold text-[#0b1c30]"
              >
                {articles.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.title} ({a.category.toUpperCase()})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Target Date &amp; Time</label>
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
          </>
        )}
      </div>

      {/* Queued Jobs */}
      <div className="bg-white rounded-2xl border border-[#e2e8f0] p-6 shadow-sm">
        <h3 className="font-headline text-base font-bold text-[#0b1c30] mb-4">
          Active Background Publishing Queue ({scheduledJobs.length})
        </h3>
        {scheduledJobs.length === 0 ? (
          <p className="text-xs text-slate-400">No articles currently scheduled.</p>
        ) : (
          <div className="space-y-3">
            {scheduledJobs.map((job) => (
              <div key={job.id} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs">
                <div>
                  <span className="font-bold text-[#0b1c30] block">{job.title}</span>
                  <span className="text-[11px] font-mono text-slate-500">{job.scheduledAt}</span>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold uppercase">
                  {job.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
