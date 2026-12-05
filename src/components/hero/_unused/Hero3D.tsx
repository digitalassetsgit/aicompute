"use client"

import { useEffect, useRef, useState } from "react"
import type { CoreMotion } from "./coreScene"

const ENV_MOTION: CoreMotion = process.env.NEXT_PUBLIC_HERO_MOTION === "static" ? "static" : "rotate"

/* Lazy WebGL hero. The poster renders first and stays if WebGL is missing.
   three.js is only downloaded after the page is idle. */
export function Hero3D({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const gl = document.createElement("canvas").getContext("webgl2") || document.createElement("canvas").getContext("webgl")
    if (!gl) return
    const params = new URLSearchParams(window.location.search)
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const motion: CoreMotion = reduce || params.get("hero") === "static" ? "static" : params.get("hero") === "rotate" ? "rotate" : ENV_MOTION
    let dispose: (() => void) | undefined
    let cancelled = false
    const start = () =>
      import("./coreScene").then(({ mountCoreScene }) => {
        if (cancelled) return
        dispose = mountCoreScene(canvas, { motion, onFirstFrame: () => setReady(true) })
      })
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }
    if (w.requestIdleCallback) w.requestIdleCallback(start, { timeout: 1500 })
    else setTimeout(start, 300)
    return () => {
      cancelled = true
      dispose?.()
    }
  }, [])

  return (
    <div className={`relative ${className}`} aria-hidden>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/hero/ai-compute-core-poster.webp"
        alt=""
        width={1280}
        height={800}
        className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-500 ${ready ? "opacity-0" : "opacity-100"}`}
        fetchPriority="low"
      />
      <canvas ref={ref} className={`absolute inset-0 h-full w-full transition-opacity duration-500 ${ready ? "opacity-100" : "opacity-0"}`} />
    </div>
  )
}
