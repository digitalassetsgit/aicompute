/* Simple in-memory fixed window rate limit per key.
   Limits: state lives in one server process. It resets on restart and is not shared across instances or serverless
   invocations, so treat it as a speed bump, not a guarantee. Put a CDN, WAF or shared store (for example Redis) in front for real protection. */

type Hit = { count: number; resetAt: number }
const hits = new Map<string, Hit>()
let lastSweep = 0

export function rateLimit(key: string, limit: number, windowMs: number, now = Date.now()): { ok: boolean; retryAfterSec: number } {
  if (now - lastSweep > windowMs) {
    for (const [k, v] of hits) if (v.resetAt <= now) hits.delete(k)
    lastSweep = now
  }
  if (hits.size > 10_000) hits.clear() // hard cap so a flood of keys cannot grow memory without bound
  const cur = hits.get(key)
  if (!cur || cur.resetAt <= now) {
    hits.set(key, { count: 1, resetAt: now + windowMs })
    return { ok: true, retryAfterSec: 0 }
  }
  cur.count++
  if (cur.count > limit) return { ok: false, retryAfterSec: Math.max(1, Math.ceil((cur.resetAt - now) / 1000)) }
  return { ok: true, retryAfterSec: 0 }
}
