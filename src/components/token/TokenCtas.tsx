import Link from "next/link"
import { TalkToSales } from "@/components/Booking"
import { WAITLIST_HREF } from "@/config/site"

function Chevron() {
  return (
    <span className="btn-arrow" aria-hidden>
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="m9 6 6 6-6 6" />
      </svg>
    </span>
  )
}

/* Primary and secondary Token actions. Pre-launch: waitlist first, sales second. */
export function TokenCtas({ className = "", center = false }: { className?: string; center?: boolean }) {
  return (
    <div className={`flex flex-col items-stretch gap-3 sm:flex-row sm:items-center ${center ? "justify-center" : ""} ${className}`}>
      <Link href={WAITLIST_HREF} className="btn btn-accent btn-lg btn-glow">
        Join the Token Waitlist <Chevron />
      </Link>
      <TalkToSales className="btn btn-ghost btn-lg" />
    </div>
  )
}
