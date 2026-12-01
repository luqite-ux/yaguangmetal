import type { Metadata } from 'next'
import { ProductCatalog } from '@/components/product/product-catalog'
import { SectionHeading } from '@/components/site/section-heading'
import { series, type SeriesId } from '@/lib/products'

export const metadata: Metadata = {
  title: 'Products',
  description:
    'Twenty canonical OEM models across refrigerator stamped assemblies, AC & HVAC components, tubular steel furniture frames and aluminum refrigeration parts.',
}

export default async function ProductsPage({ searchParams }: { searchParams: Promise<{ series?: string }> }) {
  const { series: requested } = await searchParams
  const initial = series.some((s) => s.id === requested) ? (requested as SeriesId) : 'all'

  return (
    <div className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-[1320px] px-5 lg:px-8">
        <SectionHeading
          as="h1"
          eyebrow="Products"
          title="OEM stamped assemblies, specified to the millimeter."
          description="Filter by series or material, add models to your quote basket, and send one consolidated inquiry."
        />
        <div className="mt-12">
          <ProductCatalog initialSeries={initial} />
        </div>
      </div>
    </div>
  )
}
