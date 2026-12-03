'use client';

import React, { useEffect } from 'react';
import { usePathname } from 'next/navigation';

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

interface AdUnitProps {
  clientId?: string;
  slotId?: string;
  format?: string;
  className?: string;
}

export function AdUnit({ clientId, slotId, format = 'auto', className = '' }: AdUnitProps) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith('/admin');

  useEffect(() => {
    if (isAdmin || !clientId || !slotId) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // Ignore AdSense push errors before script hydration or when blocked
    }
  }, [isAdmin, clientId, slotId]);

  if (isAdmin || !clientId || !slotId) {
    return null;
  }

  return (
    <div className={`my-6 text-center overflow-hidden ${className}`}>
      <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 block mb-1">
        Sponsored
      </span>
      <ins
        className="adsbygoogle block"
        style={{ display: 'block' }}
        data-ad-client={clientId}
        data-ad-slot={slotId}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  );
}
