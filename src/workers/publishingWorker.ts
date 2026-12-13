/**
 * NewsFront Autonomous Publishing & Auto-Blog Worker Daemon
 * Runs on persistent process manager (PM2 / tsx / Docker)
 * Target Timezone: Asia/Kolkata
 */

import { store, hydrateStoreFromDatabase, flushStoreToDatabase } from '../lib/store';
import { runAutoBlogCycle } from '../lib/aiWriter';
import { runAutoWebStoryCycle } from '../lib/aiWebStoryWriter';

console.log('[NewsFront Publishing Worker] Starting autonomous daemon...');
console.log('[NewsFront Publishing Worker] Timezone: Asia/Kolkata (+05:30)');

let isBusy = false;

async function runCycle() {
  if (isBusy) return;
  isBusy = true;

  try {
    const now = new Date();
    console.log(
      `[Worker Cycle ${now.toLocaleTimeString('en-US', { timeZone: 'Asia/Kolkata' })}] Checking publishing queue & auto-blog schedule...`
    );

    const published = store.processPublishingQueue();
    if (published.length > 0) {
      console.log(`[Worker Success] Published ${published.length} scheduled articles:`);
      published.forEach((p) => console.log(`  - [${p.articleId}] ${p.title}`));
    }

    const autoBlog = await runAutoBlogCycle();
    if (autoBlog.ran && autoBlog.article) {
      console.log(
        `[Auto-Blog Success] Generated (${autoBlog.mode} via ${autoBlog.providerUsed}): [${autoBlog.article.status}] ${autoBlog.article.title}`
      );
    }

    const autoWebStory = await runAutoWebStoryCycle();
    if (autoWebStory.ran && autoWebStory.story) {
      console.log(
        `[Auto-WebStory Success] Generated (${autoWebStory.mode} via ${autoWebStory.providerUsed}): ${autoWebStory.story.title}`
      );
    }

    await flushStoreToDatabase();
  } catch (err) {
    console.error('[Worker Error]', err);
  } finally {
    isBusy = false;
  }
}

async function boot() {
  await hydrateStoreFromDatabase();
  await runCycle();
  setInterval(runCycle, 30000);
}

void boot();
