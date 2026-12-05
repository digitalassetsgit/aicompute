"use client"

import { useState } from "react"
import { fmtCtx, fmtRate, RATES_LABEL, summary, type Model } from "@/lib/models"

const TABS = ["Overview", "Pricing", "API", "FAQ"] as const

export function ModelTabs({ m }: { m: Model }) {
  const [tab, setTab] = useState<(typeof TABS)[number]>("Overview")
  const exIn = 1000
  const exOut = 500
  const cost = (exIn * m.inRate + exOut * m.outRate) / 1_000_000
  return (
    <div>
      <div role="tablist" className="flex gap-1 overflow-x-auto border-b border-line">
        {TABS.map((t) => (
          <button key={t} role="tab" aria-selected={tab === t} type="button" onClick={() => setTab(t)} className={`-mb-px shrink-0 border-b-2 px-3.5 py-2.5 text-[14px] font-semibold ${tab === t ? "border-accent text-head" : "border-transparent text-muted hover:text-head"}`}>
            {t}
          </button>
        ))}
      </div>

      <div className="pt-6">
        {tab === "Overview" ? (
          <div className="space-y-5">
            <div className="panel p-5">
              <h3 className="text-[16px] font-bold text-head">About this model</h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{summary(m)} On AI Compute, usage would be billed in model tokens with separate rates for input and output. Availability and AI Compute rates are to be confirmed.</p>
            </div>
            <div className="panel p-5">
              <h3 className="text-[16px] font-bold text-head">Modalities</h3>
              <div className="mt-3 flex flex-wrap items-center gap-2 text-[13.5px] text-text">
                <span className="text-muted">Input</span>
                {m.inputs.map((x) => <span key={x} className="tag">{x}</span>)}
                <span className="ml-3 text-muted">Output</span>
                {m.outputs.map((x) => <span key={x} className="tag">{x}</span>)}
              </div>
            </div>
          </div>
        ) : null}

        {tab === "Pricing" ? (
          <div className="space-y-4">
            <div className="panel overflow-hidden">
              <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
                <div><p className="text-[15px] font-bold text-head">Reference list prices per 1M model tokens</p><p className="mt-0.5 text-[12.5px] text-muted">{RATES_LABEL}</p></div>
                
              </div>
              {[
                ["Input", fmtRate(m.inRate)],
                ["Cached input", m.cachedRate !== null ? fmtRate(m.cachedRate) : "Not listed"],
                ["Output", fmtRate(m.outRate)],
              ].map(([k, v]) => (
                <div key={k} className="flex items-center justify-between border-b border-line px-5 py-3.5 last:border-0">
                  <span className="text-[14px] text-muted">{k}</span>
                  <span className="mono text-[14px] font-semibold text-head">{v}</span>
                </div>
              ))}
            </div>
            <div className="panel p-5">
              <p className="text-[14px] font-bold text-head">Worked example</p>
              <p className="mt-1.5 text-[14px] leading-relaxed text-muted">
                A request with <span className="mono text-text">1,000</span> input tokens and <span className="mono text-text">500</span> output tokens would cost
                <span className="mono font-semibold text-lav"> ${cost.toFixed(6)}</span> at these reference list prices. AI Compute rates may differ.
              </p>
            </div>
          </div>
        ) : null}

        {tab === "API" ? (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-[14px] font-bold text-head">Example request</p>
              <span className="illus">Placeholder base URL and key</span>
            </div>
            <pre className="mono overflow-x-auto rounded-[14px] border border-line bg-bg2 p-5 text-[12.5px] leading-relaxed text-text">{`curl YOUR_API_BASE_URL/chat/completions \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "${m.slug}",
    "messages": [{ "role": "user", "content": "Hello" }]
  }'`}</pre>
            <pre className="mono overflow-x-auto rounded-[14px] border border-line bg-bg2 p-5 text-[12.5px] leading-relaxed text-muted">{`"usage": {
  "input_tokens": 9,
  "output_tokens": 12
}`}</pre>
            <p className="text-[13px] text-dim">The base URL, key format and limits will be published in the API Docs once confirmed.</p>
          </div>
        ) : null}

        {tab === "FAQ" ? (
          <div className="border-t border-line">
            {[
              ["What is a model token?", "A small piece of text the model reads or writes. Input tokens are what you send, output tokens are what the model returns."],
              [`How big is the context window?`, `${fmtCtx(m.context)} tokens. That is the most text the model can consider in one request, input and output together.`],
              ["Are these AI Compute prices?", "No. They are reference list prices from public market listings as of 1 Dec 2026. AI Compute rates are still to be confirmed."],
            ].map(([q, a]) => (
              <div key={q} className="border-b border-line py-4">
                <p className="text-[15px] font-semibold text-head">{q}</p>
                <p className="mt-1.5 text-[14px] leading-relaxed text-muted">{a}</p>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  )
}
