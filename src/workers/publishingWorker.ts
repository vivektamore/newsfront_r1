/**
 * NewsFront Autonomous Publishing Worker Daemon
 * Runs on cron or persistent process manager (PM2 / tsx)
 * Target Timezone: Asia/Kolkata
 */

import { store } from '../lib/store';

console.log('[NewsFront Publishing Worker] Starting autonomous daemon...');
console.log('[NewsFront Publishing Worker] Timezone: Asia/Kolkata (+05:30)');

function runCycle() {
  const now = new Date();
  console.log(`[Worker Cycle ${now.toLocaleTimeString('en-US', { timeZone: 'Asia/Kolkata' })}] Checking scheduled publishing queue...`);

  const published = store.processPublishingQueue();
  if (published.length > 0) {
    console.log(`[Worker Success] Published ${published.length} scheduled articles:`);
    published.forEach(p => console.log(`  - [${p.articleId}] ${p.title}`));
  } else {
    console.log(`[Worker Clean] No scheduled items ready for publication at this second.`);
  }
}

// Run immediately on boot
runCycle();

// Loop every 30 seconds
setInterval(runCycle, 30000);
