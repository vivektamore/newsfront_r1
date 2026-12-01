# NewsFront — Publishing Worker Daemon & Queue System

## Worker Specifications
- **Script**: `src/workers/publishingWorker.ts`
- **Execution**: Run via `npm run worker`, PM2, or systemd daemon.
- **Endpoint**: `/api/worker/run` (allows manual trigger or external cron invocation).
- **Default Timezone**: `Asia/Kolkata` (+05:30).

## Worker Loop Mechanics
1. Inspects the persistent publishing queue stored in `.newsfront_db.json` (or MongoDB collection).
2. Filters for jobs with status `queued` and `scheduledFor <= Date.now()`.
3. Mutates the article record status to `published` and sets `publishedAt = ISO string`.
4. Updates job status to `published` and appends worker telemetry to the audit log.
5. Emits events for sitemap and RSS cache invalidation.
6. Idempotency guarantees prevent duplicate releases.
