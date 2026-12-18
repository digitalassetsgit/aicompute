import type { Metadata } from "next"
import { SupplierFlow } from "@/components/flows/SupplierFlow"
import { Breadcrumb } from "@/components/ui"

export const metadata: Metadata = { title: "List Your AI Compute Tokens" }

export default function Page() {
  return (
    <>
      <section className="hero-light relative -mt-[130px] overflow-hidden pt-[130px]">
        <div className="wrap pb-10 pt-10 md:pb-12 md:pt-14">
          <Breadcrumb title="List Your AI Compute Tokens" />
          <div className="mt-5 flex flex-wrap gap-2"><span className="demo-badge">Preview, applications are not sent yet</span><span className="illus-badge">Illustrative Example data</span></div>
          <h1 className="h-display mt-4 max-w-[900px] text-[36px] md:text-[52px]">List Your AI Compute Tokens</h1>
          <p className="mt-4 max-w-[680px] text-[16.5px] leading-relaxed text-text/85 md:text-[17.5px]">Tell us about your company, the models you serve and where you operate. Every listing goes through KYB, technical and commercial review before buyers can see it.</p>
        </div>
      </section>
      <section className="pb-24">
        <div className="wrap">
          <SupplierFlow />
        </div>
      </section>
    </>
  )
}
