import type { Metadata } from 'next'
import { ProductCatalog } from '@/components/product/product-catalog'
import { SectionHeading } from '@/components/site/section-heading'
import { CATEGORY_SLUG_TO_SERIES, type SeriesId } from '@/lib/products'
import { getCategoriesData, getProductsData } from '@/lib/data-loader'
import { getSiteContentSafe, siteContentMetadata } from '@/lib/site-content/site-content'

export async function generateMetadata(): Promise<Metadata> {
  const override = await siteContentMetadata('/products', 'en')
  return {
    title: 'Products',
    description:
      'Twenty precision OEM stamped models across refrigerator stamped assemblies, AC & HVAC components, tubular steel furniture frames and aluminum refrigeration parts.',
    ...override,
  }
}

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ series?: string; category?: string }>
}) {
  const [{ series: requestedSeries, category: requestedCategory }, categories, products, snapshot] = await Promise.all([
    searchParams,
    getCategoriesData(),
    getProductsData(),
    getSiteContentSafe('en'),
  ])
  const requested = requestedSeries || requestedCategory
  const mappedSeries = requested ? CATEGORY_SLUG_TO_SERIES[requested] : undefined
  const initial: SeriesId | 'all' =
    mappedSeries && categories.some((s) => s.id === mappedSeries) ? mappedSeries : 'all'

  const body = (
    <div className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-[1320px] px-5 lg:px-8">
        <SectionHeading
          as="h1"
          eyebrow="Products"
          title="OEM stamped assemblies, specified to the millimeter."
          description="Filter by series or material, inspect full dimensions and parameters, add models to your quote basket, and send one consolidated inquiry."
        />
        <div className="mt-12">
          <ProductCatalog initialSeries={initial} items={products} categories={categories} />
        </div>
      </div>
    </div>
  )

  return snapshot ? <div data-hq-content-version={snapshot.version}>{body}</div> : body
}
