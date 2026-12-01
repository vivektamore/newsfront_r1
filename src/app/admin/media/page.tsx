'use client';

import React, { useState } from 'react';

export default function AdminMediaPage() {
  const [mediaList] = useState([
    {
      id: 'm-1',
      title: 'Neural Synthesis Pathways 3D',
      url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCo1txmjbDmgrI6mMuuPAUf32Deu6mKG6VH3D_eksyA1ium5vjhdQXB4eGc_kjg0wF7nVf_bECQQegHvZBdfd7Ki-uB8A8g6B91lWhcoFmczAf4kNQ62wJX-YEWDZuldr1Ch6HCQkSavNuDD8g6rchUucVt9513an8RfucHGUMj8UjZOGzU_tCArcwW_9TlkeT874XiOYYW3rlfLrmZS_QQA2-Ae703rwh3t37mvAaV',
      dimensions: '2948 x 16496',
      size: '1.4 MB',
      type: 'PNG',
    },
    {
      id: 'm-2',
      title: 'SERP Volatility Sensor Grid',
      url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCOZYQfx0GR9PEZx9YgyVooKXIzqcmM4ghctuZL8jBtEbfqAjbX5VypBGA0fUkaA8EBy0wuzm9Wdedlu_m7oJhBZ93z7cpl2-0kAThVvY9NKzKQb7Xrloe_b6vrpX2ZaOxqVuVKGbe7bfP0Bs2LDvmUnIpNuX5w83HAOGhPdOQcLXpMkWvg5tsNrVcCEyGZvebC6CLPrS2mDw0129nmTM7O-98NRSRqo9wIyyQu-lpZ',
      dimensions: '1920 x 1080',
      size: '840 KB',
      type: 'JPEG',
    },
    {
      id: 'm-3',
      title: 'Automated Synthetic Ad Creative Telemetry',
      url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBjw3lurrxNNtp2aygG_ufqG8H_EAcrrifLbwsPmKWXFk01XFMnv8X2_lyXvCqo7KJKKj_rohIyDdbhPq8I0mmSJaPZV-VUPU9as9-djNMj8jTIU-BEdhOlluRU4iGEyGZvNMlZXx0Dglvhq0O24lNpD6GFEvRed9J7ETs2toswkA7B74qlSq9ivxfJsq1NI3-EoMME3j_AB6jw9xIy_ialpbx_G0zZsCMkvAdAhvFQ',
      dimensions: '2048 x 1152',
      size: '1.1 MB',
      type: 'WEBP',
    },
  ]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#e2e8f0]">
        <div>
          <h1 className="font-headline text-2xl font-extrabold text-[#0b1c30]">
            Media Library & Digital Asset Studio (DAM)
          </h1>
          <p className="text-xs text-[#434655] mt-0.5">
            Cloud asset storage, automated WebP compression, alt text indexing, and CDN integration.
          </p>
        </div>

        <button
          onClick={() => alert('Drag and drop or file upload triggered')}
          className="px-4 py-2 rounded-lg bg-[#2563eb] text-white text-xs font-bold hover:bg-[#1d4ed8] transition-colors shadow-sm inline-flex items-center gap-1.5"
        >
          <span className="material-symbols-outlined text-[16px]">cloud_upload</span>
          Upload Media Asset
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {mediaList.map((item) => (
          <div key={item.id} className="bg-white rounded-2xl border border-[#e2e8f0] overflow-hidden shadow-sm hover:shadow-md transition-all">
            <div className="aspect-[16/10] bg-slate-100 overflow-hidden">
              <img src={item.url} alt={item.title} className="w-full h-full object-cover" />
            </div>
            <div className="p-4">
              <h4 className="font-headline text-sm font-bold text-[#0b1c30] truncate">{item.title}</h4>
              <div className="flex items-center justify-between mt-2 text-[11px] font-mono text-slate-400">
                <span>{item.dimensions}</span>
                <span>{item.size} • {item.type}</span>
              </div>
              <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between">
                <button
                  onClick={() => alert(`Copied CDN URL: ${item.url}`)}
                  className="text-xs font-bold text-[#2563eb] hover:underline"
                >
                  Copy CDN URL
                </button>
                <span className="text-[10px] text-emerald-600 font-bold uppercase">Cached</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
