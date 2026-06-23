"use client"

import {
  createContext,
  useContext,
  useReducer,
  useCallback,
  useState,
  type ReactNode,
} from "react"
import { AnimatePresence, motion } from "framer-motion"
import Link from "next/link"
import { Close, ArrowRight } from "@/components/brand/Icons"
import { products } from "@/data/products"
import { formatPrice } from "@/lib/shopify"

export interface CartItem {
  id: string
  handle: string
  title: string
  price: number
  compareAt?: number
  quantity: number
  gradient: string
}

type CartAction =
  | { type: "ADD"; item: Omit<CartItem, "quantity"> }
  | { type: "REMOVE"; id: string }
  | { type: "UPDATE_QTY"; id: string; quantity: number }
  | { type: "CLEAR" }

function cartReducer(state: CartItem[], action: CartAction): CartItem[] {
  switch (action.type) {
    case "ADD": {
      const existing = state.find((i) => i.id === action.item.id)
      if (existing) {
        return state.map((i) =>
          i.id === action.item.id ? { ...i, quantity: i.quantity + 1 } : i
        )
      }
      return [...state, { ...action.item, quantity: 1 }]
    }
    case "REMOVE":
      return state.filter((i) => i.id !== action.id)
    case "UPDATE_QTY":
      if (action.quantity <= 0) return state.filter((i) => i.id !== action.id)
      return state.map((i) =>
        i.id === action.id ? { ...i, quantity: action.quantity } : i
      )
    case "CLEAR":
      return []
  }
}

interface CartContextValue {
  items: CartItem[]
  totalItems: number
  totalPrice: number
  addItem: (item: Omit<CartItem, "quantity">) => void
  removeItem: (id: string) => void
  updateQuantity: (id: string, quantity: number) => void
  clearCart: () => void
  isOpen: boolean
  openCart: () => void
  closeCart: () => void
}

const CartContext = createContext<CartContextValue | null>(null)

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error("useCart must be used within CartProvider")
  return ctx
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, dispatch] = useReducer(cartReducer, [])
  const [isOpen, setIsOpen] = useState(false)

  const addItem = useCallback(
    (item: Omit<CartItem, "quantity">) => {
      dispatch({ type: "ADD", item })
      setIsOpen(true)
    },
    []
  )

  const removeItem = useCallback((id: string) => {
    dispatch({ type: "REMOVE", id })
  }, [])

  const updateQuantity = useCallback((id: string, quantity: number) => {
    dispatch({ type: "UPDATE_QTY", id, quantity })
  }, [])

  const clearCart = useCallback(() => {
    dispatch({ type: "CLEAR" })
  }, [])

  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0)
  const totalPrice = items.reduce((sum, i) => sum + i.price * i.quantity, 0)

  return (
    <CartContext.Provider
      value={{
        items,
        totalItems,
        totalPrice,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        isOpen,
        openCart: () => setIsOpen(true),
        closeCart: () => setIsOpen(false),
      }}
    >
      {children}
      <CartDrawer />
    </CartContext.Provider>
  )
}

function CartDrawer() {
  const { items, totalItems, totalPrice, removeItem, updateQuantity, isOpen, closeCart } =
    useCart()

  const freeShippingThreshold = 39
  const remaining = Math.max(0, freeShippingThreshold - totalPrice)
  const progress = Math.min(100, (totalPrice / freeShippingThreshold) * 100)

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-ink/40 backdrop-blur-sm"
            onClick={closeCart}
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 z-[80] flex h-full w-full max-w-md flex-col bg-cream shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-sand-deep px-6 py-4">
              <h2 className="font-serif text-xl text-ink">
                Warenkorb{" "}
                <span className="font-sans text-sm text-ink-soft">
                  ({totalItems})
                </span>
              </h2>
              <button
                onClick={closeCart}
                className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-sand transition-colors"
                aria-label="Warenkorb schließen"
              >
                <Close className="h-5 w-5" />
              </button>
            </div>

            {/* free shipping bar */}
            {totalItems > 0 && (
              <div className="border-b border-sand-deep px-6 py-3">
                <div className="flex items-center justify-between text-sm">
                  {remaining > 0 ? (
                    <p className="text-ink-soft">
                      Noch <span className="font-bold text-terra">{formatPrice(remaining)}</span> bis
                      zum kostenlosen Versand
                    </p>
                  ) : (
                    <p className="font-bold text-sage-deep">
                      Kostenloser Versand!
                    </p>
                  )}
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-sand">
                  <div
                    className="h-full rounded-full bg-terra transition-all duration-500"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            )}

            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <p className="font-serif text-2xl text-ink">
                    Dein Warenkorb ist leer
                  </p>
                  <p className="mt-2 text-ink-soft">
                    Entdecke unsere Kollektion für deinen Liebling.
                  </p>
                  <Link
                    href="/produkte"
                    onClick={closeCart}
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-terra px-6 py-3 font-sans text-sm font-bold text-cream hover:bg-terra-deep transition-colors"
                  >
                    Zum Shop
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              ) : (
                <ul className="space-y-4">
                  {items.map((item) => {
                    const localProduct = products.find((p) => p.id === item.id)
                    return (
                      <motion.li
                        key={item.id}
                        layout
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 50 }}
                        className="flex gap-4 rounded-2xl border border-sand-deep bg-card p-4"
                      >
                        <div
                          className="h-20 w-20 shrink-0 rounded-xl bg-grain"
                          style={{ background: item.gradient }}
                        />
                        <div className="flex flex-1 flex-col">
                          <div className="flex items-start justify-between">
                            <div>
                              <p className="font-serif text-base text-ink">
                                {item.title}
                              </p>
                              {localProduct && (
                                <p className="text-xs text-ink-soft">
                                  {localProduct.pet}
                                </p>
                              )}
                            </div>
                            <button
                              onClick={() => removeItem(item.id)}
                              className="text-ink-soft hover:text-terra transition-colors"
                              aria-label={`${item.title} entfernen`}
                            >
                              <Close className="h-4 w-4" />
                            </button>
                          </div>
                          <div className="mt-auto flex items-center justify-between pt-2">
                            <div className="flex items-center rounded-full border border-sand-deep">
                              <button
                                onClick={() =>
                                  updateQuantity(item.id, item.quantity - 1)
                                }
                                className="flex h-8 w-8 items-center justify-center text-sm hover:bg-sand rounded-l-full transition-colors"
                                aria-label="Menge verringern"
                              >
                                −
                              </button>
                              <span className="w-8 text-center text-sm font-bold">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() =>
                                  updateQuantity(item.id, item.quantity + 1)
                                }
                                className="flex h-8 w-8 items-center justify-center text-sm hover:bg-sand rounded-r-full transition-colors"
                                aria-label="Menge erhöhen"
                              >
                                +
                              </button>
                            </div>
                            <p className="font-sans font-bold text-terra">
                              {formatPrice(item.price * item.quantity)}
                            </p>
                          </div>
                        </div>
                      </motion.li>
                    )
                  })}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-sand-deep px-6 py-5">
                <div className="flex items-center justify-between">
                  <span className="font-serif text-lg text-ink">
                    Zwischensumme
                  </span>
                  <span className="font-sans text-xl font-bold text-terra">
                    {formatPrice(totalPrice)}
                  </span>
                </div>
                <p className="mt-1 text-xs text-ink-soft">
                  inkl. MwSt. · Versandkosten werden an der Kasse berechnet
                </p>
                <button className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-terra px-8 py-4 font-sans font-bold text-cream transition-colors hover:bg-terra-deep">
                  Zur Kasse
                  <ArrowRight className="h-4 w-4" />
                </button>
                <Link
                  href="/produkte"
                  onClick={closeCart}
                  className="mt-3 block text-center text-sm text-ink-soft hover:text-terra transition-colors"
                >
                  Weiter einkaufen
                </Link>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
