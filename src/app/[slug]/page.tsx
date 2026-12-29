import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { PageStub } from "@/components/PageStub"
import { PAGES, pageBySlug } from "@/config/pages"

const BUILT = new Set(["", "buy", "list", "wholesale", "developers", "suppliers", "markets", "partners", "book", "about"])

export const dynamicParams = false

export function generateStaticParams() {
  return PAGES.map((p) => p.href.slice(1)).filter((s) => s && !s.includes("/") && !BUILT.has(s)).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  return { title: pageBySlug(slug)?.title ?? "Page" }
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const page = pageBySlug(slug)
  if (!page) notFound()
  return <PageStub page={page} />
}
