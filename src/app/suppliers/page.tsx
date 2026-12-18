import { PageStub } from "@/components/PageStub"
import { PAGES } from "@/config/pages"

export const metadata = { title: "AI Compute Token Suppliers" }

export default function Page() {
  return <PageStub page={PAGES.find((p) => p.href === "/suppliers")!} />
}
