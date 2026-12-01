import React from 'react';
import Link from 'next/link';

export const metadata = {
  title: 'Offline Mode | NewsFront',
};

export default function OfflinePage() {
  return (
    <div className="max-w-md mx-auto px-6 py-28 text-center">
      <span className="material-symbols-outlined text-5xl text-slate-400 mb-3">cloud_off</span>
      <h1 className="font-headline text-xl font-bold text-[#0b1c30] mb-2">
        You Are Operating in Offline Mode
      </h1>
      <p className="text-xs text-slate-500 mb-6 leading-relaxed">
        NewsFront cached investigations remain readable. Full real-time telemetry and API publishing features will resume upon reconnection.
      </p>
      <Link href="/" className="text-xs font-bold text-[#2563eb] hover:underline">
        View Cached Homepage
      </Link>
    </div>
  );
}
