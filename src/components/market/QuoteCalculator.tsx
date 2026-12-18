"use client"

import { useState } from "react"
import { Arrow } from "@/components/ui"
import { CORE_MODELS, MODELS, MODEL_MODALITIES, QUOTE_LABEL, fmtCtx, type ModelModality } from "@/lib/models"
import { Field, isEmail, submitForm } from "@/components/flows/kit"

const MORE_CHAT = MODELS.filter((m) => m.modality === "Chat" && !m.core)
const VOLUME_LABEL: Record<ModelModality, string> = {
  Chat: "Model tokens per month (millions)",
  Image: "Images per month",
  Video: "Seconds of video per month",
  Speech: "Minutes of speech per month",
}

export type UsageRow = { slug: string; volume: string }

export function useUsageState() {
  const [rows, setRows] = useState<UsageRow[]>([{ slug: CORE_MODELS[0]?.slug ?? "", volume: "" }])
  const setRow = (i: number, patch: Partial<UsageRow>) => setRows((r) => r.map((x, j) => (j === i ? { ...x, ...patch } : x)))
  const addRow = () => {
    const used = new Set(rows.map((r) => r.slug))
    const next = [...CORE_MODELS, ...MODELS].find((m) => !used.has(m.slug))
    setRows((r) => [...r, { slug: next?.slug ?? CORE_MODELS[0]?.slug ?? "", volume: "" }])
  }
  const removeRow = (i: number) => setRows((r) => (r.length > 1 ? r.filter((_, j) => j !== i) : r))
  const reset = () => setRows([{ slug: CORE_MODELS[0]?.slug ?? "", volume: "" }])
  const complete = rows.every((r) => r.slug && Number(r.volume) > 0)
  return { rows, setRow, addRow, removeRow, reset, complete }
}
export type UsageState = ReturnType<typeof useUsageState>

function ModelSelect({ id, value, onChange }: { id: string; value: string; onChange: (v: string) => void }) {
  const groups: [string, typeof MODELS][] = [
    ["Featured chat models", CORE_MODELS],
    ["More chat models", MORE_CHAT],
    ...MODEL_MODALITIES.filter((t) => t !== "Chat").map((t) => [`${t} models`, MODELS.filter((m) => m.modality === t)] as [string, typeof MODELS]),
  ]
  return (
    <select id={id} className="field" value={value} onChange={(e) => onChange(e.target.value)}>
      {groups.map(([label, list]) => (
        <optgroup key={label} label={label}>
          {list.map((m) => <option key={m.slug} value={m.slug}>{m.name}</option>)}
        </optgroup>
      ))}
    </select>
  )
}

export function UsageRows({ st, idPrefix = "ue" }: { st: UsageState; idPrefix?: string }) {
  return (
    <div className="grid gap-3">
      {st.rows.map((r, i) => {
        const m = MODELS.find((x) => x.slug === r.slug)
        return (
          <div key={i} className="grid gap-3 rounded-xl border border-line bg-bg p-3 sm:grid-cols-[1.3fr_1fr_auto] sm:items-end">
            <div>
              <label htmlFor={`${idPrefix}-m-${i}`} className="field-label">Model {st.rows.length > 1 ? i + 1 : ""}</label>
              <ModelSelect id={`${idPrefix}-m-${i}`} value={r.slug} onChange={(v) => st.setRow(i, { slug: v })} />
              {m ? <p className="mt-1 text-[12px] text-muted">{m.provider}, {m.modality}{m.context ? `, ${fmtCtx(m.context)} context` : ""}</p> : null}
            </div>
            <div>
              <label htmlFor={`${idPrefix}-v-${i}`} className="field-label">{VOLUME_LABEL[m?.modality ?? "Chat"]}</label>
              <input id={`${idPrefix}-v-${i}`} className="field mono" inputMode="decimal" value={r.volume} onChange={(e) => st.setRow(i, { volume: e.target.value.replace(/[^0-9.]/g, "") })} />
            </div>
            {st.rows.length > 1 ? (
              <button type="button" className="btn btn-line min-h-[44px]" onClick={() => st.removeRow(i)} aria-label={`Remove model ${i + 1}`}>Remove</button>
            ) : null}
          </div>
        )
      })}
      <button type="button" className="btn btn-line self-start" onClick={st.addRow}>Add another model</button>
    </div>
  )
}

export const usageSummary = (rows: UsageRow[]) =>
  rows.map((r) => {
    const m = MODELS.find((x) => x.slug === r.slug)
    const unit = m?.modality === "Image" ? "images" : m?.modality === "Video" ? "seconds of video" : m?.modality === "Speech" ? "minutes of speech" : "M model tokens"
    return `${m?.name ?? r.slug}, ${Number(r.volume || 0).toLocaleString("en-US")} ${unit} per month`
  })

export function UsageSummaryCard({ st }: { st: UsageState }) {
  return (
    <div className="rounded-xl border border-line bg-bg p-4">
      <div className="flex items-center justify-between gap-2">
        <p className="text-[13px] font-semibold text-muted">Your usage</p>
        <span className="illus-badge">{QUOTE_LABEL}</span>
      </div>
      <ul className="mt-2 grid gap-1.5 text-[13.5px] text-head">
        {usageSummary(st.rows).map((s) => <li key={s}>{s}</li>)}
      </ul>
      <p className="mt-3 border-t border-line pt-3 text-[12.5px] leading-relaxed text-muted">
        Prices are not shown on this preview. Send your usage and the team will reply with a quote for the models you picked.
      </p>
    </div>
  )
}

/* Homepage usage estimator. Pick models and monthly volume, then submit for a quote. No dollar output. */
export function QuoteCalculator() {
  const st = useUsageState()
  const [company, setCompany] = useState("")
  const [email, setEmail] = useState("")
  const [err, setErr] = useState<Record<string, string>>({})
  const [outcome, setOutcome] = useState<"preview" | "sent" | "error" | null>(null)

  const send = async () => {
    const e: Record<string, string> = {}
    if (!st.complete) e.rows = "Choose a model and enter a monthly volume for each row."
    if (!company.trim()) e.company = "Enter your company name."
    if (!isEmail(email)) e.email = "Enter a valid work email."
    setErr(e)
    if (Object.keys(e).length) return
    setOutcome(await submitForm("buyer-quote", { usage: st.rows, company, email }))
  }

  if (outcome) {
    return (
      <div className="card3 p-6 md:p-8" role="status">
        <span className={outcome === "error" ? "illus-badge" : "state-badge"}>{outcome === "preview" ? "Preview only, nothing was sent" : outcome === "sent" ? "Received" : "Could not send"}</span>
        <h3 className="mt-4 text-[22px] font-semibold text-head">Your quote request is ready</h3>
        <p className="mt-2 text-[15px] leading-relaxed text-text/90">In this staging preview the request is not sent anywhere. When the form target is agreed, the team will reply with a quote for your chosen models and volumes.</p>
        <button type="button" className="btn btn-line mt-5" onClick={() => { setOutcome(null); st.reset() }}>Start a new request</button>
      </div>
    )
  }

  return (
    <div className="card3 grid gap-6 p-5 md:p-7 lg:grid-cols-[1.25fr_1fr]">
      <div>
        <UsageRows st={st} />
        {err.rows ? <p className="field-error mt-2">{err.rows}</p> : null}
      </div>
      <div className="flex flex-col gap-4">
        <UsageSummaryCard st={st} />
        <Field id="ue-co" label="Company" error={err.company}>
          <input id="ue-co" className="field" value={company} aria-invalid={!!err.company} onChange={(e) => setCompany(e.target.value)} />
        </Field>
        <Field id="ue-em" label="Work email" error={err.email}>
          <input id="ue-em" type="email" className="field" value={email} aria-invalid={!!err.email} onChange={(e) => setEmail(e.target.value)} />
        </Field>
        <button type="button" className="btn btn-accent btn-lg btn-glow self-start" onClick={send}>
          Request a quote <Arrow />
        </button>
      </div>
    </div>
  )
}
