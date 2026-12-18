/* The 19 pages from the AIToken.RWA.win V5.1 brief. "preview" pages are built in this staging. The rest show a holding page. */
export type PageInfo = { no: string; title: string; href: string; summary: string; status: "preview" | "next" | "later" }

export const PAGES: PageInfo[] = [
  { no: "01", title: "Homepage", href: "/", summary: "Overview, usage estimator, model list, index, suppliers and directory", status: "preview" },
  { no: "02", title: "AI Compute Token Models", href: "/market", summary: "Model, provider, modality and context length, with pricing by quote on request", status: "next" },
  { no: "03", title: "Buy AI Compute Tokens", href: "/buy", summary: "Choose models, enter monthly usage and send a quote request", status: "preview" },
  { no: "04", title: "AI Compute Token Suppliers", href: "/suppliers", summary: "Supplier listings organised by market", status: "next" },
  { no: "05", title: "Supplier Profile", href: "/suppliers/canada", summary: "Models, regions and verification status", status: "next" },
  { no: "06", title: "List Your AI Compute Tokens", href: "/list", summary: "Supplier application with KYB, technical and commercial review", status: "preview" },
  { no: "07", title: "Partner With Us", href: "/partners", summary: "Factory direct supply, authorised resale, white label and API partnerships", status: "next" },
  { no: "08", title: "Wholesale AI Compute Token Procurement", href: "/wholesale", summary: "RFQ with target models, peak TPM, regions and projected monthly spend", status: "preview" },
  { no: "09", title: "White Label and Distribution", href: "/white-label", summary: "Brand, territory, segments, resale rights and billing", status: "next" },
  { no: "10", title: "GPU Marketplace", href: "/gpu", summary: "Dedicated GPU capacity request form", status: "next" },
  { no: "11", title: "Market Data and GATPI", href: "/market-data", summary: "7 day and 30 day index views, regions and methodology", status: "next" },
  { no: "12", title: "Institutional Data API", href: "/institutional-data", summary: "Example history, sample CSV and data licensing enquiry", status: "later" },
  { no: "13", title: "Developer API", href: "/developers", summary: "Model discovery, quotes, routing, metering and billing", status: "next" },
  { no: "14", title: "Payments and Settlement", href: "/settlement", summary: "Proposed fiat and digital settlement, DiPay design, RWAUSD planned", status: "next" },
  { no: "15", title: "Compliance and Trust", href: "/compliance", summary: "Supplier KYB, model licensing, data residency and eligibility", status: "later" },
  { no: "16", title: "Exchange Pro", href: "/exchange", summary: "Simulated order book and limit order preview", status: "later" },
  { no: "17", title: "Primary Market", href: "/primary", summary: "Initial listings linked to quotes, GPU RFQs and onboarding", status: "later" },
  { no: "18", title: "RWA Chain Registry", href: "/registry", summary: "Sample compute contract records and planned registry workflow", status: "later" },
  { no: "19", title: "Account Workspaces", href: "/workspace", summary: "Customer, supplier and BD views", status: "later" },
]

export const pageBySlug = (slug: string) => PAGES.find((p) => p.href === "/" + slug)
export const STATUS_LABEL = { preview: "Staging preview", next: "Next staging", later: "Later staging" } as const
