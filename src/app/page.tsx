import Link from "next/link"
import Image from "next/image"
import { ScheduleMeeting } from "@/components/Booking"
import { CopyChip } from "@/components/CopyChip"
import { LogoTile, ModelLogo, ProviderLogo } from "@/components/ModelRow"
import { SearchBox } from "@/components/SearchBox"
import { FEATURED, MODELS, PROVIDERS, RATES_LABEL, fmtCtx, fmtRate, modelHref } from "@/lib/models"
import { PROVIDER_LOGO, TRADEMARK_NOTE } from "@/lib/logos"
import { REGISTER_URL } from "@/config/site"

const Tbc = ({ children = "To be confirmed" }: { children?: React.ReactNode }) => <span className="tbc">{children}</span>

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

function Chevron() {
  return (
    <span className="btn-arrow" aria-hidden>
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="m9 6 6 6-6 6" />
      </svg>
    </span>
  )
}

function Check() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2DD4C4" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 shrink-0" aria-hidden>
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  )
}

const ICONS: Record<string, string> = {
  token: "M12 3 4 7.5v9L12 21l8-4.5v-9L12 3Zm0 0v18M4 7.5l8 4.5 8-4.5",
  chip: "M7 7h10v10H7zM9 3v4M15 3v4M9 17v4M15 17v4M3 9h4M3 15h4M17 9h4M17 15h4",
  scale: "M4 20h16M6 16l3-7 3 4 3-6 3 9",
  code: "m8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14",
  doc: "M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6",
  help: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm-2.5-11.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6M12 17h.01",
  home: "M4 11 12 4l8 7v9H4z",
  key: "M15 7a4 4 0 1 1-3.9 4.9L4 19v2h3l1-1v-2h2v-2l1.2-1.2A4 4 0 0 1 15 7Z",
  chart: "M4 19h16M7 16v-5M12 16V7M17 16v-8",
}

function Icon({ name, size = 16, className = "" }: { name: keyof typeof ICONS | string; size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d={ICONS[name]} />
    </svg>
  )
}

function Label({ icon, children }: { icon: string; children: React.ReactNode }) {
  return (
    <p className="label3">
      <Icon name={icon} size={16} />
      {children}
    </p>
  )
}

function H2({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <h2 className={`h-section mt-4 text-[34px] md:text-[46px] lg:text-[52px] ${className}`}>{children}</h2>
}

const MAX_CTX = Math.max(...MODELS.map((m) => m.context))

/* ---------- Hero ---------- */

function Hero() {
  return (
    <section className="hero-light relative -mt-[130px] overflow-hidden pt-[130px]">

      <div className="wrap relative pb-6 pt-12 text-center md:pt-20">
        <Link href="/#terms" className="pill-note">
          <span className="k">DRAFT</span>
          Token terms are still being finalised
          <Arrow className="h-3.5 w-3.5 text-muted" />
        </Link>
        <h1 className="h-display mx-auto mt-7 max-w-[980px] text-[44px] md:text-[64px] lg:text-[76px]">
          AI compute capacity,
          <br />
          <span className="grad-text">explained in plain English.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-[600px] text-[16.5px] leading-relaxed text-text/80 md:text-[18px]">
          AI Compute gives businesses access to many AI models through one service. The AI Compute Token is being designed to link
          holders to the GPU capacity that runs those models.
        </p>
        <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
          <Link href="/#token" className="btn btn-accent btn-lg btn-glow">
            Learn about the token <Chevron />
          </Link>
          <ScheduleMeeting className="btn btn-ghost btn-lg" />
        </div>
      </div>

      <div className="wrap relative pb-16 pt-24 md:pb-20 md:pt-28">
        <div className="horizon horizon-glow -top-[50px]" aria-hidden />
        <div className="horizon horizon-rim top-[16px] md:top-[24px]" aria-hidden />
        <div className="horizon-core -top-[14px] md:-top-[8px]" aria-hidden />
        <ConsolePreview />
      </div>
    </section>
  )
}

/* Product panel: the Developer API, built from real catalog data. */
function ConsolePreview() {
  const nav: [string, string, string][] = [
    ["home", "Overview", "/developers"],
    ["chip", "Models", "/developers/models"],
    ["doc", "API Docs", "/developers/docs"],
    ["chart", "Usage", "/developers/dashboard"],
    ["key", "API keys", "/developers/dashboard"],
  ]
  const ex = FEATURED[0]
  return (
    <div className="card3 glow-panel relative mx-auto max-w-[1080px] overflow-hidden text-left">
      <div className="grid md:grid-cols-[210px_1fr]">
        <aside className="hidden border-r border-line p-4 md:block">
          <div className="flex items-center gap-2.5 rounded-lg px-2 py-1.5">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-accent text-[11px] font-extrabold text-bg">AC</span>
            <span className="text-[13.5px] font-semibold text-head">Developer API</span>
          </div>
          <nav className="mt-4 space-y-0.5" aria-label="Developer API preview">
            {nav.map(([ic, l, h], i) => (
              <Link key={l} href={h} className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13.5px] ${i === 1 ? "bg-surface2 text-head" : "text-muted hover:text-head"}`}>
                <Icon name={ic} size={15} />
                {l}
              </Link>
            ))}
          </nav>
        </aside>

        <div className="p-4 md:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-[20px] font-medium tracking-[-0.02em] text-head md:text-[22px]">Model catalog</p>
              <p className="mt-0.5 text-[12.5px] text-muted">{MODELS.length} models from {PROVIDERS.length} providers</p>
            </div>
            <div className="flex gap-2">
              <Link href="/developers/docs" className="btn btn-ghost !min-h-[36px] text-[13px]">API Docs</Link>
              <a href={REGISTER_URL} className="btn btn-accent !min-h-[36px] text-[13px]">Get API access</a>
            </div>
          </div>
          <SearchBox className="mt-4" autoFocusKey={false} />

          <div className="mt-4 grid gap-4 lg:grid-cols-[1.35fr_1fr]">
            <div className="card3-in overflow-hidden">
              <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
                <p className="text-[12.5px] text-muted">Featured models</p>
                <p className="mono text-[11px] text-dim">input / output per 1M</p>
              </div>
              <ul>
                {FEATURED.map((m) => (
                  <li key={m.slug} className="border-b border-line last:border-0">
                    <Link href={modelHref(m)} className="flex items-center gap-3 px-4 py-2.5 hover:bg-surface2/70">
                      <ModelLogo m={m} size={28} />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[13.5px] font-semibold text-head">{m.name}</span>
                        <span className="mono block text-[11px] text-dim">{fmtCtx(m.context)} context</span>
                      </span>
                      <span className="mono shrink-0 text-right text-[12px] text-text">
                        {fmtRate(m.inRate)} <span className="text-dim">/</span> {fmtRate(m.outRate)}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-4">
              <div className="card3-in p-4">
                <div className="flex items-center justify-between">
                  <p className="text-[12.5px] text-muted">AI Compute Token</p>
                  <span className="illus">Draft</span>
                </div>
                <dl className="mt-3 space-y-2.5">
                  {[["Relates to", <span key="r" className="text-[13px] font-semibold text-head">GPU inference capacity</span>], ["Capacity unit", <Tbc key="u" />], ["Holder rights", <Tbc key="h" />]].map(([k, v]) => (
                    <div key={k as string} className="flex items-center justify-between gap-3">
                      <dt className="text-[13px] text-muted">{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="card3-in hidden p-4 sm:block">
                <p className="text-[12.5px] text-muted">Example request</p>
                <pre className="mono mt-2.5 overflow-x-auto text-[11.5px] leading-relaxed text-text">
{`POST YOUR_API_BASE_URL/chat/completions
{
  "model": "${ex.slug}",
  "messages": [{ "role": "user",
    "content": "Hello" }]
}`}
                </pre>
              </div>
            </div>
          </div>
          <p className="mt-3 text-[11.5px] text-dim">{RATES_LABEL}. Layout shown for illustration.</p>
        </div>
      </div>
    </div>
  )
}

/* ---------- Provider strip ---------- */

function ProviderStrip() {
  return (
    <section className="pb-6">
      <div className="wrap text-center">
        <p className="text-[13.5px] text-muted">Models in the catalog come from these providers</p>
        <div className="mx-auto mt-6 flex max-w-[1000px] flex-wrap items-center justify-center gap-x-7 gap-y-4">
          {PROVIDERS.map((p) => (
            <Link key={p} href={`/developers/models?provider=${encodeURIComponent(p)}`} className="inline-flex items-center gap-2 text-[14px] font-semibold text-muted hover:text-head">
              <ProviderLogo provider={p} size={24} />
              {p}
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- Token ---------- */

function TokenCard() {
  const facts: [string, React.ReactNode][] = [
    ["Relates to", <span key="a" className="text-[16px] font-semibold text-head">GPU inference capacity</span>],
    ["Capacity unit", <Tbc key="b" />],
    ["Token terms", <Tbc key="c" />],
    ["Holder rights", <Tbc key="d" />],
  ]
  return (
    <div className="card3 glow-panel p-5 md:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-accent text-[13px] font-extrabold text-bg">AC</span>
          <div>
            <p className="text-[18px] font-semibold text-head">AI Compute Token</p>
            <p className="text-[12.5px] text-muted">Draft summary, details pending</p>
          </div>
        </div>
        <CopyChip value="ai-compute-token" />
      </div>
      <div className="mt-5 grid gap-2 sm:grid-cols-2">
        {facts.map(([k, v]) => (
          <div key={k} className="card3-in p-4">
            <p className="text-[12.5px] text-muted">{k}</p>
            <div className="mt-2">{v}</div>
          </div>
        ))}
      </div>
      <div className="card3-in mt-2 p-4">
        <p className="text-[13.5px] leading-relaxed text-muted">
          <span className="font-semibold text-head">Not the same as model tokens.</span> Model tokens are the small pieces of text a model reads
          and writes in an API call. They are how API usage is billed.
        </p>
      </div>
    </div>
  )
}

function Token() {
  const points = [
    ["A link to real compute", "Each token is intended to relate to GPU capacity that serves real model requests, not to an idea or a future product."],
    ["A defined amount of capacity", "The token will be tied to a clear, published unit, so holders can see exactly what one token stands for."],
    ["A way to use the service", "Holders are expected to be able to apply the token to model usage on AI Compute, under rules set in the token terms."],
  ]
  return (
    <section id="token" className="py-24 md:py-36">
      <div className="wrap grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
        <div>
          <Label icon="token">What the token represents</Label>
          <H2>A simple way to hold and use AI compute.</H2>
          <p className="mt-5 max-w-[520px] text-[16.5px] leading-relaxed text-muted">
            Running AI models takes specialised hardware and a lot of it. The AI Compute Token is designed to put a defined share of that capacity
            into a form people can hold, track and use.
          </p>
          <ul className="check-list mt-8">
            {points.map(([t, d]) => (
              <li key={t}>
                <Check />
                <div>
                  <p className="text-[15.5px] font-semibold text-head">{t}</p>
                  <p className="mt-1 text-[14px] leading-relaxed text-muted">{d}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <TokenCard />
      </div>
    </section>
  )
}

/* ---------- Capacity ---------- */

function Capacity() {
  const rows: [string, React.ReactNode][] = [
    ["Type of capacity", "GPU servers running AI models"],
    ["What it does", "Inference, meaning models answering real requests"],
    ["Where it is used", "Models in the AI Compute catalog"],
    ["Suppliers", <Tbc key="s">Named once agreements are confirmed</Tbc>],
    ["Capacity figures", <Tbc key="c" />],
  ]
  return (
    <section id="capacity" className="border-t border-line py-24 md:py-36">
      <div className="wrap grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
        <div className="card3 order-2 overflow-hidden lg:order-1">
          <div className="flex items-center justify-between px-5 py-4">
            <p className="text-[14px] font-semibold text-head">Capacity at a glance</p>
            <span className="illus">Draft</span>
          </div>
          <dl className="px-3 pb-3">
            {rows.map(([k, v]) => (
              <div key={k} className="card3-in mb-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 px-4 py-3.5 last:mb-0">
                <dt className="text-[13.5px] text-muted">{k}</dt>
                <dd className="text-right text-[14px] font-medium text-text">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="order-1 lg:order-2">
          <Label icon="chip">Compute capacity</Label>
          <H2>The capacity behind every model request.</H2>
          <p className="mt-5 max-w-[520px] text-[16.5px] leading-relaxed text-muted">
            Each time someone asks an AI model a question, a GPU somewhere does the work. That work is called inference. AI Compute sources
            inference capacity and makes it available across its model catalog. It is used to run existing models, not to train new ones.
          </p>
        </div>
      </div>
    </section>
  )
}

/* ---------- Statement ---------- */

function Statement() {
  const stats: [string, string][] = [
    [String(MODELS.length), "models in the catalog today"],
    [String(PROVIDERS.length), "providers, including Anthropic, OpenAI and Google"],
    [fmtCtx(MAX_CTX), "largest context window on a single model"],
  ]
  return (
    <section className="relative overflow-hidden border-t border-line py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(40%_60%_at_0%_100%,rgba(150,130,240,0.09),transparent_72%),radial-gradient(40%_60%_at_100%_100%,rgba(45,212,196,0.05),transparent_72%)]" aria-hidden />
      <div className="wrap relative text-center">
        <h2 className="h-section mx-auto max-w-[920px] text-[32px] md:text-[46px] lg:text-[52px]">
          One API for many models, and one token for <span className="grad-text">the capacity behind them.</span>
        </h2>
        <div className="mx-auto mt-14 grid max-w-[1000px] border-t border-line sm:grid-cols-3">
          {stats.map(([n, l]) => (
            <div key={l} className="px-4 pt-10">
              <p className="text-[48px] font-light tracking-[-0.04em] text-head md:text-[56px]">{n}</p>
              <p className="mx-auto mt-2 max-w-[220px] text-[14.5px] leading-relaxed text-muted">{l}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-[12px] text-dim">Counts from the AI Compute catalog as of 1 Dec 2026.</p>
      </div>
    </section>
  )
}

/* ---------- How it works ---------- */

const COMPARE: [string, React.ReactNode, string][] = [
  ["What it is", "A token linked to a defined amount of GPU capacity", "A unit of text a model reads or writes"],
  ["Who it is for", "Investors, partners and holders", "Developers using the API"],
  ["How it is counted", "Per token, against a published capacity unit", "Per request, as input and output tokens"],
  ["Where you see it", "Token terms and holder reporting", "Model Catalog and Usage Dashboard"],
  ["Price or rate", <Tbc key="p" />, "Set per model, per 1M model tokens"],
]

const FAQ = [
  ["Is the AI Compute Token the same as the tokens in the API?", "No. Model tokens are units of text that AI models read and write, and they are how API usage is counted and billed. The AI Compute Token is a separate token linked to compute capacity."],
  ["What hardware is behind the capacity?", "The capacity runs on GPU servers used for AI inference. We will name suppliers and publish capacity details once agreements are confirmed."],
  ["Can I get the token today?", "Not yet. The token terms and holder rights are still being confirmed. Schedule a meeting if you would like to be kept informed."],
  ["Does holding the token earn a return?", "We are not promising any return or price outcome. The token is being designed around access to and use of compute capacity. Holder rights will be set out in the final terms."],
  ["How will payments work?", "Payment options are planned and not live yet. DiPay.Ai is a planned connection within the Digital Assets Capital ecosystem."],
  ["Who is behind AI Compute?", "AI Compute is powered by Digital Assets Capital LLC and sits alongside DigitalAssetsCapital.Ai and RWA.win."],
]

function HowItWorks() {
  const units = [
    ["GPU hours", "Time a GPU spends running models. A common way to size raw capacity."],
    ["Throughput", "How many model tokens a GPU processes each second for a given model."],
    ["Model tokens processed", "The total input and output text handled, counted per model."],
  ]
  const steps = [
    ["Register", "Create an AI Compute account and pass any checks the terms require."],
    ["Hold the token", "How the token is issued or acquired will be set out in the terms."],
    ["Apply it to usage", "Use it toward API usage across the catalog, at a rate still to be set."],
    ["Track what you use", "See capacity used and model tokens consumed in the dashboard."],
  ]
  return (
    <section id="how" className="border-t border-line py-24 md:py-36">
      <div className="wrap">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
          <div>
            <Label icon="scale">How it works</Label>
            <H2>How capacity is measured.</H2>
            <p className="mt-5 max-w-[500px] text-[16.5px] leading-relaxed text-muted">
              AI compute is usually measured in GPU time or in the amount of text a model processes. We will publish the exact unit behind the
              AI Compute Token before launch.
            </p>
            <ul className="check-list mt-8">
              {units.map(([t, d]) => (
                <li key={t}>
                  <Check />
                  <div>
                    <p className="text-[15.5px] font-semibold text-head">{t}</p>
                    <p className="mt-1 text-[14px] leading-relaxed text-muted">{d}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <p className="text-[14px] font-medium text-text">Unit used for the AI Compute Token</p>
              <Tbc />
            </div>
          </div>

          <div id="compare" className="card3 self-start overflow-hidden">
            <p className="px-5 pt-5 text-[14px] font-semibold text-head">AI Compute Token compared with model tokens</p>
            <div className="overflow-x-auto p-3">
              <table className="w-full min-w-[560px] text-left">
                <thead>
                  <tr>
                    <th className="w-[26%] px-3 py-3" />
                    <th className="px-3 py-3"><span className="rounded-md bg-lav px-2.5 py-1 text-[12.5px] font-semibold text-bg">AI Compute Token</span></th>
                    <th className="px-3 py-3"><span className="rounded-md bg-accent px-2.5 py-1 text-[12.5px] font-semibold text-bg">Model tokens</span></th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARE.map(([k, a, b]) => (
                    <tr key={k} className="border-t border-line">
                      <td className="px-3 py-3.5 text-[13px] font-medium text-muted">{k}</td>
                      <td className="px-3 py-3.5 text-[14px] text-text">{a}</td>
                      <td className="px-3 py-3.5 text-[14px] text-text">{b}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="mt-24 flex flex-wrap items-end justify-between gap-4">
          <h3 className="h-section text-[28px] md:text-[36px]">How holders would use the token</h3>
          <Tbc>Subject to final terms</Tbc>
        </div>
        <div className="mt-8 grid gap-3 md:grid-cols-2 lg:grid-cols-4">
          {steps.map(([t, d]) => (
            <div key={t} className="card3 p-6">
              <p className="text-[17px] font-semibold text-head">{t}</p>
              <p className="mt-2 text-[14px] leading-relaxed text-muted">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- Catalog ---------- */

function CatalogPreview() {
  return (
    <section id="models" className="border-t border-line py-24 md:py-36">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-[640px]">
            <Label icon="code">Developer API</Label>
            <H2>Many models, one API.</H2>
            <p className="mt-5 text-[16.5px] leading-relaxed text-muted">
              Browse {MODELS.length} models from {PROVIDERS.length} providers, including Claude, GPT, Gemini, DeepSeek and Mistral. API usage is
              counted in model tokens, input and output, per model.
            </p>
          </div>
          <Link href="/developers/models" className="btn btn-ghost btn-lg shrink-0">View all models <Arrow /></Link>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-[1.5fr_1fr]">
          <div className="card3 overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-4">
              <p className="text-[14px] font-semibold text-head">Featured models</p>
              <span className="illus !whitespace-normal">{RATES_LABEL}</span>
            </div>
            <ul className="px-3 pb-3">
              {FEATURED.map((m) => (
                <li key={m.slug} className="mb-2 last:mb-0">
                  <Link href={modelHref(m)} className="card3-in flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3.5 hover:border-line2">
                    <ModelLogo m={m} size={34} />
                    <span className="min-w-0 flex-1">
                      <span className="block text-[15px] font-semibold text-head">
                        <span className="text-muted">{m.provider}:</span> {m.name}
                      </span>
                      <span className="mono block truncate text-[11.5px] text-dim">{m.slug}</span>
                    </span>
                    <span className="mono flex gap-4 text-[12px] text-muted">
                      <span>{fmtCtx(m.context)} ctx</span>
                      <span><span className="text-text">{fmtRate(m.inRate)}</span> in</span>
                      <span><span className="text-text">{fmtRate(m.outRate)}</span> out</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="px-5 pb-4 text-[12px] text-dim">Prices per 1M model tokens, from public market listings. AI Compute rates and availability to be confirmed.</p>
          </div>

          <div className="card3 p-5">
            <p className="text-[14px] font-semibold text-head">Browse by provider</p>
            <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-3">
              {PROVIDERS.map((p) => (
                <Link key={p} href={`/developers/models?provider=${encodeURIComponent(p)}`} className="card3-in flex flex-col items-center gap-2 px-2 py-4 text-center hover:border-line2">
                  <LogoTile src={PROVIDER_LOGO[p]} size={32} />
                  <span className="text-[12px] font-medium text-muted">{p}</span>
                </Link>
              ))}
              <Link href="/developers/models" className="card3-in flex flex-col items-center justify-center gap-2 px-2 py-4 text-center text-lav hover:border-line2">
                <Arrow />
                <span className="text-[12px] font-medium">All models</span>
              </Link>
            </div>
          </div>
        </div>
        <p className="mt-4 text-[12px] text-dim">{TRADEMARK_NOTE}</p>
      </div>
    </section>
  )
}

/* ---------- Terms ---------- */

function Terms() {
  const blocks = [
    { t: "Token terms", items: ["Token standard and network", "Total supply and issuance", "How the token is acquired", "Eligibility and jurisdictions", "Transfer rules", "Fees"] },
    { t: "Holder rights", items: ["Access to compute capacity", "Conversion to API usage", "Reserved or priority capacity", "Reporting holders receive", "Redemption or exit", "What the token does not give"] },
  ]
  return (
    <section id="terms" className="border-t border-line py-24 md:py-36">
      <div className="wrap">
        <div className="max-w-[640px]">
          <Label icon="doc">Token terms and holder rights</Label>
          <H2>The details we will confirm before launch.</H2>
          <p className="mt-5 text-[16.5px] leading-relaxed text-muted">
            These stay open until the legal and commercial work is done. We will not show figures here until they are final.
          </p>
        </div>
        <div className="mt-12 grid gap-4 lg:grid-cols-2">
          {blocks.map((b) => (
            <div key={b.t} className="card3 overflow-hidden">
              <div className="flex items-center justify-between px-5 py-4">
                <h3 className="text-[16px] font-semibold text-head">{b.t}</h3>
                <span className="illus">Placeholder</span>
              </div>
              <ul className="px-3 pb-3">
                {b.items.map((it) => (
                  <li key={it} className="card3-in mb-2 flex items-center justify-between gap-4 px-4 py-3 last:mb-0">
                    <span className="text-[14px] text-text">{it}</span>
                    <Tbc />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-6 max-w-[860px] text-[13px] leading-relaxed text-dim">
          The AI Compute Token is still being designed. Nothing on this page is an offer to sell, a solicitation or investment advice, and no return
          or price outcome is implied. Final terms will be published before any token is made available.
        </p>
      </div>
    </section>
  )
}

/* ---------- FAQ and CTA ---------- */

function Faq() {
  return (
    <section id="faq" className="border-t border-line py-24 md:py-36">
      <div className="wrap grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div className="self-start lg:sticky lg:top-28">
          <Label icon="help">FAQ</Label>
          <H2>Questions investors ask first.</H2>
          <p className="mt-5 max-w-[400px] text-[16px] leading-relaxed text-muted">If yours is not here, book a short call and the Digital Assets Capital team will walk you through it.</p>
          <ScheduleMeeting className="btn btn-ghost btn-lg mt-7" />
        </div>
        <div>
          {FAQ.map(([q, a], i) => (
            <details key={q} className="faq3 border-b border-line first:border-t" open={i === 0}>
              <summary className="flex min-h-[64px] items-center justify-between gap-4 py-4 text-[16px] font-medium text-head">
                {q}
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line2 text-muted" aria-hidden>
                  <svg width="12" height="12" viewBox="0 0 12 12">
                    <path d="M1.5 6h9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                    <path className="plus-v origin-center transition-transform" d="M6 1.5v9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                </span>
              </summary>
              <p className="pb-5 pr-10 text-[14.5px] leading-relaxed text-muted">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

function Cta() {
  return (
    <section className="pb-24 md:pb-32">
      <div className="wrap">
        <div className="card3 relative overflow-hidden px-6 py-16 text-center md:px-12 md:py-20">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_70%_at_50%_0%,rgba(150,130,240,0.16),transparent_72%)]" aria-hidden />
          <div className="relative">
            <span className="mx-auto inline-flex h-20 w-20 items-center justify-center rounded-full border border-line2 bg-surface2 shadow-[0_0_44px_-14px_rgba(183,158,242,0.28)]">
              <Image src="/brand/ai-compute-mark.svg" alt="" width={44} height={30} />
            </span>
            <h2 className="h-section mx-auto mt-8 max-w-[720px] text-[32px] md:text-[46px]">Talk to us about the AI Compute Token.</h2>
            <p className="mx-auto mt-4 max-w-[560px] text-[16px] leading-relaxed text-text/75">
              Book 30 minutes with the Digital Assets Capital team to go through the plan, the capacity behind it and the terms as they take shape.
            </p>
            <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <ScheduleMeeting className="btn btn-accent btn-lg btn-glow" />
              <a href={REGISTER_URL} className="btn btn-ghost btn-lg">Register</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <ProviderStrip />
      <Token />
      <Capacity />
      <Statement />
      <HowItWorks />
      <CatalogPreview />
      <Terms />
      <Faq />
      <Cta />
    </>
  )
}
