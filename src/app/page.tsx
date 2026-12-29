import { HeroVisual } from "@/components/hero/HeroVisual"
import { QuoteSnapshot } from "@/components/hero/QuoteSnapshot"
import Link from "next/link"
import { ExchangePreview } from "@/components/market/ExchangePreview"
import { GatpiChart } from "@/components/market/GatpiChart"
import { PriceTable } from "@/components/market/PriceTable"
import { QuoteCalculator } from "@/components/market/QuoteCalculator"
import { Arrow, Demo, H2, Illus, MoreLink, Section } from "@/components/ui"
import { PAGES, STATUS_LABEL } from "@/config/pages"
import { BOOK_HREF, CHAIN_URL, DAC_URL, DIPAY_URL, RWAUSD_URL, RWA_URL } from "@/config/site"
import { EXCHANGE_COVERS, GATPI_INDICES, ISSUER_STEPS, PARTNER_PROGRAMS } from "@/lib/exchange"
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
  token: "M12 3l8 4.5v9L12 21l-8-4.5v-9zM12 8v8M8 10l4 2 4-2",
  globe: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18",
  chart: "M4 20V4M4 20h16M8 16v-5M12 16V8M16 16v-3",
  lock: "M6 11h12v9H6zM8 11V8a4 4 0 0 1 8 0v3",
  layers: "M12 3 3 8l9 5 9-5zM3 13l9 5 9-5",
  calendar: "M4 6h16v15H4zM4 10h16M8 3v4M16 3v4",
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
    { icon: "token", title: "Explore all tokens", body: "Compare AI Compute Token listings by model, GPU type, provider and region.", href: "/markets", cta: "Explore All Tokens" },
    { icon: "compare", title: "Open the model marketplace", body: "See chat, image, video and speech models from DeepSeek, Qwen, Kimi, GLM and others.", href: "/developers/models", cta: "View models" },
    { icon: "chart", title: "Track the GATPI index", body: "See the Global AI Compute Price Index by region and read the methodology.", href: "/market-data", cta: "Open GATPI" },
  ]
  return (
    <section className="hero-light relative -mt-[130px] overflow-hidden pt-[130px]">
      <div className="wrap relative pb-16 pt-10 md:pb-24 md:pt-16">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-12">
          <div className="text-center lg:text-left">
            <p className="label3 justify-center lg:justify-start" data-hero style={{ "--d": "0ms" } as React.CSSProperties}>AIToken.RWA.win</p>
            <h1 className="h-display mx-auto mt-5 max-w-[980px] text-[40px] sm:text-[50px] md:text-[58px] lg:mx-0 lg:text-[62px]" data-hero style={{ "--d": "90ms" } as React.CSSProperties}>
              The World&apos;s First <span className="grad-text shimmer">AI Compute Token Exchange</span>
            </h1>
            <p className="mx-auto mt-5 max-w-[640px] text-[16.5px] font-semibold leading-relaxed text-head md:text-[18px] lg:mx-0" data-hero style={{ "--d": "150ms" } as React.CSSProperties}>
              The Global Exchange for AI Compute Tokens, GPU Infrastructure, AI Models and Tokenized Compute Rights.
            </p>
            <p className="mx-auto mt-3 max-w-[620px] text-[15.5px] leading-relaxed text-text/85 md:text-[16.5px] lg:mx-0" data-hero style={{ "--d": "200ms" } as React.CSSProperties}>
              Discover, issue, list, buy, trade and distribute AI compute tokens through one integrated global marketplace.
            </p>
            <p className="mt-5 text-[15px] font-bold text-lav" data-hero style={{ "--d": "240ms" } as React.CSSProperties}>One Global Exchange. All AI Compute Tokens.</p>
            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:max-w-[600px]" data-hero style={{ "--d": "290ms" } as React.CSSProperties}>
              <Link href="/buy" className="btn btn-accent btn-lg btn-glow">Buy Tokens <Arrow /></Link>
              <Link href="/list" className="btn btn-lav btn-lg">List Your Token</Link>
              <Link href="/partners" className="btn btn-ghost btn-lg">Partner With Us</Link>
              <Link href={BOOK_HREF} className="btn btn-ghost btn-lg">Book a Meeting</Link>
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

function Markets() {
  const items = [
    { icon: "token", title: "AI Compute Tokens", body: "Listed tokens with their underlying compute, supply, rights and validity.", href: "/markets", cta: "Explore all tokens" },
    { icon: "chip", title: "GPU Compute Marketplace", body: "Reserved GPU capacity and tokenized GPU hours from listed operators.", href: "/gpu", cta: "Open GPU marketplace" },
    { icon: "layers", title: "AI Model Marketplace", body: "Chat, image, video and speech models from DeepSeek, Qwen, Kimi, GLM and others.", href: "/developers/models", cta: "Open model marketplace" },
    { icon: "globe", title: "Global Price Comparison", body: "Compare compute across China, India, USA, Canada, Europe and other major markets.", href: "/market-data#compare", cta: "Compare prices" },
    { icon: "chart", title: "GATPI Index", body: "The Global AI Compute Price Index for the world, China, India, North America and Europe.", href: "/market-data", cta: "Open GATPI" },
    { icon: "lock", title: "Tokenized Compute Rights", body: "Tokens that represent compute usage rights, kept separate from financial instruments.", href: "/markets#details", cta: "How tokens work" },
  ]
  return (
    <Section id="markets" tone="lav">
      <p className="label3">Markets</p>
      <H2>One exchange for AI compute tokens and infrastructure</H2>
      <p className="mt-3 max-w-[700px] text-[16px] text-muted">AIToken.RWA.win brings token issuance, listing, purchasing, trading, GPU capacity, AI models, wholesale infrastructure and settlement together in one place.</p>
      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3" data-stagger>
        {items.map((i) => (
          <Link key={i.title} href={i.href} className="card3 hov group flex flex-col p-5">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line2 bg-surface2 text-accent"><Icon name={i.icon} /></span>
            <p className="mt-4 text-[17px] font-semibold text-head">{i.title}</p>
            <p className="mt-1.5 flex-1 text-[14px] leading-relaxed text-muted">{i.body}</p>
            <span className="mt-4 inline-flex items-center gap-2 text-[13.5px] font-bold text-accent group-hover:text-accent-h">{i.cta} <Arrow /></span>
          </Link>
        ))}
      </div>
      <div className="mt-8 flex flex-wrap gap-1.5">{EXCHANGE_COVERS.map((c) => <span key={c} className="tag">{c}</span>)}</div>
    </Section>
  )
}

function Prices() {
  return (
    <Section id="prices">
      <p className="label3">AI Model Marketplace</p>
      <H2>Models available, quote on request</H2>
      <p className="mt-3 max-w-[680px] text-[16px] text-muted">
        Browse featured chat models by provider, modality and context length. Switch tabs to see image, video and speech models. Pricing is provided by quote.
      </p>
      <div className="mt-8 grid items-start gap-4 lg:grid-cols-[1fr_400px]">
        <PriceTable />
        <QuoteSnapshot />
      </div>
      <div className="mt-5"><MoreLink href="/developers/models">Open the AI Model Marketplace</MoreLink></div>
    </Section>
  )
}

function Quote() {
  return (
    <Section id="quote" tone="teal">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="label3">Buy Tokens</p>
          <H2>Tell us your usage and request a quote</H2>
          <p className="mt-3 max-w-[620px] text-[16px] text-muted">Pick one or more chat, image, video or speech models and enter the volume you expect each month. The team replies with a quote and settlement options.</p>
        </div>
        <span className="illus-badge">Quote on request</span>
      </div>
      <div className="mt-8"><QuoteCalculator /></div>
      <div className="mt-5 flex flex-wrap gap-3">
        <Link href="/buy" className="btn btn-accent btn-lg">Buy Tokens <Arrow /></Link>
        <Link href="/markets" className="btn btn-ghost btn-lg">Explore all tokens</Link>
      </div>
    </Section>
  )
}

function Index() {
  return (
    <Section id="gatpi" tone="lav">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div>
          <p className="label3">GATPI, Global AI Compute Price Index</p>
          <H2>The GATPI index</H2>
          <p className="mt-4 text-[16px] leading-relaxed text-muted">
            GATPI tracks the 70/30 blended price of a basket of AI Compute Token quotes, set to 100 at the start of the period. Track the global index and the China, India, North America and Europe indices, and compare regions.
          </p>
          <div className="mt-5 flex flex-wrap gap-1.5">
            {GATPI_INDICES.map((g) => <span key={g.name} className="tag">{g.name}</span>)}
          </div>
          <p className="mt-3 text-[14.5px] leading-relaxed text-muted">
            The method shown here is illustrative. The basket, weights and data sources are still being agreed, so the values are not market data.
          </p>
          <div className="mt-6"><MoreLink href="/market-data">GATPI data and methodology</MoreLink></div>
        </div>
        <GatpiChart />
      </div>
    </Section>
  )
}

function Issuer() {
  return (
    <Section id="list">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="label3">List Your Token</p>
          <H2>List your compute token in nine steps</H2>
          <p className="mt-3 max-w-[660px] text-[16px] text-muted">AI factories, GPU operators, AI infrastructure companies and compute asset owners can list their tokens. Every listing passes KYB, technical and commercial review before it goes live.</p>
        </div>
        <Link href="/list" className="btn btn-lav btn-lg">List Your Token</Link>
      </div>
      <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3" data-stagger>
        {ISSUER_STEPS.map(([t, b], i) => (
          <li key={t} className="card3 hov p-5">
            <span className="mono text-[12px] font-semibold text-accent">Step {i + 1}</span>
            <p className="mt-2 text-[16.5px] font-semibold text-head">{t}</p>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted">{b}</p>
          </li>
        ))}
      </ol>
      <div className="mt-7 flex flex-wrap gap-3">
        <Link href="/list" className="btn btn-accent btn-lg">Start a listing application <Arrow /></Link>
        <Link href="/book" className="btn btn-ghost btn-lg">Talk to the listing team</Link>
      </div>
    </Section>
  )
}

function Partners() {
  const types = ["AI Compute Factories", "GPU Data Centers", "AI Model Providers", "White Label Partners", "API Resellers", "Global Distributors"]
  return (
    <Section id="partners" tone="teal">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="label3">Partner With Us</p>
          <H2>Global partner program</H2>
          <p className="mt-3 max-w-[660px] text-[16px] text-muted">Become a global supplier, distributor, reseller or strategic partner. Run your own branded AI marketplace on the exchange infrastructure.</p>
        </div>
        <Link href="/partners" className="btn btn-lav btn-lg">Partner With Us</Link>
      </div>
      <div className="mt-6 flex flex-wrap gap-1.5">{types.map((t) => <span key={t} className="tag">{t}</span>)}</div>
      <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4" data-stagger>
        {PARTNER_PROGRAMS.map((p) => (
          <Link key={p.id} href={`/partners#${p.id}`} className="card3 hov flex flex-col p-5">
            <p className="text-[16.5px] font-semibold text-head">{p.title}</p>
            <p className="mt-1.5 flex-1 text-[14px] leading-relaxed text-muted">{p.body}</p>
            <span className="mt-4 inline-flex items-center gap-2 text-[13.5px] font-bold text-accent">Learn more <Arrow /></span>
          </Link>
        ))}
      </div>
    </Section>
  )
}

function Meeting() {
  return (
    <Section id="meeting" tone="gold">
      <div className="card3 overflow-hidden p-7 md:p-10">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="label3">Book a Meeting</p>
            <H2>Schedule a meeting with the team</H2>
            <p className="mt-3 max-w-[640px] text-[16px] text-muted">For AI factory owners, compute token issuers, institutional buyers, strategic investors, global partners and enterprise customers. Tell us your purpose, preferred date and preferred time.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <Link href={BOOK_HREF} className="btn btn-accent btn-lg">Book a Meeting <Arrow /></Link>
            <Link href="/wholesale" className="btn btn-ghost btn-lg">Wholesale RFQ</Link>
          </div>
        </div>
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
          <span className="mt-4 inline-flex items-center gap-2 text-[14px] font-bold text-lav">List Your Token <Arrow /></span>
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
          <p className="label3">GPU Compute Marketplace</p>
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
    { icon: "buyer", title: "Buy Tokens", body: "Explore listed tokens, compare prices and request a quote for your usage.", href: "/buy", cta: "Buy Tokens" },
    { icon: "supplier", title: "List Your Token", body: "List models, GPU capacity and compute tokens, then pass review to reach buyers.", href: "/list", cta: "List Your Token" },
    { icon: "bank", title: "Institutions", body: "Wholesale RFQs by target model, peak TPM and monthly spend.", href: "/wholesale", cta: "Institutional procurement" },
    { icon: "handshake", title: "Partners", body: "Factory direct supply, authorised resale, white label and OEM partnerships.", href: "/partners", cta: "Partner With Us" },
    { icon: "code", title: "Developers", body: "One OpenAI compatible API for many models, with routing, metering and billing in development.", href: "/developers", cta: "Developer API" },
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
          <p className="label3">Trade, Exchange Pro preview</p>
          <H2>Trade eligible unused compute rights</H2>
          <p className="mt-3 max-w-[640px] text-[16px] text-muted">A simulated order book and limit order preview showing side, quantity, price and estimated notional. Trading stays in demo mode until approvals, legal structure and settlement are in place.</p>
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
  ["What is AIToken.RWA.win?", "A global exchange for AI compute tokens, GPU infrastructure, AI models and tokenized compute rights. You can discover, issue, list, buy, trade and distribute AI compute tokens through one platform."],
  ["What is an AI Compute Token?", "A contractual right to use a defined amount of AI compute, such as model inference, GPU hours or a wholesale allocation, under the terms shown on its listing. Tokens are kept separate from other digital assets and financial instruments."],
  ["How do I buy tokens?", "Browse listed tokens on Explore All Tokens, compare prices by category and region, then send a quote request with your expected monthly usage. The team replies with a quote, fees and settlement options."],
  ["How do I list my compute token?", "Apply through List Your Token. The nine step process covers registration, asset information, token structure, rights, documents, KYB, verification and listing approval."],
  ["Are the GATPI values live?", "No. GATPI values on this site are an Illustrative Example while data sources are being connected."],
  ["Can I trade or pay on the site today?", "Not yet. Trading, payments and transfers stay in demo mode until the relevant integrations and approvals are in place."],
  ["How do I book a meeting?", "Use Book a Meeting and send the request form with your name, company, business email, country, meeting purpose and preferred date and time."],
  ["We need large volumes. Where do we start?", "Use the wholesale RFQ for target models, peak TPM and monthly spend, or the GPU capacity request if you need dedicated hardware."],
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
          <h2 className="h-section mx-auto max-w-[760px] text-[30px] md:text-[44px]">One Global Exchange. All AI Compute Tokens.</h2>
          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Link href="/buy" className="btn btn-accent btn-lg btn-glow">Buy Tokens <Arrow /></Link>
            <Link href="/list" className="btn btn-lav btn-lg">List Your Token</Link>
            <Link href="/partners" className="btn btn-ghost btn-lg">Partner With Us</Link>
            <Link href={BOOK_HREF} className="btn btn-ghost btn-lg">Book a Meeting</Link>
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
      <Markets />
      <Prices />
      <Quote />
      <Index />
      <Issuer />
      <Partners />
      <Meeting />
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
