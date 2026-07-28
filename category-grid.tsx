import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { categories, products } from '@/lib/products'

export function CategoryGrid() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5">
      {categories.map((category, index) => {
        const count = products.filter((p) => p.category === category.slug).length
        return (
          <Link
            key={category.slug}
            href={`/products?category=${category.slug}`}
            className={`group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl hover:shadow-black/40 ${
              index === 0 ? 'col-span-2 lg:col-span-1' : ''
            }`}
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-secondary/40">
              <Image
                src={category.image || '/placeholder.svg'}
                alt={category.name}
                fill
                sizes="(min-width: 1024px) 20vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent"
                aria-hidden="true"
              />
            </div>
            <div className="flex flex-1 flex-col gap-1 p-3.5">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-pretty text-sm font-semibold sm:text-base">
                  {category.name}
                </h3>
                <ArrowUpRight
                  className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary"
                  aria-hidden="true"
                />
              </div>
              <p className="text-xs leading-relaxed text-muted-foreground">
                {category.blurb}
              </p>
              <p className="mt-auto pt-2 text-xs font-semibold text-primary">
                {count} {count === 1 ? 'item' : 'items'}
              </p>
            </div>
          </Link>
        )
      })}
    </div>
  )
}
