import type { Metadata } from "next"
import { ProductGrid } from "./ProductGrid"

export const metadata: Metadata = {
  title: "Alle Produkte",
  description:
    "Entdecke unsere kuratierte Kollektion für Hund & Katze. Kühlmatten, Trinkbrunnen, Kuschelbetten und mehr – schnell geliefert aus dem EU-Lager.",
}

export default function ProduktePage() {
  return (
    <section className="bg-cream pt-28 md:pt-36 pb-24 px-6">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-terra">
            Unsere Kollektion
          </p>
          <h1 className="mt-4 font-serif text-4xl leading-tight text-ink md:text-5xl">
            Alles für deinen{" "}
            <span className="italic text-terra">Liebling</span>
          </h1>
          <p className="mt-4 text-lg text-ink-soft">
            Durchdachtes Zubehör, mit Sorgfalt kuratiert. Finde das Richtige
            für Hund oder Katze.
          </p>
        </div>

        <ProductGrid />
      </div>
    </section>
  )
}
