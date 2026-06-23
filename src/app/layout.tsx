import type { Metadata } from "next"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { CartProvider } from "@/lib/cart"
import "@/app/globals.css"

export const metadata: Metadata = {
  title: {
    default: "Treuherz – Durchdachtes Zubehör für Hund & Katze",
    template: "%s | Treuherz",
  },
  description:
    "Kuratiertes Tierzubehör für Hund & Katze. Mit Liebe ausgewählt, schnell geliefert aus dem EU-Lager. Kühlmatten, Trinkbrunnen, Kuschelbetten & mehr.",
  metadataBase: new URL("https://treuherz.de"),
  openGraph: {
    type: "website",
    locale: "de_DE",
    siteName: "Treuherz",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="de">
      <body className="font-sans text-ink bg-cream antialiased">
        <CartProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-terra focus:px-4 focus:py-2 focus:text-sm focus:text-cream"
          >
            Zum Inhalt springen
          </a>
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  )
}
