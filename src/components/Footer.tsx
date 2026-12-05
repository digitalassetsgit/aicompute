import Link from "next/link"
import { LogoLockup } from "@/components/Logo"
import { DAC_URL, DEV_LINKS, LOGIN_URL, REGISTER_URL, RWA_URL, TOKEN_LINKS } from "@/config/site"

const COLS = [
  { title: "AI Compute Token", links: TOKEN_LINKS },
  { title: "Developer API", links: [{ label: "Overview", href: "/developers" }, ...DEV_LINKS] },
  { title: "Account", links: [{ label: "Login", href: LOGIN_URL }, { label: "Register", href: REGISTER_URL }, { label: "FAQ", href: "/#faq" }] },
  { title: "Ecosystem", links: [{ label: "DigitalAssetsCapital.Ai", href: DAC_URL }, { label: "RWA.win", href: RWA_URL }] },
]

export function Footer() {
  return (
    <footer className="border-t border-line bg-bg2">
      <div className="wrap grid gap-10 py-14 md:grid-cols-[1.4fr_repeat(4,1fr)]">
        <div>
          <LogoLockup attribution />
          <p className="mt-4 max-w-[270px] text-[13.5px] leading-relaxed text-muted">
            AI model access and compute capacity, offered through the Digital Assets Capital ecosystem.
          </p>
        </div>
        {COLS.map((c) => (
          <div key={c.title}>
            <p className="text-[13.5px] font-bold text-head">{c.title}</p>
            <ul className="mt-3 space-y-2.5">
              {c.links.map((l) => (
                <li key={l.label}>
                  {l.href.startsWith("http") ? (
                    <a href={l.href} className="text-[13.5px] text-muted hover:text-head">{l.label}</a>
                  ) : (
                    <Link href={l.href} className="text-[13.5px] text-muted hover:text-head">{l.label}</Link>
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
          <p>Terms of use and privacy policy are being prepared. Nothing on this site is an offer of securities or investment advice.</p>
        </div>
      </div>
    </footer>
  )
}
