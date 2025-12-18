// Database connection using PostgreSQL
import { Pool, PoolClient, QueryResult } from 'pg';

// DISABLED: Database connection (using mock data instead)
// Create a connection pool
const pool = new Pool({
  connectionString: 'postgresql://disabled:disabled@localhost:5432/disabled',
  ssl: false,
  max: 1,
  idleTimeoutMillis: 1000,
  connectionTimeoutMillis: 100,
});

// Database query helper - will throw error to trigger mock data fallback
export async function query<T = any>(
  text: string,
  params?: any[]
): Promise<QueryResult<T>> {
  // Immediately throw error to use mock data
  throw new Error('Database disabled - using mock data');
}

// Get a client from the pool (for transactions)
export async function getClient(): Promise<PoolClient> {
  return await pool.connect();
}

// Transaction helper
export async function transaction<T>(
  callback: (client: PoolClient) => Promise<T>
): Promise<T> {
  const client = await getClient();
  
  try {
    await client.query('BEGIN');
    const result = await callback(client);
    await client.query('COMMIT');
    return result;
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
}

// Close all connections (for graceful shutdown)
export async function closePool(): Promise<void> {
  await pool.end();
}

export default { query, getClient, transaction, closePool };
