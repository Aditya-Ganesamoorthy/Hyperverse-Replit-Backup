import mysql from "mysql2/promise";

const MYSQL_URL = "mysql://root:avHCkUCVElPRrNQciYpRNKoOpxFGpdjd@interchange.proxy.rlwy.net:24926/railway";

let pool: mysql.Pool | null = null;

export function getMysqlPool(): mysql.Pool {
  if (!pool) {
    pool = mysql.createPool({
      uri: MYSQL_URL,
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
      enableKeepAlive: true,
      keepAliveInitialDelay: 0,
    });
  }
  return pool;
}

export async function query<T = unknown>(sql: string, params?: unknown[]): Promise<T[]> {
  const db = getMysqlPool();
  const [rows] = await db.execute(sql, params);
  return rows as T[];
}
