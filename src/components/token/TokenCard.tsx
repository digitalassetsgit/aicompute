import Image from "next/image"
import Link from "next/link"
import { CHECKOUT_HREF, WAITLIST_HREF } from "@/config/site"

const Tbc = () => <span className="tbc">To be confirmed</span>

/* Product card for the AI Compute Token. Every commercial figure stays To be confirmed until Mike signs it off. */
export function TokenCard({ compact = false, showActions = true }: { compact?: boolean; showActions?: boolean }) {
  const rows: [string, React.ReactNode][] = [
    ["Sale status", <span key="s" className="pre">Pre-launch</span>],
    ["What each Token provides", <Tbc key="p" />],
    ["Unit price", <Tbc key="u" />],
    ["Minimum purchase", <Tbc key="m" />],
  ]
  return (
    <div className={`card3 glow-panel text-left ${compact ? "p-5" : "p-5 md:p-7"}`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3.5">
          <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-line2 bg-surface2">
            <Image src="/brand/ai-compute-mark.svg" alt="" width={30} height={21} />
          </span>
          <div>
            <p className="text-[19px] font-semibold tracking-[-0.01em] text-head md:text-[21px]">AI Compute Token</p>
            <p className="text-[12.5px] text-muted">For access to AI inference capacity</p>
          </div>
        </div>
        <span className="illus">Details pending</span>
      </div>
      <dl className="mt-5 space-y-2">
        {rows.map(([k, v]) => (
          <div key={k} className="card3-in flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 px-4 py-3">
            <dt className="text-[13.5px] text-muted">{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
      {showActions ? (
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          <Link href={WAITLIST_HREF} className="btn btn-accent">Join the Token Waitlist</Link>
          <Link href={CHECKOUT_HREF} className="btn btn-ghost">Preview checkout</Link>
        </div>
      ) : null}
      <p className="mt-3 text-[12px] leading-relaxed text-dim">Figures will be published here once confirmed. Nothing is for sale yet.</p>
    </div>
  )
}
