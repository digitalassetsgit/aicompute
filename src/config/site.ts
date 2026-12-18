/* Every URL that points at a service comes from the environment. There are no hardcoded fallbacks.
   An unset value renders as a disabled link or a "not configured" note. See .env.example for the names. */
export const SITE_NAME = "AIToken.RWA.win"
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? ""
export const LOGIN_URL = process.env.NEXT_PUBLIC_LOGIN_URL ?? ""
export const REGISTER_URL = process.env.NEXT_PUBLIC_REGISTER_URL ?? ""
export const CALENDLY_URL = process.env.NEXT_PUBLIC_CALENDLY_URL ?? ""
/* Where the buyer, supplier and institution forms will post. Target is TBC with Shahzad. Unset means preview only. */
export const FORMS_ENDPOINT = process.env.NEXT_PUBLIC_AITOKEN_FORMS_ENDPOINT ?? ""

/* Public ecosystem sites (plain marketing links, not APIs). */
export const DAC_URL = "https://digitalassetscapital.ai"
export const RWA_URL = "https://rwa.win"
export const DIPAY_URL = "https://dipay.ai"
export const RWAUSD_URL = "https://rwausd.ai"
export const CHAIN_URL = "https://chain.rwa.win"

export type NavLink = { label: string; href: string; note?: string }

export const WAITLIST_HREF = "/token#waitlist"
export const CHECKOUT_HREF = "/token/checkout"

/* Shared top navigation for AIToken.RWA.win V5.1 */
export const MAIN_NAV: NavLink[] = [
  { label: "Models", href: "/developers/models" },
  { label: "Buy", href: "/buy" },
  { label: "Suppliers", href: "/suppliers" },
  { label: "Institutions", href: "/wholesale" },
  { label: "GPU", href: "/gpu" },
  { label: "Developers", href: "/developers" },
]

export const MORE_NAV: NavLink[] = [
  { label: "List Your AI Compute Tokens", href: "/list", note: "Supplier listing application" },
  { label: "Partner With Us", href: "/partners", note: "Supply, resale, white label and API" },
  { label: "Market Data and GATPI", href: "/market-data", note: "Index views and methodology" },
  { label: "Payments and Settlement", href: "/settlement", note: "Proposed settlement options" },
  { label: "Compliance and Trust", href: "/compliance", note: "KYB, licensing and eligibility" },
  { label: "Exchange Pro", href: "/exchange", note: "Demo order book preview" },
  { label: "All pages", href: "/#directory", note: "Directory of every section" },
]

export const TOKEN_LINKS: NavLink[] = [
  { label: "Buy AI Compute Tokens", href: "/buy", note: "Choose models, share usage and request a quote" },
  { label: "AI Compute Token Models", href: "/developers/models", note: "Model list with pricing by quote on request" },
  { label: "Wholesale procurement", href: "/wholesale", note: "RFQ for larger monthly volumes" },
  { label: "Token waitlist", href: WAITLIST_HREF, note: "Launch updates" },
]

export const DEV_LINKS: NavLink[] = [
  { label: "Model Catalog", href: "/developers/models", note: "Browse chat, image, video and speech models" },
  { label: "API Docs", href: "/developers/docs", note: "Quickstart, requests and responses" },
  { label: "Usage Dashboard", href: "/developers/dashboard", note: "Model token usage and spend" },
]

export const RESOURCES: NavLink[] = [
  { label: "FAQ", href: "/#faq" },
  { label: "All pages", href: "/#directory" },
]
