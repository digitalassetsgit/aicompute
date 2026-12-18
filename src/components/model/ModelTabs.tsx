"use client"

import Link from "next/link"
import { useState } from "react"
import { QUOTE_LABEL, SUPPLY_PARTNER, fmtCtx, summary, type Model } from "@/lib/models"

const TABS = ["Overview", "Pricing", "API", "FAQ"] as const

export function ModelTabs({ m }: { m: Model }) {
  const [tab, setTab] = useState<(typeof TABS)[number]>("Overview")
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
              <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{summary(m)} This model is available through {SUPPLY_PARTNER}. Pricing is provided by quote.</p>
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
            <div className="panel p-5">
              <p className="text-[15px] font-bold text-head">{QUOTE_LABEL}</p>
              <p className="mt-1.5 text-[14px] leading-relaxed text-muted">
                Prices are not listed on this preview. Tell us your expected monthly usage and the team will reply with a quote for {m.name}.
              </p>
              <Link href="/buy" className="btn btn-accent mt-4">Request a quote</Link>
            </div>
          </div>
        ) : null}

        {tab === "API" ? (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-[14px] font-bold text-head">Example request</p>
              <span className="illus">Placeholder base URL and key</span>
            </div>
            {m.modality === "Chat" ? (
              <pre className="mono overflow-x-auto rounded-[14px] border border-line bg-bg2 p-5 text-[12.5px] leading-relaxed text-text">{`curl YOUR_API_BASE_URL/chat/completions \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "${m.slug}",
    "messages": [{ "role": "user", "content": "Hello" }]
  }'`}</pre>
            ) : (
              <p className="rounded-[14px] border border-line bg-bg2 p-5 text-[13.5px] leading-relaxed text-muted">
                {m.modality} models use their own endpoint. Request examples will be published in the API Docs once confirmed.
              </p>
            )}
            {m.modality === "Chat" ? (
              <pre className="mono overflow-x-auto rounded-[14px] border border-line bg-bg2 p-5 text-[12.5px] leading-relaxed text-muted">{`"usage": {
  "input_tokens": 9,
  "output_tokens": 12
}`}</pre>
            ) : null}
            <p className="text-[13px] text-dim">The API follows the OpenAI request format for chat models. The base URL, key format and limits will be published in the API Docs once confirmed.</p>
          </div>
        ) : null}

        {tab === "FAQ" ? (
          <div className="border-t border-line">
            {[
              ["What is a model token?", "A small piece of text the model reads or writes. Input tokens are what you send, output tokens are what the model returns."],
              ...(m.modality === "Chat" && m.context ? [["How big is the context window?", `${fmtCtx(m.context)} tokens. That is the most text the model can consider in one request, input and output together.`]] : []),
              ["How is this model priced?", "Pricing is quote on request. Send your expected monthly usage through Buy AI Compute Tokens and the team will reply with a quote."],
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
