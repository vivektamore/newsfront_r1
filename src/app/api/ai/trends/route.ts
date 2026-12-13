import { NextRequest, NextResponse } from 'next/server';
import { fetchLiveTrendingTopics } from '@/lib/trendFetcher';
import { PrimaryCategorySlug } from '@/lib/categories';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const rawCat = searchParams.get('category') || 'ai';
    const category: PrimaryCategorySlug =
      rawCat === 'seo' || rawCat === 'digital-marketing' ? rawCat : 'ai';
    const customQuery = searchParams.get('q') || undefined;

    const topics = await fetchLiveTrendingTopics(category, customQuery);
    return NextResponse.json({
      success: true,
      count: topics.length,
      category,
      topics,
    });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err.message || 'Failed to fetch live trending topics' },
      { status: 500 }
    );
  }
}
