'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { WebStoryType } from '@/types';

function WebStoriesContent() {
  const searchParams = useSearchParams();
  const playSlug = searchParams.get('play');

  const [stories, setStories] = useState<WebStoryType[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeStory, setActiveStory] = useState<WebStoryType | null>(null);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

  // Fetch updated stories from API
  useEffect(() => {
    fetch('/api/web-stories', { cache: 'no-store' })
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.stories)) {
          setStories(data.stories);
        }
      })
      .catch((err) => console.error('Error fetching web stories:', err))
      .finally(() => setIsLoading(false));
  }, []);

  // Auto-play if slug param is provided
  useEffect(() => {
    if (playSlug && stories.length > 0) {
      const match = stories.find((s) => s.slug === playSlug || s.id === playSlug);
      if (match) {
        setActiveStory(match);
        setCurrentSlideIndex(0);
      }
    }
  }, [playSlug, stories]);

  // Keyboard navigation
  useEffect(() => {
    if (!activeStory) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'Space') {
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        prevSlide();
      } else if (e.key === 'Escape') {
        closeStory();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeStory, currentSlideIndex]);

  const openStory = (story: WebStoryType) => {
    setActiveStory(story);
    setCurrentSlideIndex(0);
  };

  const closeStory = () => {
    setActiveStory(null);
  };

  const nextSlide = () => {
    if (!activeStory) return;
    if (currentSlideIndex < activeStory.pages.length - 1) {
      setCurrentSlideIndex(currentSlideIndex + 1);
    } else {
      closeStory();
    }
  };

  const prevSlide = () => {
    if (currentSlideIndex > 0) {
      setCurrentSlideIndex(currentSlideIndex - 1);
    }
  };

  return (
    <div className="max-w-[82.5rem] mx-auto px-4 sm:px-6 py-6 sm:py-10">
      {/* Header */}
      <div className="mb-8 sm:mb-10 pb-6 border-b border-[#e2e8f0]">
        <div className="flex items-center gap-2 mb-2">
          <span className="material-symbols-outlined text-[#2563eb] text-[24px]">view_carousel</span>
          <span className="text-xs font-bold text-[#2563eb] uppercase tracking-wider">
            Mobile Visual Journalism
          </span>
        </div>
        <h1 className="font-headline text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0b1c30]">
          Web Stories & Visual Intelligence
        </h1>
        <p className="text-xs sm:text-sm text-[#434655] mt-2 max-w-2xl leading-relaxed">
          High-velocity 9:16 editorial canvases summarizing breakthrough benchmarks, algorithm updates, and AI blueprints.
        </p>
      </div>

      {/* Stories Grid */}
      {isLoading ? (
        <div className="p-12 text-center text-xs text-slate-400 font-mono">Loading web stories...</div>
      ) : stories.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-5">
          {stories.map((story) => (
            <div
              key={story.id}
              onClick={() => openStory(story)}
              className="group relative aspect-[9/16] max-h-[420px] rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 border border-slate-200 cursor-pointer block bg-slate-900"
            >
              <img
                src={story.coverImage}
                alt={story.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
              />
              {/* Top gradient for tag contrast */}
              <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/70 to-transparent pointer-events-none" />
              {/* Bottom gradient for headline readability */}
              <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black/95 via-black/60 to-transparent pointer-events-none" />

              {/* Play hover badge */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                <div className="w-12 h-12 rounded-full bg-white/30 backdrop-blur-md flex items-center justify-center text-white shadow-xl ring-2 ring-white/50">
                  <span className="material-symbols-outlined text-[28px]">play_arrow</span>
                </div>
              </div>

              <div className="absolute top-3 left-3 z-10 flex items-center gap-1.5">
                <span className="px-2.5 py-1 rounded-full bg-[#2563eb] text-white text-[10px] font-extrabold tracking-wider uppercase shadow-xs">
                  {story.category}
                </span>
                <span className="px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-xs text-[#38bdf8] text-[9px] font-mono font-bold uppercase border border-white/20">
                  ⚡ AMP
                </span>
              </div>

              <Link
                href={`/web-stories/${story.slug}`}
                target="_blank"
                onClick={(e) => e.stopPropagation()}
                className="absolute top-3 right-3 z-20 px-2 py-1 rounded bg-black/70 hover:bg-[#2563eb] text-white text-[10px] font-bold flex items-center gap-1 transition-colors border border-white/20"
                title="Open Official Google AMP Story (Auto-Ads Enabled)"
              >
                <span>⚡ AMP</span>
                <span className="material-symbols-outlined text-[12px]">open_in_new</span>
              </Link>

              <div className="absolute bottom-4 left-4 right-4 z-10">
                <h3 className="font-headline text-xs sm:text-sm font-bold text-white group-hover:text-[#38bdf8] transition-colors leading-snug line-clamp-3 drop-shadow-md">
                  {story.title}
                </h3>
                <div className="flex items-center gap-1.5 mt-2 text-[11px] text-slate-300">
                  <span className="material-symbols-outlined text-[15px] text-[#38bdf8]">play_circle</span>
                  <span>{story.pages.length} Slides</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-16 text-center">
          <span className="material-symbols-outlined text-4xl text-slate-400 mb-2">view_carousel</span>
          <h3 className="font-headline text-base font-bold text-[#0b1c30] mb-1">No Web Stories Published Yet</h3>
          <p className="text-xs text-slate-500">Create and publish AMP Web Stories from the Admin Web Stories Studio.</p>
        </div>
      )}

      {/* 9:16 Interactive Story Viewer Modal */}
      {activeStory && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 gap-4">
          <button
            onClick={closeStory}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 text-white/80 hover:text-white p-2 z-50 text-xl font-bold bg-white/10 hover:bg-white/20 rounded-full w-10 h-10 flex items-center justify-center transition-colors"
            aria-label="Close Story"
          >
            ✕
          </button>

          {/* Desktop Previous Slide Button */}
          <button
            type="button"
            onClick={prevSlide}
            disabled={currentSlideIndex === 0}
            className="hidden sm:flex w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white items-center justify-center disabled:opacity-25 disabled:cursor-not-allowed transition-colors shrink-0"
            aria-label="Previous Slide"
          >
            <span className="material-symbols-outlined text-[20px]">chevron_left</span>
          </button>

          {/* 9:16 Player Canvas */}
          <div className="relative aspect-[9/16] h-[min(82vh,620px)] w-auto max-w-[92vw] rounded-2xl overflow-hidden shadow-2xl bg-slate-900 border border-white/20 flex flex-col justify-between shrink-0">
            {/* Slide Background Image */}
            <img
              src={activeStory.pages[currentSlideIndex]?.mediaUrl || activeStory.coverImage}
              alt="Slide Visual"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-black/70 pointer-events-none"></div>

            {/* Top Header Group (Progress Bars + Author/Badge) */}
            <div className="relative z-10 flex flex-col gap-2.5 pt-3">
              {/* Top Progress Bars */}
              <div className="px-3 sm:px-4 flex items-center gap-1.5">
                {activeStory.pages.map((_, idx) => (
                  <div key={idx} className="flex-1 h-1 bg-white/30 rounded-full overflow-hidden">
                    <div
                      className={`h-full bg-white transition-all duration-300 ${
                        idx <= currentSlideIndex ? 'w-full' : 'w-0'
                      }`}
                    ></div>
                  </div>
                ))}
              </div>

              {/* Author / Top Info */}
              <div className="px-3.5 sm:px-4 flex items-center justify-between gap-2 text-white text-xs">
                <div className="flex items-center gap-2 min-w-0">
                  <img
                    src={activeStory.author?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'}
                    alt="Author"
                    className="w-6 h-6 rounded-full border border-white/80 object-cover shrink-0"
                  />
                  <span className="font-bold text-[11px] truncate">{activeStory.author?.name || 'NewsFront Editorial'}</span>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="px-2 py-0.5 rounded-full bg-white/20 backdrop-blur-xs text-[9px] font-bold uppercase max-w-[110px] truncate">
                    {activeStory.pages[currentSlideIndex]?.badge || activeStory.category}
                  </span>
                  <Link
                    href={`/web-stories/${activeStory.slug}`}
                    target="_blank"
                    className="px-2 py-0.5 rounded-full bg-[#2563eb] text-white text-[9px] font-bold flex items-center gap-0.5 hover:bg-[#1d4ed8] transition-colors"
                    title="Open Official Google AMP Document"
                  >
                    <span>⚡ AMP</span>
                    <span className="material-symbols-outlined text-[10px]">open_in_new</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Slide Text Content & CTA */}
            <div className="relative z-10 p-4 sm:p-5 pb-5 sm:pb-6">
              <h2 className="font-headline text-lg sm:text-xl font-extrabold text-white leading-tight mb-2">
                {activeStory.pages[currentSlideIndex]?.headline}
              </h2>
              {activeStory.pages[currentSlideIndex]?.subhead && (
                <p className="text-xs sm:text-[13px] text-slate-200 leading-relaxed mb-4 line-clamp-3">
                  {activeStory.pages[currentSlideIndex].subhead}
                </p>
              )}

              {activeStory.pages[currentSlideIndex]?.ctaText && (
                <Link
                  href={activeStory.pages[currentSlideIndex].ctaLink || '#'}
                  className="w-full py-2.5 rounded-xl bg-[#2563eb] text-white font-bold text-center text-xs block hover:bg-[#1d4ed8] shadow-lg transition-colors"
                >
                  {activeStory.pages[currentSlideIndex].ctaText} →
                </Link>
              )}
            </div>

            {/* Left/Right Tap Zones for Navigation */}
            <div
              onClick={prevSlide}
              className="absolute left-0 top-16 bottom-20 w-1/3 cursor-pointer z-20"
              aria-label="Previous Slide"
            ></div>
            <div
              onClick={nextSlide}
              className="absolute right-0 top-16 bottom-20 w-2/3 cursor-pointer z-20"
              aria-label="Next Slide"
            ></div>
          </div>

          {/* Desktop Next Slide Button */}
          <button
            type="button"
            onClick={nextSlide}
            className="hidden sm:flex w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white items-center justify-center transition-colors shrink-0"
            aria-label="Next Slide"
          >
            <span className="material-symbols-outlined text-[20px]">chevron_right</span>
          </button>
        </div>
      )}
    </div>
  );
}

export default function WebStoriesPage() {
  return (
    <Suspense fallback={<div className="max-w-[82.5rem] mx-auto px-4 sm:px-6 py-10 text-center text-xs text-slate-400 font-mono">Loading stories canvas...</div>}>
      <WebStoriesContent />
    </Suspense>
  );
}
