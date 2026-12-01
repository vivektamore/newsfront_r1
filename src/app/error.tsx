'use client';

import React from 'react';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="max-w-xl mx-auto px-6 py-28 text-center">
      <span className="material-symbols-outlined text-5xl text-[#ba1a1a] mb-3">error</span>
      <h1 className="font-headline text-2xl font-bold text-[#0b1c30] mb-2">
        Editorial System Encountered an Anomaly
      </h1>
      <p className="text-xs text-slate-500 mb-6 font-mono">
        {error.message || 'An unexpected rendering error occurred.'}
      </p>
      <button
        onClick={() => reset()}
        className="px-6 py-2.5 rounded-lg bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-xs font-bold transition-colors shadow-sm"
      >
        Retry Action
      </button>
    </div>
  );
}
