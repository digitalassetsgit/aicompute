"use client"

import type { ReactNode } from "react"
import { FORMS_ENDPOINT } from "@/config/site"

export function Stepper({ steps, current }: { steps: string[]; current: number }) {
  return (
    <ol className="stepper" aria-label="Progress">
      {steps.map((s, i) => (
        <li key={s} className="st" data-on={i === current} data-done={i < current} aria-current={i === current ? "step" : undefined}>
          {s}
        </li>
      ))}
    </ol>
  )
}

/* Thin progress bar that fills as the flow advances. Width animates via transform only. */
export function StepProgress({ steps, current }: { steps: string[]; current: number }) {
  const pct = steps.length > 1 ? current / (steps.length - 1) : 1
  return (
    <div className="mt-5">
      <Stepper steps={steps} current={current} />
      <div className="progress mt-3" role="progressbar" aria-valuemin={1} aria-valuemax={steps.length} aria-valuenow={current + 1} aria-label="Progress">
        <div className="progress-fill" style={{ transform: "scaleX(" + pct + ")" }} />
      </div>
    </div>
  )
}

export function Field({ label, hint, error, children, id }: { label: string; hint?: string; error?: string; children: ReactNode; id: string }) {
  return (
    <div>
      <label htmlFor={id} className="field-label">{label}</label>
      {children}
      {error ? <p id={id + "-err"} className="field-error">{error}</p> : hint ? <p className="field-hint">{hint}</p> : null}
    </div>
  )
}

export function Checks({ name, options, value, onChange }: { name: string; options: string[]; value: string[]; onChange: (v: string[]) => void }) {
  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {options.map((o) => (
        <label key={o} className="choice items-center">
          <input
            type="checkbox"
            className="chk"
            name={name}
            checked={value.includes(o)}
            onChange={(e) => onChange(e.target.checked ? [...value, o] : value.filter((x) => x !== o))}
          />
          <span className="text-[14.5px] font-semibold text-head">{o}</span>
        </label>
      ))}
    </div>
  )
}

export function ReviewList({ rows }: { rows: [string, ReactNode][] }) {
  return (
    <dl className="divide-y divide-line rounded-xl border border-line">
      {rows.map(([k, v]) => (
        <div key={k} className="grid gap-1 px-4 py-3 sm:grid-cols-[220px_1fr] sm:gap-4">
          <dt className="text-[13.5px] font-semibold text-muted">{k}</dt>
          <dd className="text-[14.5px] text-head">{v || <span className="text-dim">Not provided</span>}</dd>
        </div>
      ))}
    </dl>
  )
}

export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())

/* Sends only when NEXT_PUBLIC_AITOKEN_FORMS_ENDPOINT is set. In this staging it is unset, so nothing leaves the browser. */
export async function submitForm(kind: "buyer-quote" | "supplier-listing" | "wholesale-rfq" | "meeting-request" | "partner-application", payload: unknown): Promise<"preview" | "sent" | "error"> {
  if (!FORMS_ENDPOINT) return "preview"
  try {
    const res = await fetch(FORMS_ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ kind, payload }) })
    return res.ok ? "sent" : "error"
  } catch {
    return "error"
  }
}

export function Done({ title, children, outcome }: { title: string; children: ReactNode; outcome: "preview" | "sent" | "error" }) {
  return (
    <div className="card3 p-6 md:p-8" role="status">
      <span className={outcome === "error" ? "illus-badge" : "state-badge"}>
        {outcome === "preview" ? "Preview only, nothing was sent" : outcome === "sent" ? "Received" : "Could not send"}
      </span>
      <h3 className="mt-4 text-[24px] font-semibold text-head md:text-[28px]">{title}</h3>
      <div className="mt-3 text-[15px] leading-relaxed text-text/90">{children}</div>
    </div>
  )
}
