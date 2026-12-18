"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { Logo } from "@/components/Logo"
import { EnvLink } from "@/components/ui"
import { LOGIN_URL, MAIN_NAV, MORE_NAV, REGISTER_URL, type NavLink } from "@/config/site"

function Chevron({ open }: { open: boolean }) {
  return (
    <svg width="11" height="11" viewBox="0 0 12 12" aria-hidden className={`text-dim transition-transform ${open ? "rotate-180" : ""}`}>
      <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function More({ items }: { items: NavLink[] }) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    document.addEventListener("click", onDoc)
    document.addEventListener("keydown", onKey)
    return () => {
      document.removeEventListener("click", onDoc)
      document.removeEventListener("keydown", onKey)
    }
  }, [])
  return (
    <div ref={ref} className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button type="button" aria-expanded={open} aria-haspopup="true" onClick={() => setOpen((v) => !v)} className="navlink gap-1.5">
        More
        <Chevron open={open} />
      </button>
      {open ? (
        <div className="absolute right-0 top-full z-50 pt-2">
          <div className="w-[300px] rounded-xl border border-line2 bg-surface p-2 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)]">
            {items.map((it) => (
              <Link key={it.href} href={it.href} className="menu-item block rounded-lg px-3 py-2.5" onClick={() => setOpen(false)}>
                <span className="block text-[14px] font-bold text-head">{it.label}</span>
                {it.note ? <span className="mt-0.5 block text-[12.5px] text-muted">{it.note}</span> : null}
              </Link>
            ))}
            <div className="mt-1 flex gap-2 border-t border-line px-1 pt-2 min-[1200px]:hidden">
              <EnvLink href={LOGIN_URL} className="btn btn-line flex-1">Login</EnvLink>
              <EnvLink href={REGISTER_URL} className="btn btn-lav flex-1">Register</EnvLink>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  )
}

function Links() {
  const path = usePathname()
  return (
    <nav aria-label="Main" className="flex items-center">
      {MAIN_NAV.map((l) => (
        <Link key={l.href} href={l.href} className="navlink" aria-current={path === l.href ? "page" : undefined}>
          {l.label}
        </Link>
      ))}
      <More items={MORE_NAV} />
    </nav>
  )
}

function Actions() {
  return (
    <div className="flex items-center gap-2">
      <EnvLink href={LOGIN_URL} className="navlink hidden min-[1200px]:inline-flex">Login</EnvLink>
      <Link href="/partners" className="btn btn-ghost">Partner With Us</Link>
    </div>
  )
}

export function Header() {
  const [menu, setMenu] = useState(false)
  const close = () => setMenu(false)
  return (
    <header className="sticky top-0 z-40 px-3 pt-3 md:px-5">
      {/* 900 and wider: one row */}
      <div className="navbar hdr-solid nav-one mx-auto h-[60px] max-w-[1280px] items-center justify-between gap-3 px-3 min-[1100px]:px-4">
        <Logo />
        <Links />
        <Actions />
      </div>
      {/* 600 to 899: same nav on two rows, no burger */}
      <div className="navbar hdr-solid nav-two mx-auto max-w-[1280px]">
        <div className="flex h-[54px] items-center justify-between gap-3 px-3">
          <Logo />
          <div className="flex items-center gap-2">
            <EnvLink href={LOGIN_URL} className="navlink">Login</EnvLink>
            <Link href="/partners" className="btn btn-ghost">Partner With Us</Link>
          </div>
        </div>
        <div className="border-t border-line">
          <div className="flex h-[44px] items-center justify-center px-2">
            <Links />
          </div>
        </div>
      </div>
      {/* phone */}
      <div className="navbar hdr-solid nav-phone h-[56px] items-center justify-between gap-3 px-3">
        <Logo size="sm" />
        <button type="button" aria-expanded={menu} aria-label="Menu" onClick={() => setMenu((v) => !v)} className="btn btn-line !px-3">
          {menu ? "Close" : "Menu"}
        </button>
      </div>
      {menu ? (
        <div className="nav-phone-panel fixed inset-x-3 top-[72px] z-50 max-h-[calc(100dvh-84px)] overflow-y-auto overscroll-contain rounded-xl border border-line2 bg-surface p-4">
          <div className="flex flex-col">
            {[...MAIN_NAV, ...MORE_NAV].map((l) => (
              <Link key={l.href} href={l.href} onClick={close} className="py-2.5 text-[16px] font-semibold text-text">
                {l.label}
              </Link>
            ))}
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <EnvLink href={LOGIN_URL} className="btn btn-line btn-lg">Login</EnvLink>
            <EnvLink href={REGISTER_URL} className="btn btn-lav btn-lg">Register</EnvLink>
          </div>
        </div>
      ) : null}
    </header>
  )
}
