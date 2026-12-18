"use client"

import Link from "next/link"
import { useState } from "react"
import { LOGIN_URL, WAITLIST_HREF } from "@/config/site"

const Tbc = () => <span className="tbc">To be confirmed</span>

/* Checkout UI shell for when sales open. No prices, fees or payments are wired.
   TODO(checkout): connect pricing, sign in return, checks, payment provider and order history once Mike confirms the product details. */
export function CheckoutShell() {
  const [qty, setQty] = useState(1)
  const change = (d: number) => setQty((q) => Math.max(1, Math.min(999999, q + d)))

  const steps: { id: string; title: string; body: React.ReactNode }[] = [
    {
      id: "review",
      title: "Review the Token",
      body: (
        <dl className="mt-4 space-y-2">
          {[["What one Token provides", <Tbc key="a" />], ["Services it can be used for", <Tbc key="b" />], ["Restrictions", <Tbc key="c" />], ["Validity period", <Tbc key="d" />]].map(([k, v]) => (
            <div key={k as string} className="card3-in flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 px-4 py-3">
              <dt className="text-[13.5px] text-muted">{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      ),
    },
    {
      id: "quantity",
      title: "Select a quantity",
      body: (
        <div className="mt-4 flex flex-wrap items-center gap-4">
          <div className="inline-flex items-center rounded-xl border border-line2 bg-bg">
            <button type="button" className="h-11 w-11 text-[20px] text-text hover:text-head" onClick={() => change(-1)} aria-label="Decrease quantity">
              <span aria-hidden>&minus;</span>
            </button>
            <label htmlFor="co-qty" className="sr-only">Quantity</label>
            <input
              id="co-qty"
              type="number"
              min={1}
              inputMode="numeric"
              value={qty}
              onChange={(e) => setQty(Math.max(1, Math.min(999999, Number(e.target.value) || 1)))}
              className="mono h-11 w-24 border-x border-line2 bg-transparent text-center text-[16px] text-head [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
            />
            <button type="button" className="h-11 w-11 text-[20px] text-text hover:text-head" onClick={() => change(1)} aria-label="Increase quantity">
              <span aria-hidden>+</span>
            </button>
          </div>
          <p className="text-[13.5px] text-muted">Minimum purchase <Tbc /></p>
        </div>
      ),
    },
    {
      id: "signin",
      title: "Sign in and complete checks",
      body: (
        <div className="mt-4 space-y-3 text-[14.5px] leading-relaxed text-muted">
          <p>You will sign in or create an account, then complete any checks that apply. Your selected quantity is kept and you return here afterwards.</p>
          <div className="flex flex-wrap items-center gap-3">
            <a href={LOGIN_URL} className="btn btn-line">Sign in</a>
            <span className="text-[13px]">Required checks <Tbc /></span>
          </div>
        </div>
      ),
    },
    {
      id: "payment",
      title: "Complete payment",
      body: (
        <div className="mt-4 flex flex-wrap items-center gap-3 text-[14.5px] text-muted">
          <span>Payment methods for launch</span>
          <Tbc />
        </div>
      ),
    },
    {
      id: "order",
      title: "View your order and Tokens",
      body: (
        <p className="mt-4 text-[14.5px] leading-relaxed text-muted">
          Your account will show order history, delivery status and how to access and use your Tokens. Delivery timing <Tbc />
        </p>
      ),
    },
  ]

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1.35fr_1fr] lg:gap-10">
      <ol className="card3 list-none px-5 md:px-7">
        {steps.map((s, i) => (
          <li key={s.id} className={`step-line flex-col ${i === 0 ? "border-t-0" : ""}`} aria-labelledby={`co-${s.id}`}>
            <h2 id={`co-${s.id}`} className="text-[18px] font-semibold text-head">{s.title}</h2>
            {s.body}
          </li>
        ))}
      </ol>

      <aside className="card3 p-5 md:p-6 lg:sticky lg:top-28" aria-label="Order summary">
        <div className="flex items-center justify-between gap-3">
          <p className="text-[16px] font-semibold text-head">Order summary</p>
          <span className="illus">Illustrative Example</span>
        </div>
        <dl className="mt-4 space-y-2">
          <div className="card3-in flex items-center justify-between gap-4 px-4 py-3">
            <dt className="text-[13.5px] text-muted">AI Compute Token quantity</dt>
            <dd className="mono text-[14px] font-semibold text-head">{qty.toLocaleString("en-US")}</dd>
          </div>
          {["Unit price", "Minimum purchase", "Fees", "Validity period"].map((k) => (
            <div key={k} className="card3-in flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 px-4 py-3">
              <dt className="text-[13.5px] text-muted">{k}</dt>
              <dd><Tbc /></dd>
            </div>
          ))}
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 border-t border-line px-1 pt-4">
            <dt className="text-[15px] font-semibold text-head">Total</dt>
            <dd><Tbc /></dd>
          </div>
        </dl>
        <button type="button" className="btn btn-accent btn-lg mt-5 w-full" disabled aria-disabled="true">
          Buy AI Compute Token
        </button>
        <p className="mt-3 text-center text-[12.5px] text-dim">Checkout opens when sales open. No payments are taken on this site.</p>
        <Link href={WAITLIST_HREF} className="btn btn-ghost mt-4 w-full">Join the Token Waitlist</Link>
      </aside>
    </div>
  )
}
