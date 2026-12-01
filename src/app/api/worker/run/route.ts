import { NextResponse } from 'next/server';
import { store } from '@/lib/store';

export async function GET() {
  const publishedArticles = store.processPublishingQueue();

  return NextResponse.json({
    success: true,
    timestamp: new Date().toISOString(),
    timezone: 'Asia/Kolkata',
    workerStatus: 'healthy',
    publishedCount: publishedArticles.length,
    publishedArticles,
  });
}
