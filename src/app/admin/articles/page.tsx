import React from 'react';
import Link from 'next/link';
import { store } from '@/lib/store';

export default async function AdminArticleManagementPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { status } = await searchParams;
  let articles = store.getAllArticlesForAdmin();

  if (status && status !== 'all') {
    articles = articles.filter((a) => a.status === status);
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#e2e8f0]">
        <div>
          <h1 className="font-headline text-2xl font-extrabold text-[#0b1c30]">
            Article Catalog & Editorial Workflow
          </h1>
          <p className="text-xs text-[#434655] mt-0.5">
            Manage multi-author editorial submissions, approvals, revisions, and publication schedules.
          </p>
        </div>

        <Link
          href="/admin/articles/new"
          className="px-4 py-2 rounded-lg bg-[#2563eb] text-white text-xs font-bold hover:bg-[#1d4ed8] transition-colors shadow-sm inline-flex items-center gap-1.5"
        >
          <span className="material-symbols-outlined text-[16px]">add</span>
          Create New Article
        </Link>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2 overflow-x-auto">
        {[
          { label: 'All Articles', value: 'all' },
          { label: 'Published', value: 'published' },
          { label: 'Drafts', value: 'draft' },
          { label: 'Pending Review', value: 'pending_review' },
          { label: 'Scheduled', value: 'scheduled' },
        ].map((tab) => {
          const isActive = (!status && tab.value === 'all') || status === tab.value;
          return (
            <Link
              key={tab.value}
              href={tab.value === 'all' ? '/admin/articles' : `/admin/articles?status=${tab.value}`}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                isActive
                  ? 'bg-[#2563eb] text-white'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {tab.label}
            </Link>
          );
        })}
      </div>

      {/* Data Table */}
      <div className="bg-white rounded-2xl border border-[#e2e8f0] shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-[#0b1c30]">
            <thead className="bg-[#eff4ff] text-[#005b7c] uppercase tracking-wider text-[10px] font-bold border-b border-[#dce9ff]">
              <tr>
                <th className="py-3 px-4">Article</th>
                <th className="py-3 px-4">Channel</th>
                <th className="py-3 px-4">Author</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Readership</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {articles.map((article) => (
                <tr key={article.id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-3.5 px-4 max-w-sm">
                    <div className="flex items-center gap-3">
                      <img
                        src={article.heroImage.url}
                        alt={article.title}
                        className="w-10 h-10 rounded-lg object-cover bg-slate-100 shrink-0 border border-slate-200"
                      />
                      <div className="min-w-0">
                        <Link
                          href={`/admin/articles/new?id=${article.id}`}
                          className="font-bold text-xs text-[#0b1c30] hover:text-[#2563eb] transition-colors truncate block"
                        >
                          {article.title}
                        </Link>
                        <span className="text-[10px] text-slate-400 font-mono">
                          /{article.slug}
                        </span>
                      </div>
                    </div>
                  </td>

                  <td className="py-3.5 px-4 font-semibold uppercase tracking-wider text-[10px] text-[#2563eb]">
                    {article.category}
                  </td>

                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-2">
                      <div className="w-5 h-5 rounded-full bg-[#101b32] text-white flex items-center justify-center text-[9px] font-bold">
                        {article.author.name.charAt(0)}
                      </div>
                      <span className="truncate max-w-[120px] font-medium">{article.author.name}</span>
                    </div>
                  </td>

                  <td className="py-3.5 px-4">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        article.status === 'published'
                          ? 'bg-emerald-100 text-emerald-800'
                          : article.status === 'scheduled'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {article.status}
                    </span>
                  </td>

                  <td className="py-3.5 px-4 font-mono font-medium">
                    {article.stats.views.toLocaleString()}
                  </td>

                  <td className="py-3.5 px-4 text-slate-500 text-[11px]">
                    {new Date(article.publishedAt || article.updatedAt).toLocaleDateString()}
                  </td>

                  <td className="py-3.5 px-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        href={`/article/${article.slug}`}
                        target="_blank"
                        className="p-1 text-slate-400 hover:text-slate-800"
                        title="View Live"
                      >
                        <span className="material-symbols-outlined text-[16px]">visibility</span>
                      </Link>
                      <Link
                        href={`/admin/articles/new?id=${article.id}`}
                        className="p-1 text-slate-400 hover:text-[#2563eb]"
                        title="Edit Article"
                      >
                        <span className="material-symbols-outlined text-[16px]">edit</span>
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
