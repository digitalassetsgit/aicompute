/* Every URL that points at a service comes from the environment. There are no hardcoded fallbacks.
   An unset value renders as a disabled link or a "not configured" note. See .env.example for the names. */
export const SITE_NAME = "AIToken.RWA.win"
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? ""
export const LOGIN_URL = process.env.NEXT_PUBLIC_LOGIN_URL ?? ""
export const REGISTER_URL = process.env.NEXT_PUBLIC_REGISTER_URL ?? ""
export const CALENDLY_URL = process.env.NEXT_PUBLIC_CALENDLY_URL ?? ""
/* Where the buyer, supplier, institution, partner and meeting forms will post. Target is TBC with Shahzad. Unset means preview only. */
export const FORMS_ENDPOINT = process.env.NEXT_PUBLIC_AITOKEN_FORMS_ENDPOINT ?? ""

/* Public ecosystem sites (plain marketing links, not APIs). */
export const DAC_URL = "https://digitalassetscapital.ai"
export const RWA_URL = "https://rwa.win"
export const DIPAY_URL = "https://dipay.ai"
export const RWAUSD_URL = "https://rwausd.ai"
export const CHAIN_URL = "https://chain.rwa.win"

export type NavLink = { label: string; href: string; note?: string }
export type NavGroup = { label: string; href?: string; align?: "right"; items?: NavLink[] }

export const WAITLIST_HREF = "/token#waitlist"
export const CHECKOUT_HREF = "/token/checkout"
export const BOOK_HREF = "/book"

/* Shared top navigation for AIToken.RWA.win V5.0, the global AI Compute Token Exchange. */
export const NAV_GROUPS: NavGroup[] = [
  {
    label: "Markets",
    items: [
      { label: "Explore All Tokens", href: "/markets", note: "Token listings and their underlying compute" },
      { label: "AI Compute Tokens", href: "/markets#tokens", note: "Tokens for model usage and compute rights" },
      { label: "GPU Compute Marketplace", href: "/gpu", note: "Dedicated GPU capacity requests" },
      { label: "AI Model Marketplace", href: "/developers/models", note: "Chat, image, video and speech models" },
      { label: "Global Price Comparison", href: "/market-data#compare", note: "Model and GPU price views by region" },
      { label: "GATPI Index", href: "/market-data", note: "Global AI Compute Price Index" },
    ],
  },
  {
    label: "Buy Tokens",
    items: [
      { label: "Browse All Tokens", href: "/markets", note: "Every listed token" },
      { label: "Featured Tokens", href: "/markets#featured", note: "Highlighted listings" },
      { label: "Compare Token Prices", href: "/markets#compare", note: "Side by side by category and region" },
      { label: "Token Details", href: "/markets#details", note: "Rights, validity and redemption terms" },
      { label: "Purchase Tokens", href: "/buy", note: "Choose models, share usage and request a quote" },
      { label: "My Portfolio", href: "/workspace", note: "Holdings and transaction history" },
    ],
  },
  {
    label: "List Your Token",
    items: [
      { label: "Token Issuance", href: "/list#issuance", note: "How compute becomes a listed token" },
      { label: "List Your Compute Token", href: "/list", note: "Issuer onboarding, nine steps" },
      { label: "Submit a Token", href: "/list#submit", note: "Start an application" },
      { label: "Issuer Registration", href: "/list#register", note: "Company details and contacts" },
      { label: "Listing Requirements", href: "/list#requirements", note: "KYB, verification and approval" },
      { label: "Issuer Dashboard", href: "/workspace", note: "Listings, supply, pricing and documents" },
    ],
  },
  {
    label: "Trade",
    items: [
      { label: "Exchange Pro", href: "/exchange", note: "Institutional trading interface preview" },
      { label: "Market Overview", href: "/exchange#overview", note: "Token market overview" },
      { label: "Token Prices", href: "/markets", note: "Quote on request" },
      { label: "Order Book", href: "/exchange#orderbook", note: "Simulated bid and ask preview" },
      { label: "Trading History", href: "/exchange#history", note: "Demo trades only" },
    ],
  },
  {
    label: "Partners",
    items: [
      { label: "Partner With Us", href: "/partners", note: "Global partner program" },
      { label: "AI Factory Partners", href: "/partners#factories", note: "Compute factories and data centers" },
      { label: "GPU Infrastructure Partners", href: "/partners#infrastructure", note: "GPU operators and model providers" },
      { label: "White Label Program", href: "/white-label", note: "Run your own branded marketplace" },
      { label: "Global Reseller Program", href: "/partners#reseller", note: "API resellers and distributors" },
      { label: "OEM Partnerships", href: "/partners#oem", note: "Technology and OEM integration" },
      { label: "Regional Distribution", href: "/partners#regional", note: "Market by market distribution" },
    ],
  },
  {
    label: "Institutions",
    items: [
      { label: "Institutional Procurement", href: "/wholesale", note: "RFQ by model, peak TPM and spend" },
      { label: "Wholesale Compute", href: "/wholesale#wholesale", note: "Volume compute procurement" },
      { label: "Enterprise Solutions", href: "/wholesale#enterprise", note: "Enterprise API and billing" },
      { label: "Institutional Data Licensing", href: "/institutional-data", note: "GATPI history and data access" },
      { label: "Strategic Partnerships", href: "/partners#strategic", note: "Strategic and institutional partners" },
    ],
  },
  {
    label: "Developers",
    items: [
      { label: "Unified API", href: "/developers", note: "One OpenAI compatible API for many models" },
      { label: "BYOK", href: "/developers#byok", note: "Bring your own key" },
      { label: "Smart Model Routing", href: "/developers#routing", note: "Routing, failover and cost control" },
      { label: "API Documentation", href: "/developers/docs", note: "Quickstart, requests and responses" },
      { label: "SDK", href: "/developers/docs#sdk", note: "Client setup" },
      { label: "Developer Portal", href: "/developers/dashboard", note: "Usage metering and spend" },
    ],
  },
  {
    label: "About",
    align: "right",
    items: [
      { label: "About AIToken", href: "/about", note: "What the exchange covers" },
      { label: "How It Works", href: "/about#how-it-works", note: "Issue, list, buy and settle" },
      { label: "Global Network", href: "/about#network", note: "Providers, regions and partners" },
      { label: "Compliance & Trust", href: "/compliance", note: "KYB, licensing and eligibility" },
      { label: "Contact Us", href: "/contact", note: "Talk to the team" },
    ],
  },
]

/* Kept for older links in other pages. */
export const MAIN_NAV: NavLink[] = NAV_GROUPS.filter((g) => g.href).map((g) => ({ label: g.label, href: g.href! }))
export const MORE_NAV: NavLink[] = NAV_GROUPS.filter((g) => g.items).flatMap((g) => g.items!).slice(0, 8)

export const TOKEN_LINKS: NavLink[] = [
  { label: "Buy Tokens", href: "/buy", note: "Choose models, share usage and request a quote" },
  { label: "Explore All Tokens", href: "/markets", note: "Token listings with underlying compute" },
  { label: "Wholesale procurement", href: "/wholesale", note: "RFQ for larger monthly volumes" },
  { label: "Token waitlist", href: WAITLIST_HREF, note: "Launch updates" },
]

export const DEV_LINKS: NavLink[] = [
  { label: "AI Model Marketplace", href: "/developers/models", note: "Browse chat, image, video and speech models" },
  { label: "API Docs", href: "/developers/docs", note: "Quickstart, requests and responses" },
  { label: "Usage Dashboard", href: "/developers/dashboard", note: "Model token usage and spend" },
]

export const RESOURCES: NavLink[] = [
  { label: "FAQ", href: "/#faq" },
  { label: "All pages", href: "/#directory" },
]
