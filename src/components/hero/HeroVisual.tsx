"use client"

import Image from "next/image"
import { useEffect, useRef, useState, type CSSProperties } from "react"

type Tile = { name: string; src: string; x: number; y: number; accent: string }

/* Ring of AI model provider tiles around the A sculpture. Positions are % of the stage.
   Only providers whose models are in src/lib/models.data.ts (SiliconFlow model list, provider not named):
   DeepSeek, Qwen, Kimi (Moonshot AI), Z.ai GLM, MiniMax, ByteDance, LongCat,
   Black Forest Labs FLUX (image) and Fish Audio (speech). Mono marks use the light versions on the dark tiles. */
const TILES: Tile[] = [
  { name: "DeepSeek", src: "/brand/providers/deepseek-color.svg", x: 50, y: 5, accent: "#6C86FF" },
  { name: "Black Forest Labs FLUX", src: "/brand/providers/light/flux.svg", x: 79, y: 15, accent: "#E6FDB2" },
  { name: "ByteDance", src: "/brand/providers/bytedance-color.svg", x: 94, y: 42, accent: "#3C8CFF" },
  { name: "MiniMax", src: "/brand/providers/minimax-color.svg", x: 92, y: 74, accent: "#FF5C8A" },
  { name: "Qwen", src: "/brand/providers/qwen-color.svg", x: 68, y: 93, accent: "#7C8CFF" },
  { name: "Kimi", src: "/brand/providers/light/kimi-color.svg", x: 32, y: 93, accent: "#E6FDB2" },
  { name: "Fish Audio", src: "/brand/providers/light/fishaudio.svg", x: 8, y: 74, accent: "#5EEAD4" },
  { name: "LongCat", src: "/brand/providers/longcat-color.svg", x: 6, y: 42, accent: "#29E154" },
  { name: "Z.ai", src: "/brand/providers/light/zai.svg", x: 21, y: 15, accent: "#D8FB89" },
]

/* Stage coordinate space: 100 wide, 92 tall (stage aspect 1 / 0.92). */
const VW = 100
const VH = 92
/* Coin centre and radius in stage units, measured from the render. */
const COIN = { x: 51.6, y: 50.8, r: 7.0 }
const TILE_HALF = 6.75

type Line = { d: string; sx: number; sy: number; ex: number; ey: number }

function buildLine(t: Tile, mobile: boolean): Line {
  const tx = t.x
  const ty = (t.y / 100) * VH
  const dx = COIN.x - tx
  const dy = COIN.y - ty
  const len = Math.hypot(dx, dy) || 1
  const ux = dx / len
  const uy = dy / len
  const half = mobile ? 7.5 : TILE_HALF
  // start just outside the tile edge (square tile, so use the larger axis reach)
  const reach = half / Math.max(Math.abs(ux), Math.abs(uy)) + 1.2
  const sx = tx + ux * reach
  const sy = ty + uy * reach
  const ex = COIN.x - ux * (COIN.r + 0.6)
  const ey = COIN.y - uy * (COIN.r + 0.6)
  // gentle curve: control point offset perpendicular to the line
  const mx = (sx + ex) / 2
  const my = (sy + ey) / 2
  const bend = 0.14 * Math.hypot(ex - sx, ey - sy)
  const cx = mx - uy * bend
  const cy = my + ux * bend
  return { d: `M${sx.toFixed(2)} ${sy.toFixed(2)} Q${cx.toFixed(2)} ${cy.toFixed(2)} ${ex.toFixed(2)} ${ey.toFixed(2)}`, sx, sy, ex, ey }
}

export function HeroVisual() {
  const [run, setRun] = useState(false)
  const [mobile, setMobile] = useState(false)
  const [paused, setPaused] = useState(false)
  const stageRef = useRef<HTMLDivElement>(null)
  const linksRef = useRef<SVGSVGElement>(null)

  /* Lines gone for good after the one connection. The CSS animation already ends at opacity 0, but a stale dev
     cache (for example Turbopack serving an older globals.css) can leave the old draw-in that ends at .55.
     So once every line animation has finished, the lines layer is faded out inline and then hidden.
     Web Animations follow pauses, so this also waits correctly when the hero is offscreen or the tab is hidden. */
  useEffect(() => {
    if (!run) return
    const svg = linksRef.current
    const stage = stageRef.current
    if (!svg || !stage) return
    let cancelled = false
    let timer = 0
    const hide = () => {
      if (cancelled || svg.dataset.gone) return
      svg.dataset.gone = "1"
      svg.style.transition = "opacity .3s ease"
      svg.style.opacity = "0"
      timer = window.setTimeout(() => {
        svg.style.visibility = "hidden"
      }, 350)
    }
    const animsOf = () => (typeof svg.getAnimations === "function" ? svg.getAnimations({ subtree: true }) : [])
    const since = performance.now()
    let tracked: Animation[] = []
    const tick = () => {
      if (cancelled || svg.dataset.gone) return
      const live = animsOf().filter((a) => a.playState !== "finished")
      if (live.length) tracked = live
      if (tracked.length) {
        // Hide only when every line animation we saw has finished (a finished animation can drop out of the list).
        if (tracked.every((a) => a.playState === "finished")) {
          hide()
          return
        }
      } else if (performance.now() - since > 1500) {
        // No line animation at all (reduced motion or motion off). CSS keeps the lines hidden, so lock that in.
        hide()
        return
      }
      timer = window.setTimeout(tick, 150)
    }
    tick()
    return () => {
      cancelled = true
      window.clearTimeout(timer)
    }
  }, [run])

  useEffect(() => {
    const id = window.setTimeout(() => setRun(true), 200)
    const mq = window.matchMedia("(max-width: 639px)")
    const onMq = () => setMobile(mq.matches)
    onMq()
    mq.addEventListener("change", onMq)
    return () => {
      window.clearTimeout(id)
      mq.removeEventListener("change", onMq)
    }
  }, [])

  // Pause the looping pulses while the hero is offscreen or the tab is hidden.
  useEffect(() => {
    const el = stageRef.current
    if (!el) return
    let offscreen = false
    const sync = () => setPaused(offscreen || document.hidden)
    let io: IntersectionObserver | null = null
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver((entries) => {
        offscreen = !entries[0].isIntersecting
        sync()
      })
      io.observe(el)
    }
    document.addEventListener("visibilitychange", sync)
    return () => {
      io?.disconnect()
      document.removeEventListener("visibilitychange", sync)
    }
  }, [])

  const lines = TILES.map((t) => buildLine(t, mobile))

  return (
    <div className="hero-visual relative mx-auto w-full max-w-[620px]">
      <div ref={stageRef} className={`hero-stage ${run ? "in" : ""}${paused ? " paused" : ""}`}>
        <div className="hero-img">
          <Image
            src="/hero/hero-b-silver-2x.webp"
            alt="A matte black A sculpture with teal and lime edge light and a brushed silver AI Compute Token coin showing the A logo"
            width={1152}
            height={864}
            priority
            sizes="(max-width: 1023px) 92vw, 620px"
            className="h-auto w-full"
          />
        </div>

        {/* Draw-in and charge: each line draws from its tile to the coin, a pulse follows into the coin, then the lines fade fully out. As the pulses arrive the coin starts a continuous glow pulse */}
        <svg ref={linksRef} className="hero-links" viewBox={`0 0 ${VW} ${VH}`} preserveAspectRatio="none" aria-hidden focusable="false">
          <defs>
            {lines.map((l, i) => (
              <linearGradient key={i} id={`hl-g-${i}`} gradientUnits="userSpaceOnUse" x1={l.sx} y1={l.sy} x2={l.ex} y2={l.ey}>
                <stop offset="0" stopColor={i % 2 ? "#D8FB89" : "#2DD4BF"} stopOpacity="0.7" />
                <stop offset="1" stopColor={i % 2 ? "#2DD4BF" : "#D8FB89"} stopOpacity="0.9" />
              </linearGradient>
            ))}
            {lines.map((l, i) => (
              <linearGradient key={"p" + i} id={`hl-p-${i}`} gradientUnits="userSpaceOnUse" x1={l.sx} y1={l.sy} x2={l.ex} y2={l.ey}>
                <stop offset="0" stopColor="#FFFFFF" stopOpacity="0" />
                <stop offset="0.5" stopColor="#FFFFFF" stopOpacity="0.95" />
                <stop offset="1" stopColor={TILES[i].accent} stopOpacity="0" />
              </linearGradient>
            ))}
          </defs>
          {lines.map((l, i) => (
            <g key={i} className="hl" style={{ "--i": i } as CSSProperties}>
              <path d={l.d} pathLength={1} className="hl-base" stroke={`url(#hl-g-${i})`} />
              <path d={l.d} pathLength={1} className="hl-pulse" stroke={`url(#hl-p-${i})`} />
            </g>
          ))}
        </svg>

        <span
          className="coin-rim"
          style={{ left: `${COIN.x}%`, top: `${(COIN.y / VH) * 100}%`, width: `${COIN.r * 2 + 1.6}%` } as CSSProperties}
          aria-hidden
        />

        <ul className="logo-ring" aria-label="AI model providers">
          {TILES.map((t, i) => {
            const dx = (50 - t.x) * 0.55
            const dy = (52 - t.y) * 0.55
            return (
              <li
                key={t.name}
                className="logo-tile-pos"
                style={{ left: `${t.x}%`, top: `${t.y}%`, "--dx": `${dx}%`, "--dy": `${dy}%`, "--d": `${520 + i * 90}ms` } as CSSProperties}
              >
                <span className="logo-tile" title={t.name}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={t.src} alt={t.name} width={40} height={40} loading="eager" decoding="async" />
                </span>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}
