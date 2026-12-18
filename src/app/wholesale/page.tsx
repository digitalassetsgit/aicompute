import type { Metadata } from "next"
import { WholesaleFlow } from "@/components/flows/WholesaleFlow"
import { Breadcrumb } from "@/components/ui"

export const metadata: Metadata = { title: "Wholesale AI Compute Token Procurement" }

export default function Page() {
  return (
    <>
      <section className="hero-light relative -mt-[130px] overflow-hidden pt-[130px]">
        <div className="wrap pb-10 pt-10 md:pb-12 md:pt-14">
          <Breadcrumb title="Wholesale AI Compute Token Procurement" />
          <div className="mt-5 flex flex-wrap gap-2"><span className="demo-badge">Preview, RFQs are not sent yet</span><span className="illus-badge">Illustrative Example data</span></div>
          <h1 className="h-display mt-4 max-w-[900px] text-[36px] md:text-[52px]">Wholesale AI Compute Token procurement</h1>
          <p className="mt-4 max-w-[680px] text-[16.5px] leading-relaxed text-text/85 md:text-[17.5px]">For teams buying at volume. Share your target models, peak tokens per minute, deployment regions and projected monthly spend, and we prepare model specific pricing.</p>
        </div>
      </section>
      <section className="pb-24">
        <div className="wrap">
          <WholesaleFlow />
        </div>
      </section>
    </>
  )
}
