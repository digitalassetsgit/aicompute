import type { Model } from "./models"

/* Provider and model family marks from @lobehub/icons-static-svg 1.107.0 (MIT).
   Stored locally in public/brand/providers. See docs/PROVIDER-LOGOS.md. */

const P = "/brand/providers"

export const PROVIDER_LOGO: Record<string, string> = {
  OpenAI: `${P}/openai.svg`,
  Anthropic: `${P}/anthropic.svg`,
  Google: `${P}/google-color.svg`,
  Mistral: `${P}/mistral-color.svg`,
  DeepSeek: `${P}/deepseek-color.svg`,
  Meta: `${P}/meta-color.svg`,
  Qwen: `${P}/qwen-color.svg`,
  xAI: `${P}/xai.svg`,
  "Moonshot AI": `${P}/moonshot.svg`,
  "Z.ai": `${P}/zai.svg`,
  Cohere: `${P}/cohere-color.svg`,
}

const FAMILY: [RegExp, string][] = [
  [/^Claude/i, `${P}/claude-color.svg`],
  [/^Gemini/i, `${P}/gemini-color.svg`],
  [/^Gemma/i, `${P}/gemma-color.svg`],
  [/^Grok/i, `${P}/grok.svg`],
  [/^Kimi/i, `${P}/kimi-color.svg`],
]

export const logoFor = (m: Model) => FAMILY.find(([re]) => re.test(m.name))?.[1] ?? PROVIDER_LOGO[m.provider]

export const CHIP_LOGOS: Record<string, string> = {
  Claude: `${P}/claude-color.svg`,
  GPT: `${P}/openai.svg`,
  Gemini: `${P}/gemini-color.svg`,
  DeepSeek: `${P}/deepseek-color.svg`,
  Mistral: `${P}/mistral-color.svg`,
  Llama: `${P}/meta-color.svg`,
  Qwen: `${P}/qwen-color.svg`,
  Grok: `${P}/grok.svg`,
}

export const TRADEMARK_NOTE = "Model names and logos are trademarks of their respective owners. Listing does not imply partnership."
