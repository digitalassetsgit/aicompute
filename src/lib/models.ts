import { MODEL_DATA } from "./models.data"

/* Model facts from the supplier model list checked 17 Dec 2026 (see models.data.ts header).
   No prices are stored or shown. Pricing is quote on request until resale rates are set. */

export const MODELS_AS_OF = "17 Dec 2026"
export const QUOTE_LABEL = "Quote on request"
export const SUPPLY_PARTNER = "our API supply partner"

export type Modality = "Text" | "Image" | "Audio" | "Video"
export type ModelModality = "Chat" | "Image" | "Video" | "Speech"

export const FEATURE_LABELS = ["Function calling", "JSON mode", "Image input"] as const

export type Model = {
  slug: string
  name: string
  provider: string
  released: string | null
  modality: ModelModality
  inputs: Modality[]
  outputs: Modality[]
  context: number | null
  maxOutput: number | null
  core: boolean
  features: Record<(typeof FEATURE_LABELS)[number], boolean>
}

export const MODELS: Model[] = MODEL_DATA

const PRIORITY = ["DeepSeek", "Qwen", "Moonshot AI", "Z.ai"]
const provRank = (p: string) => (PRIORITY.includes(p) ? PRIORITY.indexOf(p) : PRIORITY.length)
export const PROVIDERS = Array.from(new Set(MODELS.map((m) => m.provider))).sort((a, b) => provRank(a) - provRank(b) || a.localeCompare(b))
export const MODEL_MODALITIES: ModelModality[] = ["Chat", "Image", "Video", "Speech"]
export const MODALITIES: Modality[] = ["Text", "Image", "Audio", "Video"]

export const bySlug = (slug: string) => MODELS.find((m) => m.slug === slug)

/* Core chat models, in the order DeepSeek, Qwen, Kimi, GLM. */
export const CORE_MODELS = MODELS.filter((m) => m.core)
export const CORE_MODEL_NAMES = CORE_MODELS.map((m) => m.name)

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
export const fmtDate = (iso: string | null) => {
  if (!iso) return "Not listed"
  const [y, m, d] = iso.split("-").map(Number)
  return `${d} ${MONTHS[m - 1]} ${y}`
}
export const fmtMonth = (iso: string | null) => {
  if (!iso) return ""
  const [y, m] = iso.split("-").map(Number)
  return `${MONTHS[m - 1]} ${y}`
}
export const fmtCtx = (n: number | null) => {
  if (!n) return "Not listed"
  if (n >= 1_000_000) return `${parseFloat((n / 1_000_000).toFixed(2))}M`
  return `${Math.round(n / 1000)}K`
}
export const fmtInt = (n: number) => n.toLocaleString("en-US")

const list = (xs: string[]) => (xs.length <= 1 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`)

const MODALITY_LINE: Record<ModelModality, string> = {
  Chat: "A chat model for conversation, writing, coding and analysis.",
  Image: "An image model that creates or edits images from a prompt.",
  Video: "A video model that creates short videos from a prompt.",
  Speech: "A speech model that turns text into spoken audio.",
}

export const summary = (m: Model) => {
  const when = m.released ? ` released ${fmtMonth(m.released)}` : ""
  const ctx = m.modality === "Chat" && m.context ? ` It has a ${fmtCtx(m.context)} token context window.` : ""
  return `${m.provider} model${when}. ${MODALITY_LINE[m.modality]} Accepts ${list(m.inputs).toLowerCase()} input.${ctx}`
}

export const modelHref = (m: Model) => `/developers/models/${m.slug}`
export const findModel = (parts: string[]) => MODELS.find((m) => m.slug === parts.map(decodeURIComponent).join("/"))
