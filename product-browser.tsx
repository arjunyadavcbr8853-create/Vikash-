'use client'

import { Search, SlidersHorizontal } from 'lucide-react'
import { useMemo, useState } from 'react'
import { ProductCard } from '@/components/product-card'
import {
  categories,
  products,
  type CategorySlug,
} from '@/lib/products'
import { cn } from '@/lib/utils'

type SortKey = 'popular' | 'price-asc' | 'price-desc' | 'discount'

const sortOptions: { key: SortKey; label: string }[] = [
  { key: 'popular', label: 'Most popular' },
  { key: 'price-asc', label: 'Price: low to high' },
  { key: 'price-desc', label: 'Price: high to low' },
  { key: 'discount', label: 'Biggest discount' },
]

export function ProductBrowser({
  initialCategory,
  initialQuery = '',
}: {
  initialCategory?: CategorySlug
  initialQuery?: string
}) {
  const [query, setQuery] = useState(initialQuery)
  const [category, setCategory] = useState<CategorySlug | 'all'>(
    initialCategory ?? 'all',
  )
  const [sort, setSort] = useState<SortKey>('popular')

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    const list = products.filter((p) => {
      const matchesCategory = category === 'all' || p.category === category
      const matchesQuery =
        q.length === 0 ||
        p.name.toLowerCase().includes(q) ||
        p.unit.toLowerCase().includes(q)
      return matchesCategory && matchesQuery
    })

    const sorted = [...list]
    if (sort === 'price-asc') sorted.sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') sorted.sort((a, b) => b.price - a.price)
    if (sort === 'discount')
      sorted.sort(
        (a, b) => (b.mrp - b.price) / b.mrp - (a.mrp - a.price) / a.mrp,
      )
    if (sort === 'popular') sorted.sort((a, b) => b.rating - a.rating)
    return sorted
  }, [query, category, sort])

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3 rounded-2xl border border-border bg-card/60 p-3 sm:p-4">
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search rice, oil, tea, soap…"
              aria-label="Search products"
              className="h-11 w-full rounded-xl border border-border bg-background pl-10 pr-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary/60"
            />
          </div>
          <div className="relative sm:w-56">
            <SlidersHorizontal
              className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              aria-label="Sort products"
              className="h-11 w-full appearance-none rounded-xl border border-border bg-background pl-10 pr-3 text-sm outline-none transition-colors focus:border-primary/60"
            >
              {sortOptions.map((option) => (
                <option key={option.key} value={option.key}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
          <FilterChip
            active={category === 'all'}
            onClick={() => setCategory('all')}
          >
            All items
          </FilterChip>
          {categories.map((c) => (
            <FilterChip
              key={c.slug}
              active={category === c.slug}
              onClick={() => setCategory(c.slug)}
            >
              {c.name}
            </FilterChip>
          ))}
        </div>
      </div>

      <p className="text-sm text-muted-foreground" aria-live="polite">
        Showing <span className="font-semibold text-foreground">{results.length}</span>{' '}
        {results.length === 1 ? 'product' : 'products'}
      </p>

      {results.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border bg-card/40 px-6 py-16 text-center">
          <p className="font-serif text-xl font-semibold">No products found</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Try a different search term or pick another category.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
          {results.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              priority={index < 4}
            />
          ))}
        </div>
      )}
    </div>
  )
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        'shrink-0 rounded-full border px-3.5 py-2 text-xs font-semibold transition-all sm:text-sm',
        active
          ? 'border-primary bg-primary text-primary-foreground'
          : 'border-border bg-background text-muted-foreground hover:border-primary/50 hover:text-foreground',
      )}
    >
      {children}
    </button>
  )
}
