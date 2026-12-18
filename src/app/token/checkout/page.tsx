import type { Metadata } from "next"
import Link from "next/link"
import { CheckoutShell } from "@/components/token/CheckoutShell"

export const metadata: Metadata = {
  title: "Checkout preview",
  description: "How buying the AI Compute Token will work when sales open. Pre-launch preview with no live payments.",
  robots: { index: false },
}

export default function CheckoutPage() {
  return (
    <section className="hero-tint border-b border-line">
      <div className="wrap py-14 md:py-20">
        <p className="label3">
          <Link href="/" className="text-muted hover:text-head">Home</Link>
          <span className="text-dim" aria-hidden>/</span>
          <Link href="/token" className="text-muted hover:text-head">AI Compute Token</Link>
          <span className="text-dim" aria-hidden>/</span>
          Checkout
        </p>
        <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-[640px]">
            <h1 className="h-section text-[38px] md:text-[52px]">Checkout preview</h1>
            <p className="mt-4 text-[16.5px] leading-relaxed text-muted">
              This is how buying the AI Compute Token will work when sales open. Price, minimum, fees and validity are still to be confirmed.
            </p>
          </div>
          <span className="pre">Pre-launch</span>
        </div>
        <div className="mt-10">
          <CheckoutShell />
        </div>
      </div>
    </section>
  )
}
