import React from 'react';

export const metadata = {
  title: 'Newsletters & Executive Subscriptions | NewsFront',
  description: 'Subscribe to high-velocity intelligence briefings covering AI models, search engine volatility, and digital marketing.',
};

export default function NewsletterHubPage() {
  const tiers = [
    {
      title: 'The Daily Algorithm',
      slug: 'daily-algorithm',
      frequency: 'Every Morning at 06:00 ET',
      description: 'Zero-fluff executive synthesis of global search volatility, frontier LLM releases, and viral distribution shifts.',
      icon: 'electric_bolt',
      highlight: 'Flagship Edition',
    },
    {
      title: 'AI Intelligence Weekly',
      slug: 'ai-weekly',
      frequency: 'Every Tuesday',
      description: 'Deep-dive neural architecture audits, open-weights benchmarks, and enterprise agentic deployment patterns.',
      icon: 'psychology',
    },
    {
      title: 'SEO & Search Briefing',
      slug: 'seo-briefing',
      frequency: 'Every Thursday',
      description: 'Algorithm forensics, SERP volatility data, crawl engineering teardowns, and GEO/AEO blueprints.',
      icon: 'query_stats',
    },
    {
      title: 'Digital Marketing & Growth',
      slug: 'martech-growth',
      frequency: 'Every Friday',
      description: 'Autonomous ad creatives, CRO split tests, paid social economics, and predictive acquisition tactics.',
      icon: 'trending_up',
    },
  ];

  return (
    <div className="max-w-[82.5rem] mx-auto px-6 py-10">
      {/* Header */}
      <div className="bg-[#101b32] text-white rounded-2xl p-10 mb-12 border border-white/10 text-center max-w-4xl mx-auto">
        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#2563eb] text-white text-xs font-bold uppercase tracking-wider mb-3">
          NewsFront Subscriptions
        </span>
        <h1 className="font-headline text-3xl sm:text-5xl font-extrabold text-white mb-4 tracking-tight">
          Stay Ahead of What Is Next
        </h1>
        <p className="text-base text-slate-300 max-w-xl mx-auto leading-relaxed">
          Over 64,000 technology executives, researchers, and growth leaders rely on NewsFront intelligence briefings.
        </p>

        {/* Global Subscription Form */}
        <form action="/api/newsletter/subscribe" method="POST" className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <input
            type="email"
            name="email"
            required
            placeholder="Enter your executive email..."
            className="flex-1 px-4 py-3 rounded-xl bg-white text-[#0b1c30] placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-[#38bdf8]"
          />
          <button
            type="submit"
            className="px-6 py-3 rounded-xl bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-sm font-bold shadow-lg transition-colors shrink-0"
          >
            Subscribe All Free
          </button>
        </form>
      </div>

      {/* 4 Newsletter Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {tiers.map((t) => (
          <div
            key={t.slug}
            className="bg-white rounded-2xl p-8 border border-[#e2e8f0] shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="material-symbols-outlined text-[#2563eb] text-[32px] p-2 bg-[#eff4ff] rounded-xl">
                  {t.icon}
                </span>
                {t.highlight && (
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold uppercase tracking-wider">
                    {t.highlight}
                  </span>
                )}
              </div>

              <h3 className="font-headline text-2xl font-bold text-[#0b1c30] mb-2">
                {t.title}
              </h3>
              <span className="text-xs font-mono text-[#005b7c] font-bold block mb-3">
                {t.frequency}
              </span>
              <p className="text-sm text-[#434655] leading-relaxed">
                {t.description}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs text-slate-400 font-medium">Free • Cancel anytime</span>
              <button
                type="button"
                className="px-4 py-2 rounded-lg bg-[#eff4ff] text-[#2563eb] text-xs font-bold hover:bg-[#2563eb] hover:text-white transition-colors"
              >
                Select Edition →
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
