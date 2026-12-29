import type { Metadata } from "next"
import Link from "next/link"
import { Arrow, Breadcrumb } from "@/components/ui"
import { EXCHANGE_COVERS, EXCHANGE_PILLARS, GATPI_INDICES } from "@/lib/exchange"

export const metadata: Metadata = { title: "About AIToken" }

const NETWORK = [
  ["AI model providers", "DeepSeek, Qwen, Kimi, GLM and other eligible model families."],
  ["GPU compute providers", "GPU operators and AI factories offering reserved capacity."],
  ["Global data centers", "Regional capacity across Asia Pacific, North America, Europe and the Middle East."],
  ["Partners and distributors", "White label partners, resellers, regional distributors and OEM partners."],
]

export default function Page() {
  return (
    <>
      <section className="hero-light relative -mt-[130px] overflow-hidden pt-[130px]">
        <div className="wrap pb-10 pt-10 md:pb-12 md:pt-14">
          <Breadcrumb title="About AIToken" />
          <h1 className="h-display mt-4 max-w-[920px] text-[36px] md:text-[52px]">The world&apos;s first AI Compute Token Exchange</h1>
          <p className="mt-4 max-w-[720px] text-[16.5px] leading-relaxed text-text/85 md:text-[17.5px]">
            AIToken.RWA.win is a global exchange for AI compute tokens, GPU infrastructure, AI models and tokenized compute rights. It is not only an AI API marketplace, a GPU rental website or an AI model directory. It is one platform for the whole AI compute token ecosystem.
          </p>
          <p className="mt-3 text-[15px] font-semibold text-lav">One Global Exchange. All AI Compute Tokens.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/markets" className="btn btn-accent btn-lg">Explore all tokens <Arrow /></Link>
            <Link href="/book" className="btn btn-ghost btn-lg">Book a Meeting</Link>
          </div>
        </div>
      </section>

      <section className="sec border-t border-line py-16 md:py-20">
        <div className="wrap">
          <p className="label3">What the exchange covers</p>
          <h2 className="h-section mt-2 text-[28px] md:text-[38px]">One destination for the AI compute token ecosystem</h2>
          <div className="mt-8 grid gap-2 sm:grid-cols-2 lg:grid-cols-3" data-stagger>
            {EXCHANGE_COVERS.map((c) => (
              <div key={c} className="rounded-xl border border-line bg-surface px-4 py-3.5 text-[14.5px] font-semibold text-head">{c}</div>
            ))}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="sec sec-lav border-t border-line py-16 md:py-20">
        <div className="wrap">
          <p className="label3">How it works</p>
          <h2 className="h-section mt-2 text-[28px] md:text-[38px]">Buy. List. Trade. Partner. Distribute. Settle.</h2>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3" data-stagger>
            {EXCHANGE_PILLARS.map(([t, b]) => (
              <div key={t} className="card3 p-5">
                <p className="text-[17px] font-semibold text-head">{t}</p>
                <p className="mt-1.5 text-[14px] leading-relaxed text-muted">{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="network" className="sec border-t border-line py-16 md:py-20">
        <div className="wrap grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="label3">Global network</p>
            <h2 className="h-section mt-2 text-[28px] md:text-[36px]">Built to connect every market</h2>
            <p className="mt-3 text-[15px] text-muted">Price comparison across China, India, USA, Canada, Europe and other major markets.</p>
          </div>
          <div>
            <ul className="check-list">
              {NETWORK.map(([t, b]) => (
                <li key={t}>
                  <span>
                    <span className="block text-[16px] font-semibold text-head">{t}</span>
                    <span className="mt-0.5 block text-[14.5px] text-muted">{b}</span>
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-6 card3 p-5">
              <p className="text-[14px] font-bold text-head">GATPI indices <span className="ml-2 illus-badge">Illustrative Example</span></p>
              <div className="mt-3 grid grid-cols-2 gap-2 md:grid-cols-5">
                {GATPI_INDICES.map((g) => (
                  <div key={g.name} className="rounded-lg border border-line bg-bg px-3 py-2.5">
                    <p className="text-[12px] text-muted">{g.name}</p>
                    <p className="mono text-[16px] font-semibold text-head">{g.value.toFixed(1)}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec sec-teal border-t border-line py-16 md:py-20">
        <div className="wrap flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="label3">Digital Assets Capital LLC</p>
            <h2 className="h-section mt-2 max-w-[640px] text-[26px] md:text-[34px]">Talk to the team about buying, listing or partnering</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/book" className="btn btn-accent btn-lg">Book a Meeting <Arrow /></Link>
            <Link href="/compliance" className="btn btn-ghost btn-lg">Compliance &amp; Trust</Link>
            <Link href="/contact" className="btn btn-ghost btn-lg">Contact Us</Link>
          </div>
        </div>
      </section>
    </>
  )
}
