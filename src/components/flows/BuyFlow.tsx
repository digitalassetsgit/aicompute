"use client"

import { useState } from "react"
import { UsageRows, UsageSummaryCard, usageSummary, useUsageState } from "@/components/market/QuoteCalculator"
import { Arrow } from "@/components/ui"
import { Done, Field, ReviewList, StepProgress, isEmail, submitForm } from "./kit"

const STEPS = ["Choose models", "Contact and settlement", "Review"]

const SETTLEMENT = [
  { id: "wire", label: "Bank transfer in USD", note: "Proposed. Invoice terms to be confirmed.", state: "Proposed", disabled: false },
  { id: "stable", label: "Eligible digital settlement", note: "Proposed. Eligibility and supported assets subject to review.", state: "Proposed", disabled: false },
  { id: "dipay", label: "DiPay", note: "Integration design in progress with DiPay.Ai.", state: "In development", disabled: false },
  { id: "rwausd", label: "RWAUSD", note: "RWAUSD.Ai is a planned stablecoin and cannot be selected yet.", state: "Planned", disabled: true },
]

export function BuyFlow() {
  const st = useUsageState()
  const [step, setStep] = useState(0)
  const [settle, setSettle] = useState("wire")
  const [company, setCompany] = useState("")
  const [email, setEmail] = useState("")
  const [err, setErr] = useState<Record<string, string>>({})
  const [outcome, setOutcome] = useState<"preview" | "sent" | "error" | null>(null)

  const next = () => {
    const e: Record<string, string> = {}
    if (step === 0 && !st.complete) e.rows = "Choose a model and enter a monthly volume for each row."
    if (step === 1) {
      if (!company.trim()) e.company = "Enter your company name."
      if (!isEmail(email)) e.email = "Enter a valid work email."
    }
    setErr(e)
    if (Object.keys(e).length === 0) setStep((s) => s + 1)
  }
  const back = () => setStep((s) => Math.max(0, s - 1))
  const send = async () => setOutcome(await submitForm("buyer-quote", { usage: st.rows, settle, company, email }))
  const settleLabel = SETTLEMENT.find((x) => x.id === settle)?.label

  if (outcome) {
    return (
      <div className="step-panel">
      <Done title="Your quote request is ready" outcome={outcome}>
        <p>
          In this staging preview the request is not sent anywhere. When the form target is agreed, the team will reply with a quote, fees and settlement options for the models you chose.
        </p>
        <button type="button" className="btn btn-line mt-5" onClick={() => { setOutcome(null); setStep(0); st.reset() }}>Start a new request</button>
      </Done>
      </div>
    )
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
      <div className="card3 p-5 md:p-7">
        <StepProgress steps={STEPS} current={step} />
        <div key={step} className="step-panel mt-6">
          {step === 0 ? (
            <>
              <h2 className="text-[22px] font-semibold text-head">Choose your models and monthly usage</h2>
              <p className="mt-1 text-[14px] text-muted">Pick one or more chat, image, video or speech models and enter the volume you expect each month.</p>
              <div className="mt-5"><UsageRows st={st} idPrefix="bf" /></div>
              {err.rows ? <p className="field-error">{err.rows}</p> : null}
            </>
          ) : null}
          {step === 1 ? (
            <>
              <h2 className="text-[22px] font-semibold text-head">Contact details and proposed settlement</h2>
              <p className="mt-1 text-[14px] text-muted">Payments are in demo mode. Nothing is charged from this page.</p>
              <div className="mt-5 grid gap-2" role="radiogroup" aria-label="Settlement">
                {SETTLEMENT.map((o) => (
                  <label key={o.id} className={`choice ${o.disabled ? "cursor-not-allowed opacity-60" : ""}`}>
                    <input type="radio" className="rad" name="settle" disabled={o.disabled} checked={settle === o.id} onChange={() => setSettle(o.id)} />
                    <span className="flex-1">
                      <span className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[14.5px] font-bold text-head">{o.label}</span>
                        <span className={o.state === "Planned" ? "illus-badge" : "demo-badge"}>{o.state}</span>
                      </span>
                      <span className="mt-1 block text-[13px] text-muted">{o.note}</span>
                    </span>
                  </label>
                ))}
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <Field id="bf-co" label="Company" error={err.company}>
                  <input id="bf-co" className="field" value={company} aria-invalid={!!err.company} onChange={(e) => setCompany(e.target.value)} />
                </Field>
                <Field id="bf-em" label="Work email" error={err.email}>
                  <input id="bf-em" type="email" className="field" value={email} aria-invalid={!!err.email} onChange={(e) => setEmail(e.target.value)} />
                </Field>
              </div>
            </>
          ) : null}
          {step === 2 ? (
            <>
              <h2 className="text-[22px] font-semibold text-head">Review your quote request</h2>
              <div className="mt-5">
                <ReviewList rows={[
                  ["Models and monthly usage", <ul key="u" className="grid gap-1">{usageSummary(st.rows).map((s) => <li key={s}>{s}</li>)}</ul>],
                  ["Pricing", "Quote on request"],
                  ["Settlement", settleLabel ?? ""],
                  ["Company", company],
                  ["Email", email],
                ]} />
              </div>
              <p className="mt-4 text-[13px] text-muted">Pricing, fees and terms are confirmed by the team in your quote before any purchase.</p>
            </>
          ) : null}
        </div>
        <div className="mt-7 flex flex-wrap gap-3 border-t border-line pt-5">
          {step > 0 ? <button type="button" className="btn btn-line btn-lg" onClick={back}>Back</button> : null}
          {step < 2 ? (
            <button type="button" className="btn btn-accent btn-lg" onClick={next}>Continue <Arrow /></button>
          ) : (
            <button type="button" className="btn btn-accent btn-lg" onClick={send}>Request a quote <Arrow /></button>
          )}
        </div>
      </div>
      <aside className="lg:sticky lg:top-28 lg:self-start">
        <UsageSummaryCard st={st} />
        <div className="mt-4 rounded-xl border border-line bg-surface p-4 text-[13.5px] leading-relaxed text-muted">
          <p className="font-bold text-head">How quotes work</p>
          <p className="mt-1.5">
            Tell us which models you plan to use and how much each month. The team reviews your usage and replies with a quote.
          </p>
        </div>
      </aside>
    </div>
  )
}
