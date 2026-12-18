import { notFound } from "next/navigation"
import { PageStub } from "@/components/PageStub"
import { PAGES } from "@/config/pages"
import { SUPPLIERS } from "@/lib/market"

export const dynamicParams = false
export function generateStaticParams() {
  return SUPPLIERS.map((s) => ({ id: s.id }))
}
export const metadata = { title: "Supplier Profile" }

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const s = SUPPLIERS.find((x) => x.id === id)
  if (!s) notFound()
  const base = PAGES.find((p) => p.no === "05")!
  return <PageStub page={{ ...base, title: `Supplier Profile: ${s.name}` }} />
}
