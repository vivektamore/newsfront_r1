'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function AdminMonetizationPage() {
  const [adsenseClientId, setAdsenseClientId] = useState('');
  const [adsenseSlotId, setAdsenseSlotId] = useState('');
  const [adsenseAutoAdsEnabled, setAdsenseAutoAdsEnabled] = useState(true);
  const [gaMeasurementId, setGaMeasurementId] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/settings', { cache: 'no-store' })
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.settings) {
          setAdsenseClientId(data.settings.adsenseClientId || '');
          setAdsenseSlotId(data.settings.adsenseSlotId || '');
          setAdsenseAutoAdsEnabled(data.settings.adsenseAutoAdsEnabled !== false);
          setGaMeasurementId(data.settings.gaMeasurementId || '');
        }
      })
      .catch((err) => console.error('Failed to load monetization settings:', err));
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setMessage(null);
    try {
      const res = await fetch('/api/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          adsenseClientId: adsenseClientId.trim(),
          adsenseSlotId: adsenseSlotId.trim(),
          adsenseAutoAdsEnabled,
          gaMeasurementId: gaMeasurementId.trim(),
        }),
      });
      const data = await res.json();
      if (data.success) {
        setMessage('✓ Google AdSense, ads.txt, and GA4 settings saved and active immediately.');
      } else {
        setMessage(data.error || 'Failed to save configuration.');
      }
    } catch (err: any) {
      setMessage(err.message || 'Network error saving settings.');
    } finally {
      setIsSaving(false);
    }
  };

  const cleanPubId = adsenseClientId.trim().replace(/^ca-/i, '');

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="pb-4 border-b border-[#e2e8f0]">
        <h1 className="font-headline text-2xl font-extrabold text-[#0b1c30]">
          Google AdSense &amp; Google Analytics Studio
        </h1>
        <p className="text-xs text-[#434655] mt-0.5">
          Configure site-wide Google AdSense Auto-Ads, in-article ad slots, automatic /ads.txt hosting, and GA4 traffic tracking.
        </p>
      </div>

      {/* Status Tiles */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-[#e2e8f0] shadow-sm">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Google AdSense</span>
          <span className={`font-headline text-lg font-extrabold mt-1 block ${adsenseClientId ? 'text-[#10b981]' : 'text-amber-600'}`}>
            {adsenseClientId ? 'Configured' : 'Not Configured'}
          </span>
          <span className="text-[11px] font-mono text-slate-500 mt-1 block truncate">
            {adsenseClientId || 'Enter ca-pub-XXXX below'}
          </span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#e2e8f0] shadow-sm">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Google Analytics 4</span>
          <span className={`font-headline text-lg font-extrabold mt-1 block ${gaMeasurementId ? 'text-[#10b981]' : 'text-amber-600'}`}>
            {gaMeasurementId ? 'Tracking Active' : 'Not Configured'}
          </span>
          <span className="text-[11px] font-mono text-slate-500 mt-1 block truncate">
            {gaMeasurementId || 'Enter G-XXXX below'}
          </span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#e2e8f0] shadow-sm">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">AdSense ads.txt</span>
          <Link href="/ads.txt" target="_blank" className="font-headline text-lg font-extrabold text-[#2563eb] hover:underline mt-1 block">
            /ads.txt →
          </Link>
          <span className="text-[11px] text-slate-500 mt-1 block">
            {cleanPubId ? `google.com, ${cleanPubId}, DIRECT` : 'Auto-generated from Publisher ID'}
          </span>
        </div>
      </div>

      {/* Configuration Form */}
      <form onSubmit={handleSave} className="bg-white rounded-2xl border border-[#e2e8f0] p-6 shadow-sm space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
              Google AdSense Publisher ID
            </label>
            <input
              type="text"
              value={adsenseClientId}
              onChange={(e) => setAdsenseClientId(e.target.value)}
              placeholder="ca-pub-1234567890123456"
              className="w-full p-2.5 rounded-lg border border-slate-200 text-xs font-mono text-[#0b1c30]"
            />
            <p className="text-[11px] text-slate-400 mt-1">
              Injects AdSense script in &lt;head&gt;, verification meta tag, AMP Story Auto-Ads, and /ads.txt.
            </p>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
              In-Article Ad Slot ID (Optional)
            </label>
            <input
              type="text"
              value={adsenseSlotId}
              onChange={(e) => setAdsenseSlotId(e.target.value)}
              placeholder="1234567890"
              className="w-full p-2.5 rounded-lg border border-slate-200 text-xs font-mono text-[#0b1c30]"
            />
            <p className="text-[11px] text-slate-400 mt-1">
              Displays a responsive ad unit below article content on public article pages.
            </p>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
            Google Analytics 4 (GA4) Measurement ID
          </label>
          <input
            type="text"
            value={gaMeasurementId}
            onChange={(e) => setGaMeasurementId(e.target.value)}
            placeholder="G-XXXXXXXXXX"
            className="w-full p-2.5 rounded-lg border border-slate-200 text-xs font-mono text-[#0b1c30]"
          />
          <p className="text-[11px] text-slate-400 mt-1">
            Injects gtag.js across public pages and &lt;amp-analytics&gt; on AMP Web Stories.
          </p>
        </div>

        <label className="flex items-center gap-2.5 cursor-pointer text-xs font-semibold text-[#0b1c30]">
          <input
            type="checkbox"
            checked={adsenseAutoAdsEnabled}
            onChange={(e) => setAdsenseAutoAdsEnabled(e.target.checked)}
            className="w-4 h-4 text-[#2563eb] rounded"
          />
          <span>Enable Google AdSense Auto-Ads Script on Public Pages</span>
        </label>

        <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-4">
          <button
            type="submit"
            disabled={isSaving}
            className="px-6 py-2.5 rounded-lg bg-[#2563eb] hover:bg-[#1d4ed8] disabled:opacity-60 text-white text-xs font-bold shadow-sm transition-colors"
          >
            {isSaving ? 'Saving...' : 'Save Ads & Analytics Settings'}
          </button>
          {message && <span className="text-xs font-semibold text-[#059669]">{message}</span>}
        </div>
      </form>
    </div>
  );
}
