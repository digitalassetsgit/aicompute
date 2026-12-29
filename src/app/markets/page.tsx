import type { Metadata } from "next"
import { TokenMarketplace } from "@/components/market/TokenMarketplace"
import { Arrow, Breadcrumb } from "@/components/ui"

export const metadata: Metadata = { title: "Explore All Tokens" }

export default function Page() {
  return (
    <>
      <section className="hero-light relative -mt-[130px] overflow-hidden pt-[130px]">
        <div className="wrap pb-10 pt-10 md:pb-12 md:pt-14">
          <Breadcrumb title="Explore All Tokens" />
          <div className="mt-5 flex flex-wrap gap-2"><span className="illus-badge">Illustrative Example listings</span><span className="demo-badge">Quote on request</span></div>
          <h1 className="h-display mt-4 max-w-[900px] text-[36px] md:text-[52px]">Explore All Tokens</h1>
          <p className="mt-4 max-w-[720px] text-[16.5px] leading-relaxed text-text/85 md:text-[17.5px]">
            The AI Compute Token marketplace. Explore listed tokens, filter by model, GPU type, provider and region, compare token prices and review rights, validity and redemption terms.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#tokens" className="btn btn-accent btn-lg">Browse all tokens <Arrow /></a>
            <a href="#details" className="btn btn-ghost btn-lg">Token details</a>
          </div>
        </div>
      </section>
      <section className="border-t border-line py-16 md:py-20">
        <div className="wrap"><TokenMarketplace /></div>
      </section>
    </>
  )
}
