import type { Metadata } from 'next'
import { ProductBrowser } from '@/components/product-browser'
import { PageHeader } from '@/components/page-header'
import { categories, type CategorySlug } from '@/lib/products'

export const metadata: Metadata = {
  title: 'All Products',
  description:
    'Browse every grocery and household essential available at KYRO Kirana Store, with live search, category filters and instant add to cart.',
}

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; q?: string }>
}) {
  const { category, q } = await searchParams
  const validCategory = categories.find((c) => c.slug === category)?.slug as
    | CategorySlug
    | undefined

  return (
    <>
      <PageHeader
        eyebrow="Our catalogue"
        title="All Products"
        description="Fresh groceries, pantry staples and household care — all at the best prices in town."
      />
      <section className="mx-auto max-w-7xl px-4 pb-8">
        <ProductBrowser initialCategory={validCategory} initialQuery={q ?? ''} />
      </section>
    </>
  )
}
