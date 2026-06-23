"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import {
  ArrowRight,
  Check,
  Star,
  Truck,
  Shield,
  Heart,
} from "@/components/brand/Icons"
import { SleepingDog, RestingCat } from "@/components/brand/Illustrations"
import { type LocalProduct } from "@/data/products"
import { AddToCartButton } from "@/components/shared/AddToCartButton"
import { formatPrice } from "@/lib/shopify"
import { getProductIcon } from "@/lib/product-utils"

interface Props {
  product: LocalProduct
  related: LocalProduct[]
}

export function ProductDetail({ product, related }: Props) {
  const Art = product.art === "cat" ? RestingCat : SleepingDog
  const Icon = getProductIcon(product.iconName)
  const discount = product.compareAt
    ? Math.round(
        ((product.compareAt - product.price) / product.compareAt) * 100
      )
    : 0

  return (
    <section className="bg-cream pt-28 md:pt-36 pb-24">
      {/* breadcrumb */}
      <div className="mx-auto max-w-7xl px-6">
        <nav className="flex items-center gap-2 text-sm text-ink-soft">
          <Link href="/" className="hover:text-terra transition-colors">
            Start
          </Link>
          <span>/</span>
          <Link
            href="/produkte"
            className="hover:text-terra transition-colors"
          >
            Produkte
          </Link>
          <span>/</span>
          <span className="text-ink">{product.name}</span>
        </nav>
      </div>

      {/* product */}
      <div className="mx-auto mt-8 grid max-w-7xl gap-12 px-6 lg:grid-cols-2">
        {/* visual */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative aspect-square overflow-hidden rounded-[2.5rem]"
          style={{ background: product.gradient }}
        >
          <div className="absolute inset-0 bg-grain opacity-60" />
          <Art className="absolute bottom-0 left-1/2 w-[78%] -translate-x-1/2 translate-y-[4%] text-cream/95" />
          <span className="absolute right-6 bottom-6 flex h-12 w-12 items-center justify-center rounded-full bg-cream/90 text-terra-deep shadow-sm">
            <Icon className="h-6 w-6" />
          </span>
          {product.badge && (
            <span className="absolute left-6 top-6 rounded-full bg-cream/90 px-4 py-1.5 font-mono text-xs uppercase tracking-wider text-terra-deep">
              {product.badge}
            </span>
          )}
        </motion.div>

        {/* info */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col"
        >
          <span className="inline-block w-fit rounded-full bg-ink/80 px-3 py-1 text-xs font-medium text-cream">
            {product.pet}
          </span>
          <h1 className="mt-4 font-serif text-4xl leading-tight text-ink md:text-5xl">
            {product.name}
          </h1>
          <p className="mt-2 text-lg text-ink-soft">{product.tagline}</p>

          {/* stars */}
          <div className="mt-4 flex items-center gap-3">
            <span className="flex text-honey">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4" />
              ))}
            </span>
            <span className="text-sm text-ink-soft">4,8 / 5</span>
          </div>

          {/* price */}
          <div className="mt-6 flex items-baseline gap-3">
            <span className="font-sans text-3xl font-bold text-terra">
              {formatPrice(product.price)}
            </span>
            {product.compareAt && (
              <span className="text-lg text-ink-soft line-through">
                {formatPrice(product.compareAt)}
              </span>
            )}
            {discount > 0 && (
              <span className="rounded-full bg-terra-tint px-2.5 py-1 text-xs font-bold text-terra-deep">
                –{discount}%
              </span>
            )}
          </div>

          <p className="mt-1 text-xs text-ink-soft">inkl. MwSt.</p>

          {/* CTA */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <AddToCartButton
              productId={product.id}
              className="group inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-terra px-8 py-4 font-sans text-sm font-bold text-cream transition-colors hover:bg-terra-deep"
            >
              In den Warenkorb
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </AddToCartButton>
          </div>

          {/* trust */}
          <div className="mt-6 flex flex-wrap gap-4 text-sm text-ink-soft">
            <span className="inline-flex items-center gap-1.5">
              <Truck className="h-4 w-4 text-sage-deep" /> 3–8 Tage
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Shield className="h-4 w-4 text-sage-deep" /> 14 Tage Rückgabe
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Heart className="h-4 w-4 text-sage-deep" /> Gratis ab 39 €
            </span>
          </div>

          {/* bullets */}
          <div className="mt-8 rounded-2xl border border-sand-deep bg-card p-6">
            <h3 className="font-serif text-lg text-ink">Das zeichnet es aus</h3>
            <ul className="mt-4 space-y-3">
              {product.bullets.map((b) => (
                <li key={b} className="flex items-start gap-3 text-ink">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sage-tint text-sage-deep">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  {b}
                </li>
              ))}
            </ul>
          </div>

          {/* description */}
          <div className="mt-6">
            <h3 className="font-serif text-lg text-ink">Beschreibung</h3>
            <div
              className="mt-3 prose prose-sm text-ink-soft max-w-none [&_ul]:list-disc [&_ul]:pl-5 [&_li]:mb-1"
              dangerouslySetInnerHTML={{ __html: product.descriptionHtml }}
            />
          </div>
        </motion.div>
      </div>

      {/* related */}
      {related.length > 0 && (
        <div className="mx-auto mt-24 max-w-7xl px-6">
          <h2 className="text-center font-serif text-3xl text-ink md:text-4xl">
            Das könnte dir auch gefallen
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => {
              const RelatedArt =
                p.art === "cat" ? RestingCat : SleepingDog
              return (
                <Link
                  key={p.id}
                  href={`/produkte/${p.handle}`}
                  className="group overflow-hidden rounded-3xl border border-sand-deep bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div
                    className="relative aspect-[5/4] overflow-hidden"
                    style={{ background: p.gradient }}
                  >
                    <div className="absolute inset-0 bg-grain opacity-60" />
                    <RelatedArt className="absolute bottom-0 left-1/2 w-[78%] -translate-x-1/2 translate-y-[6%] text-cream/95 transition-transform duration-300 group-hover:scale-[1.04]" />
                  </div>
                  <div className="p-5">
                    <h3 className="font-serif text-lg text-ink group-hover:text-terra transition-colors">
                      {p.name}
                    </h3>
                    <p className="mt-1 text-sm text-ink-soft">{p.tagline}</p>
                    <p className="mt-3 font-sans font-bold text-terra">
                      {formatPrice(p.price)}
                    </p>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      )}
    </section>
  )
}
