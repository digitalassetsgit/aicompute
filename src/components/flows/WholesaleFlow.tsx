"use client"

import { useState } from "react"
import { Arrow, Illus } from "@/components/ui"
import { REGIONS, SPEND_LEVELS, spendLabel } from "@/lib/market"
import { CORE_MODEL_NAMES } from "@/lib/models"
import { Checks, Done, Field, ReviewList, StepProgress, isEmail, submitForm } from "./kit"

const STEPS = ["Organisation", "Requirements", "Projected spend", "Review"]

type Form = {
  org: string; country: string; contact: string; email: string
  models: string[]; tpm: string; regions: string[]; notes: string
  spend: string; modelPricing: boolean; start: string
}
const EMPTY: Form = { org: "", country: "", contact: "", email: "", models: [], tpm: "", regions: [], notes: "", spend: "", modelPricing: false, start: "" }
const HEADLINE_LEVELS = [200000, 500000, 1000000]

export function WholesaleFlow() {
  const [f, setF] = useState<Form>(EMPTY)
  const [step, setStep] = useState(0)
  const [err, setErr] = useState<Record<string, string>>({})
  const [outcome, setOutcome] = useState<"preview" | "sent" | "error" | null>(null)
  const set = <K extends keyof Form>(k: K, v: Form[K]) => setF((p) => ({ ...p, [k]: v }))

  const validate = () => {
    const e: Record<string, string> = {}
    if (step === 0) {
      if (!f.org.trim()) e.org = "Enter the organisation name."
      if (!f.contact.trim()) e.contact = "Enter a contact name."
      if (!isEmail(f.email)) e.email = "Enter a valid work email."
    }
    if (step === 1) {
      if (f.models.length === 0) e.models = "Choose at least one target model."
      if (!(Number(f.tpm) > 0)) e.tpm = "Enter your expected peak tokens per minute."
      if (f.regions.length === 0) e.regions = "Choose at least one deployment region."
    }
    if (step === 2 && !f.spend) e.spend = "Choose a projected monthly spend."
    setErr(e)
    return Object.keys(e).length === 0
  }
  const next = () => validate() && setStep((s) => s + 1)
  const send = async () => setOutcome(await submitForm("wholesale-rfq", f))

  if (outcome) {
    return (
      <div className="step-panel">
      <Done title="Your wholesale RFQ is ready" outcome={outcome}>
        <p>In this staging preview the RFQ is not sent anywhere. Once the form target is agreed, the procurement team will come back with model specific pricing and capacity options.</p>
        <button type="button" className="btn btn-line mt-5" onClick={() => { setOutcome(null); setStep(0); setF(EMPTY) }}>Start a new RFQ</button>
      </Done>
      </div>
    )
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
      <div className="card3 p-5 md:p-7">
        <StepProgress steps={STEPS} current={step} />
        <div key={step} className="step-panel mt-6 grid gap-4">
          {step === 0 ? (
            <>
              <h2 className="text-[22px] font-semibold text-head">Your organisation</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field id="w-org" label="Organisation" error={err.org}><input id="w-org" className="field" value={f.org} aria-invalid={!!err.org} onChange={(e) => set("org", e.target.value)} /></Field>
                <Field id="w-ct" label="Country" hint="Optional"><input id="w-ct" className="field" value={f.country} onChange={(e) => set("country", e.target.value)} /></Field>
                <Field id="w-cn" label="Contact name" error={err.contact}><input id="w-cn" className="field" value={f.contact} aria-invalid={!!err.contact} onChange={(e) => set("contact", e.target.value)} /></Field>
                <Field id="w-em" label="Work email" error={err.email}><input id="w-em" type="email" className="field" value={f.email} aria-invalid={!!err.email} onChange={(e) => set("email", e.target.value)} /></Field>
              </div>
            </>
          ) : null}
          {step === 1 ? (
            <>
              <h2 className="text-[22px] font-semibold text-head">Requirements</h2>
              <div>
                <p className="field-label">Target models</p>
                <Checks name="models" options={[...CORE_MODEL_NAMES, "Image models", "Video models", "Speech models", "Other"]} value={f.models} onChange={(v) => set("models", v)} />
                {err.models ? <p className="field-error">{err.models}</p> : null}
              </div>
              <Field id="w-tpm" label="Peak tokens per minute (TPM)" hint="Your highest expected throughput across all models" error={err.tpm}>
                <input id="w-tpm" className="field mono" inputMode="numeric" value={f.tpm} aria-invalid={!!err.tpm} onChange={(e) => set("tpm", e.target.value.replace(/[^0-9]/g, ""))} />
              </Field>
              <div>
                <p className="field-label">Deployment regions</p>
                <Checks name="regions" options={REGIONS} value={f.regions} onChange={(v) => set("regions", v)} />
                {err.regions ? <p className="field-error">{err.regions}</p> : null}
              </div>
              <Field id="w-notes" label="Latency, residency or other needs" hint="Optional"><textarea id="w-notes" className="field" value={f.notes} onChange={(e) => set("notes", e.target.value)} /></Field>
            </>
          ) : null}
          {step === 2 ? (
            <>
              <h2 className="text-[22px] font-semibold text-head">Projected monthly spend</h2>
              <div className="grid gap-2 sm:grid-cols-3">
                {HEADLINE_LEVELS.map((n) => (
                  <button key={n} type="button" onClick={() => set("spend", String(n))} aria-pressed={f.spend === String(n)} className={`choice justify-center text-[16px] font-bold ${f.spend === String(n) ? "!border-accent text-accent" : "text-head"}`}>
                    {spendLabel(n)}
                  </button>
                ))}
              </div>
              <Field id="w-sp" label="Or choose a level" error={err.spend} hint="US$100,000 steps from US$200,000 to US$1 million">
                <select id="w-sp" className="field" value={f.spend} aria-invalid={!!err.spend} onChange={(e) => set("spend", e.target.value)}>
                  <option value="">Select a level</option>
                  {SPEND_LEVELS.map((n) => <option key={n} value={String(n)}>{spendLabel(n)}</option>)}
                </select>
              </Field>
              <label className="choice items-start">
                <input type="checkbox" className="chk mt-0.5" checked={f.modelPricing} onChange={(e) => set("modelPricing", e.target.checked)} />
                <span className="text-[14px] text-text">Request model specific pricing at this spend level</span>
              </label>
              <Field id="w-start" label="Target start" hint="Optional">
                <select id="w-start" className="field" value={f.start} onChange={(e) => set("start", e.target.value)}>
                  <option value="">Not sure yet</option>
                  <option>Within 30 days</option>
                  <option>In 1 to 3 months</option>
                  <option>In 3 to 6 months</option>
                </select>
              </Field>
              <p className="flex flex-wrap items-center gap-2 text-[13px] text-muted"><Illus /> Spend levels are illustrative and do not commit you to a purchase.</p>
            </>
          ) : null}
          {step === 3 ? (
            <>
              <h2 className="text-[22px] font-semibold text-head">Review your RFQ</h2>
              <ReviewList rows={[
                ["Organisation", f.org], ["Country", f.country], ["Contact", `${f.contact} ${f.email}`.trim()],
                ["Target models", f.models.join(", ")], ["Peak TPM", f.tpm ? Number(f.tpm).toLocaleString("en-US") : ""],
                ["Deployment regions", f.regions.join(", ")], ["Other needs", f.notes],
                ["Projected monthly spend", f.spend ? spendLabel(Number(f.spend)) : ""],
                ["Model specific pricing", f.modelPricing ? "Requested" : "Not requested"], ["Target start", f.start || "Not sure yet"],
              ]} />
            </>
          ) : null}
        </div>
        <div className="mt-7 flex flex-wrap gap-3 border-t border-line pt-5">
          {step > 0 ? <button type="button" className="btn btn-line btn-lg" onClick={() => setStep((s) => s - 1)}>Back</button> : null}
          {step < 3 ? <button type="button" className="btn btn-accent btn-lg" onClick={next}>Continue <Arrow /></button> : <button type="button" className="btn btn-accent btn-lg" onClick={send}>Send RFQ <Arrow /></button>}
        </div>
      </div>
      <aside className="grid gap-4 lg:sticky lg:top-28 lg:self-start">
        <div className="card3 p-5">
          <p className="text-[15px] font-bold text-head">What to have ready</p>
          <ul className="mt-2 grid gap-2 text-[13.5px] text-muted">
            <li>The models you plan to run in production</li>
            <li>Your busiest minute, in tokens per minute</li>
            <li>Where your users and data need to be served</li>
            <li>A rough monthly budget</li>
          </ul>
        </div>
        <div className="card3 p-5">
          <p className="text-[15px] font-bold text-head">Need dedicated GPUs instead?</p>
          <p className="mt-1.5 text-[13.5px] text-muted">GPU capacity has its own RFQ covering GPU type, quantity, duration and deployment region.</p>
          <a href="/gpu" className="mt-3 inline-flex items-center gap-2 text-[14px] font-bold text-accent hover:text-accent-h">GPU Marketplace <Arrow /></a>
        </div>
      </aside>
    </div>
  )
}
