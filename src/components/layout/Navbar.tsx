"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, Close, Paw } from "@/components/brand/Icons"
import { Logo } from "@/components/brand/Logo"
import { useCart } from "@/lib/cart"
import { cn } from "@/lib/utils"

const navLinks = [
  { label: "Shop", href: "/produkte" },
  { label: "Über uns", href: "/ueber-uns" },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { totalItems, openCart } = useCart()
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [menuOpen])

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-cream/85 backdrop-blur-xl border-b border-sand-deep/70"
          : "bg-transparent"
      )}
    >
      <nav className="mx-auto max-w-7xl flex items-center justify-between px-6 h-16 md:h-20">
        <Link href="/" aria-label="Treuherz Startseite">
          <Logo />
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "font-sans text-sm transition-colors",
                pathname === link.href
                  ? "text-terra font-bold"
                  : "text-ink/75 hover:text-terra"
              )}
            >
              {link.label}
            </Link>
          ))}
          <button
            onClick={openCart}
            className="relative flex h-10 w-10 items-center justify-center rounded-full border border-sand-deep hover:bg-sand transition-colors"
            aria-label={`Warenkorb (${totalItems} Artikel)`}
          >
            <Paw className="h-5 w-5 text-ink" />
            {totalItems > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-terra text-[10px] font-bold text-cream">
                {totalItems}
              </span>
            )}
          </button>
          <Link
            href="/produkte"
            className="font-sans text-sm font-bold px-5 py-2.5 bg-terra text-cream hover:bg-terra-deep transition-colors duration-200 rounded-full"
          >
            Jetzt shoppen
          </Link>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={openCart}
            className="relative flex h-11 w-11 items-center justify-center text-ink"
            aria-label={`Warenkorb (${totalItems} Artikel)`}
          >
            <Paw className="h-5 w-5" />
            {totalItems > 0 && (
              <span className="absolute right-0.5 top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-terra text-[10px] font-bold text-cream">
                {totalItems}
              </span>
            )}
          </button>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex h-11 w-11 items-center justify-center text-ink -mr-2"
            aria-label={menuOpen ? "Menü schließen" : "Menü öffnen"}
          >
            {menuOpen ? (
              <Close className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </nav>

      <div
        className={cn(
          "fixed inset-0 top-16 bg-cream/97 backdrop-blur-xl flex flex-col items-center justify-center gap-7 transition-opacity duration-200 md:hidden",
          menuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        )}
      >
        <Link href="/" className="font-serif text-3xl text-ink hover:text-terra transition-colors">
          Startseite
        </Link>
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="font-serif text-3xl text-ink hover:text-terra transition-colors"
          >
            {link.label}
          </Link>
        ))}
        <Link
          href="/produkte"
          className="mt-2 font-sans font-bold text-lg px-8 py-3 bg-terra text-cream rounded-full"
        >
          Jetzt shoppen
        </Link>
      </div>
    </header>
  )
}
