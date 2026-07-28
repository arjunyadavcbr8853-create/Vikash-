'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react'
import { useCart } from '@/components/cart-provider'
import { Button } from '@/components/ui/button'
import { formatINR } from '@/lib/products'

const DELIVERY_FEE = 39
const FREE_ABOVE = 499

export function CartView() {
  const { items, subtotal, savings, setQty, remove, clear, ready } = useCart()

  if (!ready) {
    return (
      <div className="grid gap-3 sm:gap-4">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="h-28 animate-pulse rounded-2xl border border-border bg-card"
          />
        ))}
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center gap-5 rounded-3xl border border-dashed border-border bg-card/40 px-6 py-16 text-center">
        <span className="grid size-14 place-items-center rounded-full border border-primary/40 bg-primary/10">
          <ShoppingBag className="size-7 text-primary" aria-hidden="true" />
        </span>
        <h2 className="font-serif text-xl font-bold sm:text-2xl">
          Your cart is empty
        </h2>
        <p className="max-w-md text-pretty text-sm leading-relaxed text-muted-foreground">
          Add your daily staples, dairy and snacks and we will get them packed
          for delivery.
        </p>
        <Link
          href="/products"
          className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.02]"
        >
          Browse products
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    )
  }

  const delivery = subtotal >= FREE_ABOVE ? 0 : DELIVERY_FEE
  const total = subtotal + delivery

  return (
    <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr] lg:items-start">
      <div className="flex flex-col gap-3">
        {items.map(({ product, qty }) => (
          <article
            key={product.id}
            className="flex gap-3 rounded-2xl border border-border bg-card p-3 sm:gap-4 sm:p-4"
          >
            <div className="relative size-20 shrink-0 overflow-hidden rounded-xl bg-secondary/40 sm:size-24">
              <Image
                src={product.image || '/placeholder.svg'}
                alt={product.name}
                fill
                sizes="96px"
                className="object-cover"
              />
            </div>

            <div className="flex flex-1 flex-col gap-2">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-pretty text-sm font-semibold sm:text-base">
                    {product.name}
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    {product.unit}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => remove(product.id)}
                  aria-label={`Remove ${product.name} from cart`}
                  className="grid size-8 shrink-0 place-items-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-destructive/50 hover:text-destructive"
                >
                  <Trash2 className="size-4" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-auto flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center rounded-lg border border-border bg-background">
                  <button
                    type="button"
                    onClick={() => setQty(product.id, qty - 1)}
                    aria-label={`Decrease quantity of ${product.name}`}
                    className="grid size-8 place-items-center rounded-l-lg text-muted-foreground transition-colors hover:bg-muted hover:text-primary"
                  >
                    <Minus className="size-3.5" aria-hidden="true" />
                  </button>
                  <span className="w-8 text-center text-sm font-semibold">
                    {qty}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQty(product.id, qty + 1)}
                    aria-label={`Increase quantity of ${product.name}`}
                    className="grid size-8 place-items-center rounded-r-lg text-muted-foreground transition-colors hover:bg-muted hover:text-primary"
                  >
                    <Plus className="size-3.5" aria-hidden="true" />
                  </button>
                </div>

                <div className="flex items-baseline gap-2">
                  <span className="font-serif text-base font-bold text-primary sm:text-lg">
                    {formatINR(product.price * qty)}
                  </span>
                  <span className="text-xs text-muted-foreground line-through">
                    {formatINR(product.mrp * qty)}
                  </span>
                </div>
              </div>
            </div>
          </article>
        ))}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <Link
            href="/products"
            className="text-sm font-medium text-muted-foreground underline-offset-4 transition-colors hover:text-primary hover:underline"
          >
            ← Continue shopping
          </Link>
          <button
            type="button"
            onClick={clear}
            className="text-sm font-medium text-muted-foreground underline-offset-4 transition-colors hover:text-destructive hover:underline"
          >
            Clear cart
          </button>
        </div>
      </div>

      <aside className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-5 lg:sticky lg:top-28">
        <h2 className="font-serif text-xl font-bold">Order summary</h2>
        <dl className="flex flex-col gap-3 text-sm">
          <Row label="Subtotal" value={formatINR(subtotal)} />
          <Row
            label="You save"
            value={`− ${formatINR(savings)}`}
            accent
          />
          <Row
            label="Delivery"
            value={delivery === 0 ? 'FREE' : formatINR(delivery)}
          />
          {delivery > 0 && (
            <p className="rounded-lg border border-primary/30 bg-primary/5 px-3 py-2 text-xs leading-relaxed text-muted-foreground">
              Add {formatINR(FREE_ABOVE - subtotal)} more to unlock free
              delivery.
            </p>
          )}
          <div className="h-px w-full bg-border" />
          <div className="flex items-baseline justify-between">
            <dt className="font-semibold">Total payable</dt>
            <dd className="font-serif text-2xl font-bold text-primary">
              {formatINR(total)}
            </dd>
          </div>
        </dl>
        <Link
          href="/checkout"
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.02]"
        >
          Proceed to checkout
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
        <p className="text-xs leading-relaxed text-muted-foreground">
          Cash on delivery and UPI accepted. Orders placed before 8 PM are
          delivered the same day.
        </p>
      </aside>
    </div>
  )
}

function Row({
  label,
  value,
  accent,
}: {
  label: string
  value: string
  accent?: boolean
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className={accent ? 'font-semibold text-primary' : 'font-medium'}>
        {value}
      </dd>
    </div>
  )
}
