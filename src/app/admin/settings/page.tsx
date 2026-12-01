'use client';

import React, { useState } from 'react';

export default function AdminSettingsPage() {
  const [siteName, setSiteName] = useState('NewsFront');
  const [tagline, setTagline] = useState('Digital Intelligence & Technology News');
  const [timezone, setTimezone] = useState('Asia/Kolkata');
  const [serpVol, setSerpVol] = useState('8.9');
  const [autoPublish, setAutoPublish] = useState(true);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="pb-4 border-b border-[#e2e8f0]">
        <h1 className="font-headline text-2xl font-extrabold text-[#0b1c30]">
          Global Platform Settings
        </h1>
        <p className="text-xs text-[#434655] mt-0.5">
          Configure site-wide masthead telemetry, default editorial timezones, and background worker modes.
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-[#e2e8f0] p-6 shadow-sm space-y-4">
        <div>
          <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Platform Name</label>
          <input
            type="text"
            value={siteName}
            onChange={(e) => setSiteName(e.target.value)}
            className="w-full p-2.5 rounded-lg border border-slate-200 text-xs font-bold"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Editorial Tagline</label>
          <input
            type="text"
            value={tagline}
            onChange={(e) => setTagline(e.target.value)}
            className="w-full p-2.5 rounded-lg border border-slate-200 text-xs"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Default Timezone</label>
          <select
            value={timezone}
            onChange={(e) => setTimezone(e.target.value)}
            className="w-full p-2.5 rounded-lg border border-slate-200 text-xs font-semibold"
          >
            <option value="Asia/Kolkata">Asia/Kolkata (IST +05:30) — Default</option>
            <option value="America/New_York">America/New_York (ET)</option>
            <option value="UTC">UTC (Universal Coordinated Time)</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase text-slate-600 mb-1">SERP Sensor Volatility Rating</label>
          <input
            type="text"
            value={serpVol}
            onChange={(e) => setSerpVol(e.target.value)}
            className="w-full p-2.5 rounded-lg border border-slate-200 text-xs font-mono font-bold text-[#005b7c]"
          />
        </div>

        <div className="flex items-center gap-3 pt-2">
          <input
            type="checkbox"
            id="autopublish"
            checked={autoPublish}
            onChange={(e) => setAutoPublish(e.target.checked)}
            className="w-4 h-4 text-[#2563eb] rounded"
          />
          <label htmlFor="autopublish" className="text-xs font-bold text-[#0b1c30]">
            Enable Autonomous Queue Publishing Worker
          </label>
        </div>

        <div className="pt-4 border-t border-slate-100 flex items-center gap-4">
          <button
            onClick={handleSave}
            className="px-6 py-2.5 rounded-lg bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-xs font-bold transition-colors shadow-sm"
          >
            Save Settings
          </button>
          {saved && (
            <span className="text-xs text-[#10b981] font-bold">✓ Settings successfully updated.</span>
          )}
        </div>
      </div>
    </div>
  );
}
