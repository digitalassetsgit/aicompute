import type { Metadata } from "next"
import { BuyFlow } from "@/components/flows/BuyFlow"
import { Breadcrumb } from "@/components/ui"

export const metadata: Metadata = { title: "Buy AI Compute Tokens" }

export default function Page() {
  return (
    <>
      <section className="hero-light relative -mt-[130px] overflow-hidden pt-[130px]">
        <div className="wrap pb-10 pt-10 md:pb-12 md:pt-14">
          <Breadcrumb title="Buy AI Compute Tokens" />
          <div className="mt-5 flex flex-wrap gap-2"><span className="demo-badge">Demo mode, payments are not live</span><span className="illus-badge">Quote on request</span></div>
          <h1 className="h-display mt-4 max-w-[900px] text-[36px] md:text-[52px]">Buy AI Compute Tokens</h1>
          <p className="mt-4 max-w-[680px] text-[16.5px] leading-relaxed text-text/85 md:text-[17.5px]">Choose the chat, image, video or speech models you need, enter your expected monthly usage and send a quote request. The team replies with pricing for your usage.</p>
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
