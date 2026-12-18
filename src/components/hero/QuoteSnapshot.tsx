"use client"

import { useEffect, useRef, useState } from "react"
import { Illus } from "@/components/ui"
import { GATPI_7 } from "@/lib/market"
import { CORE_MODELS, QUOTE_LABEL, fmtCtx } from "@/lib/models"

const ROWS = ["deepseek-v4-1-flash", "qwen3-8-27b", "kimi-k3-1-pro", "glm-5-3-flash"].map((s) => CORE_MODELS.find((m) => m.slug === s)).filter((m) => Boolean(m)) as typeof CORE_MODELS

function Spark({ run }: { run: boolean }) {
  const w = 120
  const h = 34
  const min = Math.min(...GATPI_7) - 0.5
  const max = Math.max(...GATPI_7) + 0.5
  const d = GATPI_7.map((v, i) => (i ? "L" : "M") + ((i * w) / (GATPI_7.length - 1)).toFixed(1) + " " + (h - ((v - min) / (max - min)) * h).toFixed(1)).join(" ")
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width={w} height={h} aria-hidden className="overflow-visible">
      <path d={d} pathLength={1} fill="none" stroke="#2DD4BF" strokeWidth="2" strokeLinejoin="round" className={`draw ${run ? "drawn" : ""}`} style={{ transitionDelay: "700ms" }} />
    </svg>
  )
}

/* Featured model panel beside the model list. Plays once when it scrolls into view. No prices are shown. */
export function QuoteSnapshot() {
  const ref = useRef<HTMLDivElement>(null)
  const [run, setRun] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || !("IntersectionObserver" in window)) {
      setRun(true)
      return
    }
    const io = new IntersectionObserver((es) => {
      if (es.some((e) => e.isIntersecting)) {
        setRun(true)
        io.disconnect()
      }
    }, { threshold: 0.2 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <div ref={ref} className={`quote-card snap ${run ? "in" : ""}`} aria-label="Featured models, quote on request">
      <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3">
        <p className="text-[13.5px] font-bold text-head">Featured models</p>
        <span className="illus-badge">{QUOTE_LABEL}</span>
      </div>
      <table className="w-full text-[12.5px]">
        <thead>
          <tr className="text-[10.5px] font-bold uppercase tracking-[0.05em] text-muted">
            <th className="px-4 py-2 text-left font-bold">Model</th>
            <th className="px-2 py-2 text-right font-bold">Context</th>
            <th className="px-4 py-2 text-right font-bold">Pricing</th>
          </tr>
        </thead>
        <tbody>
          {ROWS.map((m, i) => (
            <tr key={m.slug} className={`qrow ${run ? "in" : ""}`} style={{ transitionDelay: `${200 + i * 120}ms` }}>
              <td className="px-4 py-2 text-left">
                <span className="block font-semibold text-head">{m.name}</span>
                <span className="block text-[11.5px] text-muted">{m.provider}</span>
              </td>
              <td className="mono px-2 py-2 text-right text-text">{fmtCtx(m.context)}</td>
              <td className="px-4 py-2 text-right font-semibold text-accent">{QUOTE_LABEL}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="flex items-center justify-between gap-3 border-t border-line px-4 py-2.5">
        <div>
          <p className="text-[11px] text-muted">GATPI, 7 days</p>
          <p className="mt-0.5"><Illus /></p>
        </div>
        <Spark run={run} />
      </div>
    </div>
  )
}
