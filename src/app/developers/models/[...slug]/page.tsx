import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { CopyChip } from "@/components/CopyChip"
import { ModelLogo, ProviderLogo } from "@/components/ModelRow"
import { TRADEMARK_NOTE } from "@/lib/logos"
import { ModelTabs } from "@/components/model/ModelTabs"
import { FEATURE_LABELS, findModel, fmtCtx, fmtDate, fmtRate, MODELS, RATES_LABEL } from "@/lib/models"
import { REGISTER_URL } from "@/config/site"

export function generateStaticParams() {
  return MODELS.map((m) => ({ slug: m.slug.split("/") }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string[] }> }): Promise<Metadata> {
  const m = findModel((await params).slug)
  return { title: m ? `${m.provider} ${m.name}` : "Model" }
}

export default async function ModelPage({ params }: { params: Promise<{ slug: string[] }> }) {
  const m = findModel((await params).slug)
  if (!m) notFound()

  const facts = [
    ["Input price", fmtRate(m.inRate), "/ 1M model tokens"],
    ["Output price", fmtRate(m.outRate), "/ 1M model tokens"],
    ["Context window", fmtCtx(m.context), "tokens"],
    ["Max output", m.maxOutput ? fmtCtx(m.maxOutput) : "Not listed", m.maxOutput ? "tokens" : ""],
  ]
  const info = [
    ["Provider", m.provider],
    ["Released", fmtDate(m.released)],
    ["Category", m.task],
    ["Input", m.inputs.join(", ")],
    ["Output", m.outputs.join(", ")],
    ["AI Compute rate", "To be confirmed"],
  ]

  return (
    <div className="wrap py-8 md:py-10">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-[13px] text-muted">
        <Link href="/developers" className="hover:text-head">Developer API</Link>
        <span className="text-dim">/</span>
        <Link href="/developers/models" className="hover:text-head">Models</Link>
        <span className="text-dim">/</span>
        <Link href={`/developers/models?provider=${encodeURIComponent(m.provider)}`} className="hover:text-head">{m.provider}</Link>
        <span className="text-dim">/</span>
        <span className="text-text">{m.name}</span>
      </nav>

      <div className="mt-6 flex flex-col justify-between gap-5 md:flex-row md:items-start">
        <div className="flex items-start gap-4">
          <ModelLogo m={m} size={56} />
          <div className="min-w-0">
            <p className="text-[14px] font-semibold text-muted">{m.provider}</p>
            <h1 className="text-[30px] font-extrabold leading-tight tracking-[-0.025em] text-head md:text-[36px]">{m.name}</h1>
            <div className="mt-2.5 flex flex-wrap items-center gap-2">
              <CopyChip value={m.slug} />
              <span className="tag">{m.task}</span>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <a href={REGISTER_URL} className="btn btn-accent btn-lg">Get API access</a>
          <Link href="/developers/docs" className="btn btn-line btn-lg">API Docs</Link>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-2 overflow-hidden rounded-[14px] border border-line bg-surface lg:grid-cols-4">
        {facts.map(([k, v, u], i) => (
          <div key={k} className={`p-5 ${i % 2 === 1 ? "border-l border-line" : ""} ${i >= 2 ? "border-t border-line lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}>
            <p className="text-[13px] text-muted">{k}</p>
            <p className="mt-2 flex flex-wrap items-baseline gap-1.5">
              <span className="text-[24px] font-extrabold tracking-[-0.02em] text-head">{v}</span>
              <span className="text-[12.5px] text-muted">{u}</span>
            </p>
          </div>
        ))}
      </div>
      <p className="mt-2 text-[12px] text-dim">{RATES_LABEL}.</p>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_340px]">
        <ModelTabs m={m} />

        <aside className="space-y-4">
          <div className="panel overflow-hidden">
            <p className="border-b border-line px-5 py-3.5 text-[14px] font-bold text-head">Info</p>
            {info.map(([k, v]) => (
              <div key={k} className="flex items-center justify-between gap-4 border-b border-line px-5 py-3 last:border-0">
                <span className="text-[13.5px] text-muted">{k}</span>
                <span className="inline-flex items-center gap-2 text-right text-[13.5px] font-semibold text-text">
                  {k === "Provider" ? <ProviderLogo provider={m.provider} size={20} /> : null}
                  {v === "To be confirmed" ? <span className="tbc">{v}</span> : v}
                </span>
              </div>
            ))}
          </div>
          <div className="panel overflow-hidden">
            <p className="border-b border-line px-5 py-3.5 text-[14px] font-bold text-head">Supported features</p>
            {FEATURE_LABELS.map((k) => (
              <div key={k} className="flex items-center justify-between gap-4 border-b border-line px-5 py-3 last:border-0">
                <span className="text-[13.5px] text-muted">{k}</span>
                {m.features[k] ? (
                  <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-lav">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      <path d="m5 12 5 5 9-10" />
                    </svg>
                    Supported
                  </span>
                ) : (
                  <span className="text-[13px] text-dim">Not listed</span>
                )}
              </div>
            ))}
          </div>
        </aside>
      </div>
      <p className="mt-12 border-t border-line pt-5 text-[12.5px] text-dim">{TRADEMARK_NOTE}</p>
    </div>
  )
}
