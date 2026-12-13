'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { WebStoryType, WebStoryPageType } from '@/types';

export default function AdminWebStoriesPage() {
  const [stories, setStories] = useState<WebStoryType[]>([]);
  const [selectedStory, setSelectedStory] = useState<WebStoryType | null>(null);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isAutoGenerating, setIsAutoGenerating] = useState(false);
  const [feedbackMsg, setFeedbackMsg] = useState<{ text: string; isError?: boolean } | null>(null);

  // New story modal state
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('AI & Tech');
  const [newCoverImage, setNewCoverImage] = useState('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80');

  // Load stories from API
  const loadStories = async (preferredId?: string) => {
    try {
      setIsLoading(true);
      const res = await fetch('/api/web-stories', { cache: 'no-store' });
      const data = await res.json();
      if (data.success && Array.isArray(data.stories) && data.stories.length > 0) {
        setStories(data.stories);
        const targetId = preferredId || selectedStory?.id;
        if (!targetId) {
          setSelectedStory(data.stories[0]);
          setActiveSlideIndex(0);
        } else {
          const matched = data.stories.find((s: WebStoryType) => s.id === targetId);
          setSelectedStory(matched || data.stories[0]);
          if (!matched) setActiveSlideIndex(0);
        }
      } else if (data.success && Array.isArray(data.stories) && data.stories.length === 0) {
        setStories([]);
        setSelectedStory(null);
      }
    } catch (err) {
      console.error('Failed to load stories:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadStories();
  }, []);

  // Update slide within selected story
  const handleSlideChange = (field: keyof WebStoryPageType, value: string) => {
    if (!selectedStory || !selectedStory.pages[activeSlideIndex]) return;

    const updatedPages = [...selectedStory.pages];
    updatedPages[activeSlideIndex] = {
      ...updatedPages[activeSlideIndex],
      [field]: value,
    };

    setSelectedStory({
      ...selectedStory,
      pages: updatedPages,
    });
  };

  // Add new slide
  const handleAddSlide = () => {
    if (!selectedStory) return;
    const newSlide: WebStoryPageType = {
      id: `slide-${Date.now()}`,
      type: 'image',
      mediaUrl: selectedStory.coverImage,
      headline: 'New Narrative Slide',
      subhead: 'Key takeaway or data visualization for mobile readers.',
      badge: 'TRENDING INSIGHT',
      ctaText: 'Read Analysis',
      ctaLink: '/',
    };

    const updated = {
      ...selectedStory,
      pages: [...selectedStory.pages, newSlide],
    };
    setSelectedStory(updated);
    setActiveSlideIndex(updated.pages.length - 1);
  };

  // Remove current slide
  const handleRemoveSlide = (idx: number) => {
    if (!selectedStory || selectedStory.pages.length <= 1) {
      alert('A web story must have at least one slide.');
      return;
    }
    const updatedPages = selectedStory.pages.filter((_, i) => i !== idx);
    const updated = { ...selectedStory, pages: updatedPages };
    setSelectedStory(updated);
    setActiveSlideIndex(Math.max(0, idx - 1));
  };

  // Save changes to selected story
  const handleSaveStory = async () => {
    if (!selectedStory) return;
    setIsSaving(true);
    setFeedbackMsg(null);

    try {
      const res = await fetch('/api/web-stories', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(selectedStory),
      });
      const data = await res.json();
      if (data.success && data.story) {
        setSelectedStory(data.story);
        setFeedbackMsg({ text: 'Web Story updated & published successfully!' });
        await loadStories(data.story.id);
      } else {
        setFeedbackMsg({ text: data.error || 'Failed to update story.', isError: true });
      }
    } catch (err: any) {
      setFeedbackMsg({ text: err.message || 'Network error saving story.', isError: true });
    } finally {
      setIsSaving(false);
    }
  };

  // Create new story handler
  const handleCreateNewStory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    setIsSaving(true);
    setFeedbackMsg(null);

    const payload = {
      title: newTitle.trim(),
      category: newCategory,
      coverImage: newCoverImage.trim() || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
      pages: [
        {
          id: `p-${Date.now()}-1`,
          type: 'image' as const,
          mediaUrl: newCoverImage.trim() || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
          headline: newTitle.trim(),
          subhead: 'Exclusive visual overview for mobile newsroom audiences.',
          badge: 'FEATURED STORY',
          ctaText: 'Explore Intelligence',
          ctaLink: '/',
        },
      ],
    };

    try {
      const res = await fetch('/api/web-stories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (data.success && data.story) {
        setShowCreateModal(false);
        setNewTitle('');
        setFeedbackMsg({ text: `Story "${data.story.title}" created successfully!` });
        setSelectedStory(data.story);
        setActiveSlideIndex(0);
        await loadStories(data.story.id);
      } else {
        alert(data.error || 'Failed to create story.');
      }
    } catch (err: any) {
      alert(err.message || 'Network error creating story.');
    } finally {
      setIsSaving(false);
    }
  };

  // Delete story handler
  const handleDeleteStory = async (id: string, title: string) => {
    if (!confirm(`Are you sure you want to delete "${title}"?`)) return;

    try {
      const res = await fetch(`/api/web-stories/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        setFeedbackMsg({ text: 'Story deleted successfully.' });
        setSelectedStory(null);
        await loadStories();
      }
    } catch (err) {
      console.error('Failed to delete story:', err);
    }
  };

  const handleAutoGenerateStory = async () => {
    setIsAutoGenerating(true);
    setFeedbackMsg(null);
    try {
      const res = await fetch('/api/worker/run?autowebstory=1', { cache: 'no-store' });
      const data = await res.json();
      if (data.success && data.autoWebStory?.ran && data.autoWebStory.storyId) {
        await loadStories(data.autoWebStory.storyId);
        setFeedbackMsg({
          text: `Auto Web Story generated: "${data.autoWebStory.storyTitle}" (${data.autoWebStory.mode}).`,
        });
      } else {
        setFeedbackMsg({
          text: data.autoWebStory?.reason || 'Could not auto-generate Web Story.',
          isError: true,
        });
      }
    } catch (err: any) {
      setFeedbackMsg({ text: err.message || 'Error auto-generating Web Story.', isError: true });
    } finally {
      setIsAutoGenerating(false);
    }
  };

  const currentSlide = selectedStory?.pages[activeSlideIndex] || selectedStory?.pages[0];

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#e2e8f0]">
        <div>
          <h1 className="font-headline text-xl sm:text-2xl font-extrabold text-[#0b1c30]">
            Web Stories Visual Studio & Narrative Builder
          </h1>
          <p className="text-xs text-[#434655] mt-0.5">
            9:16 mobile canvas editor with multi-slide story management, AMP compliance, and real-time live preview.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
          <Link
            href="/admin/ai#auto-web-story"
            className="px-3.5 py-2.5 rounded-lg border border-slate-200 bg-white text-[#0b1c30] text-xs font-bold hover:border-[#2563eb] transition-colors inline-flex items-center gap-1.5"
          >
            <span className="material-symbols-outlined text-[16px] text-[#2563eb]">schedule</span>
            Auto-Story Schedule
          </Link>
          <button
            type="button"
            onClick={handleAutoGenerateStory}
            disabled={isAutoGenerating}
            className="px-3.5 py-2.5 rounded-lg bg-[#101b32] text-white text-xs font-bold hover:bg-[#1c2947] transition-colors shadow-sm inline-flex items-center gap-1.5"
          >
            <span className="material-symbols-outlined text-[16px]">auto_awesome</span>
            {isAutoGenerating ? 'Generating...' : 'Auto-Generate AI Story'}
          </button>
          <button
            onClick={() => setShowCreateModal(true)}
            className="px-4 py-2.5 rounded-lg bg-[#2563eb] text-white text-xs font-bold hover:bg-[#1d4ed8] transition-colors shadow-sm inline-flex items-center gap-1.5"
          >
            <span className="material-symbols-outlined text-[16px]">add</span>
            Create New Web Story
          </button>
        </div>
      </div>

      {/* Feedback Banner */}
      {feedbackMsg && (
        <div
          className={`p-3.5 rounded-xl border text-xs font-semibold flex items-center justify-between gap-2 ${
            feedbackMsg.isError
              ? 'bg-[#fef2f2] border-[#fecaca] text-[#991b1b]'
              : 'bg-[#ecfdf5] border-[#a7f3d0] text-[#065f46]'
          }`}
        >
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[18px]">
              {feedbackMsg.isError ? 'error' : 'check_circle'}
            </span>
            <span>{feedbackMsg.text}</span>
          </div>
          {selectedStory && !feedbackMsg.isError && (
            <Link
              href={`/web-stories?play=${selectedStory.slug}`}
              target="_blank"
              className="inline-flex items-center gap-1 font-bold text-[#047857] hover:underline"
            >
              <span>Test Live Player</span>
              <span className="material-symbols-outlined text-[14px]">open_in_new</span>
            </Link>
          )}
        </div>
      )}

      {/* Main Studio Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Stories Catalog (4 Cols) */}
        <div className="lg:col-span-4 bg-white rounded-2xl border border-[#e2e8f0] p-4 sm:p-5 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h3 className="font-headline text-sm font-bold text-[#0b1c30]">
              Active Stories ({stories.length})
            </h3>
            <span className="text-[10px] text-slate-400 font-mono">AMP 9:16</span>
          </div>

          {isLoading ? (
            <div className="p-8 text-center text-xs text-slate-400">Loading stories catalog...</div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-2 gap-3 max-h-[600px] overflow-y-auto pr-1">
              {stories.map((s) => (
                <div
                  key={s.id}
                  onClick={() => {
                    setSelectedStory(s);
                    setActiveSlideIndex(0);
                  }}
                  className={`group relative aspect-[9/16] rounded-xl overflow-hidden shadow-xs border-2 cursor-pointer transition-all ${
                    selectedStory?.id === s.id ? 'border-[#2563eb] ring-2 ring-[#2563eb]/20' : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <img src={s.coverImage} alt={s.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent flex flex-col justify-between p-2.5">
                    <span className="px-1.5 py-0.5 rounded bg-[#2563eb] text-white text-[8px] font-bold self-start uppercase">
                      {s.category}
                    </span>
                    <div>
                      <h4 className="font-headline text-[11px] font-bold text-white line-clamp-2 leading-tight">
                        {s.title}
                      </h4>
                      <div className="flex items-center justify-between text-[9px] text-slate-300 mt-1">
                        <span>{s.pages.length} Slides</span>
                        <span className="material-symbols-outlined text-[14px] text-slate-400 group-hover:text-white">
                          chevron_right
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Center: Live 9:16 Canvas Preview (4 Cols) */}
        {selectedStory && currentSlide && (
          <div className="lg:col-span-4 bg-white rounded-2xl border border-[#e2e8f0] p-4 sm:p-5 shadow-xs flex flex-col items-center">
            <div className="w-full flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
              <span className="text-xs font-bold text-slate-700">Live 9:16 Canvas</span>
              <div className="flex items-center gap-1.5">
                <Link
                  href={`/web-stories?play=${selectedStory.slug}`}
                  target="_blank"
                  className="px-2.5 py-1 rounded bg-[#eff4ff] text-[#2563eb] text-[11px] font-bold hover:bg-[#dce9ff] flex items-center gap-1"
                >
                  <span>Test In-App</span>
                  <span className="material-symbols-outlined text-[12px]">open_in_new</span>
                </Link>
                <Link
                  href={`/web-stories/${selectedStory.slug}`}
                  target="_blank"
                  className="px-2.5 py-1 rounded bg-[#2563eb] text-white text-[11px] font-bold hover:bg-[#1d4ed8] flex items-center gap-1 shadow-xs"
                  title="View 100% Valid Google AMP Story with Auto-Ads"
                >
                  <span>⚡ View AMP</span>
                  <span className="material-symbols-outlined text-[12px]">open_in_new</span>
                </Link>
                <button
                  onClick={() => handleDeleteStory(selectedStory.id, selectedStory.title)}
                  className="p-1 text-slate-400 hover:text-red-500 rounded"
                  title="Delete Story"
                >
                  <span className="material-symbols-outlined text-[16px]">delete</span>
                </button>
              </div>
            </div>

            {/* Mobile Frame */}
            <div className="w-full max-w-[260px] aspect-[9/16] rounded-2xl overflow-hidden shadow-xl bg-slate-950 border-4 border-slate-900 relative p-4 flex flex-col justify-between">
              <img
                src={currentSlide.mediaUrl || selectedStory.coverImage}
                alt="Slide visual"
                className="absolute inset-0 w-full h-full object-cover opacity-85"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/90 pointer-events-none" />

              {/* Progress bars header */}
              <div className="relative z-10 space-y-2">
                <div className="flex items-center gap-1">
                  {selectedStory.pages.map((_, i) => (
                    <div
                      key={i}
                      onClick={() => setActiveSlideIndex(i)}
                      className={`h-1 flex-1 rounded-full cursor-pointer transition-colors ${
                        i === activeSlideIndex ? 'bg-white' : i < activeSlideIndex ? 'bg-white/60' : 'bg-white/20'
                      }`}
                    />
                  ))}
                </div>

                {currentSlide.badge && (
                  <span className="inline-block px-2 py-0.5 rounded-full bg-[#2563eb] text-white text-[9px] font-bold uppercase tracking-wider">
                    {currentSlide.badge}
                  </span>
                )}
              </div>

              {/* Slide text */}
              <div className="relative z-10 text-white space-y-2">
                <h4 className="font-headline text-sm font-bold leading-snug drop-shadow-md">
                  {currentSlide.headline}
                </h4>
                {currentSlide.subhead && (
                  <p className="text-[11px] text-slate-200 line-clamp-3 leading-relaxed drop-shadow-sm">
                    {currentSlide.subhead}
                  </p>
                )}

                {currentSlide.ctaText && (
                  <div className="pt-2">
                    <span className="inline-block w-full text-center py-2 rounded-lg bg-white/95 text-[#0b1c30] text-[11px] font-bold shadow-md">
                      {currentSlide.ctaText} →
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Slide Navigation Controls */}
            <div className="flex items-center justify-between w-full max-w-[260px] mt-4 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setActiveSlideIndex((prev) => Math.max(0, prev - 1))}
                disabled={activeSlideIndex === 0}
                className="p-1.5 rounded-lg border border-slate-200 text-slate-600 disabled:opacity-30 hover:bg-slate-50"
              >
                <span className="material-symbols-outlined text-[16px]">arrow_back</span>
              </button>
              <span className="text-xs font-mono font-bold text-slate-600">
                Slide {activeSlideIndex + 1} of {selectedStory.pages.length}
              </span>
              <button
                type="button"
                onClick={() => setActiveSlideIndex((prev) => Math.min(selectedStory.pages.length - 1, prev + 1))}
                disabled={activeSlideIndex === selectedStory.pages.length - 1}
                className="p-1.5 rounded-lg border border-slate-200 text-slate-600 disabled:opacity-30 hover:bg-slate-50"
              >
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </button>
            </div>
          </div>
        )}

        {/* Right: Slide Content & Meta Inspector (4 Cols) */}
        {selectedStory && currentSlide && (
          <div className="lg:col-span-4 bg-white rounded-2xl border border-[#e2e8f0] p-4 sm:p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-headline text-sm font-bold text-[#0b1c30]">
                Slide Content Inspector
              </h3>
              <button
                type="button"
                onClick={handleAddSlide}
                className="px-2.5 py-1 rounded-md bg-slate-100 text-[#0b1c30] hover:bg-slate-200 text-[11px] font-bold flex items-center gap-1"
              >
                <span className="material-symbols-outlined text-[14px]">add</span>
                Add Slide
              </button>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">
                Slide Headline
              </label>
              <input
                type="text"
                value={currentSlide.headline}
                onChange={(e) => handleSlideChange('headline', e.target.value)}
                className="w-full p-2.5 rounded-lg border border-slate-200 text-xs font-semibold text-[#0b1c30]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">
                Slide Subhead / Takeaway
              </label>
              <textarea
                rows={3}
                value={currentSlide.subhead || ''}
                onChange={(e) => handleSlideChange('subhead', e.target.value)}
                className="w-full p-2.5 rounded-lg border border-slate-200 text-xs text-slate-700"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">
                Badge / Tag
              </label>
              <input
                type="text"
                value={currentSlide.badge || ''}
                onChange={(e) => handleSlideChange('badge', e.target.value)}
                placeholder="e.g. BREAKING or RECOVERY"
                className="w-full p-2 rounded-lg border border-slate-200 text-xs text-[#0b1c30]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">
                Media URL (Image or 9:16 video)
              </label>
              <input
                type="text"
                value={currentSlide.mediaUrl}
                onChange={(e) => handleSlideChange('mediaUrl', e.target.value)}
                className="w-full p-2 rounded-lg border border-slate-200 text-xs text-[#0b1c30]"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">
                  CTA Button Text
                </label>
                <input
                  type="text"
                  value={currentSlide.ctaText || ''}
                  onChange={(e) => handleSlideChange('ctaText', e.target.value)}
                  placeholder="Read Investigation"
                  className="w-full p-2 rounded-lg border border-slate-200 text-xs text-[#0b1c30]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">
                  CTA Link
                </label>
                <input
                  type="text"
                  value={currentSlide.ctaLink || ''}
                  onChange={(e) => handleSlideChange('ctaLink', e.target.value)}
                  placeholder="/article/..."
                  className="w-full p-2 rounded-lg border border-slate-200 text-xs text-[#0b1c30]"
                />
              </div>
            </div>

            {/* Google AMP Story & Auto-Ads Configuration */}
            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-bold text-[#0b1c30]">⚡ AMP Story & Auto-Ads</span>
                  <span className="px-1.5 py-0.5 rounded bg-[#10b981]/10 text-[#059669] text-[9px] font-mono font-bold">100% VALID</span>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedStory.ampConfig?.autoAdsEnabled !== false}
                    onChange={(e) => {
                      setSelectedStory({
                        ...selectedStory,
                        ampConfig: {
                          ...selectedStory.ampConfig,
                          autoAdsEnabled: e.target.checked,
                        },
                      });
                    }}
                    className="sr-only peer"
                  />
                  <div className="w-8 h-4 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-[#2563eb]"></div>
                </label>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">
                  Google AdSense / Ad Manager ID
                </label>
                <input
                  type="text"
                  value={selectedStory.ampConfig?.adClient || 'ca-pub-newsfront-telemetry'}
                  onChange={(e) => {
                    setSelectedStory({
                      ...selectedStory,
                      ampConfig: {
                        ...selectedStory.ampConfig,
                        adClient: e.target.value,
                      },
                    });
                  }}
                  placeholder="ca-pub-..."
                  className="w-full p-2 rounded-lg border border-slate-200 text-xs font-mono text-slate-700 bg-white"
                />
              </div>

              <div className="flex items-center justify-between text-[11px] pt-1 border-t border-slate-200">
                <Link
                  href={`/web-stories/${selectedStory.slug}`}
                  target="_blank"
                  className="font-bold text-[#2563eb] hover:underline flex items-center gap-0.5"
                >
                  <span>⚡ Test Google AMP</span>
                  <span className="material-symbols-outlined text-[12px]">open_in_new</span>
                </Link>
                <a
                  href={`https://validator.ampproject.org/#url=${encodeURIComponent((process.env.NEXT_PUBLIC_SITE_URL || (typeof window !== 'undefined' ? window.location.origin : 'https://newsfront.io')).replace(/\/+$/, '') + '/web-stories/' + selectedStory.slug)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-slate-500 hover:text-slate-800 flex items-center gap-0.5"
                >
                  <span>Validator</span>
                  <span className="material-symbols-outlined text-[12px]">open_in_new</span>
                </a>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center gap-2">
              <button
                type="button"
                onClick={handleSaveStory}
                disabled={isSaving}
                className="flex-1 py-2.5 rounded-lg bg-[#2563eb] text-white text-xs font-bold hover:bg-[#1d4ed8] transition-colors shadow-sm"
              >
                {isSaving ? 'Saving...' : 'Save & Publish Live Story'}
              </button>
              {selectedStory.pages.length > 1 && (
                <button
                  type="button"
                  onClick={() => handleRemoveSlide(activeSlideIndex)}
                  className="p-2.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 text-xs"
                  title="Delete this slide"
                >
                  <span className="material-symbols-outlined text-[16px]">delete</span>
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Modal: Create New Web Story */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            onClick={() => setShowCreateModal(false)}
          />
          <div className="relative bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 z-10 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-headline text-base font-bold text-[#0b1c30]">
                Create New Web Story
              </h3>
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                className="text-slate-400 hover:text-slate-700"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>

            <form onSubmit={handleCreateNewStory} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                  Story Title *
                </label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. 5 Algorithm Survival Rules for Enterprise Search"
                  className="w-full p-2.5 rounded-lg border border-slate-200 text-xs text-[#0b1c30] focus:ring-2 focus:ring-[#2563eb] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                  Category
                </label>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-slate-200 text-xs text-[#0b1c30]"
                >
                  <option value="AI & Tech">AI & Tech</option>
                  <option value="SEO & Search">SEO & Search</option>
                  <option value="Digital Marketing">Digital Marketing</option>
                  <option value="Executive Briefing">Executive Briefing</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                  Cover Image URL
                </label>
                <input
                  type="text"
                  value={newCoverImage}
                  onChange={(e) => setNewCoverImage(e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-slate-200 text-xs text-[#0b1c30]"
                />
              </div>

              <div className="pt-3 border-t border-slate-100 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSaving}
                  className="px-5 py-2 rounded-lg bg-[#2563eb] text-white text-xs font-bold hover:bg-[#1d4ed8]"
                >
                  {isSaving ? 'Creating...' : 'Create Story'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
