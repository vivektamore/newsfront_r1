import React from 'react';
import { SITE_NAME, getSiteUrl } from '@/lib/siteConfig';

export const metadata = {
  title: `Terms of Service | ${SITE_NAME}`,
  description: `Terms of Service and content usage terms for ${SITE_NAME}.`,
};

export default function TermsPage() {
  const siteUrl = getSiteUrl();

  return (
    <div className="max-w-[54rem] mx-auto px-6 py-12 space-y-6">
      <div className="pb-4 border-b border-[#e2e8f0]">
        <h1 className="font-headline text-3xl sm:text-4xl font-extrabold text-[#0b1c30]">
          Terms of Service
        </h1>
        <p className="text-xs text-slate-500 mt-2">
          Applies to all visitors of {siteUrl}
        </p>
      </div>

      <div className="space-y-5 text-sm text-[#434655] leading-relaxed">
        <section className="space-y-2">
          <h2 className="font-headline text-lg font-bold text-[#0b1c30]">1. Acceptance of Terms</h2>
          <p>
            By accessing or using {SITE_NAME}, you agree to comply with these Terms of Service and all applicable laws and regulations.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-headline text-lg font-bold text-[#0b1c30]">2. Intellectual Property</h2>
          <p>
            All articles, benchmarks, graphics, and Web Stories published on {SITE_NAME} are protected by copyright and intellectual property laws. Short excerpts may be quoted with proper attribution and a direct canonical link back to the original article.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-headline text-lg font-bold text-[#0b1c30]">3. Informational Disclaimer</h2>
          <p>
            Content published on {SITE_NAME} is provided for educational and informational purposes only and does not constitute legal, financial, or professional advisory guarantees.
          </p>
        </section>
      </div>
    </div>
  );
}
