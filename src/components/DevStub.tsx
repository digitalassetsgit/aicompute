import Link from "next/link"

export function DevStub({ title, body, children }: { title: string; body: string; children?: React.ReactNode }) {
  return (
    <>
      <section className="hero-tint border-b border-line">
        <div className="wrap py-20 md:py-28">
          <p className="eyebrow">Developer API</p>
          <h1 className="mt-4 text-[40px] font-extrabold leading-[1.05] tracking-[-0.03em] text-head md:text-[56px]">{title}</h1>
          <p className="mt-5 max-w-[680px] text-[18px] leading-relaxed text-muted">{body}</p>
          <p className="mt-6"><span className="tbc">Preview, API access is not live yet</span></p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/developers/models" className="btn btn-line">Model Catalog</Link>
            <Link href="/developers/docs" className="btn btn-line">API Docs</Link>
            <Link href="/developers/dashboard" className="btn btn-line">Usage Dashboard</Link>
            <Link href="/" className="btn btn-accent">Back to home</Link>
          </div>
        </div>
      </section>
      {children ? <section className="py-14 md:py-20"><div className="wrap">{children}</div></section> : null}
    </>
  )
}

export function DevCard({ title, badge, children }: { title: string; badge?: string; children: React.ReactNode }) {
  return (
    <div className="card3 p-5 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-[19px] font-semibold text-head">{title}</h2>
        {badge ? <span className="demo-badge">{badge}</span> : null}
      </div>
      <div className="mt-2.5 text-[14.5px] leading-relaxed text-muted">{children}</div>
    </div>
  )
}
