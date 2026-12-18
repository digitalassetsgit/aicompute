import type { Metadata } from "next"
import Link from "next/link"
import { TalkToSales } from "@/components/Booking"
import { TokenCard } from "@/components/token/TokenCard"
import { WaitlistForm } from "@/components/token/WaitlistForm"
import { CHECKOUT_HREF } from "@/config/site"

export const metadata: Metadata = {
  title: "AI Compute Token",
  description: "The AI Compute Token is being developed for access to AI inference capacity. Join the waitlist for launch updates and purchase details.",
}

const NEXT: [string, string][] = [
  ["Launch updates", "We will email you as the Token details, price and launch timing are confirmed."],
  ["Purchase details", "When sales open, you will get a link to buy through the AI Compute checkout."],
  ["Larger purchases", "Companies with bulk, recurring or integration needs can Talk to Sales for a separate follow up."],
]

export default function TokenPage() {
  return (
    <>
      <section className="hero-light relative -mt-[130px] overflow-hidden pt-[130px]">
        <div className="wrap relative pb-14 pt-10 md:pb-20 md:pt-16">
          <p className="label3">
            <Link href="/" className="text-muted hover:text-head">Home</Link>
            <span className="text-dim" aria-hidden>/</span>
            AI Compute Token
          </p>
          <div className="mt-6 grid items-start gap-10 lg:grid-cols-[1fr_1fr] lg:gap-x-16 lg:gap-y-8">
            <div className="lg:col-start-1 lg:row-start-1">
              <span className="pre">Pre-launch</span>
              <h1 className="h-display mt-5 text-[44px] md:text-[60px] lg:text-[68px]">
                AI Compute <span className="grad-text">Token</span>
              </h1>
              <p className="mt-6 max-w-[540px] text-[17px] leading-relaxed text-text/85 md:text-[18.5px]">
                A token being developed for access to AI inference capacity. Join the waitlist to receive launch updates and purchase details.
              </p>
            </div>
            <div id="waitlist" className="scroll-mt-28 lg:sticky lg:top-28 lg:col-start-2 lg:row-span-2 lg:row-start-1">
              <WaitlistForm />
              <div className="card3 mt-4 flex flex-col items-start justify-between gap-4 p-5 sm:flex-row sm:items-center">
                <div>
                  <p className="text-[15px] font-semibold text-head">Buying for a company?</p>
                  <p className="mt-1 text-[13.5px] text-muted">Discuss bulk, recurring or integration needs with our team.</p>
                </div>
                <TalkToSales className="btn btn-ghost shrink-0" />
              </div>
              <p className="mt-4 text-[13px] text-muted">
                Curious how buying will work? <Link href={CHECKOUT_HREF} className="font-semibold text-lav hover:text-lav-h">Preview the checkout</Link>
              </p>
            </div>
            <div className="lg:col-start-1 lg:row-start-2">
              <TokenCard showActions={false} />
              <ul className="check-list mt-8">
                {NEXT.map(([t, d]) => (
                  <li key={t}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2DD4BF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 shrink-0" aria-hidden>
                      <path d="m5 12.5 4.5 4.5L19 7.5" />
                    </svg>
                    <div>
                      <p className="text-[15.5px] font-semibold text-head">{t}</p>
                      <p className="mt-1 text-[14px] leading-relaxed text-muted">{d}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
