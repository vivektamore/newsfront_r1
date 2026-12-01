import React from 'react';
import Link from 'next/link';
import { store } from '@/lib/store';

export default function AdminAuthorsPage() {
  const authors = store.getAuthors();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#e2e8f0]">
        <div>
          <h1 className="font-headline text-2xl font-extrabold text-[#0b1c30]">
            Authors & Contributing Fellows Management
          </h1>
          <p className="text-xs text-[#434655] mt-0.5">
            Manage author credential verification, Wikidata entities, bio dossiers, and readership metrics.
          </p>
        </div>

        <Link
          href="/admin/users"
          className="px-4 py-2 rounded-lg bg-[#2563eb] text-white text-xs font-bold hover:bg-[#1d4ed8] transition-colors shadow-sm inline-flex items-center gap-1.5"
        >
          <span className="material-symbols-outlined text-[16px]">person_add</span>
          Manage Roles & Access
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {authors.map((author) => (
          <div key={author.id} className="bg-white rounded-2xl border border-[#e2e8f0] p-6 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-start gap-4 mb-4">
                <img
                  src={author.avatar}
                  alt={author.name}
                  className="w-14 h-14 rounded-full object-cover border border-slate-200 shadow-sm shrink-0"
                />
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-headline text-lg font-bold text-[#0b1c30]">{author.name}</h3>
                    {author.verified && (
                      <span className="material-symbols-outlined text-[#2563eb] text-[16px]">verified</span>
                    )}
                  </div>
                  <span className="text-xs text-[#005b7c] font-semibold block">{author.title}</span>
                </div>
              </div>

              <p className="text-xs text-[#434655] leading-relaxed mb-4 line-clamp-2">
                {author.bio}
              </p>

              <div className="flex flex-wrap gap-1.5 mb-4">
                {author.expertise.map((exp, i) => (
                  <span key={i} className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[10px] font-medium">
                    {exp}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="font-mono text-slate-400">
                {author.totalArticles} Articles • {(author.totalViews || 0).toLocaleString()} Views
              </span>
              <a
                href={`/authors/${author.slug}`}
                target="_blank"
                className="text-xs font-bold text-[#2563eb] hover:underline"
              >
                View Public Profile →
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
