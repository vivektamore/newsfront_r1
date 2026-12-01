import React from 'react';
import { store } from '@/lib/store';

export default function AdminEditorialCalendarPage() {
  const articles = store.getAllArticlesForAdmin();

  const stages = [
    { title: 'Idea & Research', color: 'border-slate-300', items: articles.filter(a => a.status === 'draft') },
    { title: 'Editorial Review', color: 'border-[#2563eb]', items: articles.filter(a => a.status === 'pending_review') },
    { title: 'Scheduled for Release', color: 'border-amber-500', items: articles.filter(a => a.status === 'scheduled') },
    { title: 'Published & Live', color: 'border-[#10b981]', items: articles.filter(a => a.status === 'published') },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#e2e8f0]">
        <div>
          <h1 className="font-headline text-2xl font-extrabold text-[#0b1c30]">
            Editorial Calendar & Kanban Workflow Studio
          </h1>
          <p className="text-xs text-[#434655] mt-0.5">
            Track investigations across idea research, editorial review, scheduled publication, and live release.
          </p>
        </div>
      </div>

      {/* Kanban Board */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-start">
        {stages.map((stage) => (
          <div key={stage.title} className="bg-slate-100 rounded-2xl p-4 border border-slate-200">
            <div className={`pb-3 mb-3 border-b-2 ${stage.color} flex items-center justify-between`}>
              <span className="font-headline text-xs font-bold text-[#0b1c30] uppercase tracking-wider">
                {stage.title}
              </span>
              <span className="px-2 py-0.5 rounded-full bg-white text-[10px] font-mono font-bold text-slate-700 shadow-sm">
                {stage.items.length}
              </span>
            </div>

            <div className="space-y-3 min-h-[250px]">
              {stage.items.map((art) => (
                <div key={art.id} className="bg-white p-3.5 rounded-xl border border-[#e2e8f0] shadow-sm hover:shadow transition-shadow">
                  <span className="text-[9px] font-bold uppercase tracking-wider text-[#2563eb] block mb-1">
                    {art.category}
                  </span>
                  <h4 className="font-headline text-xs font-bold text-[#0b1c30] line-clamp-2 leading-tight mb-2">
                    {art.title}
                  </h4>
                  <div className="flex items-center justify-between text-[10px] text-slate-400 pt-2 border-t border-slate-100">
                    <span className="truncate max-w-[100px]">{art.author.name}</span>
                    <span className="font-mono">{art.readingTimeMinutes}m read</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
