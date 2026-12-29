"use client"

import { useState } from "react"
import { Arrow } from "@/components/ui"
import { Done, Field, ReviewList, isEmail, submitForm } from "./kit"

export const MEETING_PURPOSES = [
  "AI factory or compute supply",
  "Compute token issuance and listing",
  "Institutional purchase or procurement",
  "Strategic investment",
  "Global partnership",
  "Enterprise API or white label",
  "Other",
]

type Form = {
  name: string; company: string; email: string; country: string; purpose: string
  date: string; time: string; notes: string
}
const EMPTY: Form = { name: "", company: "", email: "", country: "", purpose: "", date: "", time: "", notes: "" }

/* Meeting request form from the V5.0 brief: full name, company, business email, country, meeting purpose,
   preferred date, preferred time and additional information. In this staging nothing leaves the browser. */
export function MeetingForm() {
  const [f, setF] = useState<Form>(EMPTY)
  const [err, setErr] = useState<Record<string, string>>({})
  const [outcome, setOutcome] = useState<"preview" | "sent" | "error" | null>(null)
  const set = <K extends keyof Form>(k: K, v: Form[K]) => setF((p) => ({ ...p, [k]: v }))

  const validate = () => {
    const e: Record<string, string> = {}
    if (!f.name.trim()) e.name = "Enter your full name."
    if (!f.company.trim()) e.company = "Enter your company name."
    if (!isEmail(f.email)) e.email = "Enter a valid business email."
    if (!f.country.trim()) e.country = "Enter your country."
    if (!f.purpose) e.purpose = "Choose a meeting purpose."
    setErr(e)
    return Object.keys(e).length === 0
  }

  const send = async () => {
    if (validate()) setOutcome(await submitForm("meeting-request", f))
  }

  if (outcome) {
    return (
      <div className="step-panel">
        <Done title="Your meeting request is ready" outcome={outcome}>
          <p>
            In this staging preview the request is not sent anywhere. When the form target is agreed, the team will confirm your meeting by email and follow up with a short agenda.
          </p>
          <button type="button" className="btn btn-line mt-5" onClick={() => { setOutcome(null); setF(EMPTY) }}>Start a new request</button>
        </Done>
      </div>
    )
  }

  return (
    <div className="card3 p-5 md:p-7">
      <h2 className="text-[22px] font-semibold text-head">Request a meeting</h2>
      <p className="mt-1 text-[14px] text-muted">Fields marked below are required. Preferred date and time are optional.</p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <Field id="m-name" label="Full name" error={err.name}><input id="m-name" className="field" value={f.name} aria-invalid={!!err.name} onChange={(e) => set("name", e.target.value)} /></Field>
        <Field id="m-co" label="Company" error={err.company}><input id="m-co" className="field" value={f.company} aria-invalid={!!err.company} onChange={(e) => set("company", e.target.value)} /></Field>
        <Field id="m-em" label="Business email" error={err.email}><input id="m-em" type="email" className="field" value={f.email} aria-invalid={!!err.email} onChange={(e) => set("email", e.target.value)} /></Field>
        <Field id="m-ct" label="Country" error={err.country}><input id="m-ct" className="field" value={f.country} aria-invalid={!!err.country} onChange={(e) => set("country", e.target.value)} /></Field>
        <div className="sm:col-span-2">
          <Field id="m-pu" label="Meeting purpose" error={err.purpose}>
            <select id="m-pu" className="field" value={f.purpose} aria-invalid={!!err.purpose} onChange={(e) => set("purpose", e.target.value)}>
              <option value="">Choose a purpose</option>
              {MEETING_PURPOSES.map((p) => <option key={p} value={p}>{p}</option>)}
            </select>
          </Field>
        </div>
        <Field id="m-dt" label="Preferred date" hint="Optional"><input id="m-dt" type="date" className="field" value={f.date} onChange={(e) => set("date", e.target.value)} /></Field>
        <Field id="m-tm" label="Preferred time" hint="Optional"><input id="m-tm" type="time" className="field" value={f.time} onChange={(e) => set("time", e.target.value)} /></Field>
        <div className="sm:col-span-2">
          <Field id="m-nt" label="Additional information" hint="Optional"><textarea id="m-nt" className="field" value={f.notes} onChange={(e) => set("notes", e.target.value)} /></Field>
        </div>
      </div>
      {err.name || err.company || err.email || err.country || err.purpose ? (
        <div className="mt-5">
          <ReviewList rows={Object.keys(err).map((k) => [k, err[k]] as [string, string])} />
        </div>
      ) : null}
      <div className="mt-6 flex flex-wrap gap-3 border-t border-line pt-5">
        <button type="button" className="btn btn-accent btn-lg" onClick={send}>Request meeting <Arrow /></button>
      </div>
      <p className="mt-4 text-[13px] text-muted">Meetings are 30 minutes with the Digital Assets Capital team. Times are confirmed by email.</p>
    </div>
  )
}
