import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { products } from "@/data/products"
import { ProductDetail } from "./ProductDetail"

interface Props {
  params: Promise<{ handle: string }>
}

export async function generateStaticParams() {
  return products.map((p) => ({ handle: p.handle }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { handle } = await params
  const product = products.find((p) => p.handle === handle)
  if (!product) return {}

  return {
    title: product.name,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.tagline,
      type: "website",
    },
  }
}

export default async function ProductPage({ params }: Props) {
  const { handle } = await params
  const product = products.find((p) => p.handle === handle)
  if (!product) notFound()

  const related = products
    .filter((p) => p.id !== product.id)
    .slice(0, 3)

  return <ProductDetail product={product} related={related} />
}
