"use client"

import { useState } from "react"
import { Illus } from "@/components/ui"
import { GATPI_30, GATPI_7, GATPI_REGIONS } from "@/lib/market"

const W = 640
const H = 220
const P = 28

function path(vals: number[]) {
  const min = Math.min(...vals) - 1
  const max = Math.max(...vals) + 1
  const x = (i: number) => P + (i * (W - P * 2)) / (vals.length - 1)
  const y = (v: number) => H - P - ((v - min) / (max - min)) * (H - P * 2)
  const line = vals.map((v, i) => (i ? "L" : "M") + x(i).toFixed(1) + " " + y(v).toFixed(1)).join(" ")
  const area = line + " L" + x(vals.length - 1).toFixed(1) + " " + (H - P) + " L" + P + " " + (H - P) + " Z"
  return { line, area, min, max }
}

export function GatpiChart() {
  const [range, setRange] = useState<"7D" | "30D">("30D")
  const vals = range === "7D" ? GATPI_7 : GATPI_30
  const p = path(vals)
  const last = vals[vals.length - 1]
  const first = vals[0]
  const chg = ((last - first) / first) * 100
  return (
    <div className="card3 p-5 md:p-7">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-[13px] font-semibold text-muted">GATPI, base 100</p>
          <p className="mono mt-1 text-[34px] font-semibold text-head">{last.toFixed(2)}</p>
          <p className={`mono text-[13.5px] font-semibold ${chg >= 0 ? "text-accent" : "text-lav"}`}>
            {chg >= 0 ? "+" : ""}{chg.toFixed(2)}% over {range === "7D" ? "7 days" : "30 days"}
          </p>
        </div>
        <div className="flex flex-col items-end gap-2">
          <div className="seg" role="group" aria-label="Range">
            {(["7D", "30D"] as const).map((r) => (
              <button key={r} type="button" aria-pressed={range === r} onClick={() => setRange(r)}>{r}</button>
            ))}
          </div>
          <Illus />
        </div>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} data-draw className="chart-draw mt-4 h-auto w-full" role="img" aria-label={`Illustrative GATPI line chart, ${range}`}>
        <defs>
          <linearGradient id="gatpi-fill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#2DD4BF" stopOpacity="0.28" />
            <stop offset="1" stopColor="#D8FB89" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="gatpi-line" x1="0" x2="1">
            <stop offset="0" stopColor="#D8FB89" />
            <stop offset="1" stopColor="#2DD4BF" />
          </linearGradient>
        </defs>
        <line x1={P} x2={W - P} y1={H - P} y2={H - P} stroke="#343A42" />
        <path d={p.area} fill="url(#gatpi-fill)" className="draw-area" />
        <path d={p.line} pathLength={1} fill="none" stroke="url(#gatpi-line)" strokeWidth="2.5" strokeLinejoin="round" className="draw-line" />
        <text x={P} y={H - 8} fill="#8D969F" fontSize="11">{range === "7D" ? "7 days ago" : "30 days ago"}</text>
        <text x={W - P} y={H - 8} fill="#8D969F" fontSize="11" textAnchor="end">Today</text>
      </svg>
      <div className="mt-4 grid grid-cols-2 gap-2 md:grid-cols-4">
        {GATPI_REGIONS.map((r) => (
          <div key={r.region} className="rounded-lg border border-line bg-bg px-3 py-2.5">
            <p className="text-[12px] text-muted">{r.region}</p>
            <p className="mono text-[16px] font-semibold text-head">{r.value.toFixed(1)}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
