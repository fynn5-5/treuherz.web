"use client"

import { useCart } from "@/lib/cart"
import { products } from "@/data/products"
import { cn } from "@/lib/utils"
import type { ReactNode } from "react"

interface AddToCartButtonProps {
  productId: string
  className?: string
  children: ReactNode
}

export function AddToCartButton({ productId, className, children }: AddToCartButtonProps) {
  const { addItem } = useCart()
  const product = products.find((p) => p.id === productId)

  if (!product) return null

  const handleClick = () => {
    addItem({
      id: product.id,
      handle: product.handle,
      title: product.name,
      price: product.price,
      compareAt: product.compareAt,
      gradient: product.gradient,
    })
  }

  return (
    <button onClick={handleClick} className={cn(className)}>
      {children}
    </button>
  )
}
