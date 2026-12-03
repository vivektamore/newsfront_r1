import mysql, { Pool, RowDataPacket } from 'mysql2/promise';

let pool: Pool | null = null;
let schemaReady = false;

export function isDatabaseConfigured(): boolean {
  return Boolean(
    process.env.MYSQL_URI?.trim() ||
      process.env.DATABASE_URL?.trim() ||
      process.env.MYSQL_HOST?.trim()
  );
}

function getPool(): Pool | null {
  if (!isDatabaseConfigured()) return null;
  if (pool) return pool;

  const uri = process.env.MYSQL_URI?.trim() || process.env.DATABASE_URL?.trim();
  if (uri) {
    pool = mysql.createPool({
      uri,
      allowPublicKeyRetrieval: true,
      waitForConnections: true,
      connectionLimit: 5,
      queueLimit: 0,
    } as mysql.PoolOptions);
    return pool;
  }

  pool = mysql.createPool({
    host: process.env.MYSQL_HOST || '127.0.0.1',
    port: Number(process.env.MYSQL_PORT || 3306),
    user: process.env.MYSQL_USER || 'newsfront',
    password: process.env.MYSQL_PASSWORD || '',
    database: process.env.MYSQL_DATABASE || 'newsfront',
    allowPublicKeyRetrieval: true,
    waitForConnections: true,
    connectionLimit: 5,
    queueLimit: 0,
  } as mysql.PoolOptions);
  return pool;
}

const TABLE_DDL_STATEMENTS = [
  `CREATE TABLE IF NOT EXISTS newsfront_state (
    id VARCHAR(64) NOT NULL PRIMARY KEY,
    payload LONGTEXT NOT NULL,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
  `CREATE TABLE IF NOT EXISTS articles (
    id VARCHAR(64) NOT NULL PRIMARY KEY,
    title VARCHAR(500) NOT NULL,
    slug VARCHAR(500) NOT NULL,
    category VARCHAR(64) NOT NULL,
    subcategory VARCHAR(128) DEFAULT NULL,
    status VARCHAR(32) NOT NULL DEFAULT 'draft',
    author_name VARCHAR(255) DEFAULT NULL,
    views INT NOT NULL DEFAULT 0,
    published_at VARCHAR(64) DEFAULT NULL,
    updated_at VARCHAR(64) DEFAULT NULL
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
  `CREATE TABLE IF NOT EXISTS authors (
    id VARCHAR(64) NOT NULL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) NOT NULL,
    title VARCHAR(255) DEFAULT NULL,
    verified TINYINT(1) NOT NULL DEFAULT 1
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
  `CREATE TABLE IF NOT EXISTS web_stories (
    id VARCHAR(64) NOT NULL PRIMARY KEY,
    title VARCHAR(500) NOT NULL,
    slug VARCHAR(500) NOT NULL,
    category VARCHAR(128) NOT NULL,
    slides_count INT NOT NULL DEFAULT 1,
    published_at VARCHAR(64) DEFAULT NULL
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
  `CREATE TABLE IF NOT EXISTS trends (
    id VARCHAR(64) NOT NULL PRIMARY KEY,
    rank_order INT NOT NULL DEFAULT 0,
    topic VARCHAR(500) NOT NULL,
    category VARCHAR(128) DEFAULT NULL,
    volume_delta VARCHAR(64) DEFAULT NULL,
    lifecycle VARCHAR(64) DEFAULT NULL
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
  `CREATE TABLE IF NOT EXISTS ebooks (
    id VARCHAR(64) NOT NULL PRIMARY KEY,
    title VARCHAR(500) NOT NULL,
    slug VARCHAR(500) NOT NULL,
    category VARCHAR(128) DEFAULT NULL,
    pages_count INT NOT NULL DEFAULT 0,
    download_count INT NOT NULL DEFAULT 0
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
  `CREATE TABLE IF NOT EXISTS tools (
    id VARCHAR(64) NOT NULL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    category VARCHAR(128) DEFAULT NULL,
    rating DECIMAL(3,1) NOT NULL DEFAULT 0.0,
    pricing_type VARCHAR(64) DEFAULT NULL,
    website_url VARCHAR(500) DEFAULT NULL
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
  `CREATE TABLE IF NOT EXISTS subscribers (
    email VARCHAR(255) NOT NULL PRIMARY KEY,
    status VARCHAR(32) NOT NULL DEFAULT 'active',
    categories_json TEXT DEFAULT NULL,
    subscribed_at VARCHAR(64) DEFAULT NULL
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
  `CREATE TABLE IF NOT EXISTS publishing_queue (
    id VARCHAR(64) NOT NULL PRIMARY KEY,
    article_id VARCHAR(64) NOT NULL,
    scheduled_for VARCHAR(64) NOT NULL,
    status VARCHAR(32) NOT NULL DEFAULT 'queued',
    retries INT NOT NULL DEFAULT 0
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
  `CREATE TABLE IF NOT EXISTS backlinks (
    id VARCHAR(64) NOT NULL PRIMARY KEY,
    source_domain VARCHAR(255) NOT NULL,
    target_url VARCHAR(500) NOT NULL,
    authority_score INT NOT NULL DEFAULT 0,
    status VARCHAR(32) NOT NULL DEFAULT 'active'
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
  `CREATE TABLE IF NOT EXISTS site_settings (
    id VARCHAR(32) NOT NULL PRIMARY KEY,
    site_name VARCHAR(255) NOT NULL,
    tagline VARCHAR(500) DEFAULT NULL,
    auto_blog_enabled TINYINT(1) NOT NULL DEFAULT 0,
    auto_blog_provider VARCHAR(32) DEFAULT 'openai',
    auto_blog_interval_hours INT NOT NULL DEFAULT 12,
    last_auto_blog_run_at VARCHAR(64) DEFAULT NULL,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
];

export async function connectToDatabase(): Promise<boolean> {
  const activePool = getPool();
  if (!activePool) return false;

  try {
    if (!schemaReady) {
      for (const ddl of TABLE_DDL_STATEMENTS) {
        await activePool.query(ddl);
      }
      schemaReady = true;
      console.log('[Database] Connected to MySQL (all tables initialized)');
    }
    return true;
  } catch (error) {
    console.warn('[Database] MySQL connection error, falling back to local store:', error);
    return false;
  }
}

async function syncNormalizedTables(activePool: Pool, data: Record<string, any>): Promise<void> {
  try {
    // Sync articles
    await activePool.query('DELETE FROM articles');
    for (const a of data.articles || []) {
      await activePool.query(
        'INSERT INTO articles (id, title, slug, category, subcategory, status, author_name, views, published_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
        [
          String(a.id),
          String(a.title || ''),
          String(a.slug || ''),
          String(a.category || 'ai'),
          a.subcategory || null,
          String(a.status || 'draft'),
          a.author?.name || null,
          Number(a.stats?.views || 0),
          a.publishedAt || null,
          a.updatedAt || null,
        ]
      );
    }

    // Sync authors
    await activePool.query('DELETE FROM authors');
    for (const auth of data.authors || []) {
      await activePool.query(
        'INSERT INTO authors (id, name, slug, title, verified) VALUES (?, ?, ?, ?, ?)',
        [String(auth.id), String(auth.name || ''), String(auth.slug || ''), auth.title || null, auth.verified ? 1 : 0]
      );
    }

    // Sync web_stories
    await activePool.query('DELETE FROM web_stories');
    for (const ws of data.webStories || []) {
      await activePool.query(
        'INSERT INTO web_stories (id, title, slug, category, slides_count, published_at) VALUES (?, ?, ?, ?, ?, ?)',
        [
          String(ws.id),
          String(ws.title || ''),
          String(ws.slug || ''),
          String(ws.category || 'AI & Tech'),
          Array.isArray(ws.pages) ? ws.pages.length : 0,
          ws.publishedAt || null,
        ]
      );
    }

    // Sync trends
    await activePool.query('DELETE FROM trends');
    for (const tr of data.trends || []) {
      await activePool.query(
        'INSERT INTO trends (id, rank_order, topic, category, volume_delta, lifecycle) VALUES (?, ?, ?, ?, ?, ?)',
        [String(tr.id), Number(tr.rank || 0), String(tr.topic || ''), tr.category || null, tr.volumeDelta || null, tr.lifecycle || null]
      );
    }

    // Sync ebooks
    await activePool.query('DELETE FROM ebooks');
    for (const eb of data.ebooks || []) {
      await activePool.query(
        'INSERT INTO ebooks (id, title, slug, category, pages_count, download_count) VALUES (?, ?, ?, ?, ?, ?)',
        [String(eb.id), String(eb.title || ''), String(eb.slug || ''), eb.category || null, Number(eb.pagesCount || 0), Number(eb.downloadCount || 0)]
      );
    }

    // Sync tools
    await activePool.query('DELETE FROM tools');
    for (const t of data.tools || []) {
      await activePool.query(
        'INSERT INTO tools (id, name, category, rating, pricing_type, website_url) VALUES (?, ?, ?, ?, ?, ?)',
        [String(t.id), String(t.name || ''), t.category || null, Number(t.rating || 0), t.pricingType || null, t.websiteUrl || null]
      );
    }

    // Sync subscribers
    await activePool.query('DELETE FROM subscribers');
    for (const sub of data.subscribers || []) {
      await activePool.query(
        'INSERT INTO subscribers (email, status, categories_json, subscribed_at) VALUES (?, ?, ?, ?)',
        [String(sub.email), String(sub.status || 'active'), JSON.stringify(sub.categories || []), sub.subscribedAt || null]
      );
    }

    // Sync publishing_queue
    await activePool.query('DELETE FROM publishing_queue');
    for (const job of data.publishingQueue || []) {
      await activePool.query(
        'INSERT INTO publishing_queue (id, article_id, scheduled_for, status, retries) VALUES (?, ?, ?, ?, ?)',
        [String(job.id), String(job.articleId), String(job.scheduledFor), String(job.status || 'queued'), Number(job.retries || 0)]
      );
    }

    // Sync backlinks
    await activePool.query('DELETE FROM backlinks');
    for (const bl of data.backlinks || []) {
      await activePool.query(
        'INSERT INTO backlinks (id, source_domain, target_url, authority_score, status) VALUES (?, ?, ?, ?, ?)',
        [String(bl.id), String(bl.sourceDomain || ''), String(bl.targetUrl || ''), Number(bl.authorityScore || 0), String(bl.status || 'active')]
      );
    }

    // Sync site_settings
    const s = data.siteSettings || {};
    await activePool.query(
      `INSERT INTO site_settings (id, site_name, tagline, auto_blog_enabled, auto_blog_provider, auto_blog_interval_hours, last_auto_blog_run_at)
       VALUES (?, ?, ?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE
         site_name = VALUES(site_name),
         tagline = VALUES(tagline),
         auto_blog_enabled = VALUES(auto_blog_enabled),
         auto_blog_provider = VALUES(auto_blog_provider),
         auto_blog_interval_hours = VALUES(auto_blog_interval_hours),
         last_auto_blog_run_at = VALUES(last_auto_blog_run_at),
         updated_at = CURRENT_TIMESTAMP`,
      [
        'primary',
        String(s.siteName || 'NewsFront'),
        s.tagline || null,
        s.autoBlogEnabled ? 1 : 0,
        String(s.autoBlogProvider || 'openai'),
        Number(s.autoBlogIntervalHours || 12),
        s.lastAutoBlogRunAt || null,
      ]
    );
  } catch (err) {
    console.warn('[Database] Non-fatal relational table sync warning:', err);
  }
}

export async function loadStateFromDatabase<T>(): Promise<T | null> {
  const connected = await connectToDatabase();
  const activePool = getPool();
  if (!connected || !activePool) return null;

  try {
    const [rows] = await activePool.query<Array<RowDataPacket & { payload: string }>>(
      'SELECT payload FROM newsfront_state WHERE id = ? LIMIT 1',
      ['primary']
    );
    const raw = rows[0]?.payload;
    if (!raw) return null;
    return JSON.parse(raw) as T;
  } catch (error) {
    console.warn('[Database] Failed to read state from MySQL:', error);
    return null;
  }
}

export async function saveStateToDatabase<T>(payload: T): Promise<void> {
  const connected = await connectToDatabase();
  const activePool = getPool();
  if (!connected || !activePool) return;

  try {
    const serialized = JSON.stringify(payload);
    await activePool.query(
      `INSERT INTO newsfront_state (id, payload)
       VALUES (?, ?)
       ON DUPLICATE KEY UPDATE payload = VALUES(payload), updated_at = CURRENT_TIMESTAMP`,
      ['primary', serialized]
    );
    await syncNormalizedTables(activePool, payload as Record<string, any>);
  } catch (error) {
    console.warn('[Database] Failed to persist state to MySQL:', error);
  }
}
