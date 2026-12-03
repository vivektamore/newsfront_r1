'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface AdminSidebarProps {
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
}

export function AdminSidebar({ mobileOpen = false, onCloseMobile }: AdminSidebarProps) {
  const pathname = usePathname();

  const navGroups = [
    {
      group: 'Editorial & Newsroom',
      items: [
        { label: 'Overview Dashboard', href: '/admin', icon: 'dashboard' },
        { label: 'Articles & Content', href: '/admin/articles', icon: 'article', badge: '5' },
        { label: 'Newsroom Editor', href: '/admin/articles/new', icon: 'edit_note' },
        { label: 'Editorial Calendar', href: '/admin/editorial-calendar', icon: 'calendar_month' },
        { label: 'Web Stories Studio', href: '/admin/web-stories', icon: 'view_carousel' },
        { label: 'eBooks & Reports', href: '/admin/ebooks', icon: 'menu_book' },
        { label: 'Media Library DAM', href: '/admin/media', icon: 'photo_library' },
        { label: 'Authors & Fellows', href: '/admin/authors', icon: 'group' },
      ],
    },
    {
      group: 'AI & Publishing Automation',
      items: [
        { label: 'AI Intelligence Center', href: '/admin/ai', icon: 'psychology' },
        { label: 'Publishing Scheduler', href: '/admin/publishing-scheduler', icon: 'schedule_send' },
        { label: 'Publishing Queue', href: '/admin/publishing-queue', icon: 'queue' },
        { label: 'Trend Opportunity Radar', href: '/admin/trends', icon: 'trending_up' },
      ],
    },
    {
      group: 'Growth, SEO & Audience',
      items: [
        { label: 'SEO Control Center', href: '/admin/seo', icon: 'query_stats' },
        { label: 'Publishing Analytics', href: '/admin/analytics', icon: 'analytics' },
        { label: 'Backlink CRM & PR', href: '/admin/backlinks', icon: 'link' },
        { label: 'Newsletter & Audience', href: '/admin/newsletter', icon: 'mail' },
        { label: 'Website & Menu Builder', href: '/admin/website-builder', icon: 'web' },
        { label: 'Monetization & Ads', href: '/admin/monetization', icon: 'monetization_on' },
      ],
    },
    {
      group: 'System & Security',
      items: [
        { label: 'Users & RBAC Roles', href: '/admin/users', icon: 'security' },
        { label: 'Global Settings', href: '/admin/settings', icon: 'settings' },
        { label: 'API Integrations', href: '/admin/integrations', icon: 'integration_instructions' },
      ],
    },
  ];

  const sidebarContent = (
    <div className="flex flex-col justify-between h-full bg-[#101b32] text-white">
      <div>
        {/* Brand */}
        <div className="p-5 border-b border-white/10 flex items-center justify-between">
          <Link href="/admin" onClick={onCloseMobile} className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-[#16a34a] flex items-center justify-center font-extrabold text-white text-base shrink-0">
              U
            </div>
            <div className="min-w-0">
              <span className="font-headline text-xs font-extrabold text-white tracking-tight uppercase block leading-tight truncate">
                Unleash Search
              </span>
              <span className="text-[10px] text-[#4ade80] font-bold uppercase tracking-widest block">
                CMS Studio
              </span>
            </div>
          </Link>
          <div className="flex items-center gap-1">
            <Link href="/" target="_blank" className="text-white/60 hover:text-white p-1" title="View Public Site">
              <span className="material-symbols-outlined text-[18px]">open_in_new</span>
            </Link>
            {onCloseMobile && (
              <button
                type="button"
                onClick={onCloseMobile}
                className="lg:hidden text-white/60 hover:text-white p-1"
                title="Close navigation"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            )}
          </div>
        </div>

        {/* Navigation Groups */}
        <div className="p-3 space-y-6 overflow-y-auto max-h-[calc(100vh-140px)]">
          {navGroups.map((group, idx) => (
            <div key={idx}>
              <div className="px-3 pb-2 text-[10px] font-bold uppercase tracking-widest text-slate-400">
                {group.group}
              </div>
              <div className="space-y-1">
                {group.items.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={onCloseMobile}
                      className={`flex items-center justify-between px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
                        isActive
                          ? 'bg-[#2563eb] text-white shadow-sm'
                          : 'text-slate-300 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className={`material-symbols-outlined text-[18px] ${isActive ? 'text-white' : 'text-slate-400'}`}>
                          {item.icon}
                        </span>
                        <span className="truncate">{item.label}</span>
                      </div>
                      {item.badge && (
                        <span className="px-1.5 py-0.5 rounded-full bg-white/20 text-[10px] font-mono font-bold">
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Admin User Footer */}
      <div className="p-4 border-t border-white/10 bg-[#0b132b] flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-[#2563eb] text-white flex items-center justify-center font-bold text-xs">
            SA
          </div>
          <div>
            <span className="text-xs font-bold text-white block">Super Admin</span>
            <span className="text-[10px] text-[#10b981] font-mono">● Worker Online</span>
          </div>
        </div>
        <Link href="/admin/settings" onClick={onCloseMobile} className="text-slate-400 hover:text-white p-1">
          <span className="material-symbols-outlined text-[18px]">settings</span>
        </Link>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Persistent Sidebar */}
      <aside className="hidden lg:flex w-64 shrink-0 flex-col border-r border-white/10 h-screen sticky top-0 overflow-hidden">
        {sidebarContent}
      </aside>

      {/* Mobile Backdrop & Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* Backdrop */}
          <div
            onClick={onCloseMobile}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
            aria-hidden="true"
          />
          {/* Slide-over Drawer */}
          <div className="fixed inset-y-0 left-0 w-72 max-w-[85vw] shadow-2xl z-50">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
}
