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

export async function connectToDatabase(): Promise<boolean> {
  const activePool = getPool();
  if (!activePool) return false;

  try {
    if (!schemaReady) {
      await activePool.query(`
        CREATE TABLE IF NOT EXISTS newsfront_state (
          id VARCHAR(64) NOT NULL PRIMARY KEY,
          payload LONGTEXT NOT NULL,
          updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
      `);
      schemaReady = true;
      console.log('[Database] Connected to MySQL');
    }
    return true;
  } catch (error) {
    console.warn('[Database] MySQL connection error, falling back to local store:', error);
    return false;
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
  } catch (error) {
    console.warn('[Database] Failed to persist state to MySQL:', error);
  }
}
