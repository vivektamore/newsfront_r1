'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { CATEGORY_DEFINITIONS } from '@/lib/categories';

export function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState<string | null>(null);

  const primaryNavLinks = [
    {
      label: CATEGORY_DEFINITIONS.ai.shortLabel,
      href: '/category/ai',
      subcategories: CATEGORY_DEFINITIONS.ai.subcategories,
    },
    {
      label: CATEGORY_DEFINITIONS.seo.shortLabel,
      href: '/category/seo',
      subcategories: CATEGORY_DEFINITIONS.seo.subcategories,
    },
    {
      label: CATEGORY_DEFINITIONS['digital-marketing'].shortLabel,
      href: '/category/digital-marketing',
      subcategories: CATEGORY_DEFINITIONS['digital-marketing'].subcategories,
    },
    { label: 'Trending', href: '/trending' },
    { label: 'Web Stories', href: '/web-stories' },
  ];

  const secondaryNavLinks = [
    { label: 'Reports & eBooks', href: '/ebooks' },
    { label: 'Tools Directory', href: '/tools' },
    { label: 'Authors & Fellows', href: '/about' },
    { label: 'Editorial Guidelines', href: '/editorial-guidelines' },
  ];

  const allNavLinks = [
    ...primaryNavLinks,
    { label: 'Reports', href: '/ebooks' },
    { label: 'Tools', href: '/tools' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#e2e8f0] transition-all overflow-x-clip">
      <div className="max-w-[82.5rem] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-4 lg:gap-6">
        {/* Left: Brand Logo & Desktop Navigation */}
        <div className="flex items-center gap-4 xl:gap-6 shrink-0 min-w-0">
          <Link href="/" className="flex items-center gap-2 shrink-0 group">
            <div className="w-8 h-8 rounded-lg bg-[#2563eb] flex items-center justify-center text-white font-extrabold text-lg shadow-sm group-hover:scale-105 transition-transform">
              N
            </div>
            <span className="font-headline text-xl sm:text-2xl font-extrabold tracking-tight text-[#0f172a] uppercase whitespace-nowrap">
              News<span className="text-[#2563eb]">Front</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden xl:flex items-center gap-0.5 2xl:gap-1 min-w-0">
            {primaryNavLinks.map((link) => {
              const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
              return (
                <div
                  key={link.href}
                  className="relative group shrink-0"
                  onMouseEnter={() => link.subcategories && setMegaMenuOpen(link.label)}
                  onMouseLeave={() => setMegaMenuOpen(null)}
                >
                  <Link
                    href={link.href}
                    className={`inline-flex items-center gap-1 px-2.5 py-1.5 2xl:px-3 2xl:py-2 rounded-md text-xs 2xl:text-sm font-semibold whitespace-nowrap transition-colors ${
                      isActive
                        ? 'text-[#2563eb] bg-[#eff4ff]'
                        : 'text-[#434655] hover:text-[#0b1c30] hover:bg-slate-50'
                    }`}
                  >
                    <span>{link.label}</span>
                    {link.subcategories && (
                      <span className="material-symbols-outlined text-[15px] text-slate-400 group-hover:text-slate-700 transition-transform group-hover:rotate-180">
                        expand_more
                      </span>
                    )}
                  </Link>

                  {/* Dropdown Menu */}
                  {link.subcategories && megaMenuOpen === link.label && (
                    <div className="absolute top-full left-0 w-60 bg-white rounded-lg shadow-xl border border-[#e2e8f0] py-2 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                      <div className="px-3 py-1 text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                        {link.label} Channels
                      </div>
                      {link.subcategories.map((sub) => (
                        <Link
                          key={sub}
                          href={`${link.href}?subcategory=${encodeURIComponent(sub)}`}
                          className="flex items-center justify-between px-3 py-1.5 text-xs text-[#0f172a] hover:bg-[#eff4ff] hover:text-[#2563eb] transition-colors"
                        >
                          <span>{sub}</span>
                          <span className="material-symbols-outlined text-xs text-slate-300">chevron_right</span>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            {/* Direct Links on 2XL screens */}
            <div className="hidden 2xl:flex items-center gap-1 shrink-0">
              <Link
                href="/ebooks"
                className={`px-3 py-2 rounded-md text-xs 2xl:text-sm font-semibold whitespace-nowrap transition-colors ${
                  pathname.startsWith('/ebooks')
                    ? 'text-[#2563eb] bg-[#eff4ff]'
                    : 'text-[#434655] hover:text-[#0b1c30] hover:bg-slate-50'
                }`}
              >
                Reports
              </Link>
              <Link
                href="/tools"
                className={`px-3 py-2 rounded-md text-xs 2xl:text-sm font-semibold whitespace-nowrap transition-colors ${
                  pathname.startsWith('/tools')
                    ? 'text-[#2563eb] bg-[#eff4ff]'
                    : 'text-[#434655] hover:text-[#0b1c30] hover:bg-slate-50'
                }`}
              >
                Tools
              </Link>
            </div>

            {/* "More" Dropdown on XL screens (1280px to 1535px) */}
            <div
              className="relative group 2xl:hidden shrink-0"
              onMouseEnter={() => setMegaMenuOpen('more')}
              onMouseLeave={() => setMegaMenuOpen(null)}
            >
              <button
                type="button"
                className="inline-flex items-center gap-0.5 px-2.5 py-1.5 rounded-md text-xs font-semibold text-[#434655] hover:text-[#0b1c30] hover:bg-slate-50 whitespace-nowrap"
              >
                <span>More</span>
                <span className="material-symbols-outlined text-[15px] text-slate-400">expand_more</span>
              </button>
              {megaMenuOpen === 'more' && (
                <div className="absolute top-full left-0 w-48 bg-white rounded-lg shadow-xl border border-[#e2e8f0] py-2 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                  {secondaryNavLinks.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block px-3 py-2 text-xs text-[#0f172a] hover:bg-[#eff4ff] hover:text-[#2563eb] transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </nav>
        </div>

        {/* Right CTA Actions: Search, Newsletter, Admin CMS */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <Link
            href="/search"
            className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#eff4ff] text-[#434655] hover:text-[#0b1c30] hover:bg-[#dce9ff] transition-all max-w-[180px] 2xl:max-w-[220px]"
            title="Search intelligence"
          >
            <span className="material-symbols-outlined text-[16px] text-slate-500">search</span>
            <span className="text-xs font-medium truncate">Search...</span>
            <kbd className="hidden lg:inline-block px-1 py-0.5 rounded text-[9px] font-mono bg-white text-slate-500 font-semibold shadow-xs border border-slate-200">
              ⌘K
            </kbd>
          </Link>

          <Link
            href="/newsletter"
            className="inline-flex items-center px-3 py-1.5 2xl:px-4 2xl:py-2 rounded-full bg-[#2563eb] text-white text-xs font-bold hover:bg-[#1d4ed8] transition-all shadow-xs whitespace-nowrap shrink-0"
          >
            <span className="hidden xs:inline">Get Newsletter</span>
            <span className="xs:hidden">Join</span>
          </Link>

          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 2xl:px-3 2xl:py-2 rounded-lg border border-[#e2e8f0] text-xs font-semibold text-[#0b1c30] hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
            title="Open Editorial CMS Admin"
          >
            <span className="material-symbols-outlined text-[16px] text-[#2563eb]">admin_panel_settings</span>
            <span className="hidden md:inline">Admin CMS</span>
          </Link>

          {/* Mobile hamburger button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-1.5 text-[#0b1c30] hover:bg-slate-100 rounded-lg shrink-0"
            aria-label="Toggle Navigation Menu"
          >
            <span className="material-symbols-outlined text-[24px]">{mobileMenuOpen ? 'close' : 'menu'}</span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-t border-[#e2e8f0] bg-white px-4 sm:px-6 py-4 space-y-2 animate-in fade-in duration-200 shadow-xl">
          <Link
            href="/search"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#eff4ff] text-xs text-[#0f172a] font-medium mb-3"
          >
            <span className="material-symbols-outlined text-sm">search</span>
            Search intelligence, keywords, authors...
          </Link>
          <div className="grid grid-cols-2 gap-1 pb-2 border-b border-slate-100">
            {allNavLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-md text-xs font-semibold text-[#0f172a] hover:bg-[#eff4ff] hover:text-[#2563eb]"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div className="pt-2 flex gap-2">
            <Link
              href="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="flex-1 text-center py-2 rounded-lg bg-slate-100 text-xs font-bold text-[#0f172a]"
            >
              CMS Admin
            </Link>
            <Link
              href="/newsletter"
              onClick={() => setMobileMenuOpen(false)}
              className="flex-1 text-center py-2 rounded-lg bg-[#2563eb] text-xs font-bold text-white"
            >
              Get Newsletter
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
