'use client'

import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowRight,
  Banknote,
  CheckCircle2,
  ShoppingBag,
  Smartphone,
} from 'lucide-react'
import { useState } from 'react'
import { useCart } from '@/components/cart-provider'
import { Button } from '@/components/ui/button'
import { formatINR, STORE } from '@/lib/products'
import { cn } from '@/lib/utils'

const DELIVERY_FEE = 39
const FREE_ABOVE = 499

type Fields = {
  name: string
  phone: string
  address: string
  pincode: string
  notes: string
}

type Errors = Partial<Record<keyof Fields, string>>

export function CheckoutView() {
  const { items, subtotal, savings, clear, ready } = useCart()
  const [payment, setPayment] = useState<'cod' | 'upi'>('cod')
  const [values, setValues] = useState<Fields>({
    name: '',
    phone: '',
    address: '',
    pincode: '',
    notes: '',
  })
  const [errors, setErrors] = useState<Errors>({})
  const [orderId, setOrderId] = useState<string | null>(null)

  const delivery = subtotal >= FREE_ABOVE ? 0 : DELIVERY_FEE
  const total = subtotal + delivery

  function update(field: keyof Fields, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const next: Errors = {}
    if (values.name.trim().length < 2) next.name = 'Please enter your full name.'
    if (!/^[0-9]{10}$/.test(values.phone.trim()))
      next.phone = 'Enter a valid 10-digit mobile number.'
    if (values.address.trim().length < 10)
      next.address = 'Please enter a complete delivery address.'
    if (!/^[0-9]{6}$/.test(values.pincode.trim()))
      next.pincode = 'Enter a valid 6-digit PIN code.'

    setErrors(next)
    if (Object.keys(next).length > 0) return

    setOrderId(`KYRO${Date.now().toString().slice(-6)}`)
    clear()
  }

  if (orderId) {
    const message = `Hello ${STORE.name}, I just placed order ${orderId}. Please confirm my delivery.`
    return (
      <div className="mx-auto flex max-w-xl flex-col items-center gap-5 rounded-3xl border border-primary/30 bg-primary/5 px-6 py-14 text-center">
        <CheckCircle2 className="size-14 text-primary" aria-hidden="true" />
        <h2 className="font-serif text-2xl font-bold sm:text-3xl">
          Order confirmed
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Your order ID is{' '}
          <span className="font-semibold text-primary">{orderId}</span>. We will
          call you shortly to confirm the delivery slot.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <a
            href={`https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(message)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.02]"
          >
            Confirm on WhatsApp
          </a>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-background px-5 py-3 text-sm font-semibold transition-colors hover:border-primary/50 hover:text-primary"
          >
            Continue shopping
          </Link>
        </div>
      </div>
    )
  }

  if (!ready) {
    return (
      <div className="h-64 animate-pulse rounded-2xl border border-border bg-card" />
    )
  }

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center gap-5 rounded-3xl border border-dashed border-border bg-card/40 px-6 py-16 text-center">
        <span className="grid size-14 place-items-center rounded-full border border-primary/40 bg-primary/10">
          <ShoppingBag className="size-7 text-primary" aria-hidden="true" />
        </span>
        <h2 className="font-serif text-xl font-bold sm:text-2xl">
          Nothing to check out yet
        </h2>
        <p className="max-w-md text-pretty text-sm leading-relaxed text-muted-foreground">
          Add a few essentials to your cart and come back to complete your
          order.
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

  return (
    <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-start">
      <form
        onSubmit={onSubmit}
        noValidate
        className="flex flex-col gap-5 rounded-2xl border border-border bg-card p-5 sm:p-6"
      >
        <div className="flex flex-col gap-1">
          <h2 className="font-serif text-xl font-bold sm:text-2xl">
            Delivery details
          </h2>
          <p className="text-sm text-muted-foreground">
            We deliver across Chhatarpur and nearby colonies.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field
            id="name"
            label="Full name"
            value={values.name}
            onChange={(v) => update('name', v)}
            error={errors.name}
            placeholder="Priya Sharma"
          />
          <Field
            id="phone"
            label="Mobile number"
            type="tel"
            inputMode="numeric"
            value={values.phone}
            onChange={(v) => update('phone', v.replace(/\D/g, '').slice(0, 10))}
            error={errors.phone}
            placeholder="9876543210"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="address" className="text-sm font-medium">
            Delivery address <span className="text-primary">*</span>
          </label>
          <textarea
            id="address"
            rows={3}
            value={values.address}
            onChange={(e) => update('address', e.target.value)}
            placeholder="House number, street, colony, landmark"
            aria-invalid={Boolean(errors.address)}
            className="w-full resize-y rounded-xl border border-border bg-background px-3.5 py-3 text-sm leading-relaxed outline-none transition-colors placeholder:text-muted-foreground focus:border-primary/60 aria-invalid:border-destructive"
          />
          {errors.address && (
            <p className="text-xs text-destructive">{errors.address}</p>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field
            id="pincode"
            label="PIN code"
            inputMode="numeric"
            value={values.pincode}
            onChange={(v) =>
              update('pincode', v.replace(/\D/g, '').slice(0, 6))
            }
            error={errors.pincode}
            placeholder="471001"
          />
          <Field
            id="notes"
            label="Delivery notes (optional)"
            value={values.notes}
            onChange={(v) => update('notes', v)}
            placeholder="Ring the bell twice"
          />
        </div>

        <fieldset className="flex flex-col gap-3">
          <legend className="mb-1 text-sm font-medium">Payment method</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            <PaymentOption
              icon={Banknote}
              title="Cash on delivery"
              body="Pay the delivery partner at your door."
              selected={payment === 'cod'}
              onSelect={() => setPayment('cod')}
            />
            <PaymentOption
              icon={Smartphone}
              title="UPI on delivery"
              body="Scan and pay via any UPI app."
              selected={payment === 'upi'}
              onSelect={() => setPayment('upi')}
            />
          </div>
        </fieldset>

        <Button type="submit" size="lg" className="h-11 font-semibold">
          Place order · {formatINR(total)}
          <ArrowRight className="size-4" aria-hidden="true" />
        </Button>
      </form>

      <aside className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-5 lg:sticky lg:top-28">
        <h2 className="font-serif text-xl font-bold">Your order</h2>
        <ul className="flex flex-col gap-3">
          {items.map(({ product, qty }) => (
            <li key={product.id} className="flex items-center gap-3">
              <div className="relative size-12 shrink-0 overflow-hidden rounded-lg bg-secondary/40">
                <Image
                  src={product.image || '/placeholder.svg'}
                  alt={product.name}
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{product.name}</p>
                <p className="text-xs text-muted-foreground">
                  {qty} × {formatINR(product.price)}
                </p>
              </div>
              <span className="text-sm font-semibold">
                {formatINR(product.price * qty)}
              </span>
            </li>
          ))}
        </ul>

        <div className="h-px w-full bg-border" />

        <dl className="flex flex-col gap-2.5 text-sm">
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Subtotal</dt>
            <dd className="font-medium">{formatINR(subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted-foreground">You save</dt>
            <dd className="font-semibold text-primary">
              − {formatINR(savings)}
            </dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Delivery</dt>
            <dd className="font-medium">
              {delivery === 0 ? 'FREE' : formatINR(delivery)}
            </dd>
          </div>
          <div className="h-px w-full bg-border" />
          <div className="flex items-baseline justify-between">
            <dt className="font-semibold">Total payable</dt>
            <dd className="font-serif text-2xl font-bold text-primary">
              {formatINR(total)}
            </dd>
          </div>
        </dl>

        <Link
          href="/cart"
          className="text-sm font-medium text-muted-foreground underline-offset-4 transition-colors hover:text-primary hover:underline"
        >
          ← Edit cart
        </Link>
      </aside>
    </div>
  )
}

function PaymentOption({
  icon: Icon,
  title,
  body,
  selected,
  onSelect,
}: {
  icon: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>
  title: string
  body: string
  selected: boolean
  onSelect: () => void
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={cn(
        'flex gap-3 rounded-xl border p-4 text-left transition-colors',
        selected
          ? 'border-primary bg-primary/10'
          : 'border-border bg-background hover:border-primary/40',
      )}
    >
      <Icon
        className={cn(
          'mt-0.5 size-5 shrink-0',
          selected ? 'text-primary' : 'text-muted-foreground',
        )}
        aria-hidden={true}
      />
      <span className="flex flex-col gap-0.5">
        <span className="text-sm font-semibold">{title}</span>
        <span className="text-xs leading-relaxed text-muted-foreground">
          {body}
        </span>
      </span>
    </button>
  )
}

function Field({
  id,
  label,
  value,
  onChange,
  error,
  placeholder,
  type = 'text',
  inputMode,
}: {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  error?: string
  placeholder?: string
  type?: string
  inputMode?: 'numeric' | 'text' | 'email' | 'tel'
}) {
  const optional = label.includes('optional')
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium">
        {label} {!optional && <span className="text-primary">*</span>}
      </label>
      <input
        id={id}
        type={type}
        inputMode={inputMode}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        className="h-11 w-full rounded-xl border border-border bg-background px-3.5 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary/60 aria-invalid:border-destructive"
      />
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  )
}
