"use client"

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react"
import { CALENDLY_URL } from "@/config/site"

type OpenFn = (title?: string) => void
const Ctx = createContext<{ open: OpenFn }>({ open: () => {} })

export function useBooking() {
  return useContext(Ctx)
}

export function BookingProvider({ children }: { children: ReactNode }) {
  const [title, setTitle] = useState<string | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const open = useCallback<OpenFn>((t = "Schedule a Meeting") => setTitle(t), [])
  const close = useCallback(() => setTitle(null), [])

  useEffect(() => {
    if (!title) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close()
    document.addEventListener("keydown", onKey)
    document.body.style.overflow = "hidden"
    closeRef.current?.focus()
    return () => {
      document.removeEventListener("keydown", onKey)
      document.body.style.overflow = ""
    }
  }, [title, close])

  return (
    <Ctx.Provider value={{ open }}>
      {children}
      {title ? (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/70 p-3 md:p-6" role="dialog" aria-modal="true" aria-label={title} onClick={close}>
          <div className="relative flex h-[min(760px,92vh)] w-full max-w-[980px] flex-col overflow-hidden rounded-2xl border border-line2 bg-surface shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
              <div>
                <p className="text-[16px] font-extrabold text-head">{title}</p>
                <p className="text-[13px] text-muted">30 minutes with the Digital Assets Capital team</p>
              </div>
              <button ref={closeRef} type="button" onClick={close} className="btn btn-line !px-3" aria-label="Close">
                Close
              </button>
            </div>
            {CALENDLY_URL ? <iframe title={title} src={`${CALENDLY_URL}?hide_gdpr_banner=1`} className="w-full flex-1 bg-white" /> : <p className="p-6 text-[15px] text-muted">The booking link is not configured in this preview. Set NEXT_PUBLIC_CALENDLY_URL to turn it on.</p>}
          </div>
        </div>
      ) : null}
    </Ctx.Provider>
  )
}

/* Opens the Calendly popup. The popup title matches the button label. */
export function ScheduleMeeting({ className = "btn btn-accent", children = "Schedule a Meeting" }: { className?: string; children?: string }) {
  const { open } = useBooking()
  return (
    <button type="button" className={className} onClick={() => open(children)}>
      {children}
    </button>
  )
}

export function TalkToSales({ className = "btn btn-ghost" }: { className?: string }) {
  return <ScheduleMeeting className={className}>Talk to Sales</ScheduleMeeting>
}
