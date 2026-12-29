"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { Logo } from "@/components/Logo"
import { EnvLink } from "@/components/ui"
import { BOOK_HREF, LOGIN_URL, NAV_GROUPS, REGISTER_URL, type NavGroup } from "@/config/site"

function Chevron({ open }: { open: boolean }) {
  return (
    <svg width="10" height="10" viewBox="0 0 12 12" aria-hidden className={`shrink-0 text-dim transition-transform ${open ? "rotate-180" : ""}`}>
      <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function Group({ group }: { group: NavGroup }) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const path = usePathname()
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
  const active = group.items?.some((it) => it.href === path || (it.href.startsWith("/") && it.href !== "/" && path.startsWith(it.href.split("#")[0]) && it.href.split("#")[0].length > 1))
  return (
    <div ref={ref} className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button type="button" aria-expanded={open} aria-haspopup="true" onClick={() => setOpen((v) => !v)} className={`navlink gap-1 ${active ? "text-accent-h" : ""}`}>
        {group.label}
        <Chevron open={open} />
      </button>
      {open ? (
        <div className={`absolute top-full z-50 pt-2 ${group.align === "right" ? "right-0" : "left-0"}`}>
          <div className="w-[290px] rounded-xl border border-line2 bg-surface p-2 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)]">
            {group.items?.map((it) => (
              <Link key={it.label} href={it.href} className="menu-item block rounded-lg px-3 py-2.5" onClick={() => setOpen(false)}>
                <span className="block text-[14px] font-bold text-head">{it.label}</span>
                {it.note ? <span className="mt-0.5 block text-[12.5px] text-muted">{it.note}</span> : null}
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  )
}

function Links() {
  return (
    <nav aria-label="Main" className="flex items-center">
      {NAV_GROUPS.map((g) => (
        <Group key={g.label} group={g} />
      ))}
    </nav>
  )
}

function Actions() {
  return (
    <div className="flex items-center gap-2">
      <EnvLink href={LOGIN_URL} className="navlink hidden min-[1280px]:inline-flex">Login</EnvLink>
      <Link href={BOOK_HREF} className="btn btn-accent">Book a Meeting</Link>
    </div>
  )
}

export function Header() {
  const [menu, setMenu] = useState(false)
  const [openGroup, setOpenGroup] = useState<string | null>(null)
  const close = () => {
    setMenu(false)
    setOpenGroup(null)
  }
  return (
    <header className="sticky top-0 z-40 px-3 pt-3 md:px-5">
      {/* 900 and wider: one row */}
      <div className="navbar hdr-solid nav-one mx-auto h-[60px] max-w-[1280px] items-center justify-between gap-2 px-2 min-[1100px]:px-4">
        <Logo />
        <Links />
        <Actions />
      </div>
      {/* 600 to 899: same nav on two rows, no burger */}
      <div className="navbar hdr-solid nav-two mx-auto max-w-[1280px]">
        <div className="flex h-[54px] items-center justify-between gap-3 px-3">
          <Logo />
          <div className="flex items-center gap-2">
            <EnvLink href={LOGIN_URL} className="navlink hidden sm:inline-flex">Login</EnvLink>
            <Link href={BOOK_HREF} className="btn btn-accent">Book a Meeting</Link>
          </div>
        </div>
        <div className="border-t border-line">
          <div className="flex h-[42px] items-center justify-center px-1">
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
          <Link href={BOOK_HREF} onClick={close} className="btn btn-accent btn-lg w-full">Book a Meeting</Link>
          <div className="mt-4 flex flex-col">
            {NAV_GROUPS.map((g) => (
              <div key={g.label} className="border-t border-line py-2 first:border-t-0">
                <button
                  type="button"
                  aria-expanded={openGroup === g.label}
                  onClick={() => setOpenGroup((v) => (v === g.label ? null : g.label))}
                  className="flex w-full items-center justify-between gap-3 py-2 text-left text-[16px] font-bold text-head"
                >
                  {g.label}
                  <Chevron open={openGroup === g.label} />
                </button>
                {openGroup === g.label ? (
                  <div className="grid gap-0.5 pb-1">
                    {g.items?.map((it) => (
                      <Link key={it.label} href={it.href} onClick={close} className="rounded-lg px-2 py-2 text-[14.5px] font-semibold text-text hover:bg-surface2 hover:text-head">
                        {it.label}
                      </Link>
                    ))}
                  </div>
                ) : null}
              </div>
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
