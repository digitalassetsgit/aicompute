"use client"

import Link from "next/link"
import { useState } from "react"
import { Arrow, Illus } from "@/components/ui"
import { TOKEN_CATEGORIES, TOKEN_LISTINGS, type TokenCategory, type TokenListing } from "@/lib/exchange"

function StatusBadge({ status }: { status: TokenListing["status"] }) {
  const cls = status === "Indicative listing" ? "state-badge" : status === "In review" ? "illus-badge" : "demo-badge"
  return <span className={cls}>{status}</span>
}

function Fields({ t }: { t: TokenListing }) {
  const rows: [string, string][] = [
    ["Token Name", t.name],
    ["Token Symbol", t.symbol],
    ["Issuer", t.issuer],
    ["Underlying Compute Provider", t.provider],
    ["Country / Region", t.region],
    ["AI Model or GPU Category", t.category],
    ["Compute Capacity", t.compute],
    ["Token Supply", t.supply],
    ["Available Supply", t.available],
    ["Price", t.price],
    ["Pricing Unit", t.unit],
    ["Contractual Rights", t.rights],
    ["Validity / Expiry", t.validity],
    ["Redemption Terms", t.redemption],
    ["Settlement Options", t.settlement],
    ["Listing Status", t.status],
  ]
  return (
    <dl className="mt-4 grid gap-x-6 gap-y-2.5 text-[13.5px] sm:grid-cols-2">
      {rows.map(([k, v]) => (
        <div key={k} className="border-t border-line pt-2.5">
          <dt className="text-[12px] font-semibold uppercase tracking-[0.04em] text-dim">{k}</dt>
          <dd className="mt-0.5 text-head">{v}</dd>
        </div>
      ))}
    </dl>
  )
}

function Card({ t }: { t: TokenListing }) {
  return (
    <article className="card3 p-5 md:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-[18px] font-semibold text-head">{t.name}</p>
          <p className="mt-0.5 text-[13.5px] text-muted">{t.symbol} · {t.region} · {t.category}</p>
        </div>
        <StatusBadge status={t.status} />
      </div>
      <div className="mt-4 grid gap-2 text-[14px] sm:grid-cols-3">
        <div className="rounded-lg border border-line bg-bg px-3 py-2.5"><p className="text-[12px] text-muted">Underlying compute</p><p className="mt-0.5 text-head">{t.compute}</p></div>
        <div className="rounded-lg border border-line bg-bg px-3 py-2.5"><p className="text-[12px] text-muted">Price</p><p className="mt-0.5 text-accent">{t.price}</p></div>
        <div className="rounded-lg border border-line bg-bg px-3 py-2.5"><p className="text-[12px] text-muted">Pricing unit</p><p className="mt-0.5 text-head">{t.unit}</p></div>
      </div>
      <details className="faq3 mt-4 border-t border-line pt-3">
        <summary className="flex items-center justify-between gap-3 py-1 text-[14px] font-bold text-accent hover:text-accent-h">
          View token details
          <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden className="shrink-0"><path d="M2 8h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /><path className="plus-v transition-transform" d="M8 2v12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
        </summary>
        <Fields t={t} />
      </details>
      <div className="mt-4 flex flex-wrap gap-3">
        <Link href="/buy" className="btn btn-accent">Request a quote <Arrow /></Link>
        <Link href="/book" className="btn btn-line">Book a Meeting</Link>
      </div>
    </article>
  )
}

/* Token marketplace: filter by category, featured tokens, compare table and full listing details.
   Every listing is an Illustrative Example. Tokens represent compute usage rights, not securities. */
export function TokenMarketplace() {
  const [cat, setCat] = useState<TokenCategory | "All">("All")
  const rows = cat === "All" ? TOKEN_LISTINGS : TOKEN_LISTINGS.filter((t) => t.category === cat)
  const featured = TOKEN_LISTINGS.filter((t) => t.featured)
  return (
    <div>
      <div id="featured" className="scroll-mt-28">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="label3">Featured tokens</p>
            <h2 className="h-section mt-2 text-[26px] md:text-[34px]">Highlighted listings</h2>
          </div>
          <Illus />
        </div>
        <div className="mt-5 grid gap-4 lg:grid-cols-2" data-stagger>
          {featured.map((t) => <Card key={t.id} t={t} />)}
        </div>
      </div>

      <div id="tokens" className="mt-16 scroll-mt-28">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="label3">Explore all tokens</p>
            <h2 className="h-section mt-2 text-[26px] md:text-[34px]">AI Compute Token listings</h2>
            <p className="mt-3 max-w-[680px] text-[15.5px] text-muted">
              Filter by category. Each listing shows the token name, symbol, issuer, underlying compute, supply, price, rights, validity, redemption, settlement and status. These listings are an Illustrative Example and are not offers.
            </p>
          </div>
          <div className="seg" role="group" aria-label="Token category">
            {(["All", ...TOKEN_CATEGORIES] as const).map((c) => (
              <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>
            ))}
          </div>
        </div>
        <div className="mt-6 grid gap-4 lg:grid-cols-2" data-stagger>
          {rows.map((t) => <Card key={t.id} t={t} />)}
        </div>
      </div>

      <div id="compare" className="mt-16 scroll-mt-28">
        <p className="label3">Compare token prices</p>
        <h2 className="h-section mt-2 text-[26px] md:text-[34px]">Side by side by category and region</h2>
        <div className="card3 mt-5 overflow-x-auto p-2 md:p-4">
          <table className="tbl">
            <thead>
              <tr><th>Token</th><th>Symbol</th><th>Category</th><th>Region</th><th>Pricing unit</th><th>Price</th><th>Status</th></tr>
            </thead>
            <tbody>
              {rows.map((t) => (
                <tr key={t.id}>
                  <td className="font-semibold text-head">{t.name}</td>
                  <td className="mono">{t.symbol}</td>
                  <td>{t.category}</td>
                  <td>{t.region}</td>
                  <td>{t.unit}</td>
                  <td className="font-semibold text-accent">{t.price}</td>
                  <td><StatusBadge status={t.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div id="details" className="mt-16 scroll-mt-28">
        <p className="label3">Token details</p>
        <h2 className="h-section mt-2 text-[26px] md:text-[34px]">Rights, terms and how tokens differ</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <div className="card3 p-5 md:p-6">
            <p className="text-[16px] font-semibold text-head">Compute usage rights</p>
            <p className="mt-2 text-[14.5px] leading-relaxed text-muted">
              A listed token on this exchange represents a contractual right to use a defined amount of AI compute, such as model inference, GPU hours or a wholesale allocation, under the terms shown on its listing.
            </p>
          </div>
          <div className="card3 p-5 md:p-6">
            <p className="text-[16px] font-semibold text-head">Not a financial instrument</p>
            <p className="mt-2 text-[14.5px] leading-relaxed text-muted">
              Tokens on this exchange are kept separate from other digital assets and financial instruments. Listings state their rights, validity, redemption terms and restrictions. Nothing here is an offer of securities or investment advice.
            </p>
          </div>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/list" className="btn btn-lav btn-lg">List Your Token</Link>
          <Link href="/buy" className="btn btn-ghost btn-lg">Buy Tokens <Arrow /></Link>
        </div>
      </div>
    </div>
  )
}
