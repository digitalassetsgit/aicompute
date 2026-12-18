import { createHash, timingSafeEqual } from "node:crypto"
import { getPool } from "@/lib/db"
import { rateLimit } from "@/lib/rate-limit"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

/* Admin CSV export. Disabled (404) unless WAITLIST_ADMIN_TOKEN is set in the environment.
   Call it with the header  Authorization: Bearer <token>. The token is never accepted in the URL. */

const sha = (s: string) => createHash("sha256").update(s).digest()
const notFound = () => new Response("Not found", { status: 404, headers: { "Cache-Control": "no-store" } })

function csvCell(v: unknown): string {
  let s = v === null || v === undefined ? "" : v instanceof Date ? v.toISOString() : String(v)
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}` // stop spreadsheet formula injection
  return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s
}

export async function GET(req: Request) {
  const token = process.env.WAITLIST_ADMIN_TOKEN
  if (!token) return notFound()

  const rl = rateLimit("waitlist-export", 20, 10 * 60 * 1000)
  if (!rl.ok) return new Response("Too many requests", { status: 429, headers: { "Retry-After": String(rl.retryAfterSec) } })

  const header = req.headers.get("authorization") ?? ""
  const given = header.startsWith("Bearer ") ? header.slice(7).trim() : ""
  if (!given || !timingSafeEqual(sha(given), sha(token))) return new Response("Unauthorized", { status: 401, headers: { "Cache-Control": "no-store", "WWW-Authenticate": "Bearer" } })

  try {
    const { rows } = await getPool().query(
      "SELECT id, email, country, purchase_volume, source, created_at, updated_at FROM waitlist_entries ORDER BY created_at, id",
    )
    const cols = ["id", "email", "country", "purchase_volume", "source", "created_at", "updated_at"]
    const body = [cols.join(","), ...rows.map((r) => cols.map((c) => csvCell(r[c])).join(","))].join("\r\n") + "\r\n"
    return new Response(body, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": 'attachment; filename="waitlist-entries.csv"',
        "Cache-Control": "no-store",
      },
    })
  } catch {
    return new Response("Database unavailable", { status: 503, headers: { "Cache-Control": "no-store" } })
  }
}
