import { Pool } from "pg"

/* One pooled client per server process. The pool is created on first use, so the build and pages that
   do not touch the database never connect. Reads DATABASE_URL from the environment only. */

export class DbConfigError extends Error {
  constructor() {
    super("DATABASE_URL is not set")
    this.name = "DbConfigError"
  }
}

const g = globalThis as unknown as { __aicPool?: Pool }

export function getPool(): Pool {
  const url = process.env.DATABASE_URL
  if (!url) throw new DbConfigError()
  if (!g.__aicPool) {
    const pool = new Pool({
      connectionString: url,
      max: 5,
      idleTimeoutMillis: 30_000,
      connectionTimeoutMillis: 4_000,
      statement_timeout: 6_000,
    })
    // An idle client can error when the database restarts. Swallow it so the process stays up. The next query reconnects.
    pool.on("error", () => {})
    g.__aicPool = pool
  }
  return g.__aicPool
}
