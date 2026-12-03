import React from 'react';
import Link from 'next/link';
import { store } from '@/lib/store';

export default function AdminOverviewDashboard() {
  const articles = store.getAllArticlesForAdmin();
  const trends = store.getTrends();
  const ebooks = store.getEbooks();
  const subscribers = store.getSubscribers();
  const queue = store.getPublishingQueue();
  const settings = store.getSiteSettings();

  const publishedCount = articles.filter(a => a.status === 'published').length;
  const draftCount = articles.filter(a => a.status === 'draft').length;
  const scheduledCount = articles.filter(a => a.status === 'scheduled').length;
  const totalViews = articles.reduce((acc, a) => acc + (a.stats?.views || 0), 0);

  const kpis = [
    { label: 'Published Articles', value: publishedCount, icon: 'check_circle', color: 'text-[#10b981]' },
    { label: 'Drafts & Revisions', value: draftCount, icon: 'edit_document', color: 'text-[#2563eb]' },
    { label: 'Scheduled in Queue', value: scheduledCount + queue.filter(q => q.status === 'queued').length, icon: 'schedule', color: 'text-amber-500' },
    { label: 'Total Readership Views', value: totalViews.toLocaleString(), icon: 'visibility', color: 'text-indigo-600' },
    { label: 'Executive Subscribers', value: subscribers.length.toLocaleString(), icon: 'mail', color: 'text-[#005b7c]' },
    { label: 'eBook Downloads', value: ebooks.reduce((acc, e) => acc + e.downloadCount, 0).toLocaleString(), icon: 'download', color: 'text-emerald-600' },
    { label: 'SERP Volatility Sensor', value: `${settings.serpSensorScore} Volatile`, icon: 'query_stats', color: 'text-red-500' },
    { label: 'AI Auto-Publishing', value: settings.aiAutoPublishingEnabled ? 'Active' : 'Paused', icon: 'smart_toy', color: 'text-[#2563eb]' },
  ];

  return (
    <div className="space-y-8">
      {/* Page Title & Status */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#e2e8f0]">
        <div>
          <h1 className="font-headline text-2xl lg:text-3xl font-extrabold text-[#0b1c30]">
            Unleash Search Optimization — CMS Studio
          </h1>
          <p className="text-xs text-[#434655] mt-1">
            Real-time publishing telemetry, background queuing, and algorithmic monitoring.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/admin/articles/new"
            className="px-4 py-2 rounded-lg bg-[#2563eb] text-white text-xs font-bold hover:bg-[#1d4ed8] transition-colors shadow-sm inline-flex items-center gap-1.5"
          >
            <span className="material-symbols-outlined text-[16px]">add</span>
            Draft New Article
          </Link>
          <Link
            href="/admin/ai"
            className="px-4 py-2 rounded-lg bg-[#101b32] text-white text-xs font-bold hover:bg-slate-800 transition-colors shadow-sm inline-flex items-center gap-1.5"
          >
            <span className="material-symbols-outlined text-[16px]">psychology</span>
            Launch AI Engine
          </Link>
        </div>
      </div>

      {/* 8 KPI Cards Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {kpis.map((kpi, i) => (
          <div key={i} className="bg-white p-5 rounded-2xl border border-[#e2e8f0] shadow-sm flex items-center justify-between">
            <div>
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                {kpi.label}
              </span>
              <span className="font-headline text-xl lg:text-2xl font-extrabold text-[#0b1c30] mt-1 block">
                {kpi.value}
              </span>
            </div>
            <span className={`material-symbols-outlined text-[28px] ${kpi.color}`}>
              {kpi.icon}
            </span>
          </div>
        ))}
      </div>

      {/* Two Column Layout: Recent Articles & Radar Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Article Management Quick View (8 Cols) */}
        <div className="lg:col-span-8 bg-white rounded-2xl border border-[#e2e8f0] shadow-sm overflow-hidden">
          <div className="p-5 border-b border-[#e2e8f0] flex items-center justify-between">
            <h3 className="font-headline text-base font-bold text-[#0b1c30] flex items-center gap-2">
              <span className="material-symbols-outlined text-[#2563eb] text-[20px]">newspaper</span>
              Latest Content in Newsroom
            </h3>
            <Link href="/admin/articles" className="text-xs font-bold text-[#2563eb] hover:underline">
              View All Articles →
            </Link>
          </div>

          <div className="divide-y divide-slate-100">
            {articles.slice(0, 5).map((article) => (
              <div key={article.id} className="p-4 hover:bg-slate-50 transition-colors flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-12 h-12 rounded-lg bg-slate-100 overflow-hidden shrink-0 border border-slate-200">
                    <img src={article.heroImage.url} alt={article.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#2563eb] block">
                      {article.category}
                    </span>
                    <Link href={`/admin/articles/new?id=${article.id}`} className="font-bold text-xs text-[#0b1c30] hover:text-[#2563eb] transition-colors truncate block">
                      {article.title}
                    </Link>
                    <span className="text-[11px] text-slate-400">
                      By {article.author.name} • {new Date(article.publishedAt || article.updatedAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    article.status === 'published'
                      ? 'bg-emerald-100 text-emerald-800'
                      : article.status === 'scheduled'
                      ? 'bg-amber-100 text-amber-800'
                      : 'bg-slate-100 text-slate-700'
                  }`}>
                    {article.status}
                  </span>
                  <Link
                    href={`/admin/articles/new?id=${article.id}`}
                    className="p-1 text-slate-400 hover:text-[#2563eb]"
                    title="Edit in Newsroom Editor"
                  >
                    <span className="material-symbols-outlined text-[18px]">edit</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Trend Opportunity & Publishing Queue (4 Cols) */}
        <div className="lg:col-span-4 space-y-6">
          {/* Active Publishing Queue */}
          <div className="bg-white rounded-2xl border border-[#e2e8f0] p-5 shadow-sm">
            <h3 className="font-headline text-sm font-bold text-[#0b1c30] mb-4 flex items-center justify-between">
              <span className="flex items-center gap-2">
                <span className="material-symbols-outlined text-amber-500 text-[18px]">schedule</span>
                Publishing Worker Queue
              </span>
              <span className="text-[10px] font-mono text-slate-400">Asia/Kolkata</span>
            </h3>

            {queue.length > 0 ? (
              <div className="space-y-3">
                {queue.map((job) => (
                  <div key={job.id} className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs">
                    <span className="font-bold text-[#0b1c30] block truncate">Article ID: {job.articleId}</span>
                    <span className="text-[11px] text-slate-500 font-mono">Scheduled: {job.scheduledFor}</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-6 text-slate-400 text-xs">
                No articles queued for automated release.
              </div>
            )}

            <Link
              href="/admin/publishing-scheduler"
              className="mt-4 block w-full py-2 text-center rounded-lg bg-[#eff4ff] text-[#2563eb] text-xs font-bold hover:bg-[#dce9ff] transition-colors"
            >
              Open Publishing Scheduler →
            </Link>
          </div>

          {/* Monitored Trends Summary */}
          <div className="bg-white rounded-2xl border border-[#e2e8f0] p-5 shadow-sm">
            <h3 className="font-headline text-sm font-bold text-[#0b1c30] mb-3 flex items-center justify-between">
              <span className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[#10b981] text-[18px]">trending_up</span>
                Trend Opportunities
              </span>
              <Link href="/admin/trends" className="text-xs font-bold text-[#2563eb]">Radar →</Link>
            </h3>

            <div className="space-y-2.5">
              {trends.slice(0, 4).map((tr) => (
                <div key={tr.id} className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[#0b1c30] truncate max-w-[180px]">{tr.topic}</span>
                  <span className="font-mono text-[#10b981] font-bold">{tr.volumeDelta}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
