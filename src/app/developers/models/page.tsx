import type { Metadata } from "next"
import { Suspense } from "react"
import { Catalog } from "@/components/catalog/Catalog"

export const metadata: Metadata = { title: "Model Catalog" }

export default function Page() {
  return (
    <Suspense>
      <Catalog />
    </Suspense>
  )
}
