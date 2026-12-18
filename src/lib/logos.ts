import type { Model } from "./models"

/* Provider and model family marks from @lobehub/icons-static-svg 1.107.0 (MIT).
   Stored locally in public/brand/providers. See docs/PROVIDER-LOGOS.md.
   Black Forest Labs, Fish Audio, Ling (inclusionAI) also from that package. MOSS AI mark from the official
   OpenMOSS/MOSS-Image repo (assets/logo.svg). XingChenAGI mark from the official TeleAI site logo mark (SVG).
   Tongyi-MAI (Z-Image) and FunAudioLLM marks are the official avatars of those GitHub orgs, saved as PNG.
   Every provider in the catalog is mapped, so no tile is empty. */

const P = "/brand/providers"

export const PROVIDER_LOGO: Record<string, string> = {
  Google: `${P}/google-color.svg`,
  DeepSeek: `${P}/deepseek-color.svg`,
  Qwen: `${P}/qwen-color.svg`,
  "Moonshot AI": `${P}/moonshot.svg`,
  "Z.ai": `${P}/zai.svg`,
  "Black Forest Labs": `${P}/bfl.svg`,
  ByteDance: `${P}/bytedance-color.svg`,
  "Fish Audio": `${P}/fishaudio.svg`,
  FunAudioLLM: `${P}/funaudiollm.png`,
  LongCat: `${P}/longcat-color.svg`,
  "MOSS AI": `${P}/moss-color.svg`,
  MiniMax: `${P}/minimax-color.svg`,
  "Tongyi-MAI": `${P}/zimage-color.png`,
  XingChenAGI: `${P}/xingchen-color.svg`,
  inclusionAI: `${P}/ling-color.svg`,
}

const FAMILY: [RegExp, string][] = [
  [/^gemma/i, `${P}/gemma.svg`],
  [/^Kimi/i, `${P}/kimi-color.svg`],
]

export const logoFor = (m: Model) => FAMILY.find(([re]) => re.test(m.name))?.[1] ?? PROVIDER_LOGO[m.provider]

export const TRADEMARK_NOTE = "Model names and logos are trademarks of their respective owners. Listing does not imply partnership."
