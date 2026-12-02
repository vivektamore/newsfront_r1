import { NextRequest, NextResponse } from 'next/server';
import { store } from '@/lib/store';
import { generateAmpWebStoryHtml } from '@/lib/ampStoryGenerator';
import { getSiteUrl } from '@/lib/siteConfig';

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const story = store.getWebStoryBySlug(slug) || store.getWebStoryById(slug);

  if (!story) {
    return new NextResponse('Web Story Not Found', { status: 404 });
  }

  // Check if JSON format requested
  const { searchParams } = new URL(req.url);
  if (searchParams.get('format') === 'json') {
    return NextResponse.json({ success: true, story });
  }

  // Generate 100% compliant Google AMP HTML
  const ampHtml = generateAmpWebStoryHtml(story);

  return new NextResponse(ampHtml, {
    status: 200,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'public, max-age=60, s-maxage=300, stale-while-revalidate=86400',
      'AMP-Access-Control-Allow-Source-Origin': getSiteUrl(),
    },
  });
}
