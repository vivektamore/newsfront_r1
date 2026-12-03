import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { store } from '@/lib/store';
import { ArticleCard } from '@/components/ui/ArticleCard';
import { absoluteUrl, SITE_NAME } from '@/lib/siteConfig';
import { AdUnit } from '@/components/ads/AdUnit';

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = store.getArticleBySlug(slug);
  if (!article) return { title: 'Article Not Found | Unleash Search Optimization' };

  return {
    title: `${article.title} | Unleash Search Optimization`,
    description: article.deck || article.summary,
    alternates: {
      canonical: article.seo.canonicalUrl || absoluteUrl(`/article/${slug}`),
    },
    openGraph: {
      title: article.title,
      description: article.deck,
      images: [article.heroImage.url],
      type: 'article',
      publishedTime: article.publishedAt,
      authors: [article.author.name],
    },
  };
}

export default async function ArticleDetailsPage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = store.getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = store.getArticles({ category: article.category, limit: 3 }).filter(a => a.id !== article.id);
  const settings = store.getSiteSettings();
  const adsenseClientId = (settings.adsenseClientId || process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID || '').trim();
  const adsenseSlotId = (settings.adsenseSlotId || process.env.NEXT_PUBLIC_ADSENSE_SLOT_ID || '').trim();
  const canonicalUrl = article.seo.canonicalUrl || absoluteUrl(`/article/${slug}`);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': article.seo.schemaType || 'NewsArticle',
        mainEntityOfPage: canonicalUrl,
        headline: article.title,
        description: article.deck || article.summary,
        image: [article.heroImage.url],
        datePublished: article.publishedAt,
        dateModified: article.updatedAt || article.publishedAt,
        author: {
          '@type': 'Person',
          name: article.author.name,
          url: absoluteUrl(`/authors/${article.author.slug}`),
        },
        publisher: {
          '@type': 'Organization',
          name: SITE_NAME,
          logo: {
            '@type': 'ImageObject',
            url: absoluteUrl('/logo.png'),
          },
        },
      },
      ...(article.faqs && article.faqs.length > 0
        ? [
            {
              '@type': 'FAQPage',
              mainEntity: article.faqs.map((faq) => ({
                '@type': 'Question',
                name: faq.question,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: faq.answer,
                },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <article className="w-full pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* Breadcrumbs */}
      <div className="max-w-[55rem] mx-auto px-6 pt-6 pb-4">
        <nav className="flex items-center gap-2 text-xs text-slate-500">
          <Link href="/" className="hover:text-[#2563eb]">Home</Link>
          <span>/</span>
          <Link href={`/category/${article.category}`} className="hover:text-[#2563eb] capitalize">
            {article.category}
          </Link>
          <span>/</span>
          <span className="truncate max-w-[200px] text-slate-800 font-medium">{article.title}</span>
        </nav>
      </div>

      {/* Article Header */}
      <header className="max-w-[55rem] mx-auto px-6 pt-4 pb-8">
        <div className="flex items-center gap-2 mb-4">
          <span className="px-3 py-1 rounded-full bg-[#eff4ff] text-[#2563eb] text-xs font-bold uppercase tracking-wider">
            {article.subcategory || article.category}
          </span>
          <span className="text-xs text-slate-400 font-mono">
            {article.readingTimeMinutes} min read
          </span>
        </div>

        <h1 className="font-headline text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0b1c30] tracking-tight leading-tight mb-4">
          {article.title}
        </h1>

        <p className="text-lg sm:text-xl text-[#434655] leading-relaxed mb-6 font-normal">
          {article.deck}
        </p>

        {/* Byline Strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 py-4 border-y border-[#e2e8f0]">
          <Link href={`/authors/${article.author.slug}`} className="flex items-center gap-3 group">
            <img
              src={article.author.avatar}
              alt={article.author.name}
              className="w-12 h-12 rounded-full object-cover border border-slate-200 shadow-sm"
            />
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-sm text-[#0b1c30] group-hover:text-[#2563eb] transition-colors">
                  {article.author.name}
                </span>
                {article.author.verified && (
                  <span className="material-symbols-outlined text-[16px] text-[#2563eb]">verified</span>
                )}
              </div>
              <p className="text-xs text-slate-500">
                {article.author.title}
              </p>
            </div>
          </Link>

          <div className="text-right text-xs text-slate-500">
            <div>Published: {new Date(article.publishedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</div>
            {article.updatedAt && (
              <div className="text-slate-400 text-[11px]">Updated: {new Date(article.updatedAt).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</div>
            )}
          </div>
        </div>
      </header>

      {/* Hero Image */}
      <div className="max-w-[65rem] mx-auto px-6 mb-10">
        <div className="aspect-[16/9] w-full rounded-2xl overflow-hidden shadow-md bg-slate-100">
          <img
            src={article.heroImage.url}
            alt={article.heroImage.alt}
            className="w-full h-full object-cover"
          />
        </div>
        {article.heroImage.caption && (
          <p className="text-xs text-slate-500 text-center mt-2 italic">
            {article.heroImage.caption}
          </p>
        )}
      </div>

      {/* Main Prose Content */}
      <div className="max-w-[48rem] mx-auto px-6">
        <div
          className="prose prose-slate max-w-none text-[#0b1c30] leading-relaxed text-lg"
          dangerouslySetInnerHTML={{ __html: article.content }}
        />

        <AdUnit clientId={adsenseClientId} slotId={adsenseSlotId} />

        {/* FAQs Section */}
        {article.faqs && article.faqs.length > 0 && (
          <div className="mt-12 pt-8 border-t border-[#e2e8f0]">
            <h3 className="font-headline text-2xl font-bold text-[#0b1c30] mb-4">
              Frequently Asked Questions
            </h3>
            <div className="space-y-4">
              {article.faqs.map((faq, i) => (
                <div key={i} className="bg-[#eff4ff] rounded-xl p-5 border border-[#dce9ff]">
                  <h4 className="font-bold text-sm text-[#0b1c30] mb-2">{faq.question}</h4>
                  <p className="text-sm text-[#434655] leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Sources & Citations */}
        {article.sources && article.sources.length > 0 && (
          <div className="mt-10 pt-6 border-t border-[#e2e8f0]">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
              Source Telemetry & Verified Citations
            </h4>
            <ul className="space-y-1.5 text-xs text-slate-600">
              {article.sources.map((src, i) => (
                <li key={i} className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-xs text-[#10b981]">check_circle</span>
                  <a href={src.url} target="_blank" rel="noopener noreferrer" className="hover:text-[#2563eb] underline">
                    {src.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Author Bio Card */}
        <div className="mt-12 bg-white rounded-2xl p-6 border border-[#e2e8f0] shadow-sm flex flex-col sm:flex-row items-center sm:items-start gap-5">
          <img
            src={article.author.avatar}
            alt={article.author.name}
            className="w-16 h-16 rounded-full object-cover shadow-sm shrink-0"
          />
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="font-bold text-base text-[#0b1c30]">{article.author.name}</span>
              <span className="px-2 py-0.5 rounded-full bg-[#eff4ff] text-[#2563eb] text-[10px] font-bold">
                Editorial Fellow
              </span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed mb-3">
              {article.author.bio}
            </p>
            <Link
              href={`/authors/${article.author.slug}`}
              className="text-xs font-bold text-[#2563eb] hover:underline"
            >
              View {article.author.name}&apos;s Author Profile &amp; Archive →
            </Link>
          </div>
        </div>
      </div>

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <div className="max-w-[82.5rem] mx-auto px-6 mt-16 pt-12 border-t border-[#e2e8f0]">
          <h2 className="font-headline text-2xl font-bold text-[#0b1c30] mb-6">
            Recommended Editorial Investigations
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedArticles.map((rel) => (
              <ArticleCard key={rel.id} article={rel} variant="feed" />
            ))}
          </div>
        </div>
      )}
    </article>
  );
}
