"use client"

import { useState } from "react"
import { Arrow } from "@/components/ui"
import { REGIONS } from "@/lib/market"
import { CORE_MODEL_NAMES } from "@/lib/models"
import { Checks, Done, Field, ReviewList, StepProgress, isEmail, submitForm } from "./kit"

const STEPS = ["Company", "Models and capacity", "Regions and licensing", "Review"]
const MODEL_CHOICES = [...CORE_MODEL_NAMES, "Image models", "Video models", "Speech models", "Other or own model"]
const LICENSING = ["Open weights under the model licence", "Commercial licence from the model owner", "Our own model", "Not sure yet"]
export const REVIEW_STAGES = [
  { title: "KYB review", body: "Company registration, ownership and sanctions screening." },
  { title: "Technical review", body: "Model serving, uptime, latency and data handling checks." },
  { title: "Commercial review", body: "Rates, minimums, settlement and listing terms." },
]

type Form = {
  company: string; country: string; website: string; contact: string; email: string
  models: string[]; gpus: string; capacity: string
  regions: string[]; residency: string; licensing: string; notes: string; confirm: boolean
}
const EMPTY: Form = { company: "", country: "", website: "", contact: "", email: "", models: [], gpus: "", capacity: "", regions: [], residency: "", licensing: "", notes: "", confirm: false }

export function SupplierFlow() {
  const [f, setF] = useState<Form>(EMPTY)
  const [step, setStep] = useState(0)
  const [err, setErr] = useState<Record<string, string>>({})
  const [outcome, setOutcome] = useState<"preview" | "sent" | "error" | null>(null)
  const set = <K extends keyof Form>(k: K, v: Form[K]) => setF((p) => ({ ...p, [k]: v }))

  const validate = () => {
    const e: Record<string, string> = {}
    if (step === 0) {
      if (!f.company.trim()) e.company = "Enter the company name."
      if (!f.country.trim()) e.country = "Enter the country of incorporation."
      if (!f.contact.trim()) e.contact = "Enter a contact name."
      if (!isEmail(f.email)) e.email = "Enter a valid work email."
    }
    if (step === 1) {
      if (f.models.length === 0) e.models = "Choose at least one model."
      if (!f.capacity.trim()) e.capacity = "Enter an approximate monthly capacity."
    }
    if (step === 2) {
      if (f.regions.length === 0) e.regions = "Choose at least one service region."
      if (!f.licensing) e.licensing = "Choose how the models are licensed."
    }
    if (step === 3 && !f.confirm) e.confirm = "Please confirm before you submit."
    setErr(e)
    return Object.keys(e).length === 0
  }
  const next = () => validate() && setStep((s) => s + 1)
  const send = async () => { if (validate()) setOutcome(await submitForm("supplier-listing", f)) }

  if (outcome) {
    return (
      <div className="step-panel grid gap-6">
        <Done title="Listing application received for review" outcome={outcome}>
          <p>In this staging preview the application is not sent anywhere. Once the form target is set, every application goes through the three review stages below before a listing goes live.</p>
        </Done>
        <ReviewStages current={0} />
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
              <h2 className="text-[22px] font-semibold text-head">Company details</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field id="s-co" label="Company name" error={err.company}><input id="s-co" className="field" value={f.company} aria-invalid={!!err.company} onChange={(e) => set("company", e.target.value)} /></Field>
                <Field id="s-ct" label="Country of incorporation" error={err.country}><input id="s-ct" className="field" value={f.country} aria-invalid={!!err.country} onChange={(e) => set("country", e.target.value)} /></Field>
                <Field id="s-web" label="Website" hint="Optional"><input id="s-web" className="field" value={f.website} onChange={(e) => set("website", e.target.value)} /></Field>
                <Field id="s-cn" label="Contact name" error={err.contact}><input id="s-cn" className="field" value={f.contact} aria-invalid={!!err.contact} onChange={(e) => set("contact", e.target.value)} /></Field>
                <Field id="s-em" label="Work email" error={err.email}><input id="s-em" type="email" className="field" value={f.email} aria-invalid={!!err.email} onChange={(e) => set("email", e.target.value)} /></Field>
              </div>
            </>
          ) : null}
          {step === 1 ? (
            <>
              <h2 className="text-[22px] font-semibold text-head">Models and capacity</h2>
              <div>
                <p className="field-label">Models you can serve</p>
                <Checks name="models" options={MODEL_CHOICES} value={f.models} onChange={(v) => set("models", v)} />
                {err.models ? <p className="field-error">{err.models}</p> : null}
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field id="s-gpu" label="GPU types" hint="For example H100 or H200"><input id="s-gpu" className="field" value={f.gpus} onChange={(e) => set("gpus", e.target.value)} /></Field>
                <Field id="s-cap" label="Monthly capacity (million tokens)" error={err.capacity}><input id="s-cap" className="field mono" inputMode="numeric" value={f.capacity} aria-invalid={!!err.capacity} onChange={(e) => set("capacity", e.target.value.replace(/[^0-9.]/g, ""))} /></Field>
              </div>
            </>
          ) : null}
          {step === 2 ? (
            <>
              <h2 className="text-[22px] font-semibold text-head">Service regions and licensing</h2>
              <div>
                <p className="field-label">Service regions</p>
                <Checks name="regions" options={REGIONS} value={f.regions} onChange={(v) => set("regions", v)} />
                {err.regions ? <p className="field-error">{err.regions}</p> : null}
              </div>
              <Field id="s-res" label="Data residency options" hint="Where prompts and outputs are processed and stored"><input id="s-res" className="field" value={f.residency} onChange={(e) => set("residency", e.target.value)} /></Field>
              <div>
                <p className="field-label">Model licensing</p>
                <div className="grid gap-2" role="radiogroup" aria-label="Model licensing">
                  {LICENSING.map((l) => (
                    <label key={l} className="choice items-center">
                      <input type="radio" className="rad !mt-0" name="lic" checked={f.licensing === l} onChange={() => set("licensing", l)} />
                      <span className="text-[14.5px] font-semibold text-head">{l}</span>
                    </label>
                  ))}
                </div>
                {err.licensing ? <p className="field-error">{err.licensing}</p> : null}
              </div>
              <Field id="s-notes" label="Licensing notes" hint="Optional"><textarea id="s-notes" className="field" value={f.notes} onChange={(e) => set("notes", e.target.value)} /></Field>
            </>
          ) : null}
          {step === 3 ? (
            <>
              <h2 className="text-[22px] font-semibold text-head">Review your application</h2>
              <ReviewList rows={[
                ["Company", f.company], ["Country", f.country], ["Website", f.website], ["Contact", `${f.contact} ${f.email}`.trim()],
                ["Models", f.models.join(", ")], ["GPU types", f.gpus], ["Monthly capacity", f.capacity ? Number(f.capacity).toLocaleString("en-US") + " million tokens" : ""],
                ["Regions", f.regions.join(", ")], ["Data residency", f.residency], ["Licensing", f.licensing],
              ]} />
              <label className="choice items-start">
                <input type="checkbox" className="chk mt-0.5" checked={f.confirm} onChange={(e) => set("confirm", e.target.checked)} />
                <span className="text-[14px] text-text">I confirm the details are accurate and that we hold the rights to offer these models commercially.</span>
              </label>
              {err.confirm ? <p className="field-error">{err.confirm}</p> : null}
            </>
          ) : null}
        </div>
        <div className="mt-7 flex flex-wrap gap-3 border-t border-line pt-5">
          {step > 0 ? <button type="button" className="btn btn-line btn-lg" onClick={() => setStep((s) => s - 1)}>Back</button> : null}
          {step < 3 ? <button type="button" className="btn btn-accent btn-lg" onClick={next}>Continue <Arrow /></button> : <button type="button" className="btn btn-accent btn-lg" onClick={send}>Submit for review <Arrow /></button>}
        </div>
      </div>
      <aside className="lg:sticky lg:top-28 lg:self-start">
        <ReviewStages />
      </aside>
    </div>
  )
}

export function ReviewStages({ current }: { current?: number }) {
  return (
    <div className="card3 p-5">
      <p className="text-[15px] font-bold text-head">What happens after you apply</p>
      <ul className="mt-3">
        {REVIEW_STAGES.map((s, i) => (
          <li key={s.title} className="step-line">
            <span className={`mt-1 h-full w-[3px] shrink-0 self-stretch rounded ${i === current ? "bg-accent" : "bg-line2"}`} aria-hidden />
            <span>
              <span className="flex flex-wrap items-center gap-2 text-[14.5px] font-bold text-head">
                {s.title}
                {i === current ? <span className="state-badge">Next</span> : null}
              </span>
              <span className="mt-0.5 block text-[13.5px] text-muted">{s.body}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
