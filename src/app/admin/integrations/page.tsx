'use client';

import React from 'react';

export default function AdminIntegrationsPage() {
  const integrations = [
    { name: 'OpenAI API (GPT-4o)', type: 'AI Provider', status: 'Connected', key: 'sk-proj-••••••••' },
    { name: 'Anthropic Claude API', type: 'AI Provider', status: 'Connected', key: 'sk-ant-••••••••' },
    { name: 'Google Gemini Pro 2.5', type: 'AI Provider', status: 'Connected', key: 'AIzaSy••••••••' },
    { name: 'Google Search Console', type: 'SEO Telemetry', status: 'Verified', key: 'Site Owner Oath Active' },
    { name: 'Perplexity Search API', type: 'Web Research', status: 'Connected', key: 'pplx-••••••••' },
  ];

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="pb-4 border-b border-[#e2e8f0]">
        <h1 className="font-headline text-2xl font-extrabold text-[#0b1c30]">
          API Integrations & External Service Credentials
        </h1>
        <p className="text-xs text-[#434655] mt-0.5">
          Secure, isolated configuration of foundational AI models, web research APIs, and search console endpoints.
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-[#e2e8f0] p-6 shadow-sm space-y-4">
        {integrations.map((item) => (
          <div key={item.name} className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-sm text-[#0b1c30]">{item.name}</span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold uppercase">
                  {item.status}
                </span>
              </div>
              <span className="text-xs text-slate-500">{item.type} • Key: <code className="font-mono text-slate-700">{item.key}</code></span>
            </div>
            <button
              onClick={() => alert(`Rotate ${item.name} key dialog`)}
              className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-white"
            >
              Configure
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
