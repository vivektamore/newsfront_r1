import React from 'react';
import Link from 'next/link';
import { SITE_NAME } from '@/lib/siteConfig';

export const metadata = {
  title: `About Us | ${SITE_NAME}`,
  description: `Learn about ${SITE_NAME}, our editorial mission, search technology research, and publishing standards.`,
};

export default function AboutPage() {
  return (
    <div className="max-w-[54rem] mx-auto px-6 py-12 space-y-6">
      <div className="pb-4 border-b border-[#e2e8f0]">
        <span className="text-xs font-bold uppercase tracking-wider text-[#2563eb] block mb-1">
          Organization &amp; Mission
        </span>
        <h1 className="font-headline text-3xl sm:text-4xl font-extrabold text-[#0b1c30]">
          About {SITE_NAME}
        </h1>
      </div>

      <div className="space-y-4 text-sm text-[#434655] leading-relaxed">
        <p>
          <strong>{SITE_NAME}</strong> is an independent digital publishing and search intelligence platform dedicated to technical SEO, artificial intelligence research, search engine optimization architectures, and data-driven digital marketing.
        </p>
        <p>
          Our mission is to provide engineers, search practitioners, marketers, and technology leaders with clear, practical, and empirical reporting on how search systems, generative answer engines, and web performance evolve.
        </p>
        <h2 className="font-headline text-xl font-bold text-[#0b1c30] pt-4">Editorial Standards</h2>
        <p>
          Every article published on {SITE_NAME} follows our{' '}
          <Link href="/editorial-guidelines" className="text-[#2563eb] font-semibold hover:underline">
            Editorial &amp; Verification Guidelines
          </Link>
          , ensuring transparent sourcing, structured technical clarity, and continuous updates as industry algorithms change.
        </p>
      </div>
    </div>
  );
}
