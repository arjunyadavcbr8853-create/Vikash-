import Link from 'next/link'
import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { categories, STORE } from '@/lib/products'

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-border bg-card/40">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2.5">
            <span className="grid size-10 place-items-center rounded-xl border border-primary/40 bg-primary/10 font-serif text-lg font-bold text-primary">
              K
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-serif text-lg font-bold">KYRO</span>
              <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                Kirana Store
              </span>
            </span>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Your trusted neighbourhood kirana for fresh groceries and daily
            essentials at honest prices, delivered to your doorstep.
          </p>
          <p className="text-sm">
            <span className="text-muted-foreground">Proprietor: </span>
            <span className="font-semibold text-primary">{STORE.owner}</span>
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-primary">
            Quick Links
          </h2>
          <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
            {[
              { href: '/', label: 'Home' },
              { href: '/products', label: 'All Products' },
              { href: '/categories', label: 'Categories' },
              { href: '/about', label: 'About Us' },
              { href: '/contact', label: 'Contact Us' },
              { href: '/cart', label: 'Your Cart' },
              { href: '/checkout', label: 'Checkout' },
            ].map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="transition-colors hover:text-primary"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-primary">
            Shop by Category
          </h2>
          <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
            {categories.map((category) => (
              <li key={category.slug}>
                <Link
                  href={`/products?category=${category.slug}`}
                  className="transition-colors hover:text-primary"
                >
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-primary">
            Get in Touch
          </h2>
          <ul className="flex flex-col gap-3 text-sm text-muted-foreground">
            <li className="flex gap-2.5">
              <MapPin
                className="mt-0.5 size-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              <span className="leading-relaxed">{STORE.address}</span>
            </li>
            <li className="flex gap-2.5">
              <Phone
                className="mt-0.5 size-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              <a
                href={`tel:+91${STORE.phone}`}
                className="transition-colors hover:text-primary"
              >
                +91 {STORE.phone}
              </a>
            </li>
            <li className="flex gap-2.5">
              <Mail
                className="mt-0.5 size-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              <a
                href={`mailto:${STORE.email}`}
                className="break-all transition-colors hover:text-primary"
              >
                {STORE.email}
              </a>
            </li>
            <li className="flex gap-2.5">
              <Clock
                className="mt-0.5 size-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              <span>{STORE.hours}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="h-px w-full gold-rule" />

      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 text-xs text-muted-foreground sm:flex-row">
        <p>
          © {new Date().getFullYear()} {STORE.name}. All rights reserved.
        </p>
        <p>
          Crafted with care for our customers in Chhatarpur, Madhya Pradesh.
        </p>
      </div>
    </footer>
  )
}
