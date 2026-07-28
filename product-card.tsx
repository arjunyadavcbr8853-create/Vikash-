'use client'

import Image from 'next/image'
import { Check, Minus, Plus, ShoppingCart, Star } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useCart } from '@/components/cart-provider'
import { Button } from '@/components/ui/button'
import { discountPercent, formatINR, type Product } from '@/lib/products'

export function ProductCard({
  product,
  priority = false,
}: {
  product: Product
  priority?: boolean
}) {
  const { add, setQty, qtyOf } = useCart()
  const inCart = qtyOf(product.id)
  const [pending, setPending] = useState(1)
  const [added, setAdded] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const discount = discountPercent(product)

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current)
    }
  }, [])

  function handleAdd() {
    add(product.id, pending)
    setPending(1)
    setAdded(true)
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(() => setAdded(false), 1400)
  }

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl hover:shadow-black/40">
      <div className="relative aspect-square overflow-hidden bg-secondary/40">
        <Image
          src={product.image || '/placeholder.svg'}
          alt={product.name}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
          priority={priority}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {discount > 0 && (
          <span className="absolute left-2.5 top-2.5 rounded-full bg-primary px-2.5 py-1 text-[11px] font-bold text-primary-foreground shadow-md">
            {discount}% OFF
          </span>
        )}
        {inCart > 0 && (
          <span className="absolute right-2.5 top-2.5 rounded-full border border-primary/40 bg-background/90 px-2.5 py-1 text-[11px] font-semibold text-primary backdrop-blur">
            {inCart} in cart
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-3.5 sm:p-4">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-1 text-[11px] font-medium text-primary">
            <Star className="size-3 fill-primary" aria-hidden="true" />
            {product.rating.toFixed(1)}
            <span className="text-muted-foreground">· {product.unit}</span>
          </div>
          <h3 className="text-pretty text-sm font-semibold leading-snug sm:text-base">
            {product.name}
          </h3>
        </div>

        <div className="mt-auto flex flex-wrap items-baseline gap-2">
          <span className="font-serif text-lg font-bold text-primary sm:text-xl">
            {formatINR(product.price)}
          </span>
          <span className="text-xs text-muted-foreground line-through">
            {formatINR(product.mrp)}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center rounded-lg border border-border bg-background">
            <button
              type="button"
              onClick={() => setPending((q) => Math.max(1, q - 1))}
              aria-label={`Decrease quantity of ${product.name}`}
              className="grid size-8 place-items-center rounded-l-lg text-muted-foreground transition-colors hover:bg-muted hover:text-primary"
            >
              <Minus className="size-3.5" aria-hidden="true" />
            </button>
            <span
              aria-live="polite"
              className="w-7 text-center text-sm font-semibold"
            >
              {pending}
            </span>
            <button
              type="button"
              onClick={() => setPending((q) => Math.min(99, q + 1))}
              aria-label={`Increase quantity of ${product.name}`}
              className="grid size-8 place-items-center rounded-r-lg text-muted-foreground transition-colors hover:bg-muted hover:text-primary"
            >
              <Plus className="size-3.5" aria-hidden="true" />
            </button>
          </div>

          <Button
            onClick={handleAdd}
            size="lg"
            className="flex-1 font-semibold"
            aria-label={`Add ${product.name} to cart`}
          >
            {added ? (
              <>
                <Check className="size-4" aria-hidden="true" />
                Added
              </>
            ) : (
              <>
                <ShoppingCart className="size-4" aria-hidden="true" />
                Add
              </>
            )}
          </Button>
        </div>

        {inCart > 0 && (
          <button
            type="button"
            onClick={() => setQty(product.id, 0)}
            className="text-left text-xs text-muted-foreground underline-offset-4 transition-colors hover:text-destructive hover:underline"
          >
            Remove from cart
          </button>
        )}
      </div>
    </article>
  )
}
