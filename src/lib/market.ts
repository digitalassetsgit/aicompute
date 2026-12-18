/* Sample marketplace data for the V5.1 staging previews.
   Every supplier, GPU rate and index value here is an Illustrative Example, not a live quote.
   Per model token prices are hidden until resale pricing is set. Quotes are on request.
   Real data sources and API access are to be agreed with Shahzad. */

export const ILLUSTRATIVE = "Illustrative Example"

export type Region = "North America" | "Europe" | "Asia Pacific" | "Middle East"
export const REGIONS: Region[] = ["North America", "Europe", "Asia Pacific", "Middle East"]

/* Sample suppliers for the staging preview. Model names come from the approved model list. */
export type Supplier = { id: string; name: string; market: string; region: Region; models: string[]; gpus: string; verification: "KYB complete" | "KYB in review" | "Technical review" }

export const SUPPLIERS: Supplier[] = [
  { id: "canada", name: "Canada Sample Supplier", market: "Toronto", region: "North America", models: ["DeepSeek-V4.1-Flash", "Qwen3.8-27B", "GLM-5.3-Flash"], gpus: "H100 and H200", verification: "KYB complete" },
  { id: "us-east", name: "US East Sample Supplier", market: "Virginia", region: "North America", models: ["DeepSeek-V4-Flash-0731", "Kimi-K3"], gpus: "H100", verification: "Technical review" },
  { id: "frankfurt", name: "Frankfurt Sample Supplier", market: "Frankfurt", region: "Europe", models: ["Qwen3.6-35B-A3B", "GLM-5.3"], gpus: "H100 and L40S", verification: "KYB in review" },
  { id: "singapore", name: "Singapore Sample Supplier", market: "Singapore", region: "Asia Pacific", models: ["DeepSeek-V4.1-Flash", "Qwen3.8-2.4T-A95B", "Kimi-K3.1-Pro"], gpus: "H200", verification: "KYB complete" },
  { id: "dubai", name: "UAE Sample Supplier", market: "Dubai", region: "Middle East", models: ["GLM-5.2", "DeepSeek-V3.2"], gpus: "H100", verification: "Technical review" },
]

export const supplierById = (id: string) => SUPPLIERS.find((s) => s.id === id)

export const usd = (n: number, digits = 2) =>
  "US$" + n.toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits })

export type GpuConfig = { id: string; gpu: string; memory: string; config: string; region: Region; terms: string; hourly: number }
export const GPUS: GpuConfig[] = [
  { id: "g1", gpu: "NVIDIA H100", memory: "80 GB", config: "8 GPU node", region: "North America", terms: "1 to 12 months", hourly: 2.4 },
  { id: "g2", gpu: "NVIDIA H200", memory: "141 GB", config: "8 GPU node", region: "Asia Pacific", terms: "3 to 12 months", hourly: 3.2 },
  { id: "g3", gpu: "NVIDIA L40S", memory: "48 GB", config: "4 GPU node", region: "Europe", terms: "1 to 6 months", hourly: 1.1 },
  { id: "g4", gpu: "NVIDIA H100", memory: "80 GB", config: "Cluster of 32", region: "Middle East", terms: "6 to 24 months", hourly: 2.2 },
]

/* GATPI sample series, base 100. Deterministic so screenshots are stable. */
function series(days: number, seed: number) {
  const out: number[] = []
  let v = 100
  let s = seed
  for (let i = 0; i < days; i++) {
    s = (s * 9301 + 49297) % 233280
    const r = s / 233280 - 0.52
    v = Math.max(80, v + r * 1.6)
    out.push(Math.round(v * 100) / 100)
  }
  return out
}
export const GATPI_30 = series(30, 7)
export const GATPI_7 = GATPI_30.slice(-7)
export const GATPI_REGIONS: { region: Region; value: number }[] = [
  { region: "North America", value: 101.4 },
  { region: "Europe", value: 103.2 },
  { region: "Asia Pacific", value: 96.8 },
  { region: "Middle East", value: 99.1 },
]

/* Simulated order book for Exchange Pro. Price is USD per 1M blended tokens, quantity in million tokens. */
export const BOOK = {
  asks: [
    { price: 0.62, qty: 4200 },
    { price: 0.61, qty: 2600 },
    { price: 0.6, qty: 1800 },
  ],
  bids: [
    { price: 0.58, qty: 2100 },
    { price: 0.57, qty: 3500 },
    { price: 0.56, qty: 5000 },
  ],
}

/* Wholesale spend levels from the V5.1 brief. */
export const SPEND_LEVELS = [200000, 300000, 400000, 500000, 600000, 700000, 800000, 900000, 1000000]
export const spendLabel = (n: number) => (n >= 1000000 ? "US$1 million+" : "US$" + n.toLocaleString("en-US") + "+")
