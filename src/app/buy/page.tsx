import type { Metadata } from "next"
import Link from "next/link"
import { BuyFlow } from "@/components/flows/BuyFlow"
import { Breadcrumb } from "@/components/ui"

export const metadata: Metadata = { title: "Buy Tokens" }

export default function Page() {
  return (
    <>
      <section className="hero-light relative -mt-[130px] overflow-hidden pt-[130px]">
        <div className="wrap pb-10 pt-10 md:pb-12 md:pt-14">
          <Breadcrumb title="Buy Tokens" />
          <div className="mt-5 flex flex-wrap gap-2"><span className="demo-badge">Demo mode, payments are not live</span><span className="illus-badge">Quote on request</span></div>
          <h1 className="h-display mt-4 max-w-[900px] text-[36px] md:text-[52px]">Buy Tokens</h1>
          <p className="mt-4 max-w-[700px] text-[16.5px] leading-relaxed text-text/85 md:text-[17.5px]">Explore eligible AI compute tokens and purchase compute through one global marketplace. Choose the chat, image, video or speech models you need, enter your expected monthly usage and send a quote request. The team replies with pricing for your usage.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/markets" className="btn btn-ghost">Browse all tokens</Link>
            <Link href="/markets#compare" className="btn btn-ghost">Compare token prices</Link>
          </div>
        </div>
      </section>
      <section className="pb-24">
        <div className="wrap">
          <BuyFlow />
        </div>
      </section>
    </>
  )
}
