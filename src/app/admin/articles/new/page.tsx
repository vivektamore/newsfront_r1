'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { AuthorType } from '@/types';
import { WysiwygEditor } from '@/components/admin/WysiwygEditor';
import { CATEGORY_DEFINITIONS, getSubcategoriesForCategory, PrimaryCategorySlug } from '@/lib/categories';

function ArticleEditorContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const editId = searchParams.get('id');

  // Form states
  const [title, setTitle] = useState('');
  const [deck, setDeck] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState<PrimaryCategorySlug>('ai');
  const [subcategory, setSubcategory] = useState(CATEGORY_DEFINITIONS.ai.subcategories[0]);
  const [status, setStatus] = useState<'draft' | 'pending_review' | 'published'>('draft');
  const [slug, setSlug] = useState('');
  const [heroImageUrl, setHeroImageUrl] = useState('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80');
  const [heroImageAlt, setHeroImageAlt] = useState('');
  const [authorId, setAuthorId] = useState('');
  const [authors, setAuthors] = useState<AuthorType[]>([]);
  const [seoTitle, setSeoTitle] = useState('');
  const [seoDescription, setSeoDescription] = useState('');
  const [keywords, setKeywords] = useState('generative ai, search, telemetry');
  const [isFeatured, setIsFeatured] = useState(false);
  const [isTrending, setIsTrending] = useState(false);

  // UI state
  const [activeMobileTab, setActiveMobileTab] = useState<'editor' | 'blocks' | 'settings'>('editor');
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccessMsg, setSaveSuccessMsg] = useState<{ text: string; slug?: string } | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [aiGenerating, setAiGenerating] = useState(false);

  // Load authors
  useEffect(() => {
    fetch('/api/authors')
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.authors)) {
          setAuthors(data.authors);
          if (data.authors.length > 0 && !authorId) {
            setAuthorId(data.authors[0].id);
          }
        }
      })
      .catch((err) => console.error('Failed to load authors:', err));
  }, []);

  // If editId, load article
  useEffect(() => {
    if (editId) {
      fetch(`/api/articles/${editId}`)
        .then((res) => res.json())
        .then((data) => {
          if (data && data.article) {
            const a = data.article;
            setTitle(a.title || '');
            setDeck(a.deck || '');
            setContent(a.content || '');
            setCategory(a.category || 'ai');
            setSubcategory(a.subcategory || '');
            setStatus(a.status || 'draft');
            setSlug(a.slug || '');
            setHeroImageUrl(a.heroImage?.url || '');
            setHeroImageAlt(a.heroImage?.alt || '');
            if (a.author?.id) setAuthorId(a.author.id);
            setSeoTitle(a.seo?.title || a.title);
            setSeoDescription(a.seo?.description || a.deck);
            setKeywords(a.seo?.keywords?.join(', ') || '');
            setIsFeatured(!!a.isFeatured);
            setIsTrending(!!a.isTrending);
          }
        })
        .catch((err) => console.error('Failed to load article:', err));
    }
  }, [editId]);

  const handleSave = async (targetStatus?: 'draft' | 'published') => {
    if (!title.trim()) {
      setErrorMessage('Please provide an article headline before saving.');
      return;
    }

    setIsSaving(true);
    setErrorMessage(null);
    setSaveSuccessMsg(null);

    const chosenStatus = targetStatus || status;
    const finalSlug = slug.trim() || title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || `article-${Date.now()}`;

    const selectedAuthor = authors.find(a => a.id === authorId) || authors[0];

    const payload = {
      id: editId || undefined,
      title: title.trim(),
      deck: deck.trim(),
      content: content.trim(),
      category,
      subcategory: subcategory.trim() || 'General',
      status: chosenStatus,
      slug: finalSlug,
      author: selectedAuthor,
      heroImage: {
        url: heroImageUrl.trim() || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
        alt: heroImageAlt.trim() || title.trim(),
      },
      isFeatured,
      isTrending,
      seo: {
        title: seoTitle.trim() || title.trim(),
        description: seoDescription.trim() || deck.trim(),
        keywords: keywords.split(',').map((k) => k.trim()).filter(Boolean),
      },
    };

    try {
      const res = await fetch('/api/articles', {
        method: editId ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (data.success && data.article) {
        setStatus(data.article.status);
        setSlug(data.article.slug);
        setSaveSuccessMsg({
          text: chosenStatus === 'published' ? 'Article published live to newsroom!' : 'Article draft saved successfully.',
          slug: data.article.slug,
        });

        if (!editId && data.article.id) {
          router.replace(`/admin/articles/new?id=${data.article.id}`);
        }
      } else {
        setErrorMessage(data.error || 'Failed to save article.');
      }
    } catch (err: any) {
      console.error('Error saving article:', err);
      setErrorMessage(err.message || 'Network error saving article.');
    } finally {
      setIsSaving(false);
    }
  };

  const availableSubcategories = getSubcategoriesForCategory(category);

  const handleCategoryChange = (nextCategory: PrimaryCategorySlug) => {
    setCategory(nextCategory);
    const nextSubs = getSubcategoriesForCategory(nextCategory);
    if (!nextSubs.includes(subcategory)) {
      setSubcategory(nextSubs[0] || '');
    }
  };

  const handleAiOutline = () => {
    setAiGenerating(true);
    setTimeout(() => {
      const sampleTitle = title || 'Next-Generation Neural Embeddings & Vector Indexing in Enterprise Search';
      setTitle(sampleTitle);
      setDeck('Comprehensive benchmark evaluating multi-vector index structures against traditional BM25 inverted indexes in live production workloads.');
      setContent(
        `<p class="dropcap">As enterprise corpora expand into the multi-petabyte regime, conventional lexical token indexes face fundamental semantic degradation when evaluating complex multi-clause inquiries.</p>\n\n<h2>The Architecture of Multi-Vector Traversal</h2>\n<p>By coupling dense vector representations with hierarchical navigable small-world (HNSW) graph layers, query evaluation latency drops by 58% while contextual recall across dense semantic queries increases by 2.4x.</p>\n\n<blockquote>\n  "Deterministic citation grounding is the single most critical differentiator between experimental LLM demos and dependable enterprise decision systems."\n  <cite>— NewsFront Research Observatory</cite>\n</blockquote>\n\n<h2>Key Benchmark Observations</h2>\n<p>Our audit of 4.8 million enterprise queries reveals that hybrid retrieval—combining BM25 lexical signals with dense vector cosine similarity—outperformed pure vector approaches in 84% of specialized domain queries.</p>`
      );
      setCategory('ai');
      setSubcategory('AI Models and LLMs');
      setKeywords('vector search, embeddings, enterprise retrieval, hnsw, bm25');
      setHeroImageUrl('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80');
      setAiGenerating(false);
    }, 800);
  };

  return (
    <div className="flex flex-col space-y-4 max-w-7xl mx-auto">
      {/* Top Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b border-[#e2e8f0]">
        <div className="flex items-center gap-3">
          <Link href="/admin/articles" className="p-1 text-slate-400 hover:text-slate-800 rounded-lg hover:bg-slate-100 transition-colors">
            <span className="material-symbols-outlined text-[20px]">arrow_back</span>
          </Link>
          <div>
            <h1 className="font-headline text-lg sm:text-xl font-bold text-[#0b1c30]">
              {editId ? 'Edit Article' : 'Professional Newsroom Article Editor'}
            </h1>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-[11px] text-slate-500 font-mono">
                Status:{' '}
                <strong className={`uppercase ${status === 'published' ? 'text-[#10b981]' : 'text-[#2563eb]'}`}>
                  {status}
                </strong>
              </span>
              {slug && status === 'published' && (
                <Link
                  href={`/article/${slug}`}
                  target="_blank"
                  className="inline-flex items-center gap-1 text-[11px] text-[#2563eb] hover:underline font-bold"
                >
                  <span>View Live Article</span>
                  <span className="material-symbols-outlined text-[12px]">open_in_new</span>
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => handleSave('draft')}
            disabled={isSaving}
            className="px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-50 transition-colors"
          >
            {isSaving ? 'Saving...' : 'Save Draft'}
          </button>
          <button
            type="button"
            onClick={() => handleSave('published')}
            disabled={isSaving}
            className="px-4 py-1.5 sm:px-5 sm:py-2 rounded-lg bg-[#2563eb] text-white text-xs font-bold hover:bg-[#1d4ed8] transition-colors shadow-sm flex items-center gap-1.5"
          >
            <span className="material-symbols-outlined text-[16px]">publish</span>
            {isSaving ? 'Publishing...' : 'Publish Live Now'}
          </button>
        </div>
      </div>

      {/* Prominent Live Success Banner */}
      {saveSuccessMsg && (
        <div className="p-4 rounded-xl bg-[#ecfdf5] border border-[#a7f3d0] flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm animate-in fade-in duration-200">
          <div className="flex items-center gap-2.5">
            <span className="material-symbols-outlined text-[#059669] text-[22px]">check_circle</span>
            <div>
              <p className="text-xs font-bold text-[#065f46]">{saveSuccessMsg.text}</p>
              <p className="text-[11px] text-[#047857]">The database synchronizer and public cache have been updated.</p>
            </div>
          </div>
          {saveSuccessMsg.slug && (
            <Link
              href={`/article/${saveSuccessMsg.slug}`}
              target="_blank"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#059669] text-white text-xs font-bold rounded-lg hover:bg-[#047857] transition-colors shadow-xs"
            >
              <span>Test Live Page</span>
              <span className="material-symbols-outlined text-[14px]">open_in_new</span>
            </Link>
          )}
        </div>
      )}

      {/* Error Alert */}
      {errorMessage && (
        <div className="p-3.5 rounded-xl bg-[#fef2f2] border border-[#fecaca] text-[#991b1b] text-xs font-semibold flex items-center gap-2">
          <span className="material-symbols-outlined text-[18px]">error</span>
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Mobile Tab Navigation (< lg) */}
      <div className="flex lg:hidden border-b border-slate-200 bg-white rounded-lg p-1 shadow-xs">
        <button
          type="button"
          onClick={() => setActiveMobileTab('editor')}
          className={`flex-1 py-2 text-xs font-bold rounded-md transition-colors ${
            activeMobileTab === 'editor' ? 'bg-[#2563eb] text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          ✍️ Main Editor
        </button>
        <button
          type="button"
          onClick={() => setActiveMobileTab('blocks')}
          className={`flex-1 py-2 text-xs font-bold rounded-md transition-colors ${
            activeMobileTab === 'blocks' ? 'bg-[#2563eb] text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          🧩 Blocks & AI
        </button>
        <button
          type="button"
          onClick={() => setActiveMobileTab('settings')}
          className={`flex-1 py-2 text-xs font-bold rounded-md transition-colors ${
            activeMobileTab === 'settings' ? 'bg-[#2563eb] text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          ⚙️ Settings & SEO
        </button>
      </div>

      {/* Three Panel Studio Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Structure & AI Assistant (3 Cols) */}
        <div
          className={`lg:col-span-3 bg-white rounded-xl border border-[#e2e8f0] p-4 flex-col justify-between space-y-6 shadow-xs ${
            activeMobileTab === 'blocks' ? 'flex' : 'hidden lg:flex'
          }`}
        >
          <div>
            <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-100">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Content Blocks</span>
              <span className="text-[10px] text-[#2563eb] font-mono font-bold">PALETTE</span>
            </div>

            <div className="space-y-1.5">
              {[
                { label: 'H2 Section Heading', code: '<h2>Section Heading</h2>\n<p>Contextual explanation goes here...</p>\n' },
                { label: 'H3 Subsection', code: '<h3>Technical Subhead</h3>\n' },
                { label: 'Broadsheet Dropcap (¶)', code: '<p class="dropcap">Opening investigative sentence featuring broadsheet dropcap initial typography...</p>\n' },
                { label: 'Editorial Pull Quote', code: '<blockquote>\n  "High-impact editorial quote from industry expert or telemetry"\n  <cite>— Source Authority</cite>\n</blockquote>\n' },
                { label: 'Data Telemetry Callout', code: '<div class="p-4 bg-[#eff4ff] rounded-xl border border-[#dce9ff]">\n  <strong>Key Empirical Finding:</strong> Observation details with verifiable metrics.\n</div>\n' },
                { label: 'Interactive FAQ Block', code: '<div class="faq-item">\n  <h4>Frequently Asked Question?</h4>\n  <p>Definitive, zero-fluff editorial response.</p>\n</div>\n' },
                { label: 'Data Matrix Table', code: '<table class="w-full border-collapse border border-slate-200 text-xs my-4">\n  <thead>\n    <tr class="bg-slate-100">\n      <th class="border p-2">Architecture</th>\n      <th class="border p-2">Latency</th>\n      <th class="border p-2">Recall</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td class="border p-2 font-mono">HNSW Dense Graph</td>\n      <td class="border p-2 text-green-600 font-bold">12ms</td>\n      <td class="border p-2 font-bold">98.4%</td>\n    </tr>\n  </tbody>\n</table>\n' },
              ].map((item, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setContent((prev) => prev ? prev + '\n\n' + item.code : item.code)}
                  className="w-full text-left px-3 py-2 rounded-lg bg-slate-50 hover:bg-[#eff4ff] text-xs font-medium text-slate-700 flex items-center justify-between transition-colors border border-slate-100"
                >
                  <span>{item.label}</span>
                  <span className="material-symbols-outlined text-xs text-slate-400">add</span>
                </button>
              ))}
            </div>

            {/* AI Newsroom Copilot */}
            <div className="mt-6 pt-4 border-t border-slate-200">
              <span className="text-xs font-bold uppercase tracking-wider text-[#2563eb] block mb-2">
                AI Editorial Assistant
              </span>
              <p className="text-[11px] text-slate-500 mb-3">
                Auto-generate investigative thesis, key technical subheadings, and empirical telemetry blocks.
              </p>
              <button
                type="button"
                onClick={handleAiOutline}
                disabled={aiGenerating}
                className="w-full py-2.5 rounded-lg bg-[#101b32] text-white text-xs font-bold hover:bg-slate-800 transition-colors shadow-sm flex items-center justify-center gap-1.5"
              >
                <span className="material-symbols-outlined text-[16px] text-[#38bdf8]">smart_toy</span>
                {aiGenerating ? 'Synthesizing...' : 'Generate Full Draft'}
              </button>
            </div>
          </div>
        </div>

        {/* Center: Main Editor (6 Cols) */}
        <div
          className={`lg:col-span-6 bg-white rounded-xl border border-[#e2e8f0] p-4 sm:p-6 flex-col space-y-5 shadow-xs ${
            activeMobileTab === 'editor' ? 'flex' : 'hidden lg:flex'
          }`}
        >
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
              Headline *
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Autonomous Multi-Agent Workflows Redefine Enterprise Publishing"
              className="w-full px-4 py-2.5 sm:py-3 rounded-lg border border-slate-200 text-base sm:text-lg font-bold text-[#0b1c30] focus:outline-none focus:ring-2 focus:ring-[#2563eb]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
              Deck / Standfirst
            </label>
            <textarea
              rows={2}
              value={deck}
              onChange={(e) => setDeck(e.target.value)}
              placeholder="High-impact 2-sentence journalistic summary deck that hooks executive readers..."
              className="w-full px-4 py-2 rounded-lg border border-slate-200 text-xs sm:text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#2563eb]"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                Article Body & Visual Prose (WYSIWYG & HTML)
              </label>
              <span className="text-[10px] text-[#2563eb] font-mono font-bold">
                RICH EDITOR
              </span>
            </div>
            <WysiwygEditor
              value={content}
              onChange={setContent}
              placeholder="Compose investigative longform story. Format visually or switch to <HTML> mode for custom tags..."
              minHeight="380px"
            />
          </div>
        </div>

        {/* Right: Metadata & SEO (3 Cols) */}
        <div
          className={`lg:col-span-3 bg-white rounded-xl border border-[#e2e8f0] p-4 space-y-4 shadow-xs ${
            activeMobileTab === 'settings' ? 'block' : 'hidden lg:block'
          }`}
        >
          <div className="pb-2 border-b border-slate-100 flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Settings & Publishing</span>
            <span className="material-symbols-outlined text-[18px] text-slate-400">tune</span>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Author Bylines</label>
            <select
              value={authorId}
              onChange={(e) => setAuthorId(e.target.value)}
              className="w-full p-2 rounded-lg border border-slate-200 text-xs font-semibold text-[#0b1c30]"
            >
              {authors.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.name} — {a.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Primary Channel</label>
            <select
              value={category}
              onChange={(e) => handleCategoryChange(e.target.value as PrimaryCategorySlug)}
              className="w-full p-2 rounded-lg border border-slate-200 text-xs font-semibold text-[#0b1c30] bg-white focus:outline-none focus:ring-2 focus:ring-[#2563eb]"
            >
              {Object.values(CATEGORY_DEFINITIONS).map((cat) => (
                <option key={cat.slug} value={cat.slug}>
                  {cat.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Subcategory</label>
            <select
              value={subcategory}
              onChange={(e) => setSubcategory(e.target.value)}
              className="w-full p-2 rounded-lg border border-slate-200 text-xs font-semibold text-[#0b1c30] bg-white focus:outline-none focus:ring-2 focus:ring-[#2563eb]"
            >
              {subcategory && !availableSubcategories.includes(subcategory) && (
                <option value={subcategory}>{subcategory} (Current)</option>
              )}
              {availableSubcategories.map((sub) => (
                <option key={sub} value={sub}>
                  {sub}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Hero Image URL</label>
            <input
              type="text"
              value={heroImageUrl}
              onChange={(e) => setHeroImageUrl(e.target.value)}
              placeholder="https://..."
              className="w-full p-2 rounded-lg border border-slate-200 text-xs text-[#0b1c30]"
            />
            {heroImageUrl && (
              <div className="mt-2 aspect-video rounded-lg overflow-hidden border border-slate-200 relative bg-slate-100">
                <img src={heroImageUrl} alt="Hero Preview" className="w-full h-full object-cover" />
              </div>
            )}
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">URL Slug</label>
            <input
              type="text"
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              placeholder="auto-generated-from-headline"
              className="w-full p-2 rounded-lg border border-slate-200 text-xs font-mono text-slate-700"
            />
          </div>

          <div className="flex items-center gap-4 pt-2">
            <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-700">
              <input
                type="checkbox"
                checked={isFeatured}
                onChange={(e) => setIsFeatured(e.target.checked)}
                className="rounded border-slate-300 text-[#2563eb]"
              />
              Featured Story
            </label>
            <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-700">
              <input
                type="checkbox"
                checked={isTrending}
                onChange={(e) => setIsTrending(e.target.checked)}
                className="rounded border-slate-300 text-[#2563eb]"
              />
              Trending
            </label>
          </div>

          <div className="pt-3 border-t border-slate-100">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2">SEO Metadata</span>
            <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">SEO Title</label>
            <input
              type="text"
              value={seoTitle}
              onChange={(e) => setSeoTitle(e.target.value)}
              placeholder="SEO Title Tag..."
              className="w-full p-2 rounded-lg border border-slate-200 text-xs text-[#0b1c30] mb-2"
            />

            <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Meta Description</label>
            <textarea
              rows={2}
              value={seoDescription}
              onChange={(e) => setSeoDescription(e.target.value)}
              placeholder="Search engine summary snippet..."
              className="w-full p-2 rounded-lg border border-slate-200 text-xs text-[#0b1c30] mb-2"
            />

            <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Target Keywords</label>
            <input
              type="text"
              value={keywords}
              onChange={(e) => setKeywords(e.target.value)}
              placeholder="comma, separated, keywords"
              className="w-full p-2 rounded-lg border border-slate-200 text-xs text-[#0b1c30]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ArticleEditorPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-xs text-slate-400 font-mono">Loading newsroom editor...</div>}>
      <ArticleEditorContent />
    </Suspense>
  );
}
