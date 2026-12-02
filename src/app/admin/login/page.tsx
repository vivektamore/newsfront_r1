'use client';

import React, { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';

function AdminLoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextUrl = searchParams.get('next') || '/admin';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();

      if (!res.ok || !data.success) {
        setError(data.error || 'Authentication failed.');
        setIsSubmitting(false);
        return;
      }

      const safeNext = nextUrl.startsWith('/admin') ? nextUrl : '/admin';
      router.push(safeNext);
      router.refresh();
    } catch (err: any) {
      setError(err.message || 'Unable to reach authentication server.');
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0b132b] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
        <div className="bg-[#101b32] px-6 py-6 text-white border-b border-white/10">
          <div className="flex items-center gap-2.5 mb-2">
            <div className="w-9 h-9 rounded-lg bg-[#2563eb] flex items-center justify-center font-extrabold text-white text-lg">
              N
            </div>
            <div>
              <span className="font-headline text-lg font-extrabold tracking-tight uppercase block leading-none">
                NewsFront
              </span>
              <span className="text-[10px] text-[#38bdf8] font-bold uppercase tracking-widest">
                CMS Security Gate
              </span>
            </div>
          </div>
          <p className="text-xs text-slate-300 mt-2">
            Administrator access only. Sign in to manage editorial content, AI auto-publishing, and site settings.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="p-3 rounded-lg bg-[#fef2f2] border border-[#fecaca] text-[#991b1b] text-xs font-semibold flex items-center gap-2">
              <span className="material-symbols-outlined text-[16px]">lock</span>
              <span>{error}</span>
            </div>
          )}

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1">
              Administrator Email
            </label>
            <input
              type="email"
              required
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@yourdomain.com"
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-xs font-medium text-[#0b1c30] focus:outline-none focus:ring-2 focus:ring-[#2563eb]"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1">
              Password
            </label>
            <input
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-xs font-medium text-[#0b1c30] focus:outline-none focus:ring-2 focus:ring-[#2563eb]"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-2.5 rounded-lg bg-[#2563eb] hover:bg-[#1d4ed8] disabled:opacity-60 text-white text-xs font-bold shadow-sm transition-colors flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined text-[16px]">verified_user</span>
            <span>{isSubmitting ? 'Verifying Session...' : 'Sign In to CMS Studio'}</span>
          </button>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
            <Link href="/" className="hover:text-[#2563eb] font-semibold">
              ← Return to Public Site
            </Link>
            <span className="font-mono text-[10px] text-slate-400">HMAC-SHA256 Protected</span>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#0b132b]" />}>
      <AdminLoginForm />
    </Suspense>
  );
}
