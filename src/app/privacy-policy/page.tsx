import React from 'react';
import { SITE_NAME, getSiteUrl } from '@/lib/siteConfig';

export const metadata = {
  title: `Privacy Policy | ${SITE_NAME}`,
  description: `Privacy Policy, cookies, Google Analytics, and Google AdSense advertising disclosures for ${SITE_NAME}.`,
};

export default function PrivacyPolicyPage() {
  const siteUrl = getSiteUrl();

  return (
    <div className="max-w-[54rem] mx-auto px-6 py-12 space-y-6">
      <div className="pb-4 border-b border-[#e2e8f0]">
        <h1 className="font-headline text-3xl sm:text-4xl font-extrabold text-[#0b1c30]">
          Privacy Policy
        </h1>
        <p className="text-xs text-slate-500 mt-2">
          Effective Date: {new Date().getFullYear()} • Applies to {siteUrl}
        </p>
      </div>

      <div className="space-y-5 text-sm text-[#434655] leading-relaxed">
        <section className="space-y-2">
          <h2 className="font-headline text-lg font-bold text-[#0b1c30]">1. Information We Collect</h2>
          <p>
            {SITE_NAME} collects minimal information needed to operate this website, such as email addresses voluntarily submitted through our newsletter subscription forms and standard server log data (IP address, browser type, referring pages, and timestamps) for security and performance monitoring.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-headline text-lg font-bold text-[#0b1c30]">2. Google Analytics</h2>
          <p>
            We may use Google Analytics to measure aggregated traffic patterns and understand how readers interact with our articles. Google Analytics uses cookies to collect anonymized usage telemetry. You can opt out via the Google Analytics Opt-out Browser Add-on.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-headline text-lg font-bold text-[#0b1c30]">3. Google AdSense &amp; Third-Party Advertising Cookies</h2>
          <p>
            Third-party vendors, including Google, use cookies to serve ads based on a user&apos;s prior visits to this website or other websites. Google&apos;s use of advertising cookies enables it and its partners to serve ads to users based on their visit to {SITE_NAME} and/or other sites on the Internet.
          </p>
          <p>
            Users may opt out of personalized advertising by visiting{' '}
            <a
              href="https://www.google.com/settings/ads"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#2563eb] underline"
            >
              Google Ads Settings
            </a>{' '}
            or{' '}
            <a
              href="https://www.aboutads.info/choices/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#2563eb] underline"
            >
              www.aboutads.info
            </a>
            .
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-headline text-lg font-bold text-[#0b1c30]">4. Your Rights &amp; Contact</h2>
          <p>
            You may unsubscribe from newsletters at any time or request deletion of your submitted contact information by reaching out via our Contact page.
          </p>
        </section>
      </div>
    </div>
  );
}
