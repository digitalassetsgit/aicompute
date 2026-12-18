"use client"

import { useState } from "react"
import { Demo, Illus } from "@/components/ui"
import { Tween } from "@/components/motion/Tween"
import { BOOK, usd } from "@/lib/market"

export function ExchangePreview() {
  const [side, setSide] = useState<"Buy" | "Sell">("Buy")
  const [qty, setQty] = useState("1000")
  const [price, setPrice] = useState("0.59")
  const notional = (Number(qty) || 0) * (Number(price) || 0)
  const max = Math.max(...BOOK.asks.map((a) => a.qty), ...BOOK.bids.map((b) => b.qty))
  return (
    <div className="card3 grid gap-6 p-5 md:p-7 lg:grid-cols-[1fr_1fr]">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[15px] font-bold text-head">Order book, DeepSeek-V4.1-Flash compute rights</p>
          <Illus />
        </div>
        <table className="tbl mt-3">
          <thead><tr><th>Side</th><th className="num">Price per 1M</th><th className="num">Million tokens</th></tr></thead>
          <tbody>
            {BOOK.asks.map((a) => (
              <tr key={"a" + a.price}>
                <td className="font-semibold text-lav">Ask</td>
                <td className="num" style={{ background: `linear-gradient(270deg, rgba(216,251,137,0.14) ${(a.qty / max) * 100}%, transparent 0)` }}>{usd(a.price)}</td>
                <td className="num">{a.qty.toLocaleString("en-US")}</td>
              </tr>
            ))}
            {BOOK.bids.map((b) => (
              <tr key={"b" + b.price}>
                <td className="font-semibold text-accent">Bid</td>
                <td className="num" style={{ background: `linear-gradient(270deg, rgba(45,212,191,0.14) ${(b.qty / max) * 100}%, transparent 0)` }}>{usd(b.price)}</td>
                <td className="num">{b.qty.toLocaleString("en-US")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="rounded-xl border border-line bg-bg p-4 md:p-5">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[15px] font-bold text-head">Limit order preview</p>
          <span className="flex flex-wrap gap-1.5"><Illus /><Demo /></span>
        </div>
        <div className="seg mt-4" role="group" aria-label="Side">
          {(["Buy", "Sell"] as const).map((s) => <button key={s} type="button" aria-pressed={side === s} onClick={() => setSide(s)}>{s}</button>)}
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="ex-q" className="field-label">Quantity (million tokens)</label>
            <input id="ex-q" className="field mono" inputMode="numeric" value={qty} onChange={(e) => setQty(e.target.value.replace(/[^0-9.]/g, ""))} />
          </div>
          <div>
            <label htmlFor="ex-p" className="field-label">Limit price (USD per 1M)</label>
            <input id="ex-p" className="field mono" inputMode="decimal" value={price} onChange={(e) => setPrice(e.target.value.replace(/[^0-9.]/g, ""))} />
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between border-t border-line pt-4">
          <span className="text-[13.5px] text-muted">Estimated notional</span>
          <span className="mono text-[22px] font-semibold text-head"><Tween value={notional} format={(n) => usd(n)} /></span>
        </div>
        <button type="button" disabled className="btn btn-lav btn-lg mt-4 w-full">{side} in demo mode only</button>
        <p className="mt-2 text-[12.5px] text-muted">Trading is not live. Orders cannot be placed until the relevant approvals and integrations are in place.</p>
      </div>
    </div>
  )
}
