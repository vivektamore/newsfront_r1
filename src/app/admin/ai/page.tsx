'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { CATEGORY_DEFINITIONS, getSubcategoriesForCategory, PrimaryCategorySlug } from '@/lib/categories';

export default function AiIntelligenceAdminPage() {
  const [provider, setProvider] = useState<'openai' | 'anthropic' | 'gemini'>('openai');
  const [topicPrompt, setTopicPrompt] = useState('Google March 2025 Core Update recovery strategies for technical publishers');
  const [category, setCategory] = useState<PrimaryCategorySlug>('seo');
  const [subcategory, setSubcategory] = useState(CATEGORY_DEFINITIONS.seo.subcategories[0]);
  const [publishMode, setPublishMode] = useState<'draft' | 'published'>('draft');
  const [isGenerating, setIsGenerating] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [generatedArticle, setGeneratedArticle] = useState<any>(null);

  // Auto-blog scheduler config
  const [autoBlogEnabled, setAutoBlogEnabled] = useState(false);
  const [autoBlogProvider, setAutoBlogProvider] = useState<'openai' | 'anthropic' | 'gemini'>('openai');
  const [autoBlogIntervalHours, setAutoBlogIntervalHours] = useState(12);
  const [autoBlogCategory, setAutoBlogCategory] = useState<PrimaryCategorySlug>('ai');
  const [autoBlogAutoPublish, setAutoBlogAutoPublish] = useState(false);
  const [autoBlogTopicsText, setAutoBlogTopicsText] = useState('');
  const [lastAutoBlogRunAt, setLastAutoBlogRunAt] = useState<string | null>(null);
  const [envKeys, setEnvKeys] = useState<{
    openaiConfigured: boolean;
    geminiConfigured: boolean;
    anthropicConfigured: boolean;
  }>({ openaiConfigured: false, geminiConfigured: false, anthropicConfigured: false });
  const [savingAutoConfig, setSavingAutoConfig] = useState(false);
  const [autoConfigMessage, setAutoConfigMessage] = useState<string | null>(null);
  const [runningAutoCycle, setRunningAutoCycle] = useState(false);

  const availableSubcategories = getSubcategoriesForCategory(category);

  useEffect(() => {
    fetch('/api/settings', { cache: 'no-store' })
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.settings) {
          const s = data.settings;
          setAutoBlogEnabled(Boolean(s.autoBlogEnabled));
          setAutoBlogProvider(s.autoBlogProvider || 'openai');
          setAutoBlogIntervalHours(s.autoBlogIntervalHours || 12);
          setAutoBlogCategory(s.autoBlogCategory || 'ai');
          setAutoBlogAutoPublish(Boolean(s.autoBlogAutoPublish));
          setAutoBlogTopicsText(Array.isArray(s.autoBlogTopics) ? s.autoBlogTopics.join('\n') : '');
          setLastAutoBlogRunAt(s.lastAutoBlogRunAt || null);
        }
        if (data.environment) {
          setEnvKeys({
            openaiConfigured: Boolean(data.environment.openaiConfigured),
            geminiConfigured: Boolean(data.environment.geminiConfigured),
            anthropicConfigured: Boolean(data.environment.anthropicConfigured),
          });
        }
      })
      .catch((err) => console.error('Failed to load AI configuration:', err));
  }, []);

  const handleCategoryChange = (nextCat: PrimaryCategorySlug) => {
    setCategory(nextCat);
    const nextSubs = getSubcategoriesForCategory(nextCat);
    if (!nextSubs.includes(subcategory)) {
      setSubcategory(nextSubs[0] || '');
    }
  };

  const handleRunAiPipeline = async () => {
    setIsGenerating(true);
    setStatusMessage('1/3 Generating structured investigative article via configured AI provider...');

    try {
      const res = await fetch('/api/ai/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: topicPrompt,
          provider,
          category,
          subcategory,
          status: publishMode,
        }),
      });

      const data = await res.json();
      if (data.success && data.article) {
        setStatusMessage(
          `Complete (${data.mode === 'llm' ? `Live ${data.provider.toUpperCase()} API` : 'Structured Editorial Fallback'}). Saved as ${data.article.status.toUpperCase()}.`
        );
        setGeneratedArticle(data.article);
      } else {
        setStatusMessage(data.error || 'Generation failed.');
      }
    } catch {
      setStatusMessage('Error running AI pipeline.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSaveAutoBlogConfig = async () => {
    setSavingAutoConfig(true);
    setAutoConfigMessage(null);
    const topics = autoBlogTopicsText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    try {
      const res = await fetch('/api/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          autoBlogEnabled,
          autoBlogProvider,
          autoBlogIntervalHours: Number(autoBlogIntervalHours) || 12,
          autoBlogCategory,
          autoBlogAutoPublish,
          autoBlogTopics: topics,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setAutoConfigMessage('✓ Auto-Blog configuration saved to database.');
      } else {
        setAutoConfigMessage(data.error || 'Failed to save configuration.');
      }
    } catch (err: any) {
      setAutoConfigMessage(err.message || 'Network error saving configuration.');
    } finally {
      setSavingAutoConfig(false);
    }
  };

  const handleRunAutoCycleNow = async () => {
    setRunningAutoCycle(true);
    setAutoConfigMessage(null);
    try {
      const res = await fetch('/api/worker/run?autoblog=1', { cache: 'no-store' });
      const data = await res.json();
      if (data.success && data.autoBlog?.ran) {
        setLastAutoBlogRunAt(data.timestamp);
        setAutoConfigMessage(
          `✓ Auto-Blog generated "${data.autoBlog.articleSlug}" (${data.autoBlog.articleStatus}) via ${data.autoBlog.mode}.`
        );
      } else {
        setAutoConfigMessage(`Worker checked: ${data.autoBlog?.reason || 'No topic generated'}.`);
      }
    } catch (err: any) {
      setAutoConfigMessage(err.message || 'Error triggering auto-blog worker.');
    } finally {
      setRunningAutoCycle(false);
    }
  };

  return (
    <div className="space-y-8 max-w-5xl">
      {/* Title */}
      <div className="pb-4 border-b border-[#e2e8f0]">
        <div className="flex items-center gap-2 mb-1">
          <span className="material-symbols-outlined text-[#2563eb] text-[24px]">psychology</span>
          <span className="text-xs font-bold uppercase tracking-wider text-[#2563eb]">
            Autonomous Newsroom Engine
          </span>
        </div>
        <h1 className="font-headline text-2xl font-extrabold text-[#0b1c30]">
          AI Intelligence &amp; Auto-Blog Control Center
        </h1>
        <p className="text-xs text-[#434655] mt-1">
          Configure multi-provider LLMs, on-demand article generation, and autonomous scheduled auto-blogging.
        </p>
      </div>

      {/* Provider Selector Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { id: 'openai', name: 'OpenAI GPT-4o Mini', badge: 'Primary Provider', active: envKeys.openaiConfigured },
          { id: 'anthropic', name: 'Anthropic Claude 3.5 Sonnet', badge: 'Longform Analysis', active: envKeys.anthropicConfigured },
          { id: 'gemini', name: 'Google Gemini 2.5 Flash', badge: 'Search Integration', active: envKeys.geminiConfigured },
        ].map((p) => (
          <div
            key={p.id}
            onClick={() => setProvider(p.id as any)}
            className={`p-5 rounded-2xl border cursor-pointer transition-all ${
              provider === p.id
                ? 'bg-white border-[#2563eb] ring-2 ring-[#2563eb]/20 shadow-md'
                : 'bg-white border-[#e2e8f0] hover:border-slate-300'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="font-bold text-sm text-[#0b1c30]">{p.name}</span>
              <span className="px-2 py-0.5 rounded-full bg-[#eff4ff] text-[#2563eb] text-[9px] font-bold uppercase">
                {p.badge}
              </span>
            </div>
            <span className={`text-[11px] font-mono font-bold block ${p.active ? 'text-emerald-600' : 'text-amber-600'}`}>
              {p.active ? '● API Key Configured' : '○ Fallback Template Mode (set env key)'}
            </span>
          </div>
        ))}
      </div>

      {/* On-Demand Article Generator Console */}
      <div className="bg-white rounded-2xl border border-[#e2e8f0] p-6 shadow-sm space-y-4">
        <h3 className="font-headline text-base font-bold text-[#0b1c30]">
          On-Demand AI Article Generator
        </h3>

        <div>
          <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
            Topic / Investigation Brief
          </label>
          <input
            type="text"
            value={topicPrompt}
            onChange={(e) => setTopicPrompt(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border border-slate-200 text-sm text-[#0b1c30] focus:outline-none focus:ring-2 focus:ring-[#2563eb]"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">Primary Channel</label>
            <select
              value={category}
              onChange={(e) => handleCategoryChange(e.target.value as PrimaryCategorySlug)}
              className="w-full p-2.5 rounded-lg border border-slate-200 text-xs font-semibold text-[#0b1c30] bg-white"
            >
              {Object.values(CATEGORY_DEFINITIONS).map((cat) => (
                <option key={cat.slug} value={cat.slug}>
                  {cat.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">Subcategory</label>
            <select
              value={subcategory}
              onChange={(e) => setSubcategory(e.target.value)}
              className="w-full p-2.5 rounded-lg border border-slate-200 text-xs font-semibold text-[#0b1c30] bg-white"
            >
              {availableSubcategories.map((sub) => (
                <option key={sub} value={sub}>
                  {sub}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">Output Status</label>
            <select
              value={publishMode}
              onChange={(e) => setPublishMode(e.target.value as 'draft' | 'published')}
              className="w-full p-2.5 rounded-lg border border-slate-200 text-xs font-semibold text-[#0b1c30] bg-white"
            >
              <option value="draft">Save as Draft (Editorial Review)</option>
              <option value="published">Publish Live Immediately</option>
            </select>
          </div>
        </div>

        <button
          onClick={handleRunAiPipeline}
          disabled={isGenerating}
          className="px-6 py-3 rounded-lg bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-xs font-bold shadow-md transition-all inline-flex items-center gap-2"
        >
          <span className="material-symbols-outlined text-[16px]">play_arrow</span>
          {isGenerating ? 'Processing Pipeline...' : 'Generate Article Now'}
        </button>

        {statusMessage && (
          <div className="p-4 bg-[#eff4ff] rounded-xl border border-[#dce9ff] text-xs font-mono text-[#005b7c]">
            {statusMessage}
          </div>
        )}

        {generatedArticle && (
          <div className="mt-4 p-5 bg-white border border-emerald-200 rounded-xl space-y-2">
            <span className="text-xs font-bold text-emerald-700 flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px]">check_circle</span>
              Article Created ({generatedArticle.status})
            </span>
            <h4 className="font-headline text-base font-bold text-[#0b1c30]">{generatedArticle.title}</h4>
            <p className="text-xs text-[#434655]">{generatedArticle.deck}</p>
            <div className="pt-2 flex items-center gap-4">
              <Link
                href={`/admin/articles/new?id=${generatedArticle.id}`}
                className="text-xs font-bold text-[#2563eb] hover:underline"
              >
                Open in Newsroom Editor →
              </Link>
              {generatedArticle.status === 'published' && (
                <Link
                  href={`/article/${generatedArticle.slug}`}
                  target="_blank"
                  className="text-xs font-bold text-emerald-700 hover:underline"
                >
                  View Live Article →
                </Link>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Autonomous Auto-Blog Scheduler Configuration */}
      <div className="bg-white rounded-2xl border border-[#e2e8f0] p-6 shadow-sm space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <div>
            <h3 className="font-headline text-base font-bold text-[#0b1c30]">
              Autonomous Auto-Blog Pipeline (PM2 Worker &amp; Cron)
            </h3>
            <p className="text-xs text-slate-500">
              Automatically generates articles from your editorial topic queue on a recurring schedule.
            </p>
          </div>
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={autoBlogEnabled}
              onChange={(e) => setAutoBlogEnabled(e.target.checked)}
              className="w-4 h-4 text-[#2563eb] rounded"
            />
            <span className="text-xs font-bold text-[#0b1c30]">Enable Auto-Blog</span>
          </label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">Default AI Provider</label>
            <select
              value={autoBlogProvider}
              onChange={(e) => setAutoBlogProvider(e.target.value as any)}
              className="w-full p-2.5 rounded-lg border border-slate-200 text-xs font-semibold text-[#0b1c30] bg-white"
            >
              <option value="openai">OpenAI (OPENAI_API_KEY)</option>
              <option value="gemini">Google Gemini (GEMINI_API_KEY)</option>
              <option value="anthropic">Anthropic Claude (ANTHROPIC_API_KEY)</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">Cadence (Hours)</label>
            <select
              value={autoBlogIntervalHours}
              onChange={(e) => setAutoBlogIntervalHours(Number(e.target.value))}
              className="w-full p-2.5 rounded-lg border border-slate-200 text-xs font-semibold text-[#0b1c30] bg-white"
            >
              <option value={4}>Every 4 Hours</option>
              <option value={6}>Every 6 Hours</option>
              <option value={12}>Every 12 Hours</option>
              <option value={24}>Daily (24 Hours)</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">Default Channel</label>
            <select
              value={autoBlogCategory}
              onChange={(e) => setAutoBlogCategory(e.target.value as PrimaryCategorySlug)}
              className="w-full p-2.5 rounded-lg border border-slate-200 text-xs font-semibold text-[#0b1c30] bg-white"
            >
              {Object.values(CATEGORY_DEFINITIONS).map((cat) => (
                <option key={cat.slug} value={cat.slug}>
                  {cat.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
            Topic Seed Queue (one topic per line)
          </label>
          <textarea
            rows={4}
            value={autoBlogTopicsText}
            onChange={(e) => setAutoBlogTopicsText(e.target.value)}
            placeholder="Enterprise AI Agents & Multi-Model Orchestration&#10;Google Core Update Recovery Architecture"
            className="w-full p-3 rounded-lg border border-slate-200 text-xs text-[#0b1c30] font-mono"
          />
        </div>

        <div className="flex items-center justify-between flex-wrap gap-3">
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={autoBlogAutoPublish}
              onChange={(e) => setAutoBlogAutoPublish(e.target.checked)}
              className="w-4 h-4 text-[#2563eb] rounded"
            />
            <span className="text-xs font-semibold text-slate-700">
              Publish directly live (unchecked = save as Draft for editorial approval)
            </span>
          </label>
          {lastAutoBlogRunAt && (
            <span className="text-[11px] font-mono text-slate-400">
              Last Auto-Blog Run: {new Date(lastAutoBlogRunAt).toLocaleString()}
            </span>
          )}
        </div>

        <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleSaveAutoBlogConfig}
            disabled={savingAutoConfig}
            className="px-5 py-2.5 rounded-lg bg-[#101b32] hover:bg-[#1c2947] text-white text-xs font-bold transition-colors"
          >
            {savingAutoConfig ? 'Saving...' : 'Save Auto-Blog Config'}
          </button>
          <button
            type="button"
            onClick={handleRunAutoCycleNow}
            disabled={runningAutoCycle}
            className="px-5 py-2.5 rounded-lg border border-[#2563eb] text-[#2563eb] hover:bg-[#eff4ff] text-xs font-bold transition-colors"
          >
            {runningAutoCycle ? 'Running Worker...' : '⚡ Run Auto-Blog Cycle Now'}
          </button>
          {autoConfigMessage && (
            <span className="text-xs font-semibold text-[#005b7c]">{autoConfigMessage}</span>
          )}
        </div>
      </div>
    </div>
  );
}
