'use client';

import React, { useState, useEffect } from 'react';

export default function AdminSettingsPage() {
  const [siteName, setSiteName] = useState('Unleash Search Optimization');
  const [tagline, setTagline] = useState('Digital Intelligence, AI Research & Search Optimization');
  const [timezone, setTimezone] = useState('Asia/Kolkata');
  const [serpVol, setSerpVol] = useState('8.9');
  const [autoPublish, setAutoPublish] = useState(true);
  const [envStatus, setEnvStatus] = useState<{
    siteUrl: string;
    mysqlConfigured: boolean;
    openaiConfigured: boolean;
    geminiConfigured: boolean;
    anthropicConfigured: boolean;
    cronSecretConfigured: boolean;
  } | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/settings', { cache: 'no-store' })
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.settings) {
          setSiteName(data.settings.siteName || 'Unleash Search Optimization');
          setTagline(data.settings.tagline || '');
          setTimezone(data.settings.defaultTimezone || 'Asia/Kolkata');
          setSerpVol(String(data.settings.serpSensorScore ?? '8.9'));
          setAutoPublish(Boolean(data.settings.aiAutoPublishingEnabled));
        }
        if (data.environment) {
          setEnvStatus(data.environment);
        }
      })
      .catch((err) => console.error('Failed to load settings:', err));
  }, []);

  const handleSave = async () => {
    setIsSaving(true);
    setError(null);
    setSaved(false);
    try {
      const res = await fetch('/api/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          siteName,
          tagline,
          defaultTimezone: timezone,
          serpSensorScore: parseFloat(serpVol) || 8.9,
          aiAutoPublishingEnabled: autoPublish,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setError(data.error || 'Failed to persist settings.');
        return;
      }
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (err: any) {
      setError(err.message || 'Network error updating settings.');
    } finally {
      setIsSaving(false);
    }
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

      {error && (
        <div className="p-3 rounded-xl bg-[#fef2f2] border border-[#fecaca] text-xs font-semibold text-[#991b1b]">
          {error}
        </div>
      )}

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
            disabled={isSaving}
            className="px-6 py-2.5 rounded-lg bg-[#2563eb] hover:bg-[#1d4ed8] disabled:opacity-60 text-white text-xs font-bold transition-colors shadow-sm"
          >
            {isSaving ? 'Saving...' : 'Save Settings'}
          </button>
          {saved && (
            <span className="text-xs text-[#10b981] font-bold">✓ Settings persisted to database.</span>
          )}
        </div>
      </div>

      {envStatus && (
        <div className="bg-white rounded-2xl border border-[#e2e8f0] p-6 shadow-sm space-y-3">
          <h2 className="font-headline text-sm font-bold text-[#0b1c30]">
            Production Infrastructure Status (Server Environment)
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
              <span className="text-[10px] font-bold uppercase text-slate-400 block">Configured Domain</span>
              <span className="font-mono font-semibold text-[#0b1c30]">
                {envStatus.siteUrl || 'Not set (defaulting to unleashsearchoptimization.com)'}
              </span>
            </div>
            <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
              <span className="text-[10px] font-bold uppercase text-slate-400 block">Database Persistence</span>
              <span className={`font-bold ${envStatus.mysqlConfigured ? 'text-emerald-600' : 'text-amber-600'}`}>
                {envStatus.mysqlConfigured ? '● MySQL Connected + Disk Sync' : '○ Local JSON Store (.newsfront_db.json)'}
              </span>
            </div>
            <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
              <span className="text-[10px] font-bold uppercase text-slate-400 block">AI Providers Configured</span>
              <span className="font-mono text-[11px] text-[#0b1c30]">
                OpenAI: {envStatus.openaiConfigured ? '✓' : '—'} | Gemini: {envStatus.geminiConfigured ? '✓' : '—'} | Claude: {envStatus.anthropicConfigured ? '✓' : '—'}
              </span>
            </div>
            <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
              <span className="text-[10px] font-bold uppercase text-slate-400 block">Cron Worker Token</span>
              <span className={`font-bold ${envStatus.cronSecretConfigured ? 'text-emerald-600' : 'text-amber-600'}`}>
                {envStatus.cronSecretConfigured ? '● CRON_SECRET Active' : '○ Set CRON_SECRET for Droplet Cron'}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
