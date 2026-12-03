import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { store } from '@/lib/store';
import { ArticleCard } from '@/components/ui/ArticleCard';

interface AuthorPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: AuthorPageProps) {
  const { slug } = await params;
  const author = store.getAuthorBySlug(slug);
  if (!author) return { title: 'Author Not Found | Unleash Search Optimization' };

  return {
    title: `${author.name} — Author Profile | Unleash Search Optimization`,
    description: author.bio,
  };
}

export default async function AuthorProfilePage({ params }: AuthorPageProps) {
  const { slug } = await params;
  const author = store.getAuthorBySlug(slug);

  if (!author) {
    notFound();
  }

  const authorArticles = store.getArticles().filter(a => a.author.slug === author.slug);

  return (
    <div className="max-w-[82.5rem] mx-auto px-6 py-10">
      {/* Author Hero Card */}
      <div className="bg-white rounded-2xl p-8 border border-[#e2e8f0] shadow-sm mb-12 flex flex-col md:flex-row items-center md:items-start gap-8">
        <img
          src={author.avatar}
          alt={author.name}
          className="w-32 h-32 rounded-2xl object-cover shadow-md border-2 border-white shrink-0"
        />

        <div className="flex-1 text-center md:text-left">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 mb-2">
            <h1 className="font-headline text-3xl font-extrabold text-[#0b1c30]">
              {author.name}
            </h1>
            {author.verified && (
              <span className="material-symbols-outlined text-[#2563eb] text-[22px]" title="Verified Editorial Fellow">
                verified
              </span>
            )}
            <span className="px-2.5 py-0.5 rounded-full bg-[#eff4ff] text-[#2563eb] text-[10px] font-bold uppercase tracking-wider">
              NewsFront Fellow
            </span>
          </div>

          <p className="text-sm font-semibold text-[#005b7c] mb-3">
            {author.title}
          </p>

          <p className="text-sm text-[#434655] leading-relaxed max-w-3xl mb-6">
            {author.bio}
          </p>

          {/* Credentials Chips */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 mb-6">
            {author.credentials.map((cred, i) => (
              <span key={i} className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-medium">
                🎓 {cred}
              </span>
            ))}
          </div>

          {/* Stats Metrics */}
          <div className="pt-6 border-t border-slate-100 flex items-center justify-center md:justify-start gap-8 text-xs">
            <div>
              <span className="font-headline text-xl font-bold text-[#0b1c30] block">
                {authorArticles.length}
              </span>
              <span className="text-slate-400">Published Investigations</span>
            </div>
            <div>
              <span className="font-headline text-xl font-bold text-[#0b1c30] block">
                {(author.totalViews || 500000).toLocaleString()}+
              </span>
              <span className="text-slate-400">Lifetime Readership</span>
            </div>
          </div>
        </div>
      </div>

      {/* Author's Articles Feed */}
      <div>
        <h2 className="font-headline text-2xl font-bold text-[#0b1c30] mb-6">
          Authored Investigations & Technical Briefs ({authorArticles.length})
        </h2>

        {authorArticles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {authorArticles.map((article) => (
              <ArticleCard key={article.id} article={article} variant="feed" />
            ))}
          </div>
        ) : (
          <p className="text-sm text-slate-500 py-10 text-center">No articles found for this author yet.</p>
        )}
      </div>
    </div>
  );
}
