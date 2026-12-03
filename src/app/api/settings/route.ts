import { NextRequest, NextResponse } from 'next/server';
import { store } from '@/lib/store';
import { isDatabaseConfigured } from '@/lib/db';

export async function GET() {
  const settings = store.getSiteSettings();
  const articles = store.getArticles();
  const webStories = store.getWebStories();
  const authors = store.getAuthors();
  const ebooks = store.getEbooks();

  return NextResponse.json({
    success: true,
    settings,
    stats: {
      publishedArticles: articles.length,
      webStories: webStories.length,
      sitemapUrls: 10 + articles.length + webStories.length + authors.length + ebooks.length,
    },
    environment: {
      siteUrl: process.env.NEXT_PUBLIC_SITE_URL || process.env.NEXT_PUBLIC_APP_URL || '',
      mysqlConfigured: isDatabaseConfigured(),
      openaiConfigured: Boolean(process.env.OPENAI_API_KEY),
      geminiConfigured: Boolean(process.env.GEMINI_API_KEY),
      anthropicConfigured: Boolean(process.env.ANTHROPIC_API_KEY),
      cronSecretConfigured: Boolean(process.env.CRON_SECRET),
      gaConfigured: Boolean(settings.gaMeasurementId || process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID),
      adsenseConfigured: Boolean(settings.adsenseClientId || process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID),
      gscConfigured: Boolean(settings.googleSiteVerification || process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION),
    },
  });
}

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    const updated = store.updateSiteSettings(body);
    return NextResponse.json({ success: true, settings: updated });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err.message || 'Failed to update settings' },
      { status: 400 }
    );
  }
}
