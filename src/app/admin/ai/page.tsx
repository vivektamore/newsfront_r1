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

  // Live trending topic discovery
  const [trendCategory, setTrendCategory] = useState<PrimaryCategorySlug>('ai');
  const [trendQuery, setTrendQuery] = useState('');
  const [liveTrends, setLiveTrends] = useState<
    Array<{ title: string; sourceName: string; sourceUrl: string; publishedAt: string; category: PrimaryCategorySlug }>
  >([]);
  const [loadingTrends, setLoadingTrends] = useState(false);
  const [trendError, setTrendError] = useState<string | null>(null);
  const [attachedSource, setAttachedSource] = useState<{ title: string; url: string; verified: boolean } | null>(null);

  // Defined article requirements
  const [targetWords, setTargetWords] = useState('1500-2500');
  const [tone, setTone] = useState('Investigative & Technical');
  const [includeKeyTakeaways, setIncludeKeyTakeaways] = useState(true);
  const [includeComparisonTable, setIncludeComparisonTable] = useState(true);
  const [includeChecklist, setIncludeChecklist] = useState(true);
  const [includeFaqs, setIncludeFaqs] = useState(true);
  const [includeSources, setIncludeSources] = useState(true);
  const [customInstructions, setCustomInstructions] = useState(
    'Focus on actionable implementation details, clear headings, and verifiable facts.'
  );
  const [savingRequirements, setSavingRequirements] = useState(false);
  const [requirementsMessage, setRequirementsMessage] = useState<string | null>(null);

  // Auto-blog scheduler config
  const [autoBlogEnabled, setAutoBlogEnabled] = useState(false);
  const [autoBlogProvider, setAutoBlogProvider] = useState<'openai' | 'anthropic' | 'gemini'>('openai');
  const [autoBlogIntervalHours, setAutoBlogIntervalHours] = useState(12);
  const [autoBlogCategory, setAutoBlogCategory] = useState<PrimaryCategorySlug>('ai');
  const [autoBlogAutoPublish, setAutoBlogAutoPublish] = useState(false);
  const [autoBlogUseLiveTrends, setAutoBlogUseLiveTrends] = useState(true);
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

  // Auto-WebStory scheduler config
  const [autoWebStoryEnabled, setAutoWebStoryEnabled] = useState(false);
  const [autoWebStoryProvider, setAutoWebStoryProvider] = useState<'openai' | 'anthropic' | 'gemini'>('openai');
  const [autoWebStoryIntervalHours, setAutoWebStoryIntervalHours] = useState(12);
  const [autoWebStoryCategory, setAutoWebStoryCategory] = useState<PrimaryCategorySlug>('ai');
  const [autoWebStorySlidesCount, setAutoWebStorySlidesCount] = useState(6);
  const [autoWebStorySourceMode, setAutoWebStorySourceMode] = useState<'latest_articles' | 'live_trends'>('latest_articles');
  const [lastAutoWebStoryRunAt, setLastAutoWebStoryRunAt] = useState<string | null>(null);
  const [savingWebStoryConfig, setSavingWebStoryConfig] = useState(false);
  const [webStoryConfigMessage, setWebStoryConfigMessage] = useState<string | null>(null);
  const [runningWebStoryCycle, setRunningWebStoryCycle] = useState(false);
  const [generatedStorySlug, setGeneratedStorySlug] = useState<string | null>(null);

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
          setAutoBlogUseLiveTrends(s.autoBlogUseLiveTrends !== false);
          setAutoBlogTopicsText(Array.isArray(s.autoBlogTopics) ? s.autoBlogTopics.join('\n') : '');
          setLastAutoBlogRunAt(s.lastAutoBlogRunAt || null);
          setAutoWebStoryEnabled(Boolean(s.autoWebStoryEnabled));
          setAutoWebStoryProvider(s.autoWebStoryProvider || 'openai');
          setAutoWebStoryIntervalHours(s.autoWebStoryIntervalHours || 12);
          setAutoWebStoryCategory(s.autoWebStoryCategory || 'ai');
          setAutoWebStorySlidesCount(s.autoWebStorySlidesCount || 6);
          setAutoWebStorySourceMode(s.autoWebStorySourceMode || 'latest_articles');
          setLastAutoWebStoryRunAt(s.lastAutoWebStoryRunAt || null);
          if (s.articleRequirements) {
            setTargetWords(s.articleRequirements.targetWords || '1500-2500');
            setTone(s.articleRequirements.tone || 'Investigative & Technical');
            setIncludeKeyTakeaways(s.articleRequirements.includeKeyTakeaways ?? true);
            setIncludeComparisonTable(s.articleRequirements.includeComparisonTable ?? true);
            setIncludeChecklist(s.articleRequirements.includeChecklist ?? true);
            setIncludeFaqs(s.articleRequirements.includeFaqs ?? true);
            setIncludeSources(s.articleRequirements.includeSources ?? true);
            setCustomInstructions(s.articleRequirements.customInstructions || '');
          }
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
          sources: attachedSource ? [attachedSource] : undefined,
          requirements: {
            targetWords,
            tone,
            includeKeyTakeaways,
            includeComparisonTable,
            includeChecklist,
            includeFaqs,
            includeSources,
            customInstructions,
          },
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

  const handleSearchLiveTrends = async () => {
    setLoadingTrends(true);
    setTrendError(null);
    try {
      const params = new URLSearchParams({ category: trendCategory });
      if (trendQuery.trim()) params.set('q', trendQuery.trim());
      const res = await fetch(`/api/ai/trends?${params.toString()}`, { cache: 'no-store' });
      const data = await res.json();
      if (data.success && Array.isArray(data.topics)) {
        setLiveTrends(data.topics);
        if (data.topics.length === 0) {
          setTrendError('No live trending items matched that query. Try a broader keyword or channel.');
        }
      } else {
        setTrendError(data.error || 'Failed to fetch live trending topics.');
      }
    } catch (err: any) {
      setTrendError(err.message || 'Network error fetching live trends.');
    } finally {
      setLoadingTrends(false);
    }
  };

  const handleUseTrendInGenerator = (item: {
    title: string;
    sourceName: string;
    sourceUrl: string;
    category: PrimaryCategorySlug;
  }) => {
    setTopicPrompt(item.title);
    handleCategoryChange(item.category);
    if (item.sourceUrl) {
      setAttachedSource({
        title: `${item.sourceName}: ${item.title}`,
        url: item.sourceUrl,
        verified: true,
      });
    }
  };

  const handleAddTrendToQueue = (title: string) => {
    const existing = autoBlogTopicsText
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);
    if (!existing.includes(title)) {
      setAutoBlogTopicsText([...existing, title].join('\n'));
      setAutoConfigMessage(`Added "${title.slice(0, 60)}" to queue (click Save Auto-Blog Config to persist).`);
    }
  };

  const handleSaveRequirements = async () => {
    setSavingRequirements(true);
    setRequirementsMessage(null);
    try {
      const res = await fetch('/api/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          articleRequirements: {
            targetWords,
            tone,
            includeKeyTakeaways,
            includeComparisonTable,
            includeChecklist,
            includeFaqs,
            includeSources,
            customInstructions,
          },
        }),
      });
      const data = await res.json();
      if (data.success) {
        setRequirementsMessage('✓ Article requirements saved and applied to both On-Demand & Auto-Blog.');
      } else {
        setRequirementsMessage(data.error || 'Failed to save requirements.');
      }
    } catch (err: any) {
      setRequirementsMessage(err.message || 'Network error saving requirements.');
    } finally {
      setSavingRequirements(false);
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
          autoBlogUseLiveTrends,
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

  const handleSaveAutoWebStoryConfig = async () => {
    setSavingWebStoryConfig(true);
    setWebStoryConfigMessage(null);
    try {
      const res = await fetch('/api/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          autoWebStoryEnabled,
          autoWebStoryProvider,
          autoWebStoryIntervalHours: Number(autoWebStoryIntervalHours) || 12,
          autoWebStoryCategory,
          autoWebStorySlidesCount: Number(autoWebStorySlidesCount) || 6,
          autoWebStorySourceMode,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setWebStoryConfigMessage('✓ Auto Web Story configuration saved to database.');
      } else {
        setWebStoryConfigMessage(data.error || 'Failed to save Web Story configuration.');
      }
    } catch (err: any) {
      setWebStoryConfigMessage(err.message || 'Network error saving Web Story configuration.');
    } finally {
      setSavingWebStoryConfig(false);
    }
  };

  const handleRunAutoWebStoryNow = async () => {
    setRunningWebStoryCycle(true);
    setWebStoryConfigMessage(null);
    setGeneratedStorySlug(null);
    try {
      const res = await fetch('/api/worker/run?autowebstory=1', { cache: 'no-store' });
      const data = await res.json();
      if (data.success && data.autoWebStory?.ran) {
        setLastAutoWebStoryRunAt(data.timestamp);
        setGeneratedStorySlug(data.autoWebStory.storySlug || null);
        setWebStoryConfigMessage(
          `✓ Auto Web Story created: "${data.autoWebStory.storyTitle}" (${data.autoWebStory.mode}).`
        );
      } else {
        setWebStoryConfigMessage(`Worker checked: ${data.autoWebStory?.reason || 'No Web Story generated'}.`);
      }
    } catch (err: any) {
      setWebStoryConfigMessage(err.message || 'Error triggering auto-webstory worker.');
    } finally {
      setRunningWebStoryCycle(false);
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

      {/* Live Trending Topic Finder */}
      <div className="bg-white rounded-2xl border border-[#e2e8f0] p-6 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
          <div>
            <h3 className="font-headline text-base font-bold text-[#0b1c30] flex items-center gap-2">
              <span className="material-symbols-outlined text-[#2563eb] text-[20px]">trending_up</span>
              Live Trending Topic Finder
            </h3>
            <p className="text-xs text-slate-500">
              Auto-search real-time news &amp; industry discussions, then paste directly into the article generator or Auto-Blog queue.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
          <div className="sm:col-span-3">
            <select
              value={trendCategory}
              onChange={(e) => setTrendCategory(e.target.value as PrimaryCategorySlug)}
              className="w-full p-2.5 rounded-lg border border-slate-200 text-xs font-semibold text-[#0b1c30] bg-white"
            >
              {Object.values(CATEGORY_DEFINITIONS).map((cat) => (
                <option key={cat.slug} value={cat.slug}>
                  {cat.label}
                </option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-6">
            <input
              type="text"
              value={trendQuery}
              onChange={(e) => setTrendQuery(e.target.value)}
              placeholder="Optional keyword filter (e.g., Google Core Update, AI Agents, GA4)"
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-xs text-[#0b1c30] focus:outline-none focus:ring-2 focus:ring-[#2563eb]"
            />
          </div>
          <div className="sm:col-span-3">
            <button
              type="button"
              onClick={handleSearchLiveTrends}
              disabled={loadingTrends}
              className="w-full px-4 py-2.5 rounded-lg bg-[#101b32] hover:bg-[#1c2947] text-white text-xs font-bold transition-colors inline-flex items-center justify-center gap-1.5"
            >
              <span className="material-symbols-outlined text-[16px]">travel_explore</span>
              {loadingTrends ? 'Searching...' : 'Search Live Trends'}
            </button>
          </div>
        </div>

        {trendError && (
          <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-800">
            {trendError}
          </div>
        )}

        {liveTrends.length > 0 && (
          <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
            {liveTrends.map((item, idx) => (
              <div
                key={`${item.sourceUrl}-${idx}`}
                className="p-3 rounded-xl border border-slate-200 hover:border-[#2563eb]/40 bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[#0b1c30] leading-snug">{item.title}</p>
                  <div className="flex flex-wrap items-center gap-2 mt-1 text-[11px] text-slate-500">
                    <span className="font-semibold text-[#2563eb]">{item.sourceName}</span>
                    <span>•</span>
                    <span>{new Date(item.publishedAt).toLocaleDateString()}</span>
                    {item.sourceUrl && (
                      <>
                        <span>•</span>
                        <a
                          href={item.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline hover:text-[#2563eb]"
                        >
                          Source
                        </a>
                      </>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleUseTrendInGenerator(item)}
                    className="px-3 py-1.5 rounded-lg bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-[11px] font-bold transition-colors"
                  >
                    Use in Generator
                  </button>
                  <button
                    type="button"
                    onClick={() => handleAddTrendToQueue(item.title)}
                    className="px-3 py-1.5 rounded-lg border border-slate-300 hover:border-[#2563eb] text-[#0b1c30] text-[11px] font-bold transition-colors"
                  >
                    + Queue
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Defined Article Requirements */}
      <div className="bg-white rounded-2xl border border-[#e2e8f0] p-6 shadow-sm space-y-4">
        <div className="pb-3 border-b border-slate-100">
          <h3 className="font-headline text-base font-bold text-[#0b1c30] flex items-center gap-2">
            <span className="material-symbols-outlined text-[#2563eb] text-[20px]">tune</span>
            Defined Article Requirements
          </h3>
          <p className="text-xs text-slate-500">
            Define required structure, length, tone, and editorial instructions applied to every generated article.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">Target Word Count</label>
            <select
              value={targetWords}
              onChange={(e) => setTargetWords(e.target.value)}
              className="w-full p-2.5 rounded-lg border border-slate-200 text-xs font-semibold text-[#0b1c30] bg-white"
            >
              <option value="600-900">600 – 900 words (Concise Briefing)</option>
              <option value="900-1500">900 – 1,500 words (Standard Deep-Dive)</option>
              <option value="1500-2500">1,500 – 2,500 words (Comprehensive Blog Post — Default)</option>
            </select>
          </div>
          <div>
            <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">Editorial Tone</label>
            <select
              value={tone}
              onChange={(e) => setTone(e.target.value)}
              className="w-full p-2.5 rounded-lg border border-slate-200 text-xs font-semibold text-[#0b1c30] bg-white"
            >
              <option value="Investigative & Technical">Investigative &amp; Technical</option>
              <option value="Executive & Strategic">Executive &amp; Strategic</option>
              <option value="Practical Step-by-Step Tutorial">Practical Step-by-Step Tutorial</option>
              <option value="Breaking News Dispatch">Breaking News Dispatch</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-[11px] font-bold uppercase text-slate-500 mb-2">
            Required Sections in Article
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
            {[
              { label: 'Key Takeaways Summary Box', checked: includeKeyTakeaways, set: setIncludeKeyTakeaways },
              { label: 'HTML Comparison Table', checked: includeComparisonTable, set: setIncludeComparisonTable },
              { label: 'Actionable Checklist', checked: includeChecklist, set: setIncludeChecklist },
              { label: 'FAQ Schema Section', checked: includeFaqs, set: setIncludeFaqs },
              { label: 'Verified Source Citations', checked: includeSources, set: setIncludeSources },
            ].map((item) => (
              <label
                key={item.label}
                className="flex items-center gap-2 p-2.5 rounded-lg border border-slate-200 cursor-pointer hover:bg-slate-50"
              >
                <input
                  type="checkbox"
                  checked={item.checked}
                  onChange={(e) => item.set(e.target.checked)}
                  className="w-4 h-4 text-[#2563eb] rounded"
                />
                <span className="text-xs font-semibold text-[#0b1c30]">{item.label}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
            Custom Editorial Instructions (What Must Be Included)
          </label>
          <textarea
            rows={3}
            value={customInstructions}
            onChange={(e) => setCustomInstructions(e.target.value)}
            placeholder="e.g., Include Core Web Vitals impact, schema JSON-LD recommendations, and internal audit steps."
            className="w-full p-3 rounded-lg border border-slate-200 text-xs text-[#0b1c30]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleSaveRequirements}
            disabled={savingRequirements}
            className="px-5 py-2.5 rounded-lg bg-[#101b32] hover:bg-[#1c2947] text-white text-xs font-bold transition-colors"
          >
            {savingRequirements ? 'Saving...' : 'Save Article Requirements'}
          </button>
          {requirementsMessage && (
            <span className="text-xs font-semibold text-[#005b7c]">{requirementsMessage}</span>
          )}
        </div>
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
          {attachedSource && (
            <div className="mt-2 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#eff4ff] border border-[#dce9ff] text-[11px] text-[#2563eb] font-semibold">
              <span>Attached Live Source: {attachedSource.title.slice(0, 70)}</span>
              <button
                type="button"
                onClick={() => setAttachedSource(null)}
                className="text-slate-500 hover:text-red-600 font-bold"
                title="Remove attached source"
              >
                ×
              </button>
            </div>
          )}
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
              <Link
                href={`/article/${generatedArticle.slug}`}
                target="_blank"
                className="text-xs font-bold text-emerald-700 hover:underline"
              >
                {generatedArticle.status === 'published' ? 'View Live Article →' : 'Preview Draft Article →'}
              </Link>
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

        <div className="flex flex-col gap-2">
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={autoBlogUseLiveTrends}
              onChange={(e) => setAutoBlogUseLiveTrends(e.target.checked)}
              className="w-4 h-4 text-[#2563eb] rounded"
            />
            <span className="text-xs font-semibold text-slate-700">
              Auto-search live trending topics first (falls back to Topic Seed Queue if none available)
            </span>
          </label>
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

      {/* Autonomous Auto Web Story Pipeline */}
      <div id="auto-web-story" className="bg-white rounded-2xl border border-[#e2e8f0] p-6 shadow-sm space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <div>
            <h3 className="font-headline text-base font-bold text-[#0b1c30] flex items-center gap-2">
              <span className="material-symbols-outlined text-[#2563eb] text-[20px]">amp_stories</span>
              Autonomous Auto Web Story Pipeline (AMP 9:16)
            </h3>
            <p className="text-xs text-slate-500">
              Automatically converts published articles or live trending topics into 9:16 AMP Web Stories with AdSense &amp; GA4.
            </p>
          </div>
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={autoWebStoryEnabled}
              onChange={(e) => setAutoWebStoryEnabled(e.target.checked)}
              className="w-4 h-4 text-[#2563eb] rounded"
            />
            <span className="text-xs font-bold text-[#0b1c30]">Enable Auto Web Stories</span>
          </label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">AI Provider</label>
            <select
              value={autoWebStoryProvider}
              onChange={(e) => setAutoWebStoryProvider(e.target.value as any)}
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
              value={autoWebStoryIntervalHours}
              onChange={(e) => setAutoWebStoryIntervalHours(Number(e.target.value))}
              className="w-full p-2.5 rounded-lg border border-slate-200 text-xs font-semibold text-[#0b1c30] bg-white"
            >
              <option value={6}>Every 6 Hours</option>
              <option value={12}>Every 12 Hours</option>
              <option value={24}>Daily (24 Hours)</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">Channel</label>
            <select
              value={autoWebStoryCategory}
              onChange={(e) => setAutoWebStoryCategory(e.target.value as PrimaryCategorySlug)}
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
            <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">Source &amp; Slides</label>
            <select
              value={autoWebStorySourceMode}
              onChange={(e) => setAutoWebStorySourceMode(e.target.value as 'latest_articles' | 'live_trends')}
              className="w-full p-2.5 rounded-lg border border-slate-200 text-xs font-semibold text-[#0b1c30] bg-white"
            >
              <option value="latest_articles">Latest Articles First ({autoWebStorySlidesCount} slides)</option>
              <option value="live_trends">Live Trending Topics ({autoWebStorySlidesCount} slides)</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <label className="text-xs font-semibold text-slate-700">Slides per Story:</label>
            <select
              value={autoWebStorySlidesCount}
              onChange={(e) => setAutoWebStorySlidesCount(Number(e.target.value))}
              className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-[#0b1c30] bg-white"
            >
              <option value={4}>4 Slides</option>
              <option value={6}>6 Slides (Recommended)</option>
              <option value={8}>8 Slides</option>
            </select>
          </div>
          {lastAutoWebStoryRunAt && (
            <span className="text-[11px] font-mono text-slate-400">
              Last Auto-WebStory Run: {new Date(lastAutoWebStoryRunAt).toLocaleString()}
            </span>
          )}
        </div>

        <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleSaveAutoWebStoryConfig}
            disabled={savingWebStoryConfig}
            className="px-5 py-2.5 rounded-lg bg-[#101b32] hover:bg-[#1c2947] text-white text-xs font-bold transition-colors"
          >
            {savingWebStoryConfig ? 'Saving...' : 'Save Auto-WebStory Config'}
          </button>
          <button
            type="button"
            onClick={handleRunAutoWebStoryNow}
            disabled={runningWebStoryCycle}
            className="px-5 py-2.5 rounded-lg border border-[#2563eb] text-[#2563eb] hover:bg-[#eff4ff] text-xs font-bold transition-colors"
          >
            {runningWebStoryCycle ? 'Generating Story...' : '⚡ Run Auto-WebStory Cycle Now'}
          </button>
          {webStoryConfigMessage && (
            <span className="text-xs font-semibold text-[#005b7c]">{webStoryConfigMessage}</span>
          )}
          {generatedStorySlug && (
            <Link
              href={`/web-stories/${generatedStorySlug}`}
              target="_blank"
              className="text-xs font-bold text-emerald-700 hover:underline"
            >
              View Live AMP Web Story →
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
