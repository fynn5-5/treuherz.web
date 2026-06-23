"use client"

import { useState } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowRight } from "@/components/brand/Icons"
import { SleepingDog, RestingCat } from "@/components/brand/Illustrations"
import { products, type LocalProduct } from "@/data/products"
import { AddToCartButton } from "@/components/shared/AddToCartButton"
import { formatPrice } from "@/lib/shopify"
import { getProductIcon } from "@/lib/product-utils"
import { cn } from "@/lib/utils"

const filters = [
  { label: "Alle", value: "alle" },
  { label: "Hund", value: "hund" },
  { label: "Katze", value: "katze" },
]

function ProductCard({ product }: { product: LocalProduct }) {
  const Icon = getProductIcon(product.iconName)
  const Art = product.art === "cat" ? RestingCat : SleepingDog
  const discount = product.compareAt
    ? Math.round(((product.compareAt - product.price) / product.compareAt) * 100)
    : 0

  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      className="group flex flex-col overflow-hidden rounded-3xl border border-sand-deep bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_44px_-26px_rgba(43,39,36,0.4)]"
    >
      <Link
        href={`/produkte/${product.handle}`}
        className="relative aspect-[5/4] overflow-hidden"
        style={{ background: product.gradient }}
      >
        <div className="absolute inset-0 bg-grain opacity-60" />
        <Art className="absolute bottom-0 left-1/2 w-[78%] -translate-x-1/2 translate-y-[6%] text-cream/95 transition-transform duration-300 group-hover:scale-[1.04]" />
        <span className="absolute right-4 bottom-4 flex h-9 w-9 items-center justify-center rounded-full bg-cream/90 text-terra-deep shadow-sm">
          <Icon className="h-5 w-5" />
        </span>
        {product.badge && (
          <span className="absolute left-4 top-4 rounded-full bg-cream/90 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-terra-deep">
            {product.badge}
          </span>
        )}
        {discount > 0 && (
          <span className="absolute left-4 bottom-4 rounded-full bg-terra px-2.5 py-1 text-[11px] font-bold text-cream">
            –{discount}%
          </span>
        )}
        <span className="absolute right-4 top-4 rounded-full bg-ink/80 px-2.5 py-1 text-[11px] font-medium text-cream">
          {product.pet}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <Link href={`/produkte/${product.handle}`}>
          <h3 className="font-serif text-xl text-ink hover:text-terra transition-colors">
            {product.name}
          </h3>
        </Link>
        <p className="mt-1 text-sm text-ink-soft">{product.tagline}</p>

        <ul className="mt-3 space-y-1">
          {product.bullets.slice(0, 2).map((b) => (
            <li
              key={b}
              className="flex items-start gap-2 text-xs text-ink-soft"
            >
              <span className="mt-0.5 h-1 w-1 shrink-0 rounded-full bg-terra" />
              {b}
            </li>
          ))}
        </ul>

        <div className="mt-4 flex items-center justify-between border-t border-sand-deep/70 pt-4">
          <div className="flex items-baseline gap-2">
            <span className="font-sans text-lg font-bold text-terra">
              {formatPrice(product.price)}
            </span>
            {product.compareAt && (
              <span className="text-sm text-ink-soft line-through">
                {formatPrice(product.compareAt)}
              </span>
            )}
          </div>
          <AddToCartButton
            productId={product.id}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-terra text-cream transition-colors hover:bg-terra-deep"
          >
            <ArrowRight className="h-4 w-4" />
          </AddToCartButton>
        </div>
      </div>
    </motion.article>
  )
}

export function ProductGrid() {
  const [filter, setFilter] = useState("alle")

  const filtered = products.filter((p) => {
    if (filter === "alle") return true
    if (filter === "hund") return p.pet === "Hund" || p.pet === "Hund & Katze"
    if (filter === "katze")
      return p.pet === "Katze" || p.pet === "Hund & Katze"
    return true
  })

  return (
    <>
      <div className="mt-10 flex justify-center gap-2">
        {filters.map((f) => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={cn(
              "rounded-full px-5 py-2.5 font-sans text-sm font-bold transition-colors",
              filter === f.value
                ? "bg-terra text-cream"
                : "border border-sand-deep bg-card text-ink hover:bg-sand"
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </AnimatePresence>
      </div>
    </>
  )
}
