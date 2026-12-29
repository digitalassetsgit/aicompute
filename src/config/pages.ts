/* Sitemap for AIToken.RWA.win V5.0, the global AI Compute Token Exchange. "preview" pages are built in this staging. The rest show a holding page. */
export type PageInfo = { no: string; title: string; href: string; summary: string; status: "preview" | "next" | "later" }

export const PAGES: PageInfo[] = [
  { no: "01", title: "Homepage", href: "/", summary: "World's first AI Compute Token Exchange, four entry points, markets, GATPI and directory", status: "preview" },
  { no: "02", title: "Explore All Tokens", href: "/markets", summary: "Token marketplace listings with compute, supply, rights and status", status: "preview" },
  { no: "03", title: "Buy Tokens", href: "/buy", summary: "Choose models, enter monthly usage and request a quote", status: "preview" },
  { no: "04", title: "AI Model Marketplace", href: "/developers/models", summary: "Chat, image, video and speech models, quote on request", status: "preview" },
  { no: "05", title: "Supplier Profile", href: "/suppliers/canada", summary: "Models, regions and verification status", status: "next" },
  { no: "06", title: "GPU Compute Marketplace", href: "/gpu", summary: "Dedicated GPU capacity request form", status: "next" },
  { no: "07", title: "Market Data and GATPI", href: "/market-data", summary: "GATPI Global, China, India, North America and Europe, methodology and regional comparison", status: "next" },
  { no: "08", title: "List Your Token", href: "/list", summary: "Issuer onboarding: register, submit asset, define rights, KYB and listing approval", status: "preview" },
  { no: "09", title: "Suppliers", href: "/suppliers", summary: "Supplier listings organised by market", status: "next" },
  { no: "10", title: "Partner With Us", href: "/partners", summary: "AI factory, GPU, white label, reseller, OEM, regional and strategic partnerships", status: "preview" },
  { no: "11", title: "White Label and Distribution", href: "/white-label", summary: "Brand, territory, segments, resale rights and billing", status: "next" },
  { no: "12", title: "Institutional Procurement", href: "/wholesale", summary: "RFQ with target models, peak TPM, regions and projected monthly spend", status: "preview" },
  { no: "13", title: "Institutional Data Licensing", href: "/institutional-data", summary: "GATPI history, sample CSV and data licensing enquiry", status: "later" },
  { no: "14", title: "Exchange Pro", href: "/exchange", summary: "Simulated order book and limit order preview", status: "later" },
  { no: "15", title: "Developer API", href: "/developers", summary: "Unified API, BYOK, smart model routing, metering and billing", status: "next" },
  { no: "16", title: "API Documentation", href: "/developers/docs", summary: "Quickstart, requests and responses", status: "next" },
  { no: "17", title: "Developer Portal", href: "/developers/dashboard", summary: "Model token usage and spend", status: "next" },
  { no: "18", title: "Book a Meeting", href: "/book", summary: "Institutional and commercial meeting request form", status: "preview" },
  { no: "19", title: "About AIToken", href: "/about", summary: "What the exchange covers, how it works and the global network", status: "preview" },
  { no: "20", title: "Contact Us", href: "/contact", summary: "Talk to the team", status: "next" },
  { no: "21", title: "Payments and Settlement", href: "/settlement", summary: "Proposed fiat and digital settlement, DiPay design, RWAUSD planned", status: "next" },
  { no: "22", title: "Compliance and Trust", href: "/compliance", summary: "Supplier KYB, model licensing, data residency and eligibility", status: "later" },
  { no: "23", title: "AI Compute Token", href: "/token", summary: "Token overview and waitlist", status: "preview" },
  { no: "24", title: "Primary Market", href: "/primary", summary: "Initial listings linked to quotes, GPU RFQs and onboarding", status: "later" },
  { no: "25", title: "RWA Chain Registry", href: "/registry", summary: "Sample compute contract records and planned registry workflow", status: "later" },
  { no: "26", title: "Account Workspaces", href: "/workspace", summary: "Buyer portfolio, issuer dashboard and partner views", status: "later" },
]

export const pageBySlug = (slug: string) => PAGES.find((p) => p.href === "/" + slug)
export const STATUS_LABEL = { preview: "Staging preview", next: "Next staging", later: "Later staging" } as const
