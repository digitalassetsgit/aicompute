"use client"

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react"
import { CALENDLY_URL } from "@/config/site"

const Ctx = createContext<{ open: () => void }>({ open: () => {} })

export function useBooking() {
  return useContext(Ctx)
}

export function BookingProvider({ children }: { children: ReactNode }) {
  const [isOpen, setOpen] = useState(false)
  const open = useCallback(() => setOpen(true), [])

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    document.addEventListener("keydown", onKey)
    document.body.style.overflow = "hidden"
    return () => {
      document.removeEventListener("keydown", onKey)
      document.body.style.overflow = ""
    }
  }, [isOpen])

  return (
    <Ctx.Provider value={{ open }}>
      {children}
      {isOpen ? (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/70 p-3 md:p-6" role="dialog" aria-modal="true" aria-label="Schedule a Meeting" onClick={() => setOpen(false)}>
          <div className="relative flex h-[min(760px,92vh)] w-full max-w-[980px] flex-col overflow-hidden rounded-2xl border border-line2 bg-surface shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
              <div>
                <p className="text-[16px] font-extrabold text-head">Schedule a Meeting</p>
                <p className="text-[13px] text-muted">30 minutes with the Digital Assets Capital team</p>
              </div>
              <button type="button" onClick={() => setOpen(false)} className="btn btn-line !px-3" aria-label="Close">
                Close
              </button>
            </div>
            <iframe title="Schedule a Meeting" src={`${CALENDLY_URL}?hide_gdpr_banner=1`} className="w-full flex-1 bg-white" />
          </div>
        </div>
      ) : null}
    </Ctx.Provider>
  )
}

export function ScheduleMeeting({ className = "btn btn-accent", children = "Schedule a Meeting" }: { className?: string; children?: ReactNode }) {
  const { open } = useBooking()
  return (
    <button type="button" className={className} onClick={open}>
      {children}
    </button>
  )
}
