"use client"

import { usePathname } from "next/navigation"
import { useEffect } from "react"

const SELECTOR = "[data-reveal], [data-stagger], [data-rows], [data-draw]"

/* Progressive enhancement for scroll reveals.
   Content is visible by default. Nothing is hidden by CSS unless this component has added html.reveal-on,
   and even then reveals only slide content up into place (opacity is never reduced), so a section can never
   be blank if JS fails, hydration stops, or a full-page capture never scrolls.
   Marks elements in view once. Reveals fire early (within 12% of the viewport bottom). A scroll failsafe
   marks anything on screen or already passed.
   Setup runs once per element (data-mo). On cleanup the marks are removed, so React Strict Mode's
   mount, cleanup, mount in dev re-observes every element instead of skipping them all. */
export function Motion() {
  const path = usePathname()
  useEffect(() => {
    const root = document.documentElement
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      root.classList.remove("motion")
      root.classList.remove("reveal-on")
      return
    }
    const pending = new Set<Element>()
    const marked = new Set<HTMLElement>()
    const reveal = (el: Element) => {
      el.classList.add("in")
      pending.delete(el)
      io.unobserve(el)
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) reveal(e.target)
        }
      },
      { rootMargin: "0px 0px 12% 0px", threshold: 0 },
    )
    let raf = 0
    const check = () => {
      raf = 0
      const limit = window.innerHeight * 0.92
      pending.forEach((el) => {
        if (el.getBoundingClientRect().top < limit) reveal(el)
      })
    }
    const schedule = () => {
      if (!raf) raf = window.requestAnimationFrame(check)
    }
    const scan = () => {
      document.querySelectorAll<HTMLElement>(SELECTOR).forEach((el) => {
        if (el.classList.contains("in") || el.dataset.mo) return
        el.dataset.mo = "1"
        marked.add(el)
        if (el.getBoundingClientRect().bottom < 0) el.classList.add("in")
        else {
          pending.add(el)
          io.observe(el)
        }
      })
      schedule()
    }
    scan()
    // Only now, with the observer running, turn on the reveal start offsets.
    root.classList.add("reveal-on")
    const mo = new MutationObserver(scan)
    mo.observe(document.body, { childList: true, subtree: true })
    window.addEventListener("scroll", schedule, { passive: true })
    window.addEventListener("resize", schedule)
    const t = window.setTimeout(schedule, 1200)
    return () => {
      io.disconnect()
      mo.disconnect()
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", schedule)
      if (raf) window.cancelAnimationFrame(raf)
      window.clearTimeout(t)
      root.classList.remove("reveal-on")
      marked.forEach((el) => {
        delete el.dataset.mo
      })
    }
  }, [path])
  return null
}
