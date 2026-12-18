import { HeroVisual } from "@/components/hero/HeroVisual"
import { QuoteSnapshot } from "@/components/hero/QuoteSnapshot"
import Link from "next/link"
import { ExchangePreview } from "@/components/market/ExchangePreview"
import { GatpiChart } from "@/components/market/GatpiChart"
import { PriceTable } from "@/components/market/PriceTable"
import { QuoteCalculator } from "@/components/market/QuoteCalculator"
import { Arrow, Demo, H2, Illus, MoreLink, Section } from "@/components/ui"
import { PAGES, STATUS_LABEL } from "@/config/pages"
import { CHAIN_URL, DAC_URL, DIPAY_URL, RWAUSD_URL, RWA_URL } from "@/config/site"
import { GPUS, SUPPLIERS } from "@/lib/market"

const ICONS: Record<string, string> = {
  compare: "M4 19h16M7 16V9M12 16V5M17 16v-4",
  calc: "M6 3h12v18H6zM9 7h6M9 11h.01M12 11h.01M15 11h.01M9 15h.01M12 15h.01M15 15h.01",
  chip: "M7 7h10v10H7zM9 3v4M15 3v4M9 17v4M15 17v4M3 9h4M3 15h4M17 9h4M17 15h4",
  buyer: "M4 5h2l2 11h10l2-8H7M10 20h.01M17 20h.01",
  supplier: "M3 21V9l6-4v4l6-4v4l6-4v16zM7 17h2M12 17h2M17 17h1",
  bank: "M3 10 12 4l9 6M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18",
  handshake: "M3 12l4-4 5 3 5-3 4 4-6 6-3-2-3 2zM7 8l5 3",
  code: "m8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14",
  shield: "M12 3 5 6v6c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6z",
}

function Icon({ name, size = 20, className = "" }: { name: string; size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d={ICONS[name]} />
    </svg>
  )
}

function Hero() {
  const doThings = [
    { icon: "compare", title: "Browse available models", body: "See chat, image, video and speech models from DeepSeek, Qwen, Kimi, GLM and others.", href: "/developers/models", cta: "View models" },
    { icon: "calc", title: "Request a quote", body: "Pick your models, enter your expected monthly usage and send a quote request.", href: "#quote", cta: "Open the usage estimator" },
    { icon: "chip", title: "Request dedicated GPU capacity", body: "Send an RFQ for GPU type, quantity, duration and deployment region.", href: "/gpu", cta: "Open GPU RFQ" },
  ]
  return (
    <section className="hero-light relative -mt-[130px] overflow-hidden pt-[130px]">
      
      <div className="wrap relative pb-16 pt-10 md:pb-24 md:pt-16">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-12">
          <div className="text-center lg:text-left">
            <p className="label3 justify-center lg:justify-start" data-hero style={{ "--d": "0ms" } as React.CSSProperties}>AIToken.RWA.win</p>
            <h1 className="h-display mx-auto mt-5 max-w-[980px] text-[42px] sm:text-[54px] md:text-[64px] lg:mx-0 lg:text-[68px]" data-hero style={{ "--d": "90ms" } as React.CSSProperties}>
              The Global Marketplace for <span className="grad-text shimmer">AI Compute Tokens</span>
            </h1>
            <p className="mx-auto mt-6 max-w-[620px] text-[17px] leading-relaxed text-text/85 md:text-[19px] lg:mx-0" data-hero style={{ "--d": "180ms" } as React.CSSProperties}>
              Browse AI models from DeepSeek, Qwen, Kimi, GLM and others, request a quote for your usage and ask for dedicated GPU capacity. Buyers, suppliers and partners each have their own way in.
            </p>
            <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center lg:justify-start" data-hero style={{ "--d": "270ms" } as React.CSSProperties}>
              <Link href="/buy" className="btn btn-accent btn-lg btn-glow">Buy AI Compute Tokens <Arrow /></Link>
              <Link href="/list" className="btn btn-lav btn-lg">List Your AI Compute Tokens</Link>
              <Link href="/partners" className="btn btn-ghost btn-lg hero-partner">Partner With Us</Link>
            </div>
          </div>
          <HeroVisual />
        </div>
        <div className="mt-14 grid gap-3 text-left md:grid-cols-3" data-stagger>
          {doThings.map((d) => (
            <Link key={d.title} href={d.href} className="card3 hov group block p-5 md:p-6">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line2 bg-surface2 text-accent">
                <Icon name={d.icon} />
              </span>
              <h2 className="mt-4 text-[19px] font-semibold text-head">{d.title}</h2>
              <p className="mt-1.5 text-[14.5px] leading-relaxed text-muted">{d.body}</p>
              <span className="mt-4 inline-flex items-center gap-2 text-[14px] font-bold text-accent group-hover:text-accent-h">{d.cta} <Arrow /></span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

function Quote() {
  return (
    <Section id="quote" tone="teal">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="label3">Usage estimator</p>
          <H2>Tell us your usage and request a quote</H2>
          <p className="mt-3 max-w-[620px] text-[16px] text-muted">Pick one or more chat, image, video or speech models and enter the volume you expect each month. The team replies with a quote.</p>
        </div>
        <span className="illus-badge">Quote on request</span>
      </div>
      <div className="mt-8"><QuoteCalculator /></div>
    </Section>
  )
}

function Prices() {
  return (
    <Section id="prices">
      <p className="label3">AI Compute Token models</p>
      <H2>Models available, quote on request</H2>
      <p className="mt-3 max-w-[680px] text-[16px] text-muted">
        Browse featured chat models by provider, modality and context length. Switch tabs to see image, video and speech models. Pricing is provided by quote.
      </p>
      <div className="mt-8 grid items-start gap-4 lg:grid-cols-[1fr_400px]">
        <PriceTable />
        <QuoteSnapshot />
      </div>
      <div className="mt-5"><MoreLink href="/developers/models">Open the model catalog</MoreLink></div>
    </Section>
  )
}

function Index() {
  return (
    <Section id="gatpi" tone="lav">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div>
          <p className="label3">Market data</p>
          <H2>The GATPI index</H2>
          <p className="mt-4 text-[16px] leading-relaxed text-muted">
            GATPI tracks the 70/30 blended price of a basket of AI Compute Token quotes, set to 100 at the start of the period. Switch between 7 day and 30 day views and compare regions.
          </p>
          <p className="mt-3 text-[14.5px] leading-relaxed text-muted">
            The method shown here is illustrative. The basket, weights and data sources are still being agreed, so the values are not market data.
          </p>
          <div className="mt-6"><MoreLink href="/market-data">Market data and methodology</MoreLink></div>
        </div>
        <GatpiChart />
      </div>
    </Section>
  )
}

function Suppliers() {
  return (
    <Section id="suppliers">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="label3">Suppliers</p>
          <H2>Sample suppliers by market</H2>
        </div>
        <Illus />
      </div>
      <div className="card3 mt-8 p-5 md:p-6">
        <p className="text-[17px] font-semibold text-head">Our API supply partner</p>
        <p className="mt-1.5 max-w-[760px] text-[14.5px] leading-relaxed text-muted">
          Our API supply partner hosts DeepSeek, Qwen, Kimi and GLM models, together with other chat models and image, video and speech models, through an OpenAI compatible API.
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">{["DeepSeek", "Qwen", "Kimi", "GLM", "Image", "Video", "Speech"].map((m) => <span key={m} className="tag">{m}</span>)}</div>
        <div className="mt-4"><MoreLink href="/developers/models">Browse the model catalog</MoreLink></div>
      </div>
      <div className="mt-6 flex items-center gap-3"><p className="text-[13.5px] font-semibold text-muted">Sample regional suppliers</p><Illus /></div>
      <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3" data-stagger>
        {SUPPLIERS.map((s) => (
          <Link key={s.id} href={`/suppliers/${s.id}`} className="card3 hov block p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[17px] font-semibold text-head">{s.name}</p>
                <p className="text-[13.5px] text-muted">{s.market}, {s.region}</p>
              </div>
              <span className={s.verification === "KYB complete" ? "state-badge" : "demo-badge"}>{s.verification}</span>
            </div>
            <p className="mt-4 text-[12px] font-semibold uppercase tracking-[0.06em] text-dim">Models</p>
            <div className="mt-1.5 flex flex-wrap gap-1.5">{s.models.map((m) => <span key={m} className="tag">{m}</span>)}</div>
            <p className="mt-3 text-[13.5px] text-muted">GPUs: <span className="text-head">{s.gpus}</span></p>
          </Link>
        ))}
        <Link href="/list" className="card3 hov flex flex-col justify-between p-5">
          <div>
            <p className="text-[17px] font-semibold text-head">Supply AI compute?</p>
            <p className="mt-1.5 text-[14px] text-muted">Apply to list your models and capacity. Listings go live after KYB, technical and commercial review.</p>
          </div>
          <span className="mt-4 inline-flex items-center gap-2 text-[14px] font-bold text-lav">List Your AI Compute Tokens <Arrow /></span>
        </Link>
      </div>
      <div className="mt-5"><MoreLink href="/suppliers">All suppliers</MoreLink></div>
    </Section>
  )
}

function Gpu() {
  return (
    <Section id="gpu" tone="teal">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="label3">GPU capacity</p>
          <H2>Dedicated GPU capacity</H2>
          <p className="mt-3 max-w-[620px] text-[16px] text-muted">When a shared model endpoint is not enough, request reserved GPUs. The RFQ asks for GPU type, quantity, duration and deployment region.</p>
        </div>
        <Illus />
      </div>
      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4" data-stagger>
        {GPUS.map((g) => (
          <div key={g.id} className="card3 hov p-5">
            <p className="text-[17px] font-semibold text-head">{g.gpu}</p>
            <p className="text-[13.5px] text-muted">{g.memory}, {g.config}</p>
            <dl className="mt-4 grid gap-1.5 text-[13.5px]">
              <div className="flex justify-between gap-2"><dt className="text-muted">Region</dt><dd className="text-head">{g.region}</dd></div>
              <div className="flex justify-between gap-2"><dt className="text-muted">Terms</dt><dd className="text-head">{g.terms}</dd></div>
            </dl>
          </div>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link href="/gpu" className="btn btn-accent btn-lg">Request GPU capacity <Arrow /></Link>
        <Link href="/wholesale" className="btn btn-ghost btn-lg">Wholesale token RFQ</Link>
      </div>
    </Section>
  )
}

function Audiences() {
  const items = [
    { icon: "buyer", title: "Buyers", body: "Choose models, share your monthly usage and request a quote.", href: "/buy", cta: "Buy AI Compute Tokens" },
    { icon: "supplier", title: "Suppliers", body: "List models and capacity, then pass review to reach buyers.", href: "/list", cta: "List Your AI Compute Tokens" },
    { icon: "bank", title: "Institutions", body: "Wholesale RFQs by target model, peak TPM and monthly spend.", href: "/wholesale", cta: "Start a wholesale RFQ" },
    { icon: "handshake", title: "Partners", body: "Factory direct supply, authorised resale, white label and API partnerships.", href: "/partners", cta: "Partner With Us" },
    { icon: "code", title: "Developers", body: "An OpenAI compatible API for many models, with a gateway for routing, metering and billing in development.", href: "/developers", cta: "Developer API" },
  ]
  return (
    <Section id="start">
      <p className="label3">Where to start</p>
      <H2>Pick the path that fits you</H2>
      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5" data-stagger>
        {items.map((i) => (
          <Link key={i.title} href={i.href} className="card3 hov group flex flex-col p-5">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line2 bg-surface2 text-lav"><Icon name={i.icon} /></span>
            <p className="mt-4 text-[17px] font-semibold text-head">{i.title}</p>
            <p className="mt-1.5 flex-1 text-[14px] text-muted">{i.body}</p>
            <span className="mt-4 inline-flex items-center gap-2 text-[13.5px] font-bold text-accent group-hover:text-accent-h">{i.cta} <Arrow /></span>
          </Link>
        ))}
      </div>
    </Section>
  )
}

function Exchange() {
  return (
    <Section id="exchange" tone="lav">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="label3">Exchange Pro preview</p>
          <H2>Trade eligible unused compute rights</H2>
          <p className="mt-3 max-w-[640px] text-[16px] text-muted">A simulated order book and limit order preview showing side, quantity, price and estimated notional. Trading stays in demo mode until approvals and integrations are in place.</p>
        </div>
        <Demo />
      </div>
      <div className="mt-8"><ExchangePreview /></div>
      <div className="mt-5"><MoreLink href="/exchange">Open Exchange Pro</MoreLink></div>
    </Section>
  )
}

function Settlement() {
  const opts = [
    { title: "Bank transfer in USD", body: "Invoiced settlement for buyers and suppliers.", state: "Proposed" },
    { title: "Eligible digital settlement", body: "Settlement in eligible digital assets, subject to review.", state: "Proposed" },
    { title: "DiPay", body: "Payments through DiPay.Ai. Integration design is being coordinated.", state: "In development", href: DIPAY_URL },
    { title: "RWAUSD", body: "A planned stablecoin from RWAUSD.Ai. Not available yet.", state: "Planned", href: RWAUSD_URL },
  ]
  return (
    <Section id="settlement" tone="gold">
      <p className="label3">Payments and settlement</p>
      <H2>How settlement is planned to work</H2>
      <p className="mt-3 max-w-[640px] text-[16px] text-muted">These are proposed methods. Payments and transfers on this site are in demo mode and nothing is charged.</p>
      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4" data-stagger>
        {opts.map((o) => (
          <div key={o.title} className="card3 hov flex flex-col p-5">
            <span className={o.state === "Planned" ? "illus-badge self-start" : "demo-badge self-start"}>{o.state}</span>
            <p className="mt-4 text-[17px] font-semibold text-head">{o.title}</p>
            <p className="mt-1.5 flex-1 text-[14px] text-muted">{o.body}</p>
            {o.href ? <a href={o.href} className="mt-4 inline-flex items-center gap-2 text-[13.5px] font-bold text-accent hover:text-accent-h">Visit site <Arrow /></a> : null}
          </div>
        ))}
      </div>
      <div className="mt-5"><MoreLink href="/settlement">Payments and settlement</MoreLink></div>
    </Section>
  )
}

function Compliance() {
  const items = [
    ["Supplier KYB", "Every supplier is checked for registration, ownership and sanctions before listing."],
    ["Model licensing", "Suppliers confirm they hold the rights to offer each model commercially."],
    ["Data residency", "Each listing states where prompts and outputs are processed and stored."],
    ["Customer eligibility", "Some products and regions are limited to eligible customers."],
    ["Transfer restrictions", "Compute rights can only move between eligible parties, and only once trading is approved."],
  ]
  return (
    <Section id="compliance">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="label3"><Icon name="shield" size={16} /> Compliance and trust</p>
          <H2>Checks before anything goes live</H2>
          <div className="mt-6"><MoreLink href="/compliance">Compliance and trust</MoreLink></div>
        </div>
        <ul className="check-list">
          {items.map(([t, b]) => (
            <li key={t}>
              <span className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-accent/15 text-accent" aria-hidden>
                <svg width="12" height="12" viewBox="0 0 12 12"><path d="M2.5 6.2 5 8.5l4.5-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </span>
              <span>
                <span className="block text-[16px] font-semibold text-head">{t}</span>
                <span className="mt-0.5 block text-[14.5px] text-muted">{b}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}

const FAQ = [
  ["What is an AI Compute Token?", "On this marketplace an AI Compute Token is a unit of AI model usage bought from a listed supplier. Full token terms are being finalised and will be published before launch."],
  ["Which models can I use?", "The catalog focuses on DeepSeek, Qwen, Kimi and GLM chat models, with more supported chat models plus image, video and speech models."],
  ["How do I get pricing?", "Pricing is quote on request. Pick your models in the usage estimator, enter your expected monthly usage and send a quote request. The team replies with a quote."],
  ["Is the API compatible with OpenAI tools?", "The API follows the OpenAI request format for chat models, so tools built on OpenAI client libraries can be pointed at it."],
  ["Are the index values live?", "No. GATPI values on this site are an Illustrative Example while data sources are being connected."],
  ["Can I trade or pay on the site today?", "Not yet. Trading, payments and transfers stay in demo mode until the relevant integrations and approvals are in place."],
  ["How does a supplier get listed?", "Apply through List Your AI Compute Tokens. Each application goes through KYB, technical and commercial review."],
  ["We need large volumes. Where do we start?", "Use the wholesale RFQ for target models, peak TPM and monthly spend, or the GPU RFQ if you need dedicated hardware."],
]

function Faq() {
  return (
    <Section id="faq" tone="teal">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="label3">FAQ</p>
          <H2>Common questions</H2>
        </div>
        <div className="divide-y divide-line border-y border-line">
          {FAQ.map(([q, a]) => (
            <details key={q} className="faq3 group py-1">
              <summary className="flex items-center justify-between gap-4 py-4 text-[16.5px] font-semibold text-head hover:text-accent-h">
                {q}
                <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden className="shrink-0 text-lav"><path d="M2 8h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /><path className="plus-v transition-transform" d="M8 2v12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
              </summary>
              <p className="pb-5 text-[15px] leading-relaxed text-muted">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  )
}

function Directory() {
  return (
    <Section id="directory">
      <p className="label3">Directory</p>
      <H2>Every page on AIToken.RWA.win</H2>
      <div className="mt-8 grid gap-2 sm:grid-cols-2 lg:grid-cols-3" data-stagger>
        {PAGES.map((p) => (
          <Link key={p.href} href={p.href} className="hov flex flex-col rounded-xl border border-line bg-surface p-4">
            <span className="flex items-start justify-between gap-3">
              <span className="text-[15px] font-semibold text-head">{p.title}</span>
              <span className={p.status === "preview" ? "state-badge" : "demo-badge"}>{STATUS_LABEL[p.status]}</span>
            </span>
            <span className="mt-1.5 text-[13.5px] text-muted">{p.summary}</span>
          </Link>
        ))}
      </div>
    </Section>
  )
}

function Closing() {
  const eco = [
    ["RWA.win", RWA_URL, "The wider real world assets marketplace"],
    ["DigitalAssetsCapital.Ai", DAC_URL, "The company behind the platform"],
    ["DiPay.Ai", DIPAY_URL, "Payments"],
    ["RWAUSD.Ai", RWAUSD_URL, "Planned stablecoin"],
    ["Chain.RWA.win", CHAIN_URL, "RWA Chain"],
  ]
  return (
    <section className="pb-24 pt-6 md:pb-32">
      <div className="wrap">
        <div className="card3 glow-panel overflow-hidden p-7 text-center md:p-14">
          <h2 className="h-section mx-auto max-w-[760px] text-[30px] md:text-[44px]">Ready to compare, list or partner?</h2>
          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Link href="/buy" className="btn btn-accent btn-lg btn-glow">Buy AI Compute Tokens <Arrow /></Link>
            <Link href="/list" className="btn btn-lav btn-lg">List Your AI Compute Tokens</Link>
            <Link href="/partners" className="btn btn-ghost btn-lg">Partner With Us</Link>
          </div>
          <div className="mt-10 grid gap-2 border-t border-line pt-8 text-left sm:grid-cols-2 lg:grid-cols-5">
            {eco.map(([n, h, d]) => (
              <a key={n} href={h} className="hov rounded-xl border border-line bg-bg p-4">
                <span className="block text-[14.5px] font-bold text-head">{n}</span>
                <span className="mt-0.5 block text-[13px] text-muted">{d}</span>
              </a>
            ))}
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
      <Quote />
      <Prices />
      <Index />
      <Suppliers />
      <Gpu />
      <Audiences />
      <Exchange />
      <Settlement />
      <Compliance />
      <Faq />
      <Directory />
      <Closing />
    </>
  )
}
