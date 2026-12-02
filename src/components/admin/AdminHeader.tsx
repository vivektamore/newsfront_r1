'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface AdminHeaderProps {
  onToggleMobileNav?: () => void;
}

export function AdminHeader({ onToggleMobileNav }: AdminHeaderProps) {
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } finally {
      router.push('/admin/login');
      router.refresh();
    }
  };
  return (
    <header className="h-16 bg-white border-b border-[#e2e8f0] px-4 sm:px-6 lg:px-8 flex items-center justify-between sticky top-0 z-30 shadow-[0_1px_4px_rgba(0,0,0,0.02)]">
      {/* Left: Hamburger (mobile) + Quick Actions & Status */}
      <div className="flex items-center gap-3 sm:gap-4">
        {onToggleMobileNav && (
          <button
            type="button"
            onClick={onToggleMobileNav}
            className="lg:hidden p-1.5 -ml-1 text-slate-600 hover:text-[#2563eb] rounded-lg hover:bg-slate-100 transition-colors"
            title="Open navigation menu"
          >
            <span className="material-symbols-outlined text-[24px]">menu</span>
          </button>
        )}

        <Link
          href="/admin/articles/new"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-lg bg-[#2563eb] text-white text-xs font-bold hover:bg-[#1d4ed8] transition-colors shadow-sm"
        >
          <span className="material-symbols-outlined text-[16px]">add</span>
          <span className="hidden xs:inline">New Article</span>
          <span className="xs:hidden">New</span>
        </Link>

        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#eff4ff] border border-[#dce9ff] text-xs font-mono text-[#005b7c]">
          <span className="w-2 h-2 rounded-full bg-[#10b981] animate-pulse"></span>
          <span>Scheduler: Active (Asia/Kolkata)</span>
        </div>
      </div>

      {/* Right: Telemetry & Actions */}
      <div className="flex items-center gap-2 sm:gap-4">
        <Link
          href="/api/worker/run"
          target="_blank"
          className="hidden sm:inline-flex px-3 py-1.5 rounded-md border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
          title="Trigger instant queue publish cycle"
        >
          ⚡ Run Worker
        </Link>

        <div className="hidden sm:block h-6 w-px bg-slate-200"></div>

        <Link
          href="/admin/seo"
          className="p-1.5 sm:p-2 text-slate-500 hover:text-[#2563eb] rounded-lg hover:bg-slate-50 transition-colors"
          title="SERP Sensor Status"
        >
          <span className="material-symbols-outlined text-[20px]">query_stats</span>
        </Link>

        <Link
          href="/admin/settings"
          className="p-1.5 sm:p-2 text-slate-500 hover:text-[#2563eb] rounded-lg hover:bg-slate-50 transition-colors"
          title="System Settings"
        >
          <span className="material-symbols-outlined text-[20px]">notifications</span>
        </Link>

        <div className="flex items-center gap-2 pl-1 sm:pl-2">
          <div className="w-8 h-8 rounded-full bg-[#101b32] text-white flex items-center justify-center font-bold text-xs shrink-0">
            SA
          </div>
          <span className="hidden md:inline text-xs font-bold text-[#0b1c30]">Super Admin</span>
          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="ml-1 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 text-[11px] font-bold text-slate-600 hover:text-red-600 hover:border-red-200 hover:bg-red-50 transition-colors"
            title="Sign out of Admin CMS"
          >
            <span className="material-symbols-outlined text-[15px]">logout</span>
            <span className="hidden sm:inline">{loggingOut ? 'Signing out...' : 'Sign Out'}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
