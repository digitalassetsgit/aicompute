import Image from "next/image"
import Link from "next/link"

type Props = { size?: "sm" | "md" | "lg"; attribution?: boolean; className?: string }

/* Height of the full lockup in px. The lockup is 865 by 132 in the source artwork. */
const SIZES = {
  sm: { h: 23, attr: "text-[10.5px]" },
  md: { h: 26, attr: "text-[11.5px]" },
  lg: { h: 72, attr: "text-[20px]" },
}
const RATIO = 865 / 132

/* Lockup for the dark theme. Teal A mark with a violet square, "AI" in teal and "Compute" in lavender. */
export function LogoLockup({ size = "md", attribution = false, className = "" }: Props) {
  const s = SIZES[size]
  return (
    <span className={`inline-flex flex-col ${className}`}>
      <Image src="/brand/ai-compute-logo.svg" alt="AI Compute" width={Math.round(s.h * RATIO)} height={s.h} priority unoptimized />
      {attribution ? <span className={`${s.attr} mt-1.5 font-medium text-muted`}>Powered by Digital Assets Capital LLC</span> : null}
    </span>
  )
}

export function Logo(props: Props) {
  return (
    <Link href="/" aria-label="AI Compute home" className="inline-flex shrink-0">
      <LogoLockup {...props} />
    </Link>
  )
}
