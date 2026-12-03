import { NextResponse } from 'next/server';
import { store } from '@/lib/store';

export const dynamic = 'force-dynamic';

export async function GET() {
  const settings = store.getSiteSettings();
  const rawClient = (
    settings.adsenseClientId ||
    process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID ||
    ''
  ).trim();

  if (!rawClient) {
    return new NextResponse('# No Google AdSense publisher ID configured yet.\n', {
      status: 200,
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    });
  }

  // AdSense ads.txt expects pub-XXXXXXXXXXXXXXXX (without ca- prefix)
  const pubId = rawClient.replace(/^ca-/i, '');
  const body = `google.com, ${pubId}, DIRECT, f08c47fec0942fa0\n`;

  return new NextResponse(body, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
