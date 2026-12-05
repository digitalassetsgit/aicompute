"use client"

import { useRouter } from "next/navigation"
import { useEffect, useRef, useState } from "react"

export function SearchBox({ className = "", big = false, autoFocusKey = true }: { className?: string; big?: boolean; autoFocusKey?: boolean }) {
  const router = useRouter()
  const [q, setQ] = useState("")
  const ref = useRef<HTMLInputElement>(null)
  useEffect(() => {
    if (!autoFocusKey) return
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement
      if (e.key === "/" && t.tagName !== "INPUT" && t.tagName !== "TEXTAREA") {
        e.preventDefault()
        ref.current?.focus()
      }
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [autoFocusKey])
  return (
    <form
      role="search"
      className={`flex items-center gap-2 rounded-[10px] border border-line2 bg-bg2 text-muted focus-within:border-lav ${big ? "h-[52px] px-4" : "h-[38px] px-3"} ${className}`}
      onSubmit={(e) => {
        e.preventDefault()
        router.push(`/developers/models${q.trim() ? `?q=${encodeURIComponent(q.trim())}` : ""}`)
      }}
    >
      <svg width={big ? 18 : 15} height={big ? 18 : 15} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </svg>
      <input
        ref={autoFocusKey ? ref : undefined}
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search models"
        aria-label="Search models"
        className={`min-w-0 flex-1 bg-transparent text-text placeholder:text-dim focus:outline-none ${big ? "text-[16px]" : "text-[13.5px]"}`}
      />
      {big ? null : <kbd className="mono rounded border border-line2 px-1.5 text-[11px] text-dim">/</kbd>}
    </form>
  )
}
