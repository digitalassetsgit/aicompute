// Minimal SQL migration runner. Applies db/migrations/*.sql in filename order, once each.
// Usage: DATABASE_URL=postgres://... npm run db:migrate
import { readdir, readFile } from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"
import pg from "pg"

const url = process.env.DATABASE_URL
if (!url) {
  console.error("DATABASE_URL is not set. Export it in your shell, then run the migration again.")
  process.exit(1)
}

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "db", "migrations")
const files = (await readdir(dir)).filter((f) => f.endsWith(".sql")).sort()

const client = new pg.Client({ connectionString: url, connectionTimeoutMillis: 8000 })
try {
  await client.connect()
  await client.query(
    "CREATE TABLE IF NOT EXISTS schema_migrations (name TEXT PRIMARY KEY, applied_at TIMESTAMPTZ NOT NULL DEFAULT now())",
  )
  const done = new Set((await client.query("SELECT name FROM schema_migrations")).rows.map((r) => r.name))
  let applied = 0
  for (const f of files) {
    if (done.has(f)) {
      console.log(`skip   ${f}`)
      continue
    }
    const sql = await readFile(path.join(dir, f), "utf8")
    try {
      await client.query("BEGIN")
      await client.query(sql)
      await client.query("INSERT INTO schema_migrations (name) VALUES ($1)", [f])
      await client.query("COMMIT")
      console.log(`apply  ${f}`)
      applied++
    } catch (err) {
      await client.query("ROLLBACK").catch(() => {})
      throw err
    }
  }
  console.log(applied ? `Done. ${applied} migration(s) applied.` : "Nothing to apply. Database is up to date.")
} catch (err) {
  console.error(`Migration failed: ${err instanceof Error ? err.message : String(err)}`)
  process.exitCode = 1
} finally {
  await client.end().catch(() => {})
}
