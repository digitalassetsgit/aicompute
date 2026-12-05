"use client"

import { useState } from "react"

export function CopyChip({ value, className = "" }: { value: string; className?: string }) {
  const [done, setDone] = useState(false)
  return (
    <button
      type="button"
      onClick={() => {
        navigator.clipboard?.writeText(value).then(() => {
          setDone(true)
          setTimeout(() => setDone(false), 1400)
        })
      }}
      className={`mono inline-flex items-center gap-2 rounded-md border border-line2 bg-bg2 px-2.5 py-1 text-[12.5px] text-text hover:border-lav ${className}`}
      aria-label={`Copy ${value}`}
    >
      {value}
      {done ? (
        <span className="text-accent">Copied</span>
      ) : (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-dim" aria-hidden>
          <rect x="9" y="9" width="12" height="12" rx="2" />
          <path d="M5 15V5a2 2 0 0 1 2-2h10" />
        </svg>
      )}
    </button>
  )
}
