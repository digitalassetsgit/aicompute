/* Shared by the waitlist form and the API route, so the browser and the server apply the same rules. */

export const MAX_VOLUME = 1_000_000_000_000
export const MAX_EMAIL = 254
export const MAX_COUNTRY = 100

export type WaitlistErrors = Partial<Record<"email" | "country" | "volume", string>>
export type WaitlistValue = { email: string; country: string; volume: string | null }
export type WaitlistResult = { ok: true; value: WaitlistValue } | { ok: false; errors: WaitlistErrors }

const EMAIL_RE = /^[^\s@]{1,64}@[^\s@.]+(\.[^\s@.]+)*\.[^\s@.]{2,}$/
const CONTROL_RE = /[\u0000-\u001F\u007F]/

export function validateWaitlist(input: { email?: unknown; country?: unknown; volume?: unknown }): WaitlistResult {
  const errors: WaitlistErrors = {}

  const email = typeof input.email === "string" ? input.email.trim().toLowerCase() : ""
  if (!email || email.length > MAX_EMAIL || !EMAIL_RE.test(email)) errors.email = "Enter a valid email address."

  const country = typeof input.country === "string" ? input.country.trim().replace(/\s+/g, " ") : ""
  if (country.length < 2 || country.length > MAX_COUNTRY || CONTROL_RE.test(country)) errors.country = "Enter your country or region."

  let volume: string | null = null
  const raw = input.volume
  if (raw !== undefined && raw !== null && raw !== "") {
    const text = typeof raw === "number" ? (Number.isFinite(raw) ? String(raw) : "") : typeof raw === "string" ? raw.trim().replace(/,/g, "") : ""
    if (!/^\d+(\.\d{1,2})?$/.test(text) || Number(text) > MAX_VOLUME) {
      errors.volume = `Enter a number from 0 to ${MAX_VOLUME.toLocaleString("en-US")}, or leave it blank.`
    } else {
      volume = String(Number(text))
      if (volume.includes("e")) volume = text
    }
  }

  if (Object.keys(errors).length) return { ok: false, errors }
  return { ok: true, value: { email, country, volume } }
}
