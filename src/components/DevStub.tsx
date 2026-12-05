import Link from "next/link"

export function DevStub({ title, body }: { title: string; body: string }) {
  return (
    <section className="hero-tint border-b border-line">
      <div className="wrap py-20 md:py-28">
        <p className="eyebrow">Developer API</p>
        <h1 className="mt-4 text-[40px] font-extrabold leading-[1.05] tracking-[-0.03em] text-head md:text-[56px]">{title}</h1>
        <p className="mt-5 max-w-[620px] text-[18px] leading-relaxed text-muted">{body}</p>
        <p className="mt-6"><span className="tbc">Page planned, not built yet</span></p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/developers/models" className="btn btn-line">Model Catalog</Link>
          <Link href="/developers/docs" className="btn btn-line">API Docs</Link>
          <Link href="/developers/dashboard" className="btn btn-line">Usage Dashboard</Link>
          <Link href="/" className="btn btn-accent">Back to home</Link>
        </div>
      </div>
    </section>
  )
}
