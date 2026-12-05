import type { Metadata } from "next"
import { DevStub } from "@/components/DevStub"

export const metadata: Metadata = { title: "Usage Dashboard" }

export default function Page() {
  return <DevStub title="Usage Dashboard" body="Model token usage, spend and limits for each API key, after you sign in." />
}
