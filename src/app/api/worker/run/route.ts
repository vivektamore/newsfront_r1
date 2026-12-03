import { NextRequest, NextResponse } from 'next/server';
import { store, flushStoreToDatabase } from '@/lib/store';
import { runAutoBlogCycle } from '@/lib/aiWriter';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const forceAutoBlog = searchParams.get('autoblog') === '1';

  const publishedArticles = store.processPublishingQueue();
  const autoBlogResult = await runAutoBlogCycle({ force: forceAutoBlog });
  await flushStoreToDatabase();

  return NextResponse.json({
    success: true,
    timestamp: new Date().toISOString(),
    timezone: 'Asia/Kolkata',
    workerStatus: 'healthy',
    publishedCount: publishedArticles.length,
    publishedArticles,
    autoBlog: {
      ran: autoBlogResult.ran,
      reason: autoBlogResult.reason,
      mode: autoBlogResult.mode,
      providerUsed: autoBlogResult.providerUsed,
      articleId: autoBlogResult.article?.id,
      articleSlug: autoBlogResult.article?.slug,
      articleStatus: autoBlogResult.article?.status,
    },
  });
}
