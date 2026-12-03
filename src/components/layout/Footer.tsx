import React from 'react';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-[#101b32] text-white border-t border-white/10 mt-20 pt-16 pb-12">
      <div className="max-w-[82.5rem] mx-auto px-6">
        {/* Top Newsletter CTA Bar */}
        <div className="bg-[#1c2947] rounded-2xl p-8 mb-16 border border-white/10 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#2563eb] text-white text-[0.6875rem] font-bold uppercase tracking-wider mb-3">
              Executive Intelligence
            </span>
            <h3 className="font-headline text-2xl font-extrabold tracking-tight text-white mb-2">
              The Daily Algorithm Dispatch
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Synthesized briefing delivered every morning at 06:00 ET. Algorithmic shift telemetry, frontier AI launches, and enterprise growth forensics.
            </p>
          </div>

          <form action="/api/newsletter/subscribe" method="POST" className="w-full lg:w-auto flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              name="email"
              required
              placeholder="Enter your executive email..."
              className="px-4 py-3 rounded-lg bg-[#0b132b] border border-white/20 text-white placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-[#38bdf8] w-full sm:w-80"
            />
            <button
              type="submit"
              className="px-6 py-3 rounded-lg bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-sm font-bold transition-all shrink-0 shadow-md"
            >
              Subscribe Free
            </button>
          </form>
        </div>

        {/* 5-Column Broadsheet Footer Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10 pb-16 border-b border-white/10">
          {/* Brand Col */}
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-[#2563eb] flex items-center justify-center text-white font-extrabold text-lg">
                N
              </div>
              <span className="font-headline text-2xl font-bold tracking-tight text-white uppercase">
                News<span className="text-[#38bdf8]">Front</span>
              </span>
            </Link>
            <p className="text-xs text-slate-400 leading-relaxed mb-4">
              International digital publishing and market intelligence platform. Rigorous telemetry on AI architectures, search systems, and marketing performance.
            </p>
            <div className="flex items-center gap-3 text-slate-400">
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#38bdf8] transition-colors" aria-label="Twitter">
                <span className="material-symbols-outlined text-[20px]">public</span>
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#38bdf8] transition-colors" aria-label="LinkedIn">
                <span className="material-symbols-outlined text-[20px]">share</span>
              </a>
              <Link href="/rss.xml" className="hover:text-[#38bdf8] transition-colors" aria-label="RSS Feed">
                <span className="material-symbols-outlined text-[20px]">rss_feed</span>
              </Link>
            </div>
          </div>

          {/* AI & Tech */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#38bdf8] mb-4">AI & Technology</h4>
            <ul className="space-y-2.5 text-xs text-slate-300">
              <li><Link href="/category/ai?subcategory=Generative+AI" className="hover:text-white transition-colors">Generative AI Models</Link></li>
              <li><Link href="/category/ai?subcategory=AI+Agents" className="hover:text-white transition-colors">Autonomous Agents</Link></li>
              <li><Link href="/category/ai?subcategory=AI+Search" className="hover:text-white transition-colors">AI Search Engines</Link></li>
              <li><Link href="/category/ai?subcategory=AI+Tools" className="hover:text-white transition-colors">Vetted AI Tools</Link></li>
              <li><Link href="/category/ai?subcategory=AI+Ethics" className="hover:text-white transition-colors">Governance & Ethics</Link></li>
            </ul>
          </div>

          {/* SEO & Search */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#38bdf8] mb-4">SEO & Search</h4>
            <ul className="space-y-2.5 text-xs text-slate-300">
              <li><Link href="/category/seo?subcategory=Technical+SEO" className="hover:text-white transition-colors">Technical Architecture</Link></li>
              <li><Link href="/category/seo?subcategory=Google+Algorithm+Updates" className="hover:text-white transition-colors">Algorithm Update Tracker</Link></li>
              <li><Link href="/category/seo?subcategory=GEO" className="hover:text-white transition-colors">GEO & AEO Framework</Link></li>
              <li><Link href="/category/seo?subcategory=Schema" className="hover:text-white transition-colors">Schema & Structured Data</Link></li>
              <li><Link href="/trending" className="hover:text-white transition-colors">SERP Volatility Sensor</Link></li>
            </ul>
          </div>

          {/* Growth & MarTech */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#38bdf8] mb-4">Growth & MarTech</h4>
            <ul className="space-y-2.5 text-xs text-slate-300">
              <li><Link href="/category/digital-marketing" className="hover:text-white transition-colors">Autonomous Ad Creatives</Link></li>
              <li><Link href="/category/digital-marketing" className="hover:text-white transition-colors">Enterprise CRO</Link></li>
              <li><Link href="/tools" className="hover:text-white transition-colors">MarTech Software Directory</Link></li>
              <li><Link href="/ebooks" className="hover:text-white transition-colors">Research Reports &amp; eBooks</Link></li>
              <li><Link href="/web-stories" className="hover:text-white transition-colors">Interactive 9:16 Stories</Link></li>
            </ul>
          </div>

          {/* Editorial & Corporate */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#38bdf8] mb-4">Newsroom & Standards</h4>
            <ul className="space-y-2.5 text-xs text-slate-300">
              <li><Link href="/about" className="hover:text-white transition-colors">About NewsFront</Link></li>
              <li><Link href="/editorial-guidelines" className="hover:text-white transition-colors">Editorial & Verification Policy</Link></li>
              <li><Link href="/authors/editorial-desk" className="hover:text-white transition-colors">Editorial Desk</Link></li>
              <li><Link href="/newsletter" className="hover:text-white transition-colors">Executive Newsletter</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Press & Inquiries</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Disclosures */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <span>© {new Date().getFullYear()} NewsFront Publishing Global Ltd. All rights reserved.</span>
          </div>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link href="/sitemap.xml" className="hover:text-white transition-colors">Sitemap</Link>
            <Link href="/rss.xml" className="hover:text-white transition-colors">RSS Feed</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
