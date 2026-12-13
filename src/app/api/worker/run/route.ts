import { NextRequest, NextResponse } from 'next/server';
import { store, flushStoreToDatabase } from '@/lib/store';
import { runAutoBlogCycle } from '@/lib/aiWriter';
import { runAutoWebStoryCycle } from '@/lib/aiWebStoryWriter';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const forceAutoBlog = searchParams.get('autoblog') === '1';
  const forceAutoWebStory = searchParams.get('autowebstory') === '1';

  const publishedArticles = store.processPublishingQueue();
  const autoBlogResult = await runAutoBlogCycle({ force: forceAutoBlog });
  const autoWebStoryResult = await runAutoWebStoryCycle({ force: forceAutoWebStory });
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
    autoWebStory: {
      ran: autoWebStoryResult.ran,
      reason: autoWebStoryResult.reason,
      mode: autoWebStoryResult.mode,
      providerUsed: autoWebStoryResult.providerUsed,
      storyId: autoWebStoryResult.story?.id,
      storySlug: autoWebStoryResult.story?.slug,
      storyTitle: autoWebStoryResult.story?.title,
    },
  });
}
