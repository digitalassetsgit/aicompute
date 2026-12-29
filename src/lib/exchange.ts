/* Sample token marketplace data for the V5.0 staging previews.
   Every listing here is an Illustrative Example, not a live offer.
   Prices are quote on request until resale pricing is agreed.
   Compute rights are contract terms, not securities. */

export const QUOTE_ON_REQUEST = "Quote on request"

export type TokenCategory = "AI Model" | "GPU Compute" | "AI Infrastructure"

export type TokenListing = {
  id: string
  name: string
  symbol: string
  issuer: string
  provider: string
  region: string
  category: TokenCategory
  compute: string
  supply: string
  available: string
  price: string
  unit: string
  rights: string
  validity: string
  redemption: string
  settlement: string
  status: "Indicative listing" | "In review" | "Coming soon"
  featured?: boolean
}

export const TOKEN_LISTINGS: TokenListing[] = [
  {
    id: "ds-chat",
    name: "DeepSeek Chat Compute Token",
    symbol: "DSCT",
    issuer: "Sample issuer, Asia Pacific",
    provider: "DeepSeek model family",
    region: "Asia Pacific",
    category: "AI Model",
    compute: "Chat model inference, input and output tokens",
    supply: "Illustrative Example supply",
    available: "Illustrative Example availability",
    price: QUOTE_ON_REQUEST,
    unit: "Per 1M blended tokens",
    rights: "Usage rights for model inference during the validity period",
    validity: "Terms set per listing",
    redemption: "Redeemed against usage on the exchange",
    settlement: "Bank transfer in USD, eligible digital settlement",
    status: "Indicative listing",
    featured: true,
  },
  {
    id: "qw-chat",
    name: "Qwen Chat Compute Token",
    symbol: "QWCT",
    issuer: "Sample issuer, Europe",
    provider: "Qwen model family",
    region: "Europe",
    category: "AI Model",
    compute: "Chat model inference, input and output tokens",
    supply: "Illustrative Example supply",
    available: "Illustrative Example availability",
    price: QUOTE_ON_REQUEST,
    unit: "Per 1M blended tokens",
    rights: "Usage rights for model inference during the validity period",
    validity: "Terms set per listing",
    redemption: "Redeemed against usage on the exchange",
    settlement: "Bank transfer in USD",
    status: "In review",
  },
  {
    id: "glm-chat",
    name: "GLM Chat Compute Token",
    symbol: "GLCT",
    issuer: "Sample issuer, North America",
    provider: "GLM model family",
    region: "North America",
    category: "AI Model",
    compute: "Chat model inference, input and output tokens",
    supply: "Illustrative Example supply",
    available: "Illustrative Example availability",
    price: QUOTE_ON_REQUEST,
    unit: "Per 1M blended tokens",
    rights: "Usage rights for model inference during the validity period",
    validity: "Terms set per listing",
    redemption: "Redeemed against usage on the exchange",
    settlement: "Bank transfer in USD, eligible digital settlement",
    status: "Indicative listing",
    featured: true,
  },
  {
    id: "img-compute",
    name: "Image Model Compute Token",
    symbol: "IMCT",
    issuer: "Sample issuer, Asia Pacific",
    provider: "Image model family",
    region: "Asia Pacific",
    category: "AI Model",
    compute: "Image generation, per image",
    supply: "Illustrative Example supply",
    available: "Illustrative Example availability",
    price: QUOTE_ON_REQUEST,
    unit: "Per image",
    rights: "Usage rights for image generation during the validity period",
    validity: "Terms set per listing",
    redemption: "Redeemed against generation on the exchange",
    settlement: "Bank transfer in USD",
    status: "In review",
  },
  {
    id: "h100",
    name: "H100 GPU Capacity Token",
    symbol: "H100C",
    issuer: "Sample GPU operator, North America",
    provider: "NVIDIA H100, 80 GB, 8 GPU node",
    region: "North America",
    category: "GPU Compute",
    compute: "Reserved GPU hours on an 8 GPU node",
    supply: "Illustrative Example supply",
    available: "Illustrative Example availability",
    price: QUOTE_ON_REQUEST,
    unit: "Per GPU hour",
    rights: "Reserved capacity rights for the contract term",
    validity: "1 to 12 months",
    redemption: "Redeemed as reserved GPU capacity",
    settlement: "Bank transfer in USD",
    status: "Coming soon",
  },
  {
    id: "h200",
    name: "H200 GPU Capacity Token",
    symbol: "H200C",
    issuer: "Sample GPU operator, Asia Pacific",
    provider: "NVIDIA H200, 141 GB, 8 GPU node",
    region: "Asia Pacific",
    category: "GPU Compute",
    compute: "Reserved GPU hours on an 8 GPU node",
    supply: "Illustrative Example supply",
    available: "Illustrative Example availability",
    price: QUOTE_ON_REQUEST,
    unit: "Per GPU hour",
    rights: "Reserved capacity rights for the contract term",
    validity: "3 to 12 months",
    redemption: "Redeemed as reserved GPU capacity",
    settlement: "Bank transfer in USD, eligible digital settlement",
    status: "Coming soon",
  },
  {
    id: "wholesale",
    name: "Wholesale Compute Allocation Token",
    symbol: "WCAT",
    issuer: "Sample AI factory, Middle East",
    provider: "Multi model allocation",
    region: "Middle East",
    category: "AI Infrastructure",
    compute: "Blended wholesale allocation across listed models",
    supply: "Illustrative Example supply",
    available: "Illustrative Example availability",
    price: QUOTE_ON_REQUEST,
    unit: "Per 1M blended tokens",
    rights: "Wholesale allocation rights under the contract terms",
    validity: "Terms set per listing",
    redemption: "Redeemed against wholesale usage",
    settlement: "Bank transfer in USD",
    status: "In review",
  },
  {
    id: "white-label",
    name: "White Label Distribution Token",
    symbol: "WLDT",
    issuer: "Sample distribution partner, Europe",
    provider: "Multi model distribution",
    region: "Europe",
    category: "AI Infrastructure",
    compute: "Branded distribution allocation for partner marketplaces",
    supply: "Illustrative Example supply",
    available: "Illustrative Example availability",
    price: QUOTE_ON_REQUEST,
    unit: "Per 1M blended tokens",
    rights: "Resale and distribution rights under the partner agreement",
    validity: "Terms set per listing",
    redemption: "Redeemed against partner distribution usage",
    settlement: "Bank transfer in USD",
    status: "Coming soon",
  },
]

export const TOKEN_CATEGORIES: TokenCategory[] = ["AI Model", "GPU Compute", "AI Infrastructure"]

/* GATPI regional indices from the V5.0 brief. Values are an Illustrative Example, base 100. */
export const GATPI_INDICES: { name: string; value: number }[] = [
  { name: "GATPI Global", value: 100 },
  { name: "GATPI China", value: 96.8 },
  { name: "GATPI India", value: 98.4 },
  { name: "GATPI North America", value: 101.4 },
  { name: "GATPI Europe", value: 103.2 },
]

/* What the exchange covers, from the V5.0 brief. */
export const EXCHANGE_COVERS = [
  "AI Compute Token issuance",
  "AI Compute Token listing",
  "AI Compute Token purchasing",
  "AI Compute Token trading",
  "GPU compute capacity",
  "AI model compute resources",
  "Tokenized compute rights",
  "Global AI compute price discovery",
  "Wholesale AI infrastructure",
  "White label distribution",
  "Institutional procurement",
  "Enterprise API services",
  "Global payment and settlement",
]

/* Nine issuer onboarding steps from the V5.0 brief. */
export const ISSUER_STEPS: [string, string][] = [
  ["Register your company", "Company details, ownership, contacts and jurisdiction."],
  ["Submit your AI compute asset information", "Models, GPU types, capacity, sites and regions."],
  ["Define token structure and underlying rights", "What each token represents and what the holder can redeem."],
  ["Submit supply, capacity and pricing information", "Token supply, available supply, pricing unit and quote basis."],
  ["Upload supporting commercial and legal documents", "Licences, contracts and commercial records."],
  ["Complete KYB and due diligence", "Registration, ownership and sanctions screening."],
  ["Technical and commercial verification", "Serving checks, uptime, latency and commercial terms."],
  ["Submit for exchange listing approval", "The listing is reviewed against exchange requirements."],
  ["Publish approved token listings", "Approved listings go live with status, rights and terms."],
]

/* Partner types and programs from the V5.0 brief. */
export const PARTNER_TYPES = [
  "AI Compute Factories",
  "GPU Data Centers",
  "AI Model Providers",
  "AI Infrastructure Operators",
  "White Label Partners",
  "API Resellers",
  "Global Distributors",
  "Institutional Buyers",
  "Technology Providers",
  "Strategic Investors",
]

export type PartnerProgram = { id: string; title: string; body: string }

export const PARTNER_PROGRAMS: PartnerProgram[] = [
  { id: "factories", title: "AI Factory Partnership", body: "Connect AI compute factories and data centers to token issuance, listing and global buyers." },
  { id: "infrastructure", title: "GPU Infrastructure Partnership", body: "List GPU capacity and model serving capacity for wholesale and institutional demand." },
  { id: "white-label", title: "White Label Partnership", body: "Run your own branded AI marketplace on the AIToken exchange infrastructure." },
  { id: "reseller", title: "Global Reseller Partnership", body: "Resell eligible compute tokens and API access through your own customer base." },
  { id: "regional", title: "Regional Distribution", body: "Distribute AI compute tokens and enterprise API services in your market." },
  { id: "oem", title: "OEM Integration", body: "Embed unified API access, routing and billing into your own products." },
  { id: "supply", title: "AI Compute Supply Partnership", body: "Supply models, GPU capacity and infrastructure to the exchange." },
  { id: "strategic", title: "Strategic Institutional Partnership", body: "Work with the team on procurement, data licensing and market structure." },
]

/* What the exchange is. Used on the About page and in the footer. */
export const EXCHANGE_PILLARS: [string, string][] = [
  ["Issue", "Eligible compute owners define token structure and underlying compute rights."],
  ["List", "Every listing passes KYB, technical and commercial review before it goes live."],
  ["Buy", "Buyers compare tokens by model, GPU type, provider and region, then request a quote."],
  ["Trade", "Exchange Pro stays in demo mode until approvals and settlement are in place."],
  ["Partner", "AI factories, resellers, white label and OEM partners distribute through one exchange."],
  ["Settle", "Settlement options are proposed and labelled, with planned methods marked as planned."],
]
