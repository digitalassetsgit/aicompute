import type { Metadata } from "next"
import { DevCard, DevStub } from "@/components/DevStub"

export const metadata: Metadata = { title: "Developer API" }

export default function Page() {
  return (
    <DevStub title="Developer API" body="One API for DeepSeek, Qwen, Kimi, GLM and other supported chat models, plus image, video and speech models. Browse the catalog and read the docs to plan your integration.">
      <div className="grid gap-4 md:grid-cols-2">
        <DevCard title="OpenAI compatible API">
          The API follows the OpenAI request format for chat models. Tools and client libraries built for OpenAI can be pointed at it by changing the base URL and key.
        </DevCard>
        <DevCard title="Unified AI API gateway" badge="In development">
          A single gateway for API keys, model routing, rate limits, usage metering and cost reports across models. It is in development and not available yet.
        </DevCard>
        <DevCard title="Model catalog">
          Chat, image, video and speech models with provider, modality and context length. Pricing is quote on request.
        </DevCard>
        <DevCard title="Usage and limits" badge="Planned">
          Usage monitoring, token counts and limits for each API key will appear in the usage dashboard after sign in.
        </DevCard>
      </div>
    </DevStub>
  )
}
