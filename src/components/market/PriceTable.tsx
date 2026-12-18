"use client"

import Link from "next/link"
import { useState } from "react"
import { ModelLogo } from "@/components/ModelRow"
import { CORE_MODELS, MODELS, MODEL_MODALITIES, QUOTE_LABEL, SUPPLY_PARTNER, fmtCtx, modelHref, type ModelModality } from "@/lib/models"

const TAB_LABEL: Record<ModelModality, string> = { Chat: "Chat", Image: "Image", Video: "Video", Speech: "Speech" }

/* Model list with quotes on request. No per model prices are shown until resale pricing is set. */
export function PriceTable({ limit = 6 }: { limit?: number }) {
  const [tab, setTab] = useState<ModelModality | "All">("All")
  const base = tab === "All" || tab === "Chat" ? CORE_MODELS : MODELS.filter((m) => m.modality === tab)
  const rows = limit && tab !== "All" && tab !== "Chat" ? base.slice(0, limit) : base
  return (
    <div className="card3 p-4 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Model type">
          {(["All", ...MODEL_MODALITIES] as const).map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={tab === t}
              onClick={() => setTab(t)}
              className={`min-h-[38px] rounded-full border px-4 text-[13.5px] font-semibold transition-colors ${tab === t ? "border-accent bg-accent text-[#04121A]" : "border-line2 text-text hover:border-accent hover:text-head"}`}
            >
              {t === "All" ? "Featured chat" : TAB_LABEL[t]}
            </button>
          ))}
        </div>
        <Link href="/developers/models" className="text-[13.5px] font-bold text-accent hover:text-accent-h">Open the full model catalog</Link>
      </div>
      <p className="mt-4 text-[13px] text-muted">{tab === "All" || tab === "Chat" ? "Featured chat models from DeepSeek, Qwen, Kimi and GLM." : `${TAB_LABEL[tab]} models available through ${SUPPLY_PARTNER}.`} Pricing is provided by quote.</p>
      <div className="mt-3 hidden md:block">
        <table className="tbl">
          <thead>
            <tr><th>Model</th><th>Provider</th><th>Modality</th><th>Context length</th><th className="num">Pricing</th></tr>
          </thead>
          <tbody key={tab} data-rows>
            {rows.map((m) => (
              <tr key={m.slug}>
                <td className="font-semibold text-head">
                  <Link href={modelHref(m)} className="inline-flex items-center gap-2.5 hover:text-accent"><ModelLogo m={m} size={26} />{m.name}</Link>
                </td>
                <td>{m.provider}</td>
                <td className="text-muted">{m.modality}</td>
                <td className="mono text-muted">{fmtCtx(m.context)}</td>
                <td className="num font-semibold text-accent">{QUOTE_LABEL}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ul key={tab} data-rows className="mt-3 grid gap-2 md:hidden">
        {rows.map((m) => (
          <li key={m.slug} className="rounded-xl border border-line bg-bg p-3">
            <div className="flex items-center gap-2.5">
              <ModelLogo m={m} size={28} />
              <div className="min-w-0">
                <Link href={modelHref(m)} className="block text-[15px] font-bold text-head">{m.name}</Link>
                <p className="text-[12.5px] text-muted">{m.provider}, {m.modality}</p>
              </div>
            </div>
            <div className="mt-2 flex items-center justify-between gap-2 text-[12.5px] text-muted">
              <span>Context <b className="mono text-head">{fmtCtx(m.context)}</b></span>
              <span className="font-semibold text-accent">{QUOTE_LABEL}</span>
            </div>
          </li>
        ))}
      </ul>
      {rows.length === 0 ? <p className="mt-4 text-[14px] text-muted">No featured models in this group. See the model catalog for every model.</p> : null}
    </div>
  )
}
