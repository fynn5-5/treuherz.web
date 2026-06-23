"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight } from "@/components/brand/Icons"
import { SleepingDog, RestingCat } from "@/components/brand/Illustrations"
import { products, type LocalProduct } from "@/data/products"
import { AddToCartButton } from "@/components/shared/AddToCartButton"
import { formatPrice } from "@/lib/shopify"
import { getProductIcon } from "@/lib/product-utils"

function ProductCard({ product, index }: { product: LocalProduct; index: number }) {
  const Icon = getProductIcon(product.iconName)
  const Art = product.art === "cat" ? RestingCat : SleepingDog

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col overflow-hidden rounded-3xl border border-sand-deep bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_44px_-26px_rgba(43,39,36,0.4)]"
    >
      <Link href={`/produkte/${product.handle}`} className="relative aspect-[5/4] overflow-hidden" style={{ background: product.gradient }}>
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

export function Products() {
  return (
    <section id="shop" className="bg-sand px-6 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-terra">
            Die Kollektion
          </p>
          <h2 className="mt-4 font-serif text-4xl leading-tight text-ink md:text-5xl">
            Kleine Dinge, die den{" "}
            <span className="italic text-terra">großen Unterschied</span>{" "}
            machen
          </h2>
          <p className="mt-4 text-lg text-ink-soft">
            Sechs Lieblinge für mehr Wohlbefinden auf vier Pfoten – kuratiert,
            getestet und bereit für ein glückliches Zuhause.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/produkte"
            className="group inline-flex items-center gap-2 rounded-full border border-sand-deep bg-card px-8 py-3.5 font-sans text-sm font-bold text-ink transition-colors hover:bg-terra hover:text-cream hover:border-terra"
          >
            Alle Produkte ansehen
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  )
}
