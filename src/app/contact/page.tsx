import React from 'react';
import { SITE_NAME, getSiteHost } from '@/lib/siteConfig';

export const metadata = {
  title: `Contact & Editorial Inquiries | ${SITE_NAME}`,
  description: `Contact ${SITE_NAME} for editorial inquiries, press releases, corrections, or partnership requests.`,
};

export default function ContactPage() {
  const host = getSiteHost();

  return (
    <div className="max-w-[54rem] mx-auto px-6 py-12 space-y-6">
      <div className="pb-4 border-b border-[#e2e8f0]">
        <span className="text-xs font-bold uppercase tracking-wider text-[#2563eb] block mb-1">
          Get in Touch
        </span>
        <h1 className="font-headline text-3xl sm:text-4xl font-extrabold text-[#0b1c30]">
          Contact {SITE_NAME}
        </h1>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-[#e2e8f0] p-6 shadow-sm space-y-2">
          <h2 className="font-headline text-base font-bold text-[#0b1c30]">Editorial &amp; Corrections</h2>
          <p className="text-xs text-[#434655] leading-relaxed">
            For article feedback, technical corrections, or research submissions, contact our editorial desk:
          </p>
          <p className="text-xs font-mono font-bold text-[#2563eb]">admin@{host}</p>
        </div>

        <div className="bg-white rounded-2xl border border-[#e2e8f0] p-6 shadow-sm space-y-2">
          <h2 className="font-headline text-base font-bold text-[#0b1c30]">Advertising &amp; Partnerships</h2>
          <p className="text-xs text-[#434655] leading-relaxed">
            For sponsorships, technical tool reviews, or commercial inquiries:
          </p>
          <p className="text-xs font-mono font-bold text-[#2563eb]">contact@{host}</p>
        </div>
      </div>
    </div>
  );
}
