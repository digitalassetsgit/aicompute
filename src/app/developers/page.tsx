import type { Metadata } from "next"
import { DevStub } from "@/components/DevStub"

export const metadata: Metadata = { title: "Developer API" }

export default function Page() {
  return <DevStub title="Developer API" body="One API for many AI models. Browse the catalog, read the docs and track model token usage in one place." />
}
