import Link from "next/link"
import { Arrow, Breadcrumb } from "@/components/ui"
import { STATUS_LABEL, type PageInfo } from "@/config/pages"

export function PageStub({ page }: { page: PageInfo }) {
  return (
    <section className="hero-light relative -mt-[130px] overflow-hidden pt-[130px]">
      <div className="wrap pb-24 pt-10 md:pt-16">
        <Breadcrumb title={page.title} />
        <span className="demo-badge mt-6">{STATUS_LABEL[page.status]}</span>
        <h1 className="h-display mt-4 max-w-[860px] text-[38px] md:text-[54px]">{page.title}</h1>
        <p className="mt-5 max-w-[640px] text-[17px] leading-relaxed text-text/85">{page.summary}.</p>
        <p className="mt-3 max-w-[640px] text-[15px] text-muted">This page is being designed for a later staging delivery. Meanwhile you can use the live previews below.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/buy" className="btn btn-accent btn-lg">Buy Tokens <Arrow /></Link>
          <Link href="/list" className="btn btn-lav btn-lg">List Your Token</Link>
          <Link href="/partners" className="btn btn-ghost btn-lg">Partner With Us</Link>
          <Link href="/book" className="btn btn-ghost btn-lg">Book a Meeting</Link>
          <Link href="/#directory" className="btn btn-ghost btn-lg">All pages</Link>
        </div>
      </div>
    </section>
  )
}
