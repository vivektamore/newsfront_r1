import React from 'react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="max-w-xl mx-auto px-6 py-28 text-center">
      <span className="font-headline text-7xl font-extrabold text-[#2563eb] block mb-2">404</span>
      <h1 className="font-headline text-2xl font-bold text-[#0b1c30] mb-2">
        Investigation or Record Not Located
      </h1>
      <p className="text-sm text-[#434655] mb-8 leading-relaxed">
        The requested URL may have migrated, or its entity canonical was redirected under recent update protocols.
      </p>
      <Link
        href="/"
        className="px-6 py-3 rounded-lg bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-xs font-bold transition-colors inline-block shadow-sm"
      >
        Return to Homepage Dispatch
      </Link>
    </div>
  );
}
