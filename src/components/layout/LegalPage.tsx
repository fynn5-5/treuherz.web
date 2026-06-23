import type { ReactNode } from "react"
import Link from "next/link"
import { Shield } from "@/components/brand/Icons"

export function P({ children }: { children: ReactNode }) {
  return (
    <mark className="rounded bg-terra-tint px-1 py-0.5 font-medium text-terra-deep">
      {children}
    </mark>
  )
}

export function Sub({ children }: { children: ReactNode }) {
  return (
    <h3 className="mt-7 mb-2 font-serif text-xl text-ink">{children}</h3>
  )
}

export function Text({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <p className={`mb-3 leading-relaxed text-ink-soft ${className ?? ""}`}>
      {children}
    </p>
  )
}

const tabs = [
  { href: "/impressum", label: "Impressum" },
  { href: "/datenschutz", label: "Datenschutz" },
  { href: "/agb", label: "AGB" },
  { href: "/widerruf", label: "Widerruf" },
]

export function LegalPage({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string
  title: string
  children: ReactNode
}) {
  return (
    <div className="bg-cream pt-28 md:pt-36 pb-20">
      <div className="mx-auto max-w-3xl px-5">
        {/* nav */}
        <nav className="flex flex-wrap gap-2 mb-10">
          {tabs.map((t) => (
            <Link
              key={t.href}
              href={t.href}
              className="rounded-full px-4 py-1.5 text-sm font-medium text-ink-soft hover:bg-sand hover:text-terra-deep transition-colors"
            >
              {t.label}
            </Link>
          ))}
        </nav>

        {/* disclaimer */}
        <div className="flex gap-3 rounded-2xl border border-terra/40 bg-terra-tint/40 p-5 mb-10">
          <Shield className="h-6 w-6 shrink-0 text-terra-deep" />
          <div className="text-sm leading-relaxed text-ink">
            <strong>Wichtig — bitte vor dem Go-live anpassen:</strong> Dies
            sind <strong>Vorlagen</strong>, keine Rechtsberatung. Alle{" "}
            <span className="rounded bg-terra-tint px-1 text-terra-deep">
              farbig markierten
            </span>{" "}
            Stellen musst du durch deine echten Daten ersetzen.
          </div>
        </div>

        <header className="mb-8 border-b border-sand-deep pb-4">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-terra">
            {eyebrow}
          </p>
          <h1 className="mt-2 font-serif text-3xl text-ink sm:text-4xl">
            {title}
          </h1>
        </header>

        <div>{children}</div>

        <footer className="mt-16 border-t border-sand-deep pt-6 text-sm text-ink-soft">
          <Link
            href="/"
            className="font-medium text-terra hover:underline"
          >
            &larr; Zurück zur Startseite
          </Link>
        </footer>
      </div>
    </div>
  )
}
