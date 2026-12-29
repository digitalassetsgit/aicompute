import type { Metadata } from "next"
import Link from "next/link"
import { PartnerForm } from "@/components/flows/PartnerForm"
import { Arrow, Breadcrumb } from "@/components/ui"
import { PARTNER_PROGRAMS, PARTNER_TYPES } from "@/lib/exchange"

export const metadata: Metadata = { title: "Partner With Us" }

const BENEFITS: [string, string][] = [
  ["One global exchange", "Reach buyers, enterprises, institutions and distributors through one platform."],
  ["Listing and issuance support", "Work with the team on token structure, rights, KYB and listing approval."],
  ["Distribution infrastructure", "White label marketplaces, unified API access, routing, metering and billing."],
  ["Named partner contact", "A direct contact for commercial terms, onboarding and reporting."],
]

export default function Page() {
  return (
    <>
      <section className="hero-light relative -mt-[130px] overflow-hidden pt-[130px]">
        <div className="wrap pb-10 pt-10 md:pb-12 md:pt-14">
          <Breadcrumb title="Partner With Us" />
          <div className="mt-5 flex flex-wrap gap-2"><span className="demo-badge">Preview, applications are not sent yet</span></div>
          <h1 className="h-display mt-4 max-w-[900px] text-[36px] md:text-[52px]">Partner With Us</h1>
          <p className="mt-4 max-w-[720px] text-[16.5px] leading-relaxed text-text/85 md:text-[17.5px]">
            Become a global supplier, distributor, reseller or strategic partner. Join the AIToken.RWA.win global partner program and help bring AI compute tokens, GPU infrastructure and AI models into one exchange.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#apply" className="btn btn-accent btn-lg">Apply to partner <Arrow /></a>
            <Link href="/book" className="btn btn-ghost btn-lg">Book a Meeting</Link>
          </div>
          <div className="mt-7 flex flex-wrap gap-1.5">{PARTNER_TYPES.map((p) => <span key={p} className="tag">{p}</span>)}</div>
        </div>
      </section>

      <section id="programs" className="sec border-t border-line py-16 md:py-20">
        <div className="wrap">
          <p className="label3">Partner programs</p>
          <h2 className="h-section mt-2 text-[28px] md:text-[38px]">Six ways to partner with the exchange</h2>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3" data-stagger>
            {PARTNER_PROGRAMS.map((p) => (
              <div key={p.id} id={p.id} className="card3 scroll-mt-28 p-5">
                <p className="text-[17px] font-semibold text-head">{p.title}</p>
                <p className="mt-1.5 text-[14px] leading-relaxed text-muted">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec sec-lav border-t border-line py-16 md:py-20">
        <div className="wrap grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="label3">Partner benefits</p>
            <h2 className="h-section mt-2 text-[28px] md:text-[36px]">What partners get</h2>
          </div>
          <ul className="check-list">
            {BENEFITS.map(([t, b]) => (
              <li key={t}>
                <span>
                  <span className="block text-[16px] font-semibold text-head">{t}</span>
                  <span className="mt-0.5 block text-[14.5px] text-muted">{b}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec border-t border-line py-16 md:py-20">
        <div className="wrap max-w-[860px]">
          <PartnerForm />
        </div>
      </section>
    </>
  )
}
