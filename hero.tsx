'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { ArrowRight, BadgeIndianRupee, Search, Truck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { STORE } from '@/lib/products'

export function Hero() {
  const router = useRouter()
  const [query, setQuery] = useState('')

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const q = query.trim()
    router.push(q ? `/products?q=${encodeURIComponent(q)}` : '/products')
  }

  return (
    <section className="relative isolate overflow-hidden">
      <Image
        src="/hero-groceries.png"
        alt="Assortment of fresh groceries and kirana staples"
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div
        className="absolute inset-0 -z-10 bg-background/80"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-background to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto flex max-w-7xl flex-col items-center gap-7 px-4 py-16 text-center sm:py-24 md:py-28">
        <span className="animate-fade-up rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
          Est. Trusted Neighbourhood Kirana
        </span>

        <div className="flex flex-col items-center gap-3">
          <h1 className="animate-fade-up text-balance font-serif text-4xl font-bold leading-tight tracking-tight sm:text-6xl md:text-7xl">
            <span className="gold-text">KYRO</span> Kirana Store
          </h1>
          <div className="h-px w-40 gold-rule" aria-hidden="true" />
          <p className="animate-fade-up text-pretty text-base text-muted-foreground sm:text-xl">
            Fresh Groceries at the Best Prices
          </p>
          <p className="text-sm text-muted-foreground">
            Proudly owned by{' '}
            <span className="font-semibold text-primary">{STORE.owner}</span>
          </p>
        </div>

        <form
          onSubmit={onSubmit}
          role="search"
          className="animate-fade-up flex w-full max-w-xl flex-col gap-2.5 sm:flex-row"
        >
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for rice, oil, tea, milk…"
              aria-label="Search groceries"
              className="h-12 w-full rounded-xl border border-border bg-card/90 pl-11 pr-4 text-sm shadow-lg shadow-black/30 outline-none backdrop-blur transition-colors placeholder:text-muted-foreground focus:border-primary/60"
            />
          </div>
          <Button type="submit" size="lg" className="h-12 px-6 font-semibold">
            Search
            <ArrowRight className="size-4" aria-hidden="true" />
          </Button>
        </form>

        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.02]"
          >
            Shop All Products
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <Link
            href="/categories"
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-card/80 px-5 py-3 text-sm font-semibold backdrop-blur transition-colors hover:border-primary/50 hover:text-primary"
          >
            Browse Categories
          </Link>
        </div>

        <dl className="mt-2 grid w-full max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3">
          {[
            {
              icon: Truck,
              title: 'Free delivery',
              body: 'On orders above ₹499',
            },
            {
              icon: BadgeIndianRupee,
              title: 'Best prices',
              body: 'Up to 25% off MRP',
            },
            {
              icon: Search,
              title: '100+ essentials',
              body: 'Everything for your home',
            },
          ].map((item) => (
            <div
              key={item.title}
              className="flex items-center gap-3 rounded-xl border border-border bg-card/70 px-4 py-3 text-left backdrop-blur"
            >
              <item.icon
                className="size-5 shrink-0 text-primary"
                aria-hidden="true"
              />
              <div>
                <dt className="text-sm font-semibold">{item.title}</dt>
                <dd className="text-xs text-muted-foreground">{item.body}</dd>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
