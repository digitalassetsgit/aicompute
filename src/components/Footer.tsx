import Link from "next/link"
import { LogoLockup } from "@/components/Logo"
import { EnvLink } from "@/components/ui"
import { CHAIN_URL, DAC_URL, DIPAY_URL, LOGIN_URL, REGISTER_URL, RWAUSD_URL, RWA_URL, type NavLink } from "@/config/site"

const COLS: { title: string; links: NavLink[] }[] = [
  { title: "Buy", links: [{ label: "Buy AI Compute Tokens", href: "/buy" }, { label: "Models", href: "/developers/models" }, { label: "Wholesale RFQ", href: "/wholesale" }, { label: "GPU Marketplace", href: "/gpu" }] },
  { title: "Supply and partner", links: [{ label: "List Your AI Compute Tokens", href: "/list" }, { label: "Suppliers", href: "/suppliers" }, { label: "Partner With Us", href: "/partners" }, { label: "White Label", href: "/white-label" }] },
  { title: "Platform", links: [{ label: "Market Data and GATPI", href: "/market-data" }, { label: "Developer API", href: "/developers" }, { label: "Settlement", href: "/settlement" }, { label: "Compliance", href: "/compliance" }, { label: "All pages", href: "/#directory" }] },
  { title: "Ecosystem", links: [{ label: "RWA.win", href: RWA_URL }, { label: "DigitalAssetsCapital.Ai", href: DAC_URL }, { label: "DiPay.Ai", href: DIPAY_URL }, { label: "RWAUSD.Ai (Planned)", href: RWAUSD_URL }, { label: "Chain.RWA.win", href: CHAIN_URL }] },
]

export function Footer() {
  return (
    <footer className="border-t border-line bg-bg2">
      <div className="wrap grid gap-10 py-14 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-[1.4fr_repeat(4,1fr)]">
        <div>
          <LogoLockup attribution />
          <p className="mt-4 max-w-[270px] text-[13.5px] leading-relaxed text-muted">AIToken.RWA.win, the global marketplace for AI Compute Tokens, part of the Digital Assets Capital ecosystem.</p>
          <div className="mt-5 flex gap-2">
            <EnvLink href={LOGIN_URL} className="btn btn-line">Login</EnvLink>
            <EnvLink href={REGISTER_URL} className="btn btn-lav">Register</EnvLink>
          </div>
        </div>
        {COLS.map((c) => (
          <div key={c.title}>
            <p className="text-[13.5px] font-bold text-head">{c.title}</p>
            <ul className="mt-3 space-y-2.5">
              {c.links.map((l) => (
                <li key={l.label}>
                  {l.href.startsWith("http") ? (
                    <a href={l.href} className="text-[13.5px] text-muted hover:text-accent-h">{l.label}</a>
                  ) : (
                    <Link href={l.href} className="text-[13.5px] text-muted hover:text-accent-h">{l.label}</Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-line">
        <div className="wrap flex flex-col gap-2 py-5 text-[12.5px] text-dim md:flex-row md:items-center md:justify-between">
          <p>Powered by Digital Assets Capital LLC</p>
          <p>Sample suppliers, GPU details and index values are an Illustrative Example. Model pricing is quote on request. Trading, payments and transfers are in demo mode. Nothing here is an offer of securities or investment advice.</p>
        </div>
      </div>
    </footer>
  )
}
