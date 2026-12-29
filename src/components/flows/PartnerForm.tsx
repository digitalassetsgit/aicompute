"use client"

import { useState } from "react"
import { Arrow } from "@/components/ui"
import { PARTNER_PROGRAMS } from "@/lib/exchange"
import { Done, Field, isEmail, submitForm } from "./kit"

type Form = { company: string; contact: string; email: string; country: string; program: string; notes: string }
const EMPTY: Form = { company: "", contact: "", email: "", country: "", program: "", notes: "" }

/* Partner application from the V5.0 brief. In this staging nothing leaves the browser. */
export function PartnerForm() {
  const [f, setF] = useState<Form>(EMPTY)
  const [err, setErr] = useState<Record<string, string>>({})
  const [outcome, setOutcome] = useState<"preview" | "sent" | "error" | null>(null)
  const set = <K extends keyof Form>(k: K, v: Form[K]) => setF((p) => ({ ...p, [k]: v }))

  const validate = () => {
    const e: Record<string, string> = {}
    if (!f.company.trim()) e.company = "Enter the company name."
    if (!f.contact.trim()) e.contact = "Enter a contact name."
    if (!isEmail(f.email)) e.email = "Enter a valid work email."
    if (!f.country.trim()) e.country = "Enter your country."
    if (!f.program) e.program = "Choose a partnership type."
    setErr(e)
    return Object.keys(e).length === 0
  }

  const send = async () => {
    if (validate()) setOutcome(await submitForm("partner-application", f))
  }

  if (outcome) {
    return (
      <div className="step-panel">
        <Done title="Your partnership application is ready" outcome={outcome}>
          <p>In this staging preview the application is not sent anywhere. Once the form target is set, the team will review your application and reply by email.</p>
          <button type="button" className="btn btn-line mt-5" onClick={() => { setOutcome(null); setF(EMPTY) }}>Start a new application</button>
        </Done>
      </div>
    )
  }

  return (
    <div className="card3 p-5 md:p-7" id="apply">
      <h2 className="text-[22px] font-semibold text-head">Apply to partner with us</h2>
      <p className="mt-1 text-[14px] text-muted">Tell us about your company and the program you want to join.</p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <Field id="p-co" label="Company" error={err.company}><input id="p-co" className="field" value={f.company} aria-invalid={!!err.company} onChange={(e) => set("company", e.target.value)} /></Field>
        <Field id="p-ct" label="Contact name" error={err.contact}><input id="p-ct" className="field" value={f.contact} aria-invalid={!!err.contact} onChange={(e) => set("contact", e.target.value)} /></Field>
        <Field id="p-em" label="Work email" error={err.email}><input id="p-em" type="email" className="field" value={f.email} aria-invalid={!!err.email} onChange={(e) => set("email", e.target.value)} /></Field>
        <Field id="p-cty" label="Country" error={err.country}><input id="p-cty" className="field" value={f.country} aria-invalid={!!err.country} onChange={(e) => set("country", e.target.value)} /></Field>
        <div className="sm:col-span-2">
          <Field id="p-pr" label="Partnership type" error={err.program}>
            <select id="p-pr" className="field" value={f.program} aria-invalid={!!err.program} onChange={(e) => set("program", e.target.value)}>
              <option value="">Choose a program</option>
              {PARTNER_PROGRAMS.map((p) => <option key={p.id} value={p.title}>{p.title}</option>)}
            </select>
          </Field>
        </div>
        <div className="sm:col-span-2">
          <Field id="p-nt" label="Additional information" hint="Optional"><textarea id="p-nt" className="field" value={f.notes} onChange={(e) => set("notes", e.target.value)} /></Field>
        </div>
      </div>
      <div className="mt-6 flex flex-wrap gap-3 border-t border-line pt-5">
        <button type="button" className="btn btn-accent btn-lg" onClick={send}>Send application <Arrow /></button>
      </div>
    </div>
  )
}
