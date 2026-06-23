"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, Star, Truck, Shield } from "@/components/brand/Icons"
import { SleepingDog } from "@/components/brand/Illustrations"
import { heroProduct } from "@/data/products"
import { AddToCartButton } from "@/components/shared/AddToCartButton"
import { formatPrice } from "@/lib/shopify"

export function Hero() {
  const p = heroProduct
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-cream bg-grain pt-28 md:pt-36 pb-20"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full opacity-60 blur-3xl"
        style={{
          background: "radial-gradient(circle,#f6ddd2 0%,transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-40 -left-32 h-96 w-96 rounded-full opacity-50 blur-3xl"
        style={{
          background: "radial-gradient(circle,#e2ebe2 0%,transparent 70%)",
        }}
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-sage-tint px-4 py-1.5 font-mono text-xs uppercase tracking-[0.18em] text-sage-deep">
            <span className="h-1.5 w-1.5 rounded-full bg-sage-deep" />
            Versand aus dem EU-Lager
          </span>

          <h1 className="mt-6 font-serif text-5xl leading-[1.02] tracking-tight text-ink sm:text-6xl md:text-7xl">
            Damit dein Liebling{" "}
            <span className="italic text-terra">sich wohlfühlt.</span>
          </h1>

          <p className="mt-6 max-w-md font-sans text-lg leading-relaxed text-ink-soft">
            Durchdachtes Zubehör für Hund & Katze – mit Liebe kuratiert,
            schnell geliefert. Komfort und Geborgenheit für die kleinen
            Familienmitglieder.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/produkte"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-terra px-8 py-3.5 font-sans text-sm font-bold text-cream transition-colors hover:bg-terra-deep"
            >
              Kollektion entdecken
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href={`/produkte/${p.handle}`}
              className="inline-flex items-center justify-center rounded-full border border-sand-deep px-8 py-3.5 font-sans text-sm font-bold text-ink transition-colors hover:bg-sand"
            >
              Bestseller ansehen
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm text-ink-soft">
            <span className="inline-flex items-center gap-1.5">
              <span className="flex text-honey">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4" />
                ))}
              </span>
              4,8 / 5 · über 3.400 Tierfreunde
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Truck className="h-4 w-4 text-sage-deep" /> 3–8 Tage
              Lieferzeit
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Shield className="h-4 w-4 text-sage-deep" /> 14 Tage Rückgabe
            </span>
          </div>
        </motion.div>

        <motion.div
          className="relative"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.7,
            delay: 0.12,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <Link href={`/produkte/${p.handle}`}>
            <div
              className="relative mx-auto aspect-square w-full max-w-md overflow-hidden rounded-[2.5rem] shadow-[0_30px_60px_-25px_rgba(199,93,60,0.45)] transition-transform duration-300 hover:scale-[1.02]"
              style={{ background: p.gradient }}
            >
              <div className="absolute inset-0 bg-grain opacity-60" />
              <SleepingDog className="absolute bottom-0 left-1/2 w-[82%] -translate-x-1/2 translate-y-[5%] text-cream/95 animate-float-soft" />
              <div className="absolute left-5 top-5 rounded-full bg-cream/90 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-terra-deep">
                {p.badge}
              </div>
            </div>
          </Link>

          <div className="absolute -bottom-5 left-1/2 w-[82%] max-w-sm -translate-x-1/2 rounded-2xl border border-sand-deep bg-card p-4 shadow-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-serif text-lg text-ink">{p.name}</p>
                <p className="text-sm text-ink-soft">{p.tagline}</p>
              </div>
              <div className="text-right">
                <p className="font-sans text-xl font-bold text-terra">
                  {formatPrice(p.price)}
                </p>
                {p.compareAt && (
                  <p className="text-sm text-ink-soft line-through">
                    {formatPrice(p.compareAt)}
                  </p>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
