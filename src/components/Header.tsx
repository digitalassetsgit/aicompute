"use client"

import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { Logo } from "@/components/Logo"
import { SearchBox } from "@/components/SearchBox"
import { DEV_LINKS, LOGIN_URL, REGISTER_URL, RESOURCES, TOKEN_LINKS, type NavLink } from "@/config/site"

function Chevron({ open }: { open: boolean }) {
  return (
    <svg width="11" height="11" viewBox="0 0 12 12" aria-hidden className={`text-dim transition-transform ${open ? "rotate-180" : ""}`}>
      <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function Dropdown({ label, items, devFooter = false, align = "left" }: { label: string; items: NavLink[]; devFooter?: boolean; align?: "left" | "right" }) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener("click", onDoc)
    return () => document.removeEventListener("click", onDoc)
  }, [])
  return (
    <div ref={ref} className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button type="button" aria-expanded={open} onClick={() => setOpen((v) => !v)} className="navlink gap-1.5">
        {label}
        <Chevron open={open} />
      </button>
      {open ? (
        <div className={`absolute top-full z-50 pt-2 ${align === "right" ? "right-0" : "left-0"}`}>
          <div className="w-[300px] rounded-xl border border-line2 bg-surface p-2 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)]">
            {items.map((it) => (
              <Link key={it.href} href={it.href} className="block rounded-lg px-3 py-2.5 hover:bg-surface2" onClick={() => setOpen(false)}>
                <span className="block text-[14px] font-bold text-head">{it.label}</span>
                {it.note ? <span className="mt-0.5 block text-[12.5px] text-muted">{it.note}</span> : null}
              </Link>
            ))}
            {devFooter ? (
              <Link href="/developers" className="mt-1 block border-t border-line px-3 pb-2 pt-3 text-[13.5px] font-bold text-lav" onClick={() => setOpen(false)}>
                Developer API overview
              </Link>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  )
}

function DesktopNav() {
  return (
    <nav aria-label="Main" className="flex items-center gap-0.5">
      <Dropdown label="AI Compute Token" items={TOKEN_LINKS} />
      <Link href="/developers/models" className="navlink">Models</Link>
      <Dropdown label="Developer API" items={DEV_LINKS} devFooter />
      <Dropdown label="Resources" items={RESOURCES} />
    </nav>
  )
}

function Actions() {
  return (
    <div className="flex items-center gap-2">
      <a href={LOGIN_URL} className="navlink">Login</a>
      <a href={REGISTER_URL} className="btn btn-accent btn-glow">Register</a>
    </div>
  )
}

function MobileGroup({ title, items, close }: { title: string; items: NavLink[]; close: () => void }) {
  return (
    <>
      <p className="mono mt-3 text-[11.5px] font-semibold uppercase tracking-[0.08em] text-dim">{title}</p>
      {items.map((l) => (
        <Link key={l.href} href={l.href} onClick={close} className="py-2.5 text-[16px] font-semibold text-text">
          {l.label}
        </Link>
      ))}
    </>
  )
}

export function Header() {
  const [menu, setMenu] = useState(false)
  const close = () => setMenu(false)
  return (
    <header className="sticky top-0 z-40 px-3 pt-3 md:px-5">
      {/* 1360 and wider: one contained bar */}
      <div className="navbar hdr-one mx-auto h-[60px] max-w-[1280px] items-center gap-5 px-4">
        <Logo />
        <SearchBox className="w-[210px]" />
        <div className="flex flex-1 justify-center">
          <DesktopNav />
        </div>
        <Actions />
      </div>
      {/* tablet and small laptop: same desktop nav on a second row inside the bar */}
      <div className="navbar hdr-two mx-auto max-w-[1280px]">
        <div className="flex h-[56px] items-center gap-4 px-4">
          <Logo />
          <SearchBox className="w-[220px] max-[900px]:hidden" />
          <div className="ml-auto">
            <Actions />
          </div>
        </div>
        <div className="border-t border-line">
          <div className="flex h-[44px] items-center px-3">
            <DesktopNav />
          </div>
        </div>
      </div>
      {/* phone */}
      <div className="navbar flex h-[56px] items-center justify-between gap-3 px-3 md:hidden">
        <Logo size="sm" />
        <button type="button" aria-expanded={menu} aria-label="Menu" onClick={() => setMenu((v) => !v)} className="btn btn-line !px-3">
          <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden>
            {menu ? (
              <path d="M5 5l10 10M15 5 5 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            ) : (
              <path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>
      {menu ? (
        <div className="navbar mt-2 max-h-[calc(100vh-90px)] overflow-y-auto md:hidden">
          <div className="wrap flex flex-col py-4">
            <SearchBox autoFocusKey={false} />
            <MobileGroup title="AI Compute Token" items={TOKEN_LINKS} close={close} />
            <MobileGroup title="Developer API" items={[{ label: "Overview", href: "/developers" }, ...DEV_LINKS]} close={close} />
            <MobileGroup title="Resources" items={RESOURCES} close={close} />
            <div className="mt-5 grid grid-cols-2 gap-2">
              <a href={LOGIN_URL} className="btn btn-line btn-lg">Login</a>
              <a href={REGISTER_URL} className="btn btn-accent btn-lg">Register</a>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  )
}
