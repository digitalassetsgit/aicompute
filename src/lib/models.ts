import { MODEL_DATA } from "./models.data"

/* Real model facts from a public market listing snapshot (see models.data.ts header).
   Prices are reference list prices only. AI Compute's own rates are not set yet. */

export const RATES_AS_OF = "1 Dec 2026"
export const RATES_LABEL = `Reference list price as of ${RATES_AS_OF}, AI Compute rates to be confirmed`
export const RATES_SHORT = `Reference list prices as of ${RATES_AS_OF}`

export type Modality = "Text" | "Image" | "File" | "Audio" | "Video"
export type Task = "Multimodal" | "Reasoning" | "Text" | "Code"

export const FEATURE_LABELS = ["Function calling", "Structured output", "Reasoning", "Image input", "File input", "Prompt caching"] as const

export type Model = {
  slug: string
  name: string
  provider: string
  released: string
  task: Task
  inputs: Modality[]
  outputs: Modality[]
  context: number
  maxOutput: number | null
  inRate: number
  outRate: number
  cachedRate: number | null
  features: Record<(typeof FEATURE_LABELS)[number], boolean>
}

export const MODELS: Model[] = MODEL_DATA

export const PROVIDERS = Array.from(new Set(MODELS.map((m) => m.provider)))
export const TASKS: Task[] = ["Multimodal", "Reasoning", "Text", "Code"]
export const MODALITIES: Modality[] = ["Text", "Image", "File", "Audio", "Video"]

export const PROVIDER_INITIALS: Record<string, string> = {
  OpenAI: "OA",
  Anthropic: "AN",
  Google: "GO",
  Mistral: "MI",
  DeepSeek: "DS",
  Meta: "ME",
  Qwen: "QW",
  xAI: "XA",
  "Moonshot AI": "MS",
  "Z.ai": "ZA",
  Cohere: "CO",
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
export const fmtDate = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number)
  return `${d} ${MONTHS[m - 1]} ${y}`
}
export const fmtMonth = (iso: string) => {
  const [y, m] = iso.split("-").map(Number)
  return `${MONTHS[m - 1]} ${y}`
}
export const fmtCtx = (n: number) => {
  if (n >= 1_000_000) return `${parseFloat((n / 1_000_000).toFixed(2))}M`
  return `${Math.round(n / 1000)}K`
}
export const fmtRate = (n: number) => {
  if (n === 0) return "$0"
  if (n >= 0.1) return `$${n.toFixed(2)}`
  return `$${parseFloat(n.toFixed(4))}`
}
export const fmtInt = (n: number) => n.toLocaleString("en-US")

const list = (xs: string[]) => (xs.length <= 1 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`)

const TASK_LINE: Record<Task, string> = {
  Multimodal: "Reads more than plain text, so it suits documents, screenshots and mixed inputs.",
  Reasoning: "Works through a problem before it answers, which suits analysis, planning and agents.",
  Text: "A text model for chat, writing, summaries and general tasks.",
  Code: "Built for writing, reviewing and explaining code.",
}

export const summary = (m: Model) =>
  `${m.provider} model released ${fmtMonth(m.released)}. ${TASK_LINE[m.task]} Accepts ${list(m.inputs).toLowerCase()} input with a ${fmtCtx(m.context)} token context window.`

export const modelHref = (m: Model) => `/developers/models/${m.slug}`
export const findModel = (parts: string[]) => MODELS.find((m) => m.slug === parts.map(decodeURIComponent).join("/"))

export const FEATURED_SLUGS = [
  "anthropic/claude-sonnet-5.5",
  "openai/gpt-6.2-sol",
  "google/gemini-4-carbon",
  "deepseek/deepseek-v4.1-flash",
  "mistralai/mistral-large-4-0",
]
export const FEATURED = FEATURED_SLUGS.map((s) => MODELS.find((m) => m.slug === s)).filter((m): m is Model => Boolean(m))
