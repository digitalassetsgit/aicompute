"use client"

import { useEffect, useRef, useState } from "react"

/* Tweens a number toward its new value when it changes. Runs once per change, then settles. */
export function useTween(value: number, duration = 550) {
  const [shown, setShown] = useState(value)
  const from = useRef(value)
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const start = from.current
    if (reduce || start === value) {
      from.current = value
      setShown(value)
      return
    }
    let raf = 0
    const t0 = performance.now()
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / duration)
      const e = 1 - Math.pow(1 - p, 3)
      const v = start + (value - start) * e
      setShown(v)
      from.current = v
      if (p < 1) raf = requestAnimationFrame(tick)
      else from.current = value
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [value, duration])
  return shown
}

export function Tween({ value, format, duration }: { value: number; format: (n: number) => string; duration?: number }) {
  const v = useTween(value, duration)
  return <span className="tween">{format(v)}</span>
}
