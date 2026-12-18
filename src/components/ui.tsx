import Link from "next/link"
import type { ReactNode } from "react"
import { ILLUSTRATIVE } from "@/lib/market"

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

export function Illus({ children = ILLUSTRATIVE }: { children?: ReactNode }) {
  return <span className="illus-badge">{children}</span>
}

export function Demo({ children = "Demo mode" }: { children?: ReactNode }) {
  return <span className="demo-badge">{children}</span>
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="label3">{children}</p>
}

export function H2({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <h2 className={`h-section mt-3 text-[30px] md:text-[40px] lg:text-[46px] ${className}`}>{children}</h2>
}

export function Section({ id, children, className = "", tone = "plain" }: { id?: string; children: ReactNode; className?: string; tone?: "plain" | "teal" | "lav" | "gold" }) {
  return (
    <section id={id} className={`sec sec-${tone} scroll-mt-28 border-t border-line py-20 md:py-28 ${className}`}>
      <div className="wrap" data-reveal>{children}</div>
    </section>
  )
}

export function MoreLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="inline-flex items-center gap-2 text-[14.5px] font-bold text-accent hover:text-accent-h">
      {children}
      <Arrow />
    </Link>
  )
}

/* External link that shows as disabled when its env value is not set. */
export function EnvLink({ href, className = "", children }: { href: string; className?: string; children: ReactNode }) {
  if (!href) {
    return (
      <span className={`${className} cursor-not-allowed opacity-60`} title="Link not configured in this preview" aria-disabled="true">
        {children}
      </span>
    )
  }
  return (
    <a href={href} className={className}>
      {children}
    </a>
  )
}

export function Breadcrumb({ title }: { title: string }) {
  return (
    <p className="label3">
      <Link href="/" className="text-muted hover:text-head">Home</Link>
      <span className="text-dim" aria-hidden>/</span>
      {title}
    </p>
  )
}
