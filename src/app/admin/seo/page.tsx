'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function AdminSeoControlCenter() {
  const [googleSiteVerification, setGoogleSiteVerification] = useState('');
  const [bingSiteVerification, setBingSiteVerification] = useState('');
  const [siteUrl, setSiteUrl] = useState('https://unleashsearchoptimization.com');
  const [stats, setStats] = useState<{ publishedArticles: number; webStories: number; sitemapUrls: number }>({
    publishedArticles: 0,
    webStories: 0,
    sitemapUrls: 10,
  });
  const [isSaving, setIsSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/settings', { cache: 'no-store' })
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.settings) {
          setGoogleSiteVerification(data.settings.googleSiteVerification || '');
          setBingSiteVerification(data.settings.bingSiteVerification || '');
        }
        if (data.stats) setStats(data.stats);
        if (data.environment?.siteUrl) setSiteUrl(data.environment.siteUrl);
      })
      .catch((err) => console.error('Failed to load SEO settings:', err));
  }, []);

  const handleSaveVerification = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setStatusMessage(null);
    try {
      const res = await fetch('/api/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          googleSiteVerification: googleSiteVerification.trim(),
          bingSiteVerification: bingSiteVerification.trim(),
        }),
      });
      const data = await res.json();
      if (data.success) {
        setStatusMessage('✓ Search Console & Bing verification meta tags saved and live in <head>.');
      } else {
        setStatusMessage(data.error || 'Failed to save verification codes.');
      }
    } catch (err: any) {
      setStatusMessage(err.message || 'Network error saving SEO verification.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-8 max-w-5xl">
      {/* Header */}
      <div className="pb-4 border-b border-[#e2e8f0]">
        <div className="flex items-center gap-2 mb-1">
          <span className="material-symbols-outlined text-[#2563eb] text-[24px]">query_stats</span>
          <span className="text-xs font-bold uppercase tracking-wider text-[#2563eb]">
            Search Engine Indexing &amp; Discovery
          </span>
        </div>
        <h1 className="font-headline text-2xl font-extrabold text-[#0b1c30]">
          SEO Control Center &amp; Search Engine Visibility
        </h1>
        <p className="text-xs text-[#434655] mt-1">
          Manage Google Search Console verification, Bing Webmaster meta tags, live XML sitemaps, and crawler directives.
        </p>
      </div>

      {/* Live Crawl Endpoints */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-[#e2e8f0] shadow-sm">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Sitemap URLs</span>
          <span className="font-headline text-2xl font-extrabold text-[#0b1c30] mt-1 block">{stats.sitemapUrls}</span>
          <Link href="/sitemap.xml" target="_blank" className="text-xs font-bold text-[#2563eb] hover:underline mt-1 block">
            Inspect /sitemap.xml →
          </Link>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#e2e8f0] shadow-sm">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Robots Directives</span>
          <span className="font-headline text-lg font-extrabold text-[#10b981] mt-1 block">Crawlers Allowed</span>
          <Link href="/robots.txt" target="_blank" className="text-xs font-bold text-[#2563eb] hover:underline mt-1 block">
            Inspect /robots.txt →
          </Link>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#e2e8f0] shadow-sm">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">RSS Feed</span>
          <span className="font-headline text-lg font-extrabold text-[#0b1c30] mt-1 block">{stats.publishedArticles} Articles</span>
          <Link href="/rss.xml" target="_blank" className="text-xs font-bold text-[#2563eb] hover:underline mt-1 block">
            Inspect /rss.xml →
          </Link>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#e2e8f0] shadow-sm">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Search Verification</span>
          <span className={`font-headline text-lg font-extrabold mt-1 block ${googleSiteVerification ? 'text-[#10b981]' : 'text-amber-600'}`}>
            {googleSiteVerification ? 'Tag Active' : 'Pending Code'}
          </span>
          <span className="text-[11px] text-slate-400 mt-1 block">NewsArticle + FAQ Schema</span>
        </div>
      </div>

      {/* Site Ownership Verification Form */}
      <form onSubmit={handleSaveVerification} className="bg-white rounded-2xl border border-[#e2e8f0] p-6 shadow-sm space-y-5">
        <div>
          <h3 className="font-headline text-base font-bold text-[#0b1c30]">
            Search Engine Ownership Verification (&lt;head&gt; Meta Tags)
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            In Google Search Console, choose <strong>URL prefix</strong> ({siteUrl}) → <strong>HTML tag</strong>, and paste only the <code>content=&quot;...&quot;</code> token below.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
              Google Search Console Verification Token
            </label>
            <input
              type="text"
              value={googleSiteVerification}
              onChange={(e) => setGoogleSiteVerification(e.target.value)}
              placeholder="e.g. abc123XYZ_google_verification_token"
              className="w-full p-2.5 rounded-lg border border-slate-200 text-xs font-mono text-[#0b1c30]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
              Bing Webmaster Verification Token (Optional)
            </label>
            <input
              type="text"
              value={bingSiteVerification}
              onChange={(e) => setBingSiteVerification(e.target.value)}
              placeholder="e.g. 0123456789ABCDEF..."
              className="w-full p-2.5 rounded-lg border border-slate-200 text-xs font-mono text-[#0b1c30]"
            />
          </div>
        </div>

        <div className="pt-2 flex flex-wrap items-center gap-4">
          <button
            type="submit"
            disabled={isSaving}
            className="px-6 py-2.5 rounded-lg bg-[#2563eb] hover:bg-[#1d4ed8] disabled:opacity-60 text-white text-xs font-bold shadow-sm transition-colors"
          >
            {isSaving ? 'Saving...' : 'Save Verification Tokens'}
          </button>
          {statusMessage && <span className="text-xs font-semibold text-[#059669]">{statusMessage}</span>}
        </div>
      </form>

      {/* External Submission Links */}
      <div className="bg-white rounded-2xl border border-[#e2e8f0] p-6 shadow-sm space-y-3">
        <h3 className="font-headline text-base font-bold text-[#0b1c30]">
          Submit Your Site to Search Engines
        </h3>
        <ol className="list-decimal list-inside space-y-2 text-xs text-slate-600">
          <li>
            Open{' '}
            <a href="https://search.google.com/search-console" target="_blank" rel="noreferrer" className="text-[#2563eb] font-bold hover:underline">
              Google Search Console
            </a>{' '}
            and verify ownership using the HTML tag above (or a DNS TXT record).
          </li>
          <li>
            Inside Search Console → <strong>Sitemaps</strong>, submit{' '}
            <code className="px-1.5 py-0.5 rounded bg-slate-100 font-mono text-[#0b1c30]">{siteUrl}/sitemap.xml</code>.
          </li>
          <li>
            Import your verified property into{' '}
            <a href="https://www.bing.com/webmasters" target="_blank" rel="noreferrer" className="text-[#2563eb] font-bold hover:underline">
              Bing Webmaster Tools
            </a>{' '}
            so Bing, DuckDuckGo, and AI search engines index every new article.
          </li>
          <li>
            Test rich structured data with{' '}
            <a
              href={`https://search.google.com/test/rich-results?url=${encodeURIComponent(siteUrl)}`}
              target="_blank"
              rel="noreferrer"
              className="text-[#2563eb] font-bold hover:underline"
            >
              Google Rich Results Test →
            </a>
          </li>
        </ol>
      </div>
    </div>
  );
}
