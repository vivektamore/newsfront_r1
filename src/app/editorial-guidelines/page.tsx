import React from 'react';

export const metadata = {
  title: 'Editorial & Verification Guidelines | Unleash Search Optimization',
  description: 'Unleash Search Optimization editorial, fact-checking, AI disclosure, and empirical research standards.',
};

export default function EditorialGuidelinesPage() {
  return (
    <div className="max-w-[50rem] mx-auto px-6 py-12">
      <h1 className="font-headline text-3xl sm:text-4xl font-extrabold text-[#0b1c30] mb-4">
        Editorial & Empirical Verification Standards
      </h1>
      <p className="text-sm text-slate-500 mb-8 pb-4 border-b border-slate-200">
        Effective: Governed by the Unleash Search Optimization Editorial Board
      </p>

      <div className="prose prose-slate max-w-none text-slate-700 space-y-6 text-sm leading-relaxed">
        <section>
          <h2 className="text-lg font-bold text-[#0b1c30]">1. Primary Telemetry & Empirical Sourcing</h2>
          <p>
            Unleash Search Optimization does not publish second-hand hearsay or regurgitated press releases. Every technical report, algorithm volatility score, or benchmark claim must link to primary sensor data, public repository commits, or verified peer-reviewed research.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-[#0b1c30]">2. AI Assistance and Synthetic Content Policy</h2>
          <p>
            While our newsroom utilizes AI models for automated ingestion, telemetry synthesis, and grammar refinement, every published investigation undergoes mandatory human fellow verification. We explicitly prohibit hallucinated citations, synthetic expert quotes, or mass-produced low-entropy programmatic text.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-[#0b1c30]">3. Commercial Disclosures & Independence</h2>
          <p>
            Editorial ratings and software evaluations in the NewsFront Directory are conducted independently of commercial relationships. Affiliate links are disclosed in accordance with international advertising standards.
          </p>
        </section>
      </div>
    </div>
  );
}
