"use client"

import { useSearchParams } from "next/navigation"
import { useMemo, useState } from "react"
import { ModelRow, ProviderLogo } from "@/components/ModelRow"
import { TRADEMARK_NOTE } from "@/lib/logos"
import { MODELS, MODEL_MODALITIES, PROVIDERS, QUOTE_LABEL, SUPPLY_PARTNER, summary, type ModelModality } from "@/lib/models"

const CONTEXT = [
  { label: "Any", min: 0 },
  { label: "128K or more", min: 128000 },
  { label: "256K or more", min: 256000 },
  { label: "1M or more", min: 1000000 },
]
const SORTS = ["Featured first", "Newest", "Largest context", "Name A to Z"] as const
const INPUTS = [
  { label: "Image input", value: "Image" },
  { label: "Video input", value: "Video" },
] as const

function Group({ title, children, open = true }: { title: string; children: React.ReactNode; open?: boolean }) {
  return (
    <details open={open} className="faq border-b border-line py-1">
      <summary className="flex min-h-[44px] items-center justify-between text-[13.5px] font-bold text-head">
        {title}
        <svg className="chev text-dim transition-transform" width="12" height="12" viewBox="0 0 12 12" aria-hidden>
          <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      </summary>
      <div className="space-y-1 pb-3">{children}</div>
    </details>
  )
}

function Check({ label, checked, onChange, count, icon }: { label: string; checked: boolean; onChange: () => void; count?: number; icon?: React.ReactNode }) {
  return (
    <label className="flex min-h-[34px] cursor-pointer items-center gap-2.5 rounded-md px-1 text-[13.5px] text-text hover:text-head">
      <input type="checkbox" className="chk" checked={checked} onChange={onChange} />
      {icon}
      <span className="flex-1">{label}</span>
      {count !== undefined ? <span className="mono text-[11.5px] text-dim">{count}</span> : null}
    </label>
  )
}

function Radio({ name, label, checked, onChange }: { name: string; label: string; checked: boolean; onChange: () => void }) {
  return (
    <label className="flex min-h-[34px] cursor-pointer items-center gap-2.5 rounded-md px-1 text-[13.5px] text-text hover:text-head">
      <input type="radio" name={name} checked={checked} onChange={onChange} className="h-4 w-4 accent-[#2DD4BF]" />
      {label}
    </label>
  )
}

const toggle = <T,>(arr: T[], v: T) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v])

export function Catalog() {
  const sp = useSearchParams()
  const initMod = MODEL_MODALITIES.find((t) => t.toLowerCase() === (sp.get("type") ?? "").toLowerCase())
  const initProv = PROVIDERS.filter((p) => sp.getAll("provider").includes(p))
  const [q, setQ] = useState(sp.get("q") ?? "")
  const [provs, setProvs] = useState<string[]>(initProv)
  const [inputs, setInputs] = useState<string[]>([])
  const [tab, setTab] = useState<ModelModality | "All">(initMod ?? "All")
  const [ctx, setCtx] = useState(0)
  const [sort, setSort] = useState<(typeof SORTS)[number]>("Featured first")

  const list = useMemo(() => {
    const ql = q.trim().toLowerCase()
    const out = MODELS.filter(
      (m) =>
        (!ql || `${m.provider} ${m.name} ${m.slug} ${summary(m)} ${m.modality}`.toLowerCase().includes(ql)) &&
        (tab === "All" || m.modality === tab) &&
        (provs.length === 0 || provs.includes(m.provider)) &&
        (inputs.length === 0 || inputs.some((x) => m.inputs.includes(x as "Image" | "Video"))) &&
        (ctx === 0 || (m.context ?? 0) >= CONTEXT[ctx].min),
    )
    const idx = (m: (typeof MODELS)[number]) => MODELS.indexOf(m)
    if (sort === "Featured first") out.sort((a, b) => Number(b.core) - Number(a.core) || idx(a) - idx(b))
    if (sort === "Newest") out.sort((a, b) => (b.released ?? "").localeCompare(a.released ?? ""))
    if (sort === "Largest context") out.sort((a, b) => (b.context ?? 0) - (a.context ?? 0))
    if (sort === "Name A to Z") out.sort((a, b) => a.name.localeCompare(b.name))
    return out
  }, [q, tab, provs, inputs, ctx, sort])

  const reset = () => {
    setQ("")
    setProvs([])
    setInputs([])
    setTab("All")
    setCtx(0)
  }

  const filters = (
    <div>
      <Group title="Provider">
        {PROVIDERS.map((p) => (
          <Check key={p} label={p} icon={<ProviderLogo provider={p} size={20} />} checked={provs.includes(p)} onChange={() => setProvs(toggle(provs, p))} count={MODELS.filter((x) => x.provider === p).length} />
        ))}
      </Group>
      <Group title="Understands images or video">
        {INPUTS.map((m) => (
          <Check key={m.value} label={m.label} checked={inputs.includes(m.value)} onChange={() => setInputs(toggle(inputs, m.value))} count={MODELS.filter((x) => x.inputs.includes(m.value)).length} />
        ))}
      </Group>
      <Group title="Context length (chat models)">
        {CONTEXT.map((c, i) => (
          <Radio key={c.label} name="ctx" label={c.label} checked={ctx === i} onChange={() => setCtx(i)} />
        ))}
      </Group>
      <button type="button" onClick={reset} className="mt-4 text-[13px] font-semibold text-lav hover:text-head">Reset filters</button>
    </div>
  )

  return (
    <div className="wrap-wide grid gap-0 md:grid-cols-[250px_1fr]">
      <aside className="hidden border-r border-line py-6 pr-6 md:block">
        <div className="sticky top-[124px] max-h-[calc(100vh-140px)] overflow-y-auto pr-1 xl:top-[84px] xl:max-h-[calc(100vh-100px)]">{filters}</div>
      </aside>

      <div className="min-w-0 py-6 md:pl-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-baseline gap-3">
            <h1 className="text-[28px] font-extrabold tracking-[-0.025em] text-head">Models</h1>
            <span className="mono text-[13px] text-dim">{list.length} of {MODELS.length}</span>
          </div>
          <span className="illus !whitespace-normal">Pricing: {QUOTE_LABEL.toLowerCase()}</span>
        </div>
        <p className="mt-2 max-w-[720px] text-[14.5px] leading-relaxed text-muted">
          Chat, image, video and speech models available through {SUPPLY_PARTNER}. Featured chat models from DeepSeek, Qwen, Kimi and GLM are listed first.
        </p>

        <div className="mt-5 flex flex-wrap gap-2.5">
          <label className="flex h-[40px] min-w-[220px] flex-1 items-center gap-2 rounded-[10px] border border-line2 bg-bg2 px-3 text-muted focus-within:border-lav">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search models" aria-label="Search models" className="min-w-0 flex-1 bg-transparent text-[14px] text-text placeholder:text-dim focus:outline-none" />
          </label>
          <label className="flex h-[40px] items-center gap-2 rounded-[10px] border border-line2 bg-bg2 px-3 text-[13.5px] text-muted">
            Sort
            <select value={sort} onChange={(e) => setSort(e.target.value as (typeof SORTS)[number])} className="bg-transparent font-semibold text-text focus:outline-none">
              {SORTS.map((s) => (
                <option key={s} value={s} className="bg-surface">{s}</option>
              ))}
            </select>
          </label>
        </div>

        <details className="faq mt-3 rounded-[10px] border border-line2 px-4 md:hidden">
          <summary className="flex min-h-[44px] items-center justify-between text-[14px] font-bold text-head">
            Filters
            <svg className="chev text-dim transition-transform" width="12" height="12" viewBox="0 0 12 12" aria-hidden>
              <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </summary>
          <div className="pb-3">{filters}</div>
        </details>

        <div className="mt-4 flex gap-1 overflow-x-auto border-b border-line" role="group" aria-label="Model type">
          {(["All", ...MODEL_MODALITIES] as const).map((t) => {
            const n = t === "All" ? MODELS.length : MODELS.filter((m) => m.modality === t).length
            return (
              <button key={t} type="button" aria-pressed={tab === t} onClick={() => setTab(t)} className={`-mb-px shrink-0 border-b-2 px-3 py-2.5 text-[13.5px] font-semibold ${tab === t ? "border-accent text-head" : "border-transparent text-muted hover:text-head"}`}>
                {t} <span className="mono ml-1 text-[11.5px] text-dim">{n}</span>
              </button>
            )
          })}
        </div>

        <div className="mt-4 space-y-2.5">
          {list.map((m) => (
            <ModelRow key={m.slug} m={m} />
          ))}
          {list.length === 0 ? (
            <div className="panel p-8 text-center">
              <p className="text-[15px] font-semibold text-head">No models match these filters</p>
              <button type="button" onClick={reset} className="mt-2 text-[13.5px] font-semibold text-lav">Reset filters</button>
            </div>
          ) : null}
        </div>
        <p className="mt-4 text-[12.5px] leading-relaxed text-dim">
          Model details are as listed by {SUPPLY_PARTNER}. Pricing is provided by quote and confirmed by the team.
        </p>
        <p className="mt-2 text-[12.5px] text-dim">{TRADEMARK_NOTE}</p>
      </div>
    </div>
  )
}
