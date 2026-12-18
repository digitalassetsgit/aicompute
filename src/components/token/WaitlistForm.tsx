"use client"

import { useEffect, useRef, useState, type FormEvent } from "react"
import { validateWaitlist, type WaitlistErrors } from "@/lib/waitlist-validation"

type Entry = { email: string; country: string; volume: string }
type Status = "idle" | "sending" | "done"

const MESSAGES = {
  unavailable: "We could not save your details right now. Please try again in a few minutes, or use Talk to Sales.",
  limited: "Too many attempts from this connection. Please wait a few minutes and try again.",
  network: "We could not reach the server. Check your connection and try again.",
  generic: "Something went wrong. Please try again.",
}

/* Posts to /api/waitlist, which validates again on the server and saves to PostgreSQL. */
export function WaitlistForm() {
  const [entry, setEntry] = useState<Entry>({ email: "", country: "", volume: "" })
  const [errors, setErrors] = useState<WaitlistErrors>({})
  const [formError, setFormError] = useState<string | null>(null)
  const [status, setStatus] = useState<Status>("idle")
  const [saved, setSaved] = useState<{ email: string; country: string; volume: string | null } | null>(null)
  const [hp, setHp] = useState("")
  const doneRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (status === "done") doneRef.current?.focus()
  }, [status])

  const set = (k: keyof Entry) => (e: React.ChangeEvent<HTMLInputElement>) => setEntry((v) => ({ ...v, [k]: e.target.value }))

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (status === "sending") return
    setFormError(null)
    const check = validateWaitlist(entry)
    if (!check.ok) {
      setErrors(check.errors)
      return
    }
    setErrors({})
    setStatus("sending")
    const ctrl = new AbortController()
    const timer = setTimeout(() => ctrl.abort(), 15_000)
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...check.value, website: hp, source: "token-page" }),
        signal: ctrl.signal,
      })
      const data = (await res.json().catch(() => null)) as { ok?: boolean; fields?: WaitlistErrors } | null
      if (res.ok && data?.ok) {
        setSaved(check.value)
        setStatus("done")
        return
      }
      if (res.status === 400 && data?.fields) setErrors(data.fields)
      else setFormError(res.status === 429 ? MESSAGES.limited : res.status >= 500 ? MESSAGES.unavailable : MESSAGES.generic)
    } catch {
      setFormError(MESSAGES.network)
    } finally {
      clearTimeout(timer)
    }
    setStatus("idle")
  }

  if (status === "done" && saved) {
    return (
      <div className="card3 p-6 md:p-8" role="status" aria-live="polite">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-line2 bg-surface2 text-accent">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="m5 12.5 4.5 4.5L19 7.5" />
          </svg>
        </span>
        <h2 ref={doneRef} tabIndex={-1} className="mt-5 text-[26px] font-semibold tracking-[-0.02em] text-head outline-none md:text-[30px]">
          You are on the waitlist.
        </h2>
        <p className="mt-3 text-[15.5px] leading-relaxed text-muted">
          Thanks for your interest. Launch updates and purchase details will go to <span className="font-semibold text-head">{saved.email}</span> when the AI
          Compute Token is ready.
        </p>
        <dl className="mt-6 space-y-2">
          {[["Email", saved.email], ["Country or region", saved.country], ["Estimated purchase volume", saved.volume ? Number(saved.volume).toLocaleString("en-US") : "Not provided"]].map(([k, v]) => (
            <div key={k} className="card3-in flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-3">
              <dt className="text-[13.5px] text-muted">{k}</dt>
              <dd className="break-all text-right text-[14px] font-medium text-text">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-5 text-[12.5px] leading-relaxed text-dim">Your details are saved. Submit the form again with the same email to update them.</p>
        <button type="button" className="btn btn-line mt-5" onClick={() => setStatus("idle")}>
          Edit details
        </button>
      </div>
    )
  }

  const busy = status === "sending"
  return (
    <form onSubmit={submit} noValidate aria-busy={busy} className="card3 p-6 md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-[22px] font-semibold tracking-[-0.02em] text-head md:text-[26px]">Join the Token Waitlist</h2>
        <span className="pre">Pre-launch</span>
      </div>
      <p className="mt-2 text-[14.5px] leading-relaxed text-muted">Get launch updates and purchase details. It takes less than a minute.</p>

      <div className="mt-6 space-y-5">
        <div>
          <label htmlFor="wl-email" className="field-label">Email</label>
          <input id="wl-email" type="email" autoComplete="email" inputMode="email" maxLength={254} className="field" placeholder="you@company.com" value={entry.email} onChange={set("email")} disabled={busy} aria-invalid={!!errors.email} aria-describedby={errors.email ? "wl-email-err" : undefined} required />
          {errors.email ? <p id="wl-email-err" className="field-error">{errors.email}</p> : null}
        </div>
        <div>
          <label htmlFor="wl-country" className="field-label">Country or region</label>
          <input id="wl-country" type="text" autoComplete="country-name" maxLength={100} className="field" placeholder="For example, Canada" value={entry.country} onChange={set("country")} disabled={busy} aria-invalid={!!errors.country} aria-describedby={errors.country ? "wl-country-err" : undefined} required />
          {errors.country ? <p id="wl-country-err" className="field-error">{errors.country}</p> : null}
        </div>
        <div>
          <label htmlFor="wl-volume" className="field-label">
            Estimated purchase volume <span className="font-normal text-muted">(optional)</span>
          </label>
          <input id="wl-volume" type="text" inputMode="decimal" autoComplete="off" className="field" placeholder="A number, such as 5000" value={entry.volume} onChange={set("volume")} disabled={busy} aria-invalid={!!errors.volume} aria-describedby={errors.volume ? "wl-volume-err" : "wl-volume-hint"} />
          {errors.volume ? <p id="wl-volume-err" className="field-error">{errors.volume}</p> : <p id="wl-volume-hint" className="field-hint">Numbers only. It helps us plan capacity and is not a commitment to buy.</p>}
        </div>

        {/* Honeypot. Hidden from people and assistive tech. Bots tend to fill it in. */}
        <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
          <label htmlFor="wl-website">Website</label>
          <input id="wl-website" type="text" name="website" tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} />
        </div>
      </div>

      {formError ? (
        <p role="alert" className="mt-5 rounded-lg border border-[#6B5A2A] bg-[#2A2417] px-4 py-3 text-[13.5px] leading-relaxed text-[#F1D58A]">
          {formError}
        </p>
      ) : null}

      <button type="submit" className="btn btn-accent btn-lg btn-glow mt-7 w-full" disabled={busy} aria-disabled={busy}>
        {busy ? (
          <>
            <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden>
              <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="3" opacity="0.25" />
              <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            </svg>
            Saving your details
          </>
        ) : (
          "Join the Token Waitlist"
        )}
      </button>
      <p className="mt-4 text-[12.5px] leading-relaxed text-dim">
        Joining the waitlist is not a purchase or an offer to sell. Terms of use and privacy policy are being prepared.
      </p>
    </form>
  )
}
