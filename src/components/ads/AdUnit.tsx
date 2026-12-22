'use client';

import React, { useEffect, useRef, useState } from 'react';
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
  const insRef = useRef<HTMLModElement | null>(null);
  const pushedRef = useRef(false);
  const [adStatus, setAdStatus] = useState<'pending' | 'filled' | 'unfilled'>('pending');

  useEffect(() => {
    if (isAdmin || !clientId || !slotId) return;

    const el = insRef.current;
    if (!el || pushedRef.current) return;

    const checkStatus = () => {
      const status = el.getAttribute('data-ad-status');
      if (status === 'filled') setAdStatus('filled');
      else if (status === 'unfilled') setAdStatus('unfilled');
    };

    const observer = new MutationObserver(checkStatus);
    observer.observe(el, { attributes: true, attributeFilter: ['data-ad-status'] });

    try {
      pushedRef.current = true;
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      setAdStatus('unfilled');
    }

    return () => observer.disconnect();
  }, [isAdmin, clientId, slotId]);

  if (isAdmin || !clientId || !slotId || adStatus === 'unfilled') {
    return null;
  }

  return (
    <div className={`w-full text-center my-6 min-h-[90px] ${className}`}>
      {adStatus === 'filled' && (
        <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 block mb-1">
          Sponsored
        </span>
      )}
      <ins
        ref={insRef}
        className="adsbygoogle block"
        style={{ display: 'block', width: '100%' }}
        data-ad-client={clientId}
        data-ad-slot={slotId}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  );
}
