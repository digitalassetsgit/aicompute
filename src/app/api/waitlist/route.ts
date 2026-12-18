import { createHash } from "node:crypto"
import { DbConfigError, getPool } from "@/lib/db"
import { rateLimit } from "@/lib/rate-limit"
import { validateWaitlist } from "@/lib/waitlist-validation"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

const LIMIT = 5 // submissions per IP
const WINDOW_MS = 10 * 60 * 1000 // per 10 minutes
const MAX_BODY = 10_000 // bytes

const json = (body: unknown, status = 200, headers?: Record<string, string>) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } })

function clientIp(req: Request): string {
  // Behind a proxy the first x-forwarded-for entry is the client. Direct connections have no header.
  const xff = req.headers.get("x-forwarded-for")
  return (xff?.split(",")[0] || req.headers.get("x-real-ip") || "unknown").trim().slice(0, 64)
}

const hashIp = (ip: string) =>
  createHash("sha256").update(`${process.env.WAITLIST_IP_SALT ?? "aic-waitlist"}:${ip}`).digest("hex")

export async function POST(req: Request) {
  const ip = clientIp(req)

  const rl = rateLimit(`waitlist:${ip}`, LIMIT, WINDOW_MS)
  if (!rl.ok) return json({ ok: false, error: "rate_limited" }, 429, { "Retry-After": String(rl.retryAfterSec) })

  if (!(req.headers.get("content-type") ?? "").includes("application/json")) return json({ ok: false, error: "bad_request" }, 415)

  let data: Record<string, unknown>
  try {
    const text = await req.text()
    if (text.length > MAX_BODY) return json({ ok: false, error: "too_large" }, 413)
    const parsed: unknown = JSON.parse(text)
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("shape")
    data = parsed as Record<string, unknown>
  } catch {
    return json({ ok: false, error: "bad_request" }, 400)
  }

  // Honeypot. Real people never see this field. Pretend it worked and store nothing.
  if (typeof data.website === "string" && data.website.trim() !== "") return json({ ok: true })

  const result = validateWaitlist(data)
  if (!result.ok) return json({ ok: false, error: "invalid", fields: result.errors }, 400)
  const { email, country, volume } = result.value

  const source = typeof data.source === "string" && /^[a-z0-9-]{1,40}$/.test(data.source) ? data.source : "token-page"
  const userAgent = (req.headers.get("user-agent") ?? "").slice(0, 400) || null

  try {
    // Idempotent. A repeat email updates the same row, and the response is identical either way,
    // so the endpoint never reveals whether an email was already on the list.
    await getPool().query(
      `INSERT INTO waitlist_entries (email, country, purchase_volume, source, user_agent, ip_hash)
       VALUES ($1, $2, $3, $4, $5, $6)
       ON CONFLICT (email) DO UPDATE SET
         country = EXCLUDED.country,
         purchase_volume = COALESCE(EXCLUDED.purchase_volume, waitlist_entries.purchase_volume),
         user_agent = EXCLUDED.user_agent,
         ip_hash = EXCLUDED.ip_hash,
         updated_at = now()`,
      [email, country, volume, source, userAgent, hashIp(ip)],
    )
  } catch (err) {
    // Log the error type only. Never log the email or the submitted details.
    const code = err instanceof DbConfigError ? "no_database_url" : ((err as { code?: string })?.code ?? (err as Error)?.name ?? "unknown")
    console.error(`[waitlist] save failed: ${code}`)
    return json({ ok: false, error: "unavailable" }, 503)
  }

  return json({ ok: true })
}
