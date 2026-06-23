import type { Metadata } from "next"
import Link from "next/link"
import { Heart, Leaf, Paw, Truck, Shield, ArrowRight } from "@/components/brand/Icons"
import { SleepingDog, RestingCat } from "@/components/brand/Illustrations"

export const metadata: Metadata = {
  title: "Über uns",
  description:
    "Treuherz – kuratiertes Tierzubehör aus Überzeugung. Erfahre, wer wir sind und warum wir tun, was wir tun.",
}

const values = [
  {
    icon: Heart,
    title: "Tierwohl zuerst",
    text: "Wir wählen nur Produkte aus, die wir auch unseren eigenen Vierbeinern geben würden. Keine Kompromisse.",
  },
  {
    icon: Leaf,
    title: "Ehrlich & transparent",
    text: "Echte Lieferzeiten, faire Preise und keine leeren Versprechen. Wir sagen dir ehrlich, was du erwarten kannst.",
  },
  {
    icon: Paw,
    title: "Schnell aus der EU",
    text: "Versand aus dem EU-Lager, damit dein Liebling nicht wochenlang warten muss. 3–8 Werktage, zuverlässig.",
  },
  {
    icon: Shield,
    title: "Risikofrei testen",
    text: "14 Tage Rückgaberecht, kein Kleingedrucktes. Wenn etwas nicht passt, finden wir eine Lösung.",
  },
]

export default function UeberUnsPage() {
  return (
    <div className="bg-cream">
      {/* hero */}
      <section className="relative overflow-hidden bg-cream bg-grain pt-28 md:pt-36 pb-20 px-6">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full opacity-60 blur-3xl"
          style={{
            background: "radial-gradient(circle,#e2ebe2 0%,transparent 70%)",
          }}
        />
        <div className="relative mx-auto max-w-3xl text-center">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-terra">
            Über Treuherz
          </p>
          <h1 className="mt-4 font-serif text-4xl leading-tight text-ink md:text-6xl">
            Aus Liebe zu den kleinen{" "}
            <span className="italic text-terra">Familienmitgliedern</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
            Treuherz ist aus einer einfachen Überzeugung entstanden: Unsere
            Tiere geben uns bedingungslose Liebe – sie verdienen das Beste
            zurück.
          </p>
        </div>
      </section>

      {/* story */}
      <section className="bg-sand px-6 py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2.5rem]" style={{ background: "linear-gradient(145deg,#e2ebe2 0%,#c4d9c8 100%)" }}>
            <div className="absolute inset-0 bg-grain opacity-60" />
            <SleepingDog className="absolute bottom-0 left-1/4 w-[50%] translate-y-[5%] text-cream/90" />
            <RestingCat className="absolute bottom-0 right-1/4 w-[45%] translate-y-[5%] text-cream/80" />
          </div>
          <div>
            <h2 className="font-serif text-3xl leading-tight text-ink md:text-4xl">
              Unsere Geschichte
            </h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink-soft">
              <p>
                Zu oft bedeutet „Tierzubehör" billige Massenware mit
                wochenlangen Lieferzeiten und fragwürdiger Qualität. Das
                wollten wir ändern.
              </p>
              <p>
                Deshalb kuratieren wir bei Treuherz mit Sorgfalt: durchdachte
                Produkte, die ein echtes Bedürfnis lösen – Kühlung an heißen
                Tagen, ein gemütlicher Rückzugsort, Beschäftigung gegen
                Langeweile.
              </p>
              <p>
                Jedes Produkt wird von uns getestet. Wir versenden aus dem
                EU-Lager für kurze Lieferzeiten und setzen auf faire Preise
                statt Fantasie-UVPs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* values */}
      <section className="px-6 py-20 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-serif text-3xl leading-tight text-ink md:text-4xl">
              Wofür wir stehen
            </h2>
            <p className="mt-4 text-lg text-ink-soft">
              Vier Grundsätze, die jede Entscheidung bei Treuherz leiten.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {values.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="flex gap-4 rounded-3xl border border-sand-deep bg-card p-6"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-terra-tint text-terra-deep">
                  <Icon className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="font-serif text-xl text-ink">{title}</h3>
                  <p className="mt-1 text-ink-soft">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* shipping info */}
      <section id="versand" className="bg-sand px-6 py-20 md:py-28">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-center font-serif text-3xl leading-tight text-ink md:text-4xl">
            Versand & Lieferung
          </h2>
          <div className="mt-10 space-y-6">
            <div className="flex gap-4 rounded-2xl border border-sand-deep bg-card p-6">
              <Truck className="h-6 w-6 shrink-0 text-terra" />
              <div>
                <h3 className="font-sans font-bold text-ink">
                  Lieferzeit: 3–8 Werktage
                </h3>
                <p className="mt-1 text-ink-soft">
                  Wir versenden aus unserem EU-Lager. Deine Bestellung ist in
                  der Regel innerhalb von 3–8 Werktagen bei dir.
                </p>
              </div>
            </div>
            <div className="flex gap-4 rounded-2xl border border-sand-deep bg-card p-6">
              <Heart className="h-6 w-6 shrink-0 text-terra" />
              <div>
                <h3 className="font-sans font-bold text-ink">
                  Kostenloser Versand ab 39 €
                </h3>
                <p className="mt-1 text-ink-soft">
                  Unter 39 € berechnen wir eine Versandpauschale von 3,95 €.
                  Ab 39 € Bestellwert ist der Versand für dich kostenlos.
                </p>
              </div>
            </div>
            <div className="flex gap-4 rounded-2xl border border-sand-deep bg-card p-6">
              <Shield className="h-6 w-6 shrink-0 text-terra" />
              <div>
                <h3 className="font-sans font-bold text-ink">
                  14 Tage Rückgaberecht
                </h3>
                <p className="mt-1 text-ink-soft">
                  Nicht zufrieden? Kein Problem. Du kannst unbenutzte Artikel
                  innerhalb von 14 Tagen zurückgeben.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* contact */}
      <section id="kontakt" className="px-6 py-20 md:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-serif text-3xl leading-tight text-ink md:text-4xl">
            Fragen? Melde dich bei uns
          </h2>
          <p className="mt-4 text-lg text-ink-soft">
            Schreib uns eine E-Mail und wir antworten in der Regel innerhalb
            von 24 Stunden.
          </p>
          <a
            href="mailto:hallo@treuherz.de"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-terra px-8 py-3.5 font-sans text-sm font-bold text-cream transition-colors hover:bg-terra-deep"
          >
            hallo@treuherz.de
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-sage-deep px-6 py-20 text-center text-cream">
        <div className="mx-auto max-w-2xl">
          <h2 className="font-serif text-3xl md:text-4xl">
            Bereit, deinem Liebling etwas Gutes zu tun?
          </h2>
          <Link
            href="/produkte"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-cream px-8 py-3.5 font-sans text-sm font-bold text-sage-deep transition-colors hover:bg-sand"
          >
            Kollektion entdecken
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  )
}
